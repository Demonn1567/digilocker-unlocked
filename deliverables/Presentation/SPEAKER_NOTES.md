# Seminar speaker notes · 22 slides · ~13 minutes

Speakers: **Krish** (problem, product, implementation) · **Rhea** (research, testing) · **Arsh** (design, growth) · **Sivansh** (flows, new ideas). Timings are targets; total ≈ 12:00 + questions. The deck covers the six points Handout 00 requires (marked ①–⑥).

| # | Slide | Who | Time | What to say (key points, not a script to read) |
|---|---|---|---|---|
| 1 | Title | Krish | 0:20 | Team, course, one line: "a usability redesign of India's document wallet". Point at the disclaimer: student concept, not affiliated. |
| 2 | 9:04 pm | Krish | 0:45 | Cold open. Let the time sit for a beat. "Raise your hand if you've ever sent your Aadhaar as a PDF on WhatsApp." Then the pain: five downloads, permanent exposure, Class XII missing. |
| 3 | ① DigiLocker: India's document wallet | Krish | 0:40 | Issuers push, requesters pull with consent; launched 1 Jul 2015 by MeitY/NeGD. Cards are our abstraction, not real ID layouts. |
| 4 | ② Why we should care | Krish | 0:40 | 70+ crore users (home page), 5,437 document types (MeitY in Rajya Sabha, Jul 2026), Rule 9A legal parity. "Every student in this room has been pushed through it." |
| 5 | ③ What's good | Rhea | 0:40 | Be fair: issuer-verified, legally valid, free, an ecosystem. We're fixing usability, not the idea. |
| 6 | ④ Limitations | Rhea | 0:50 | Six pain points as hypotheses. Say honestly which are validated by our research so far (badge on each card). |
| 7 | Personas | Rhea | 0:40 | Deadline Applicant vs Paperwork Fresher. Proto-personas, refined after interviews. |
| 8 | Research | Rhea | 0:40 | Interviews (non-leading, story-based), survey (≥ 40), 10 heuristics. Show the chart if data is in. |
| 9 | All ten heuristics | Arsh | 0:40 | The sample did four; we did ten with Nielsen severity. Biggest: N9 errors (severity 4). |
| 10 | Three goals, eight features | Arsh | 0:40 | MVP discipline: < 10 features, each traced to a problem (traceability matrix in the report). |
| 11 | Calm Authority | Arsh | 0:40 | The guilloché appears only on issuer-sent documents, so trust is visible. 66/66 colour pairs pass AA. |
| 12 | Before → After · find | Arsh | 0:30 | Issued vs uploaded made structural. |
| 13 | Before → After · get | Sivansh | 0:30 | "Record not found" → what happened, why, what to do. |
| 14 | W1 flow | Sivansh | 0:40 | Five screens: pack → masked → 7 days → link. Same effort as a PDF, far less risk. |
| 15 | W2 flow | Sivansh | 0:40 | Everyday search → suggested board → format help → resolver → seal. |
| 16 | Before → After · control | Sivansh | 0:30 | Access centre: views, expiry, take back + undo. |
| 17 | ⑤ How we'd implement it | Krish | 0:50 | Walk the diagram: app ↔ redesign layer ↔ DigiLocker platform (OAuth 2.0 + PKCE, URIs) ↔ issuers / requesters. Name the dependency: structured mismatch reasons from issuers. |
| 18 | **Live demo** (switch to /app/live) | Krish | 1:00 | Open https://demonn1567.github.io/digilocker-unlocked-site/app/live on the projector (open it 5 min before so the QR is ready; test the Wi-Fi). "Scan this. You're the recruiter." Wait for the count to climb (read it out). Ask one person to read what they see: "Is my Aadhaar number visible?" Then press **Take back access**: "Look at your phones." Switch back to the deck. Fallback if the network fails: show slide 18's screenshots. |
| 19 | Testing | Rhea | 0:40 | Wizard-of-Oz → two prototype rounds → current-app benchmark; our test mode measures success, time, misclicks, SEQ, SUS. Quote real numbers only. |
| 20 | Growth | Arsh | 0:30 | Landing page live (URL), "first 500" deal, six channels with UTMs. |
| 21 | ⑥ New ideas | Sivansh | 0:45 | Selective disclosure ("over 18" without DOB), recruiter verify portal (B2B), one-tap admission verification, consent manager. |
| 22 | Close | All | 0:20 | Tagline, QR to the prototype: "Try it on your phone now." Questions. |

**Likely questions (prepare answers):**
- *"Is any of this real data?"* All documents are fictional; research numbers come only from our raw files, and unfinished evidence is labelled.
- *"Could DigiLocker actually do the mismatch resolver?"* Only if issuers return structured match details; we flag it as the main execution risk.
- *"Why not just an app for students?"* Students are the test population; the problems (provenance, fetch failures, over-sharing) are universal.
- *"Why code instead of Figma?"* Real states, testing on real phones, measured tests; the screens import into Figma (Draft 3/FIGMA_IMPORT.md).
