# Brief checklist — source of truth

Every requirement from Handout 00 (the grading contract), the four reference handouts and the official report format, mapped to the file in this repo that satisfies it. Status: ☐ not started · ◐ built, waiting on team data · ☑ done. Last updated 26 Nov 2026.

Verified against the PDFs in `docs/brief/` (kept locally, not committed) on 25 Nov 2026.

## Milestones

| # | Requirement (as worded in Handout 00) | Deliverable | Status |
|---|---|---|---|
| 0a | Describe your app in one paragraph — what it does and why | `deliverables/Written Answers/M0.md` §0a | ☑ |
| 0b | Explore the tools, pick one, make sure everyone is familiar with it | `deliverables/Written Answers/M0.md` §0b, `docs/STACK.md`, `deliverables/Draft 3/FIGMA_IMPORT.md` | ☑ |
| 0c | Read the "Elly" case study | `deliverables/Written Answers/M0.md` §0c | ◐ |
| 1 | Pick a primary persona; substantiate assumptions (why they face it, how they cope, how we solve it, platform, no added stress) | `deliverables/Written Answers/M1.md`, `research/synthesis/assumptions.json`, `research/synthesis/personas.json` | ☑ |
| 2 | Formulate questions that validate assumptions, avoid leading questions | `deliverables/Written Answers/M2.md`, `research/kit/interview-guide.md`, `research/kit/survey.md` | ☑ |
| 3 | Interview users, validate assumptions, summarise key findings | `deliverables/Written Answers/M3.md` (generated from `research/raw/interviews/`) | ◐ |
| 4 | ≤3 primary goals, <10 features, acquisition + execution answers | `deliverables/Written Answers/M4.md`, `research/synthesis/traceability.json` | ☑ |
| W | Describe 3 common workflows and why they beat alternatives | `deliverables/Written Answers/M4.md` §Workflows, `deliverables/Draft 1b/` | ☑ |
| H | Find flaws against usability heuristics, propose alternatives | `research/synthesis/heuristics.json` → report §05 | ☑ |
| 5a | First draft of wireframes → "Draft 1a" | `deliverables/Draft 1a/` (route `/wire/draft-1`) | ☑ |
| 5b | User flows on top of wireframes, separate copy → "Draft 1b" | `deliverables/Draft 1b/` (route `/wire/flows`) | ☑ |
| 6 | Wizard-of-Oz results from 3–5 users → "Draft 1 Testing" | `deliverables/Draft 1 Testing/` (route `/wire/test`, `research/raw/sessions/`) | ◐ |
| 7 | Revise wireframes + flows → "Draft 2a" / "Draft 2b", explain how results drove changes | `deliverables/Draft 2a/`, `deliverables/Draft 2b/`, `research/synthesis/changelog-draft2.json` | ☑ |
| 8a | Hi-fi prototype → single "Draft 3" folder (transitions are the flows) | `deliverables/Draft 3/`, `apps/prototype` | ☑ |
| 8b | Two more rounds → "Draft 3 Testing", "Draft 4", "Draft 4 Testing" | `deliverables/Draft 3 Testing/`, `deliverables/Draft 4/`, `deliverables/Draft 4 Testing/` | ◐ |
| 9 | Final prototype + demo (<5 min, .mp4, happy paths, problem intro) → "Final" | `deliverables/Final/` | ☑ |
| 10 | Public landing page with sign-up form, share URL | `apps/landing`, `deliverables/Written Answers/M10.md` · https://demonn1567.github.io/digilocker-unlocked-site/ | ◐ |
| 11 | Marketing campaign: channels, implementation, promo-video outline, why it works | `deliverables/Written Answers/M11.md` | ☑ |

## Final checklist (Handout 00, p.10)

