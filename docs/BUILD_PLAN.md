# Prohori — 10-Day Build Plan (11–20 December 2026)

> Rulebook §5.2 requires commits on at least 8 of the 10 build days, pushed by every member who writes code from their own GitHub account. This plan has every member committing **every day**, so the team still clears the bar if one or two days slip.

**Team SUST_TokenKhor.** Owners below are a working split; the team may rebalance it.

| Member | Primary area |
|---|---|
| Mahmud Hassan Omi (lead) | Verdict engine, integration, demo |
| Muhammad Milon | Banglish normaliser, classifier, evaluation script |
| Ebratul Shahrier | FastAPI, Postgres, evidence engine (link and sender checks) |
| Sagor Chandra Paul | PWA client (install, share target, offline shell), wiring the UI to the API |

## Day by day

| Day | Date | Goal | Done when |
|---|---|---|---|
| 1 | 11 Dec (from 12:00 PM) | Skeletons | FastAPI `/health`, Postgres schema migration, PWA service worker and install check, normaliser rule file v0, dataset download script. Everyone has committed. |
| 2 | 12 Dec | Normaliser v1 + data | Normaliser with unit tests on 200+ hand-written variant pairs; leakage-free train/test split (near-duplicate removal). |
| 3 | 13 Dec | Classifier v1 | Char n-gram + logistic regression trained; `eval/run_eval.py` prints accuracy with and without the normaliser. |
| 4 | 14 Dec | Evidence engine I | URL extraction, typosquat distance, sender-type check, Bangladesh Bank rules table. |
| 5 | 15 Dec | Evidence engine II | Domain age (RDAP), redirect chain, PIN/OTP form detection on landing page, with timeouts. |
| 6 | 16 Dec | Verdict + API | Weighted verdict, `POST /scan` returns verdict + evidence rows; the web UI calls the real API. |
| 7 | 17 Dec | Explanation + community | Claude explainer with campaign cache and template fallback; `POST /report`, campaign clustering, review queue. |
| 8 | 18 Dec | Mobile end to end | Installed PWA: SMS → Share → Prohori → real verdict on a real Android phone; listen button uses on-device Bangla TTS (Web Speech API), with a pre-recorded fallback if the phone has no Bangla voice. |
| 9 | 19 Dec | Partner dashboard + eval | Dashboard reads real aggregates; final evaluation numbers written into `docs/EVALUATION.md`. |
| 10 | 20 Dec (to 11:59 PM) | Hardening | Error handling, load test, demo script rehearsal, README final pass. |
| — | 21 Dec 10:00–12:30 | Onsite polish only | UI polish and setup. Code freeze at 2:00 PM. |

## Scope: must-have vs stretch

The plan above builds everything. This section says what we protect if time runs short. **Must-have** items are the product: without any one of them there is no working demo. **Stretch** items make it better, and each one already has a fallback, so dropping it never breaks the core flow.

### Must-have: the core flow works end to end

| # | Item | Owner | Done when |
|---|---|---|---|
| M1 | Banglish normaliser with unit tests | Milon | 200+ variant pairs pass; three spellings of one scam give the same key. |
| M2 | Classifier on normalised text | Milon | Trained on a leakage-free split; scam type returned for every message. |
| M3 | Evidence engine: URL extraction, typosquat distance, sender type, Bangladesh Bank rules table | Ebratul | Each check returns a readable evidence row. These need no network calls, so they cannot time out. |
| M4 | Verdict + `POST /scan` | Omi | Returns verdict, severity and evidence rows; verdicts can be replayed from stored evidence. |
| M5 | Bangla template explanation | Omi | One pre-written Bangla sentence per scam type, shown on every verdict. |
| M6 | Scan UI calling the real API, installable PWA with share-to-scan | Sagor | SMS → Share → Prohori → real verdict on a real Android phone. |
| M7 | `POST /report` stored in Postgres | Ebratul | A report is saved and the community counter reads it from the database. |
| M8 | `eval/run_eval.py` | Milon | Judges can rerun it; it prints accuracy with and without the normaliser. |

### Stretch: added only after the must-haves pass

Listed in the order we drop them, last to go first: if we are behind, we cut from the bottom of this table up.

| # | Item | Fallback if dropped |
|---|---|---|
| S1 | Claude-written Bangla explanation, cached per campaign | M5 template sentence (already designed in the mockup). |
| S2 | Domain age (RDAP) and redirect-chain checks | M3 offline checks still give evidence; the row reads "could not verify". |
| S3 | Spoken explanation through on-device Bangla TTS | The explanation stays on screen as text. |
| S4 | Campaign clustering and human review queue | Reports are still stored and counted (M7); campaigns are shown from seed data. |
| S5 | PIN/OTP form detection on the landing page | Typosquat and sender evidence carry the verdict. |
| S6 | Partner dashboard on real aggregates | The dashboard keeps its labelled sample data; the live demo stays on the user flow. |

### Checkpoint

Two checks, timed to the day-by-day plan:

- **End of Day 6 (16 Dec):** M1–M5 and M8 work. The engine and the evaluation are finished.
- **End of Day 8 (18 Dec):** M6 and M7 work. The full flow runs on a real phone.

If a check fails, all stretch work stops until the missing must-have is done, and the Demo Day script drops the steps that depend on the stretch items cut.

## Risks and fallbacks

| Risk | Fallback |
|---|---|
| RDAP / WHOIS lookups are slow or rate-limited | Cache results; time out after 2 s and mark the row "could not verify" (the verdict still works). |
| Claude API unavailable during the demo | Template explanations, already designed in the mockup. |
| Venue Wi-Fi unreliable | Run the API locally on a laptop; the phone connects over a hotspot. |
| Classifier underperforms on new spellings | The normaliser and the evidence engine carry the verdict; the classifier is one input among several. |

## Demo Day script (8 minutes)

1. Paste a live PIN-phishing message in three different Banglish spellings: same verdict each time (normaliser).
2. Open a fake link: domain age and typosquat evidence appear (evidence engine).
3. Listen to the Bangla explanation (explainer).
4. Report a new message from a second phone: it appears in Community and in the partner dashboard (community memory).
5. Run `eval/run_eval.py` live: show accuracy on unseen spellings with and without the normaliser.
