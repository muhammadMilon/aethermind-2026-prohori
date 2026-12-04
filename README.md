# Prohori (প্রহরী) — Round 1 frontend mockup

**Team SUST_TokenKhor · Aethermind 2026 · Category 2.4: Microfinance and Financial Inclusion**
Mahmud Hassan Omi (lead) · Muhammad Milon · Ebratul Shahrier · Sagor Chandra Paul

| | |
|---|---|
| Live mockup | [aethermind.acllubricants.com](https://aethermind.acllubricants.com) |
| Pitch deck | [Google Drive](https://drive.google.com/file/d/1fEd_tvyK8rr_AquPg-QT9-cpqD_JgzxF/view?usp=drive_link) |
| Video pitch | [YouTube](https://youtu.be/jf8bNy8cFIE) |
| SDG targets | 8.10 · 10.2 · 16.4 ([how we measure them](docs/IMPACT_AND_MARKET.md)) |

## For judges: a 60-second tour

1. **Scan** (centre tab): pick the "লিংকে PIN" sample → *পরীক্ষা করুন*. See the verdict, the Bangla explanation, the evidence rows, and the spelling-normalisation panel with the rule behind each change.
2. Tap **"এই সিদ্ধান্ত কীভাবে নেওয়া হলো?"** → the planned pipeline, step by step, showing which parts are our code and which part is the LLM.
3. Home → **প্রতিষ্ঠান**: the MFI/NGO dashboard our paying customer sees: SDG-linked KPIs, rural upazila coverage, audit trail, and the licence maths.
4. **Report** a message, then open **Community**: the counter updates.
5. **Share-to-scan:** on an Android phone, open the mockup in Chrome → *Add to Home screen*. Prohori then appears in the share sheet, so you can long-press an SMS → *Share* → *Prohori*. To preview this on a desktop, open `/scan?text=apnar bKash account bondho hoye jabe, PIN din`: the box is filled in, as it would be after a share.

## Documents

| Document | Contents |
|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | System diagram, components, stack, privacy, cost per scan |
| [docs/BUILD_PLAN.md](docs/BUILD_PLAN.md) | Day-by-day plan for 11–20 Dec, owners, risks, Demo Day script |
| [docs/EVALUATION.md](docs/EVALUATION.md) | Leakage-free evaluation protocol and ablations, fixed before the build |
| [docs/IMPACT_AND_MARKET.md](docs/IMPACT_AND_MARKET.md) | SDG indicators, existing alternatives, who pays |

Prohori ("the sentinel") is a scam shield for mobile financial services in
Bangladesh. Scam SMS arrive in *Banglish* (Bengali typed in Roman script) and
impersonate MFS providers to steal PINs and OTPs. English-trained spam filters
miss them, and a flagged message that only says "Spam" doesn't help someone who
doesn't read English. Prohori returns a verdict, an evidence trail, and a short
spoken explanation in Bangla.

## What this repository is — and is not

**This is a static Round 1 frontend mockup.** In line with the hackathon rules
that ban functional backend logic, database schemas, API integrations and
AI/ML model implementations before 11 December:

- **No backend.** There are no API routes, no `app/api` directory and no server actions.
- **No database.** There is no ORM, no schema and nothing is persisted.
- **No external calls.** The app makes no `fetch()` or network requests at runtime.
  (Fonts are self-hosted by `next/font` at build time.)
- **No AI or ML code.** There is no model, no inference, no LLM client and no AI SDK.
  The "Listen" button plays a **pre-recorded human voice clip** (a static mp3 in
  [`public/audio/`](public/audio), recorded by a team member). No text-to-speech
  is called and no voice is generated; the button only plays a file, like
  showing an image.
- **All data is mocked.** Every message, verdict, evidence row and
  spelling-normalisation pair is hand-written in [`src/data/mock.ts`](src/data/mock.ts);
  the How-it-works and partner-dashboard copy and sample figures are in
  [`src/data/platform.ts`](src/data/platform.ts).
  The normalisation panel *displays* pre-computed `before → after` pairs; no code
  in this repo canonicalises text.
- **The Scan screen is a lookup, not a classifier.** [`src/lib/match.ts`](src/lib/match.ts)
  only checks whether the pasted text is exactly one of the sample messages and,
  if so, shows its pre-written result. Any other text gets one pre-written,
  cautious "suspicious" card. There is no keyword scoring or detection logic.
  The three "analysis" stages are timed animations.
- **`docs/` is documentation only.** It describes what will be built from
  11 December. It contains no code, schema or model.
- The web app manifest ([`src/app/manifest.ts`](src/app/manifest.ts)) is a static file
  that makes the mockup installable and declares a share target. Shared text is only
  read from the page URL to fill the Scan box; nothing is sent anywhere.
- All interactivity is React local state (`useState`). Reports and blocked links
  last only until the page is reloaded.

## Screens

| Route | Screen |
| --- | --- |
| `/` | Inbox: recent messages with verdict pills and a stat strip |
| `/scan` | Scan: paste a message or pick a sample, watch the staged check, get the verdict |
| `/message/[id]` | Verdict detail for an inbox message (pre-rendered at build time) |
| `/community` | Active scam campaigns and live report counts |
| `/how` | How it works: intake channels and the planned decision pipeline |
| `/partner` | MFI / NGO dashboard with sample data: KPIs, upazila coverage, audit trail, licence |

The verdict view has a banner, the Bangla explanation with a "Listen"
button that plays a pre-recorded voice clip, the evidence list, a collapsible spelling-normalisation panel, and
Report / Block-link actions. Reporting increases the community counter for the
rest of the session.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

Requires Node 18.18+ (Node 20+ recommended). No environment variables are needed.

## Deploy

Import the repository into Vercel. It deploys with no configuration and no
environment variables.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · lucide-react icons ·
Rubik, Inter and Noto Sans Bengali via `next/font`.

## Project structure

```
src/
  app/            routes: inbox, scan, message/[id], community
  components/     shell (frame, tab bar, header) and verdict/ components
  data/mock.ts    typed mock dataset: messages, verdicts, campaigns, UI copy
  data/platform.ts  copy and sample figures for /how and /partner
docs/             architecture, build plan, evaluation protocol, SDG & market
  lib/            Bangla-digit formatting and the mock keyword lookup
```

## Design note

Prohori has its own visual identity (deep teal, warm paper, amber). It
deliberately does not use the colours or logos of bKash, Nagad, Rocket or any
other provider. It is a third-party protection app, and looking like the
services it protects would be confusing and dishonest.

## Disclosure: AI assistance and outside tools (Rulebook §7.2)

**AI tools used:**

- **Claude Code (Anthropic)**: AI coding assistant. It helped write the
  frontend code, the sample (mock) data, the app icon and wordmark (written
  as SVG code), and helped draft the documents in `docs/`. The product
  concept, the scam examples, the research and the design direction come from
  the team, and the team reviewed everything.

No photos, video or audio in this repository were generated by AI. The voice
clips in `public/audio/` were recorded by a team member reading the
explanation text. The app
itself contains no AI and calls no AI service.

**Planned from the build window (11 Dec onward), disclosed in advance:** the
Claude API (Anthropic) will write the one-sentence Bangla explanation of a
verdict that our own code has already decided. See
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). This list will be updated as
tools are added.

**Open-source tools and libraries used:**

| Tool | Purpose | License |
| --- | --- | --- |
| [Next.js](https://nextjs.org) | React framework (App Router) | MIT |
| [React](https://react.dev) | UI library | MIT |
| [TypeScript](https://www.typescriptlang.org) | Type checking | Apache 2.0 |
| [Tailwind CSS](https://tailwindcss.com) | Styling | MIT |
| [Lucide](https://lucide.dev) (`lucide-react`) | Icons | ISC |
| [Rubik](https://fonts.google.com/specimen/Rubik), [Inter](https://fonts.google.com/specimen/Inter), [Noto Sans Bengali](https://fonts.google.com/noto/specimen/Noto+Sans+Bengali) | Fonts, self-hosted via `next/font` | SIL Open Font License |
| [FFmpeg](https://ffmpeg.org) | Converted the voice recordings to mp3 and trimmed silence (offline, not part of the app) | LGPL / GPL |

No outside APIs are used in this Round 1 mockup.

## License

[MIT](LICENSE)
