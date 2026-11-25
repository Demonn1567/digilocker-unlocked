# Data needed from the team

Everything below is real-world input only the team can provide. Until each item is done, the report, deck and written answers show a visible **⟦DATA NEEDED⟧** placeholder in its place. Nothing has been invented. After adding any data, run:

```bash
pnpm build:docs     # re-ingests research/raw, regenerates charts, written answers, report PDF and deck
```

Work through it in this order. Each step feeds the next.

## 1 · Interviews (Milestones 2–3) · ~2 days
| ID | What | How | Where it goes |
|---|---|---|---|
| D-INT-1 | 5–8 interviews with students matching the two personas | Follow `research/kit/interview-guide.md` exactly (consent first; codes I1…, never names) | `research/raw/interviews/I1.md`, `I2.md`, … (copy `_TEMPLATE.md`) |
| D-INT-2 | Recordings / consent notes | Keep on team devices only | `research/raw/private/` (git-ignored) |
| D-INT-3 | Persona validation | After interviews, edit `research/synthesis/personas.json`: set `status` to `validated`, adjust traits/goals/pain points to match evidence, replace each `quote` with a real interview line and its code (e.g. `"…" (I3)`) | `research/synthesis/personas.json` |
| D-INT-4 | Hypothesis verdicts | The script suggests verdicts from your tags; review them and set `status` + `evidence` in `assumptions.json` | `research/synthesis/assumptions.json` |

## 2 · Survey (Milestone 3) · run in parallel, ~3 days to collect ≥ 40
| ID | What | How | Where |
|---|---|---|---|
| D-SUR-1 | Google Form built from `research/kit/survey.md` | Collect emails **off**; share with the WhatsApp UTM link | — |
| D-SUR-2 | Responses export | Forms → Responses → Download CSV; rename columns to `Q1…Q15` as in `survey.schema.csv` | `research/raw/survey.csv` |

## 3 · Current-app screenshots (Before images, heuristics) · ~2 hours
| ID | What | How | Where |
|---|---|---|---|
| D-APP-1 | 20 redacted screenshots of the real DigiLocker app and website | `research/kit/current-app-audit.md`; blur all personal data | `research/current-app/01-launch.png` … |
| D-APP-2 | Device, OS, app version, date | One line each | `research/current-app/README.md` |
| D-APP-3 | Heuristic confirmation | For N1–N10 set `confirmed: true` and a 0–4 `severity` (use the team's consensus, not our proposed value) | `research/synthesis/heuristics.json` |

## 4 · Draft 1 Wizard-of-Oz testing (Milestone 6) · 1 day, 3–5 participants
| ID | What | How | Where |
|---|---|---|---|
| D-WOZ-1 | Sessions on Draft 1 wireframes | `/wire/test` (participant) + `/wire/remote` (wizard); `research/kit/session-protocol.md` | — |
| D-WOZ-2 | Observer notes per participant | Download from `/wire/remote` | `deliverables/Draft 1 Testing/notes/P1.md` … |
| D-WOZ-3 | Participant write-ups | Fill one `_PARTICIPANT_TEMPLATE.md` per person | `deliverables/Draft 1 Testing/P1.md` … |
| D-WOZ-4 | Draft 2 change justification | Replace each `finding` placeholder in `changelog-draft2.json` with what you observed (participant codes); remove changes testing didn't support | `research/synthesis/changelog-draft2.json` |

## 5 · Hi-fi prototype testing (Milestone 8b) · 2 rounds × 3–5 participants
| ID | What | How | Where |
|---|---|---|---|
| D-HIFI-1 | Draft 3 Testing sessions | `/test` → round *Draft 3 Testing* → export JSON per participant | `research/raw/sessions/Draft 3 Testing-P1.json` … |
| D-HIFI-2 | Draft 4 Testing sessions | Same, round *Draft 4 Testing* | `research/raw/sessions/Draft 4 Testing-P1.json` … |
| D-HIFI-3 | Observations + quotes | Observer sheet in the protocol | `deliverables/Draft 3 Testing/notes/`, `deliverables/Draft 4 Testing/notes/` |
| D-HIFI-4 | Draft 4 change list | What you changed after Draft 3 testing and why (to be applied in code with Claude/the team) | `deliverables/Draft 4/CHANGES.md` |
| D-BEN-1 | Current-app benchmark | `research/kit/benchmark-current-app.md`, counterbalanced | `research/raw/benchmark.csv` |

## 6 · Voiceover and admin · last
| ID | What | Where |
|---|---|---|
| D-VO-1 | Record narration over `deliverables/Final/demo.mp4` using `DEMO_SCRIPT.md` (or read it live while screen-recording) | `deliverables/Final/` |
| D-TEAM-1 | ✓ Team names + roll numbers added. Group CSBS2 added. Optional: instructor name (lines are hidden until set) | `apps/docs/src/content/team.json` |
| D-TEAM-2 | ✓ Submitter set to Krish Sharma (change if needed) | `deliverables/SUBMISSION.md` |
| D-ELLY | Each member ticks "read" for the Elly case study | `deliverables/Written Answers/M0.md` §0c |
| D-FORM | Formspree (or Tally) form endpoint for the landing-page sign-up | `apps/landing/.env` → `VITE_FORM_ENDPOINT=` (see `apps/landing/.env.example`) |
| D-SRC-1 | Primary source (PIB release or sansad.in answer) for "72.43 crore users / 5,437 document types" | `docs/SOURCES.md` S1, S2 → grade **P** |
| D-ACAD | Check the Academic hub explainer wording (APAAR / ABC) against the APAAR portal FAQ | `apps/prototype/src/i18n/en.ts` (`academic.*`) |
