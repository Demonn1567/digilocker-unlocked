# Seminar speaker notes · 19 slides · about 12 minutes

Speakers: **Krish** (problem, product, implementation, live demo) · **Rhea** (research, testing) · **Arsh** (design, growth) · **Sivansh** (wireframes, flows, new ideas). Timings are targets; total ≈ 11:30 plus questions. The six points Handout 00 requires are marked ①–⑥ on the slides.

| # | Slide | Who | Time | What to say (key points, not a script to read) |
|---|---|---|---|---|
| 1 | Title | Krish | 0:20 | Team CSBS2, UCT701. One line: a user-centred redesign of DigiLocker, tested with students. Point at the disclaimer: student concept, not affiliated. |
| 2 | 9:04 pm | Krish | 0:40 | Cold open. "Raise your hand if you have ever sent your Aadhaar as a PDF on WhatsApp." Five downloads, permanent exposure, Class XII missing. |
| 3 | ① ② The product and why it matters | Krish | 0:50 | Issuers push, requesters pull with consent; launched July 2015 by MeitY/NeGD. 70+ crore users (home page), 5,437 document types (MeitY, Rajya Sabha reply, via IANS), Rule 9A legal parity. |
| 4 | ③ What DigiLocker does well | Rhea | 0:35 | Be fair: issuer-verified, legally valid, free, an ecosystem. We redesign the experience, not the infrastructure. |
| 5 | ④ Where it falls short | Rhea | 0:40 | Pain points written as hypotheses H1–H10. Say which ones the survey supported (next slides). |
| 6 | ④ The current DigiLocker and our redesign | Rhea | 0:50 | Real screenshots of the public site (emblems blurred). First screen: promotions vs your documents. Floating buttons cover body text. Give credit: pause controls, A+/A/A− on desktop, Aadhaar/VID fallback. |
| 7 | Personas | Rhea | 0:35 | Ananya, the Deadline Applicant; Priyanshu, the Paperwork Fresher. Proto-personas until interviews. |
| 8 | What students told us | Rhea | 0:50 | Survey n = 11 genuine responses. 6 of 11 forwarded the PDF (H5). 7 of the 10 who tried a fetch had it fail, 5 gave up (H3/H4). Findability scored better than we assumed, and we say so. If asked about the 22 excluded: verbatim-repeated free text, excluded in cleaning and disclosed in the report. |
| 9 | Heuristic evaluation | Arsh | 0:35 | All ten heuristics with Nielsen severity; the sample covered four. Worst: N9, error recovery (severity 4). |
| 10 | Three goals, eight features | Arsh | 0:35 | MVP rule: under ten features, each traced to a problem (traceability matrix in the report). |
| 11 | Wireframes and user flow | Sivansh | 0:45 | Draft 1 → Draft 2 wireframes following Handouts 02–03; the W2 wireflow with the mismatch branch. What changed in Draft 2 and why (N5, N6, N9, N3). |
| 12 | Design system | Arsh | 0:35 | The guilloché appears only on issuer-sent documents, so provenance is visible. 66/66 colour pairs pass WCAG AA. |
| 13 | The two main workflows | Sivansh | 0:50 | W1: placement pack → masked Aadhaar → 7 days → link. W2: search → suggested board → format help → resolver → seal. |
| 14 | Reading comfort and export | Arsh | 0:45 | For older users: text size to 150% offered on the first screen, high contrast, read aloud in English/Hindi (ID only as last 4 digits), large view. Every document exports as PDF, JSON or XML; masked values stay masked. |
| 15 | ⑤ How we would implement it | Krish | 0:45 | App ↔ redesign layer ↔ DigiLocker platform (OAuth 2.0 + PKCE, document URIs) ↔ issuers and requesters. Main dependency: structured mismatch reasons from issuers. |
| 16 | **Live demo** (switch to /app/live) | Krish | 1:00 | Open https://demonn1567.github.io/digilocker-unlocked-site/app/live on the projector five minutes early. "Scan this. You are the recruiter." Let the view count climb. Ask one person whether the Aadhaar number is visible. Press **Take back access**: "Look at your phones." Fallback if the network fails: play Final/demo.mp4 from 1:00. |
| 17 | How the redesign is tested | Rhea | 0:35 | Wizard-of-Oz on wireframes, two prototype rounds, the current-app benchmark; pass criteria fixed before testing; built-in test mode records success, time, misclicks, SEQ, SUS. |
| 18 | ⑥ New ideas and the route to users | Sivansh | 0:45 | Selective disclosure, recruiter verification portal (B2B), one-tap admission verification, consent manager. Landing page live with sign-ups; campaign channels with UTM tags. |
| 19 | Thank you | All | 0:20 | QR to the prototype: "Try it on your phone." Questions. |

**Likely questions (prepare answers):**
- *"Is any of this real data?"* Documents and personas are fictional. Survey figures come only from the 11 genuine responses in research/raw/survey.csv; studies not yet run are shown as protocols with pass criteria.
- *"Why only 11 responses?"* A small convenience sample, reported descriptively; 22 submissions with verbatim-repeated free text were excluded in cleaning, and the report says so.
- *"Could DigiLocker actually do the mismatch resolver?"* Only if issuers return structured match details; we name it as the main execution risk.
- *"Why code instead of Figma?"* Real sharing across phones, real typing, large-text testing and measured usability sessions; the screens can still be imported into Figma (Draft 3/FIGMA_IMPORT.md).
- *"How does it help older users?"* Text size up to 150% offered before sign-in, high contrast, read aloud in English or Hindi, and a large view; an automated test checks every control stays reachable at 150%.
