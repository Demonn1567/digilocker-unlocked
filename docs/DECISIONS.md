# Design decisions

Each entry: the decision, the alternatives we considered, and the evidence or principle behind it. **H** = hypothesis (assumptions.json), **N** = Nielsen heuristic (heuristics.json). Decisions marked *pending evidence* will be revisited when test data arrives.

**D-01 · Redesign DigiLocker, not a new app.** *Alternatives:* a food or shopping app redesign (what most of the class will pick). *Why:* every student in our class is a real user (APAAR drives, admissions, placement background checks), so recruiting 3–5 testers per round is easy, as the brief requires. The documents are high-stakes and the platform operates at national scale (SOURCES S1–S3).

**D-02 · Mobile-first, with a responsive desktop layout for portal uploads.** *Alternatives:* mobile-only; desktop-first. *Why:* documents are shown and shared from phones (H2, H5), but uploads to college, job and visa portals happen on laptops (H10). Desktop gets a wallet grid, a detail pane and drag-to-download.

**D-03 · Three goals, eight features.** Find & show, Get what's missing, Share with control, with 8 features plus the essentials (auth, settings, help, notifications). *Alternatives:* adding document scanning, expiry reminders and family accounts. *Why:* the brief's MVP rule (< 10 features); every feature traces to a hypothesis (traceability.json).

**D-04 · Provenance is structural, not a label.** Issued documents are coloured "stock" cards with a guilloché and a seal; uploads are dashed paper cards with no guilloché. *Alternatives:* a coloured "Verified" badge only. *Why:* H1, N4. A badge is easy to miss in a scroll; a different material is not. It also gives the brand its signature.

**D-05 · Aadhaar masked and optional fields off by default when sharing.** *Alternatives:* everything on, with a "hide" option. *Why:* H6, privacy by default; the safe path should be the fastest path. Masking means UIDAI's own last-4-digits format (S7).

**D-06 · Packs (bundles) for common multi-document requests.** *Alternatives:* multi-select only. *Why:* N7, flexibility and efficiency for the most common placement scenario (W1). A missing document inside a pack links straight into the Get flow, so W1 and W2 intersect deliberately.

**D-07 · Get a document as 4 short steps, not one long form.** *Alternatives:* a single form (Draft 1). *Why:* N5/N6, Handout 04 (one column, easy → hard, progress bar). The likely issuer is suggested with a reason; Class X year + 2 is offered as the probable Class XII year. *Pending evidence:* Draft 1 testing (C2).

**D-08 · The mismatch resolver ranks next steps.** "Confirm it's you" (OTP) comes first, correcting the board record second, updating Aadhaar third. *Alternatives:* "Contact the issuer" (Draft 1). *Why:* N9. **Execution risk:** this needs issuers to return structured match details (which fields matched) and a policy allowing holder confirmation of a name variant. Neither is confirmed to exist today, so the report flags it as a proposal requiring issuer API support.

**D-09 · Engineering: teach tailwind-merge our type scale.** Without it, `text-body` and `text-on-seal` were treated as conflicting colours and white button text vanished. Found in visual review, fixed in `lib/cn.ts`.

**D-10 · Expiring links + Access centre instead of PDF downloads as the primary share.** Download remains available but secondary. *Why:* H5, H7, N3: a sent PDF can never be taken back.

**D-11 · Record formats are illustrative.** Register-number lengths, field names and issuer lists in the prototype are plausible examples for testing comprehension, not verified specifications. A real build must take them from each issuer's API documentation.

**D-12 · No emblem, no official logo, no realistic ID replicas.** Original glyph and wordmark; abstract cards (no photo, no layout of a real Aadhaar, PAN, DL or marksheet); masked numbers; a disclaimer on the splash screen, landing page, report and deck. *Why:* legal restrictions on the State Emblem, and so that nothing we publish could be mistaken for the real service.

**D-13 · Bilingual from the first screen.** English + हिंदी with a typed dictionary (TypeScript fails the build if a Hindi string is missing). Search understands Hindi words ("दसवीं"). *Why:* H2, and the Paperwork Fresher persona.

**D-14 · Wireframes are deliberately rough.** Hand-drawn displacement filter, grayscale enforced with a filter, two fonts, markup hidden for tests. *Why:* Handouts 02/03; keeps testers commenting on structure, not polish.

**D-15 · Test mode built into the prototype.** *Alternatives:* stopwatch and paper notes only. *Why:* time-on-task, misclicks, first-click heatmaps, SEQ and SUS are captured identically for every participant, which makes the report's numbers reproducible from raw files.

**D-16 · Repository is private.** The course handouts are the instructor's material and research data can contain participants' words. Publishing the landing page publicly therefore needs either a public site-only repository or another host (see the README "Deploy" section).

**D-17 · TypeScript 6.0.3 rather than 7.0.2.** typescript-eslint supports only `<6.1`. Linting the team code-style rule matters more than the newest compiler.

**D-18 · Hosting: a separate public site repo.** The source repo stays private (it holds the instructor's handouts and, later, participants' words). `pnpm deploy` builds the prerendered landing page plus the prototype under `/app/` and pushes only those static files to the public repo `Demonn1567/digilocker-unlocked-site`, which GitHub Pages serves. CI (`.github/workflows/ci.yml`) checks tokens, types, lint and end-to-end tests on every push.

**D-19 · Performance work that kept the design intact.** Large decorative guilloché patterns are pre-rendered to SVG and used as CSS masks (still token-coloured); card patterns are drawn in idle time with a fade, cached, and sampled according to their size; the landing page is prerendered and hydrated; prototype routes are code-split, with the next flows prefetched in idle time. Result: landing 96–100 mobile, 100 desktop (docs/QA.md).

**D-20 · A real backend where it proves the design.** Supabase (Postgres + RLS + anonymous auth) makes W1/F6/F7 genuinely work across devices: links open on the recipient's phone, expire, count views live and can be taken back with the open page flipping to "revoked". It also stores beta sign-ups (M10) and test sessions (M6/M8b). Issuer fetches, Aadhaar OTP and real documents stay simulated: they need government APIs and would mean handling real ID data. See docs/SECURITY.md.

**D-21 · Presenter mode (`/app/live`).** For the seminar the audience becomes the recruiter: they scan, see exactly what was shared (masked), the projector count climbs, and "Take back" revokes every phone at once. It demonstrates the core privacy claim on real devices instead of asserting it.
