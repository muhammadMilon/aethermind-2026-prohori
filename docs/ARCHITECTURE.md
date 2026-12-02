# Prohori — System Architecture (planned)

> **Status:** design document. Nothing below exists as code yet. Under Rulebook §5.3, all backend, database, API and AI code is written between **11 Dec 2026 12:00 PM** and **20 Dec 2026 11:59 PM**. This repository currently holds only the static Round 1 mockup.

## Design principle: the system decides, the LLM only explains

Every verdict comes from deterministic, inspectable code. The LLM (Claude API) takes a *finished* verdict and its evidence and writes one plain Bangla sentence. It cannot change the verdict. If the API is down or over budget, a pre-written template sentence is shown instead, so the product keeps working without any LLM.

## Request flow

```mermaid
flowchart LR
    subgraph Intake
        A1[Android share sheet<br/>SMS → Share → Prohori PWA]
        A2[Paste in app]
        A3[Partner REST API<br/>MFS / MFI]
    end

    A1 & A2 & A3 --> N[1 · Banglish normaliser<br/>rule-based, CPU]
    N --> C[2 · Classifier<br/>char n-gram + linear model]
    N --> E[3 · Evidence engine<br/>domain age · typosquat · redirects<br/>PIN form · sender · BB rules]
    DB[(Postgres<br/>community memory)] --> E
    C --> V{4 · Verdict<br/>weighted evidence score}
    E --> V
    V -->|severity ≥ high| L[5 · Claude API<br/>one Bangla sentence<br/>cached per campaign]
    V -->|otherwise / API down| T[Template sentence]
    L & T --> R[Verdict card<br/>+ evidence + spoken Bangla]
    R -->|user reports| Q[Human review queue]
    Q --> DB
```

## Components

| # | Component | What it does | Why it is ours, not a wrapper |
|---|---|---|---|
| 1 | **Banglish normaliser** | Lower-cases; collapses repeated vowels (`taakaa → taka`); drops weak vowels; merges sound-alike pairs that Banglish writers swap freely (`sh~s`, `j~z`, `v~b`, `d~dh`, `q→k`, `ch~s`). Every spelling of a word lands on one key. | Hand-written rules. No training, no GPU. Removes the out-of-vocabulary problem behind the 88.5% figure in the deck. |
| 2 | **Classifier** | Character n-gram features over *normalised* text → linear model (logistic regression). Outputs scam type: PIN phishing, OTP theft, prize/lottery, advance fee, safe. | Trains in seconds on CPU from a public MIT-licensed SMS corpus plus team-written Banglish samples. Retrains nightly from reviewed reports. |
| 3 | **Evidence engine** | URL extraction; domain registration age (RDAP); redirect-chain length; edit distance to official MFS domains (typosquat); whether the landing page has a PIN/OTP form; sender type (official short code vs personal number); community report count; lookup in a table of published Bangladesh Bank / MFS rules. | Deterministic checks. Each one produces a human-readable evidence row, the same rows shown in the mockup. |
| 4 | **Verdict** | Weighted sum of classifier score and evidence rows → `scam` / `suspicious` / `safe` + severity 0–100. Weights live in a versioned config file. | Auditable: any verdict can be replayed from its stored evidence. |
| 5 | **Explainer** | Prompt = verdict + evidence rows (no free text from the user beyond the message). Output = one Bangla sentence, ≤ 25 words. Called only for high-severity verdicts; cached by campaign ID, so one call serves a whole scam wave. | The LLM never sees a decision it can change. Template fallback means zero hard dependency. |
| 6 | **Community memory** | Postgres tables for reports, campaigns and reviewed labels. Similar reports (same normalised key / domain) are clustered into campaigns; a reviewer confirms; confirmed campaigns raise severity for everyone. | Turns users into the sensor network. This is what drives the "median time to detect a new campaign" (SDG 16.4) metric. |

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Mobile client | Next.js **installable PWA** (this repo's mockup becomes the real app) | Appears in Android's share sheet through the Web Share Target API (`share_target` in the manifest): SMS → Share → Prohori opens `/scan` with the text filled in. Does not request `READ_SMS`, which Google Play restricts. Spoken Bangla uses the phone's own TTS (Web Speech API, `bn-BD`). |
| Partner dashboard | Same Next.js app, `/partner` route | One codebase for borrowers and institutions. |
| API | FastAPI (Python) | `POST /scan`, `POST /report`, `GET /campaigns`, partner endpoints with API keys. |
| Database | PostgreSQL | Reports, campaigns, audit trail, review queue. |
| ML | scikit-learn on CPU | No GPU anywhere. |
| LLM | Claude API (Anthropic) | Explanation only, disclosed in the README. |
| Hosting | Any single small VM or PaaS | One CPU instance is enough for the demo load. |

### Why a PWA, not a native (Flutter) app

- **One codebase.** The Round 1 mockup is already the client; the build window goes into the normaliser, classifier and evidence engine, not into rebuilding the UI in a second framework.
- **Same intake as a native app.** An installed PWA receives shared text through `share_target`, exactly as a native app receives a share intent. Neither needs `READ_SMS`.
- **Easy reach.** Field officers share one link; borrowers install from the browser with no Play Store account, and the app is about 1 MB instead of a 20 MB+ APK on low-storage phones.
- **Known limit.** Share-to-app needs Chrome on Android. On iPhone, users paste the message instead. Most MFS users in Bangladesh are on Android.

### Roadmap: native mobile app (v2, after the competition)

v1 is the PWA, because it is what a team of four can ship well in ten days. v2 is a **native Flutter app (Android first)** for the protections a web app cannot give:

| v2 feature | Why it needs a native app |
|---|---|
| **Automatic warning on incoming SMS**, without the user sharing anything | Reads the text of message *notifications* (Android `NotificationListenerService`) with the user's explicit opt-in, instead of the restricted `READ_SMS` permission. The user no longer has to suspect a message first. |
| **Voice-call scam warnings** (out of scope for v1) | Android's call-screening API can flag a call from a number reported in community memory while it is ringing. |
| **Offline checks** | The normaliser and the linear classifier are small enough to run on the phone, so a verdict still appears with no data connection. |
| **Play Store distribution through MFIs** | A listing that MFI field officers can install during weekly visits. |

The FastAPI backend, the verdict engine and the partner dashboard stay as they are: v2 is a new client for the same `POST /scan` API, so nothing built in v1 is thrown away.

## Privacy

- Only the text the user chooses to share is processed. The app never reads the inbox.
- Phone numbers in reports are hashed before storage. Raw message text is kept only for messages confirmed as scams, for retraining.
- The partner dashboard shows aggregates and evidence, not individual borrowers' messages.

## Cost per scan

Steps 1–4 are CPU-only string operations and a linear model, so their cost is close to zero. Step 5 is the only paid call. It runs only on high-severity verdicts and is cached per campaign, so the number of LLM calls grows with *campaigns*, not with *users*.