| Item | Deliverable | Status |
|---|---|---|
| Written answers for six milestones (M1, M2, M3, M4, M10, M11) | `deliverables/Written Answers/` | ☐ |
| Summary of M5–9: which designs are wireframes / mockups / prototypes, testing recap, main flows per draft | `deliverables/Written Answers/M5-9_SUMMARY.md`, report §08–§11 | ☐ |
| ≥3 drafts, separate folders for design, flows, testing | `deliverables/Draft *` | ☐ |
| One final prototype | `deliverables/Final/PROTOTYPE.md` + live URL | ☐ |
| One demo video | `deliverables/Final/demo.mp4` | ☐ |
| Requirement traceability (each feature → a user problem) | `research/synthesis/traceability.json` → report §06 | ☐ |
| Only one member submits | team action — noted in `deliverables/SUBMISSION.md` | ☐ |

## Seminar presentation (Handout 00, p.2)

| Point | Slide(s) | Status |
|---|---|---|
| 1 Description of the product | deck | ☐ |
| 2 Why we should care | deck | ☐ |
| 3 What is good about it | deck | ☐ |
| 4 Limitations + how to overcome them | deck | ☐ |
| 5 How you'd implement it (logic flow, technologies) | deck | ☐ |
| 6 New apps / business models / ideas | deck | ☐ |

## Constraints from the handouts

| Rule | Source | Where enforced | Status |
|---|---|---|---|
| Final prototype includes onboarding, first-use and login flows | H00 p.8 | `apps/prototype` onboarding routes, e2e test | ☐ |
| MVP: ≤3 goals, <10 features, keep auth + settings | H00 p.5 | `research/synthesis/traceability.json` (8 features) | ☐ |
| Wireframes grayscale, ≤2 fonts, X-box images, ▷ video | H02 p.3 | `apps/prototype/src/wire/` | ☐ |
| Testing copy: one screen at a time, no links, no annotations | H00 p.6 | `/wire/test` | ☐ |
| WoZ: one user at a time, think-aloud, no prompting, follow-ups after | H00 p.7 | `research/kit/session-protocol.md` | ☐ |
| Sitemap first; red markup labels; mobile version mandatory | H03 p.2–3 | `/wire/sitemap`, wire kit | ☐ |
| 12-col grid (~1140–1200px), gutters 15–30px | H03 p.3, H04 p.3 | design tokens, desktop layouts | ☐ |
| Measurements ÷8 or ÷10 | H04 p.3 | tokens (4/8 pt) | ☐ |
| Hero above the fold (≈800–900px) | H04 p.3 | landing page | ☐ |
| Titles 40–60px, body 16–18px | H04 p.3 | desktop + landing type scale | ☐ |
| Forms: left-aligned, one column, easy→hard, progress bar for long forms | H04 p.4 | Get-a-document flow, landing form | ☐ |
| Modals: one CTA + visible close | H04 p.4 | desktop share modal, confirm sheets | ☐ |
| No lorem ipsum | H04 p.4 | QA grep | ☐ |
| Persona: 5 essentials, archetype nickname, built after interviews | H01 p.3 | `research/synthesis/personas.json` | ☐ |

## Report format (official sample, 10 sections)

Introduction · Pain points · Personas · Survey & user research · Heuristic evaluation · Sitemap · Wireframes · Mockups · Prototype · Usability testing. Our report keeps this order and adds Goals/features/business logic, Growth, Conclusion and Appendices. The sample's own "recommended reporting format" (participants, task scenarios, success rate, difficulties, feedback, changes) is implemented in §11.

| Section | Status |
|---|---|
| Report PDF `deliverables/Report/DigiLocker-Unlocked-Report.pdf` | ☐ |
| Deck PDF + PNGs `deliverables/Presentation/` | ☐ |

## Notes on ◐ items
- **0c Elly:** link pending from the instructor (DATA_NEEDED D-ELLY).
- **3 / 6 / 8b and the research-driven parts of 7:** all instruments, tooling and report sections are built; they fill with real numbers when the team runs interviews, the survey and test sessions and runs `pnpm build:docs`. Draft 2 changes are currently justified by the heuristic review and labelled as such.
- **10:** the page is live; the sign-up form needs a Formspree/Tally endpoint (DATA_NEEDED D-FORM) to store submissions.
- **Wireframes on paper:** the brief recommends paper; ours are digital low-fi with a hand-drawn filter, which Handout 02 explicitly allows ("building wireframes in Figma rather than on paper…").
