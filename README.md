# DigiLocker, Unlocked

A usability redesign of DigiLocker, India's government document wallet. Lab project for **UCT701 · Usability Design of Software Applications**, Thapar Institute of Engineering & Technology.

> **Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker.** All people and documents in the prototype are fictional.

**Live:** landing page https://demonn1567.github.io/digilocker-unlocked-site/ · prototype https://demonn1567.github.io/digilocker-unlocked-site/app/

## Where everything is

| What | Path |
|---|---|
| Brief → deliverable map (source of truth) | `docs/brief/BRIEF_CHECKLIST.md` |
| What the team still needs to collect | `docs/DATA_NEEDED.md` |
| Report (A4 PDF + page PNGs) | `deliverables/Report/` |
| Seminar deck (1920×1080 PDF + slide PNGs + speaker notes) | `deliverables/Presentation/` |
| Written answers (M0–M4, M5–9 summary, M10, M11) | `deliverables/Written Answers/` |
| Drafts 1a, 1b, 1 Testing, 2a, 2b, 3, 3 Testing, 4, 4 Testing | `deliverables/Draft …/` |
| Final prototype + demo video | `deliverables/Final/` |
| Research kit (interview guide, survey, protocols, audit) | `research/kit/` |
| Raw research data (team adds) → synthesis (generated) | `research/raw/` → `research/synthesis/` |
| Decisions, sources, stack, QA | `docs/DECISIONS.md`, `docs/SOURCES.md`, `docs/STACK.md`, `docs/QA.md` |

## Commands

```bash
pnpm install
pnpm dev                 # prototype → http://localhost:5173 (hub; /m phone, /d desktop, /wire, /test, /system, /try)
pnpm dev:landing         # landing page → http://localhost:5174
pnpm build:docs          # after adding research data: re-ingest, regenerate answers, report PDF, deck PDF/PNGs
pnpm build:docs --full   # … also re-capture screens, wireframe exports and the demo video
pnpm test:e2e            # Playwright flows + accessibility
pnpm tokens:check        # WCAG contrast of every token pair
pnpm deploy              # build + publish landing and prototype to GitHub Pages
```

The landing page's sign-up form posts to the URL in `apps/landing/.env` (`VITE_FORM_ENDPOINT`, see `.env.example`).

## Apps
- `apps/prototype`: Vite + React 19 + TypeScript + Tailwind 4 + Radix/Vaul/Sonner/cmdk + Motion. Hi-fi prototype, wireframe kit, Wizard-of-Oz viewer, test mode, design system.
- `apps/landing`: landing page (prerendered, hydrated).
- `apps/docs`: report and deck as React pages, rendered to PDF with Playwright; charts from research data with Observable Plot.
- `packages/design-tokens`: OKLCH tokens, contrast check, generative guilloché.

Code style: no arrow functions (named functions everywhere), enforced by ESLint.
