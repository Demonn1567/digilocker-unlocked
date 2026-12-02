import type { ReactNode } from "react";
import { B, Chapter, H2, H3, M, Note, P, QA, Tbl, Ul } from "./kit";

const LIVE = "https://demonn1567.github.io/digilocker-unlocked-site";

export function PartGrowth() {
  return (
    <Chapter num="10" kicker="Milestones 10 & 11" title="Growth: landing page and marketing campaign">
      <H2>M10: the landing page</H2>
      <P>
        Live at <M>{LIVE}/</M>. The brief asks for four things: explain the app and build interest, a sign-up form, a deal for early users, and public access. Ours has seven sections: <B>hero</B> above the fold (“Your documents, finally effortless.” plus a live phone demo built from the real app components, cycling Find → Get → Share) → <B>problem</B> (three sourced stats, three pains) → <B>Find / Get / Share</B> → <B>privacy by design</B> → <B>built with students</B> → <B>FAQ</B> → <B>sign-up</B>.
      </P>
      <Tbl
        head={["Requirement", "How we met it"]}
        rows={[
          ["Form to capture visitors", "Name, email, college, year + optional ‘What frustrates you about DigiLocker?’. One column, left-aligned, easy → hard; honeypot spam trap; inline plain-language errors; loading/success/error states"],
          ["Deal for first users", "First 500 sign-ups get early beta access and a ‘Founding Tester #N’ badge, shown instantly"],
          ["Real storage", "Supabase join_beta() function; duplicate email returns the same number; live public count"],
          ["Privacy", "Never asks for Aadhaar, OTPs, credentials or ID numbers, and says so beside the button"],
          ["Tracking", "UTM parameters saved with each sign-up, so we know which channel worked"],
          ["Quality", "Lighthouse 96–100 / 100 / 100 / 100; axe 0 serious"],
        ]}
        widths={["40mm", "138mm"]}
        small
      />
      <H2>M11: the marketing campaign</H2>
      <Tbl
        head={["#", "Channel", "Idea", "Why it works"]}
        rows={[
          ["1", "Placement cell + APAAR drives", "2-minute slot: ‘Getting your documents ready for background checks’ + QR", "Students are dealing with DigiLocker at exactly that moment"],
          ["2", "QR standees (admin block, mess, library)", "‘Recruiter wants your documents by tonight? Scan.’", "High footfall; per-location UTM shows which spot works"],
          ["3", "Instagram Reels / YouTube Shorts", "‘DigiLocker in 10 seconds’: 4 clips (find दसवीं, masked share, mismatch fix, APAAR copy)", "Where students already spend time; problem-first hooks"],
          ["4", "WhatsApp class & hostel groups", "One image: ‘4 things DigiLocker could do better’", "Forwarding is default behaviour"],
          ["5", "LinkedIn case-study posts", "Each member posts problem → research → redesign", "Reaches recruiters (the other side of sharing); builds portfolios"],
          ["6", "Fest stall: ‘Beat the clock’", "Same task on current app vs ours; fastest wins", "Turns testing into a game; collects benchmark data with consent"],
        ]}
        widths={["7mm", "40mm", "70mm", "61mm"]}
        small
      />
      <P>
        Also in M11: a <B>30-second promo shot list</B> (9:04 pm recruiter email → five PDFs and a full Aadhaar on WhatsApp → “There's a calmer way” → pack, masked, 7 days → mismatch fixed → take back → QR end card), a <B>two-week posting calendar</B>, a <B>UTM scheme</B> per channel, and <B>KPIs as targets, not results</B>.
      </P>
      <H2>Seminar point ⑥: new apps and business models</H2>
      <Ul
        items={[
          <>
            <B>Selective disclosure:</B> prove “over 18” or “passed Class XII” without revealing the DOB or marks (verifiable credentials / zero-knowledge style).
          </>,
          <>
            <B>Recruiter verify portal (B2B):</B> background-verification firms pay per verified link check instead of manual document verification.
          </>,
          <>
            <B>One-tap admission verification:</B> colleges receive the admission pack as a live link; no photocopies or verification queues.
          </>,
          <>
            <B>Consent manager:</B> the Access centre extended to every app that holds your data (DPDP's consent-manager concept).
          </>,
        ]}
      />
    </Chapter>
  );
}

export function PartHonesty() {
  return (
    <Chapter num="11" kicker="Status" title="Research status, and why we never faked data" intro="The most likely hard question is “Where is your user data?”. Answer it confidently and honestly.">
      <H2>What is complete vs what the team still runs</H2>
      <Tbl
        head={["Item", "Status", "What remains"]}
        rows={[
          ["Hypotheses, proto-personas, heuristics, goals, features", "Complete", "Update personas after interviews"],
          ["Interview guide, survey, protocol, consent, audit kit", "Complete", "None"],
          ["Survey (Google Form)", "Done: n = 11 genuine responses", "33 received; 22 excluded in cleaning (verbatim-repeated free text). More responses can be added any time"],
          ["Interviews (5–8)", "Team to run", "Notes → research/raw/interviews"],
          ["Current-app screenshots for heuristics", "Team to capture", "Confirm each issue + severity on the live app"],
          ["Wizard-of-Oz Draft 1 (3–5 users)", "Tooling complete", "Run sessions on /wire/test"],
          ["Hi-fi rounds Draft 3 + Draft 4 (3–5 each)", "Tooling complete, cloud upload live", "Run sessions on /test"],
          ["Demo voiceover", "Script + captions ready", "Record narration"],
        ]}
        widths={["66mm", "42mm", "70mm"]}
        small
      />
      <P>
        Then one command, <M>pnpm build:docs</M>, regenerates every chart, verdict and table in the report and deck from the real data. That is how the survey charts were produced: from the exported CSV, never from typed-in numbers.
      </P>
      <Note title="How to say it in the viva" tone="seal">
        “Every research instrument, the analysis pipeline and the testing tools are built and verified with a labelled dry run. We deliberately did not invent any participant data. Where results will go, the report shows a visible placeholder registered in our DATA_NEEDED file. Usability research is only valuable if it's honest, and a fabricated SUS score would make the whole project meaningless.”
      </Note>
      <H2>Sources and their reliability</H2>
      <Tbl
        head={["Claim", "Source", "Grade"]}
        rows={[
          ["‘70+ crore’ users", "DigiLocker home page (Nov 2026)", "Primary"],
          ["72.43 crore users; 5,437 document types (as on 31 Jul 2026)", "MeitY reply in Rajya Sabha, Aug 2026, as reported by IANS", "Secondary (primary copy pending)"],
          ["Rule 9A: at par with originals", "G.S.R. 111(E), 8 Feb 2017 amendment to the 2016 Digital Locker Rules", "Primary"],
          ["DPDP Rules notified", "14 Nov 2025 notification", "Primary"],
          ["Rule we follow", "On public material use the primary figure (70+ crore); attribute secondary ones (‘as reported by IANS’)", "—"],
        ]}
        widths={["66mm", "82mm", "30mm"]}
        small
      />
    </Chapter>
  );
}

export function PartRunSheet() {
  return (
    <Chapter num="12" kicker="Tomorrow" title="Presentation run-sheet and live demo" intro="19 slides, about 12 minutes, four speakers. The six seminar points are marked ①–⑥ on the slides.">
      <Tbl
        head={["#", "Slide", "Who", "Key line"]}
        rows={[
          ["1", "Title", "Krish", "A user-centred redesign of DigiLocker, tested with students. Student concept, not affiliated."],
          ["2", "9:04 pm", "Krish", "“Raise your hand if you've ever sent your Aadhaar as a PDF on WhatsApp.”"],
          ["3", "①② Product and why it matters", "Krish", "Issuers push, requesters pull with consent; 70+ crore users, 5,437 document types, Rule 9A."],
          ["4", "③ What it does well", "Rhea", "Verified, legal, free, an ecosystem. We fix usability, not the idea."],
          ["5", "④ Where it falls short", "Rhea", "Pain points as hypotheses H1–H10."],
          ["6", "④ Current site vs redesign", "Rhea", "Real screenshots: promotions vs your documents; floating buttons over text. Give credit too."],
          ["7", "Personas", "Rhea", "Deadline Applicant vs Paperwork Fresher (proto)."],
          ["8", "What students told us", "Rhea", "n = 11: 6 forwarded the PDF; 7 of 10 fetches failed, 5 gave up."],
          ["9", "Heuristic evaluation", "Arsh", "All ten, with severity. Worst: N9 (4)."],
          ["10", "3 goals, 8 features", "Arsh", "MVP discipline; every feature traced to a problem."],
          ["11", "Wireframes and user flow", "Sivansh", "Draft 1 → Draft 2 wireframes; W2 wireflow with the mismatch branch."],
          ["12", "Design system", "Arsh", "Guilloché only on issued documents. 66/66 AA."],
          ["13", "Two main workflows", "Sivansh", "W1 pack → masked → 7 days → link; W2 search → board → hints → resolver → seal."],
          ["14", "Reading comfort and export", "Arsh", "Text size to 150%, high contrast, read aloud, large view; PDF/JSON/XML export."],
          ["15", "⑤ Implementation", "Krish", "OAuth 2.0 + PKCE, document URIs; risk: structured mismatch reasons."],
          ["16", "LIVE DEMO (/app/live)", "Krish", "“Scan this. You're the recruiter.” Count climbs → Take back → every phone flips."],
          ["17", "How it is tested", "Rhea", "WoZ → two prototype rounds → benchmark; pass criteria fixed in advance."],
          ["18", "⑥ New ideas and growth", "Sivansh", "Selective disclosure, recruiter portal, one-tap admission, consent manager; landing page and channels."],
          ["19", "Thank you", "All", "“Try it on your phone now.” Questions."],
        ]}
        widths={["11mm", "40mm", "22mm", "105mm"]}
        small
      />
      <H2>Live demo checklist</H2>
      <Ul
        ordered
        items={[
          <>
            Tonight: open <M>{LIVE}/app/</M> and <M>/app/live</M> on the presenting laptop once, so it's cached. Charge phones.
          </>,
          "5 minutes before: open /app/live in a second tab; check Wi-Fi; check the QR is big on the projector; zoom to 100%.",
          "At slide 16: switch tab. “Scan this. You're the recruiter.” Wait for the view count to climb (it refreshes every 1.5 s).",
          "Ask one person to read aloud what they see: Aadhaar masked, ‘Hidden by the sender’.",
          "Press Take back. Within a few seconds every phone shows ‘Access taken back’. Pause and let the room react.",
          "Optional: ‘Share it again’ to show undo; ‘New link’ for a fresh code.",
          "Back to slides.",
        ]}
      />
      <Note title="Backup plan (if Wi-Fi fails)" tone="warn">
        Play <b>deliverables/Final/demo.mp4</b> (2:45). The chapter at ~1:00 shows the recipient view and take back. Or show the static slides 14–16. Never debug live; say “Here's the recorded run” and move on.
      </Note>
      <H2>If the teacher asks you to show something specific</H2>
      <Tbl
        head={["Ask", "Go to"]}
        rows={[
          ["Onboarding / login", `${LIVE}/app/m (splash) → welcome → sign in (any 10-digit number) → OTP (any 6 digits; 000000 shows the error) → PIN`],
          ["Wireframes / drafts", "/app/wire/draft-1, /app/wire/draft-2, flows at /app/wire/flows/1 and /2"],
          ["Sitemap", "/app/wire/sitemap"],
          ["Wizard-of-Oz tool", "/app/wire/test (participant) + /app/wire/remote (wizard)"],
          ["Usability test mode", "/app/test (setup) → results /app/test/results"],
          ["Design system", "/app/system"],
          ["Desktop version", "/app/d"],
          ["Hindi / dark mode", "Settings → Language / Appearance"],
          ["Mismatch resolver", "Get → Class XII → KSEAB → year 2023, register 604417"],
          ["Code / report", "Private GitHub repo; Report PDF; Deck PDF"],
        ]}
        widths={["44mm", "134mm"]}
        small
      />
      <H2>Who answers what</H2>
      <Tbl
        head={["Member", "Role", "Owns questions on"]}
        rows={[
          ["Krish Sharma (102318025)", "A: lead, product, implementation, submitter", "Problem, product, tech stack, backend, live demo"],
          ["Rhea Singhal (102318040)", "B: research and testing", "Personas, interviews, survey, heuristics, WoZ, SUS/SEQ"],
          ["Arsh Chatrath (102318063)", "C: design and growth", "Design system, visuals, landing page, campaign"],
          ["Sivansh Satpathy (102318066)", "D: flows and ideas", "Workflows, wireframes, drafts, new business ideas"],
        ]}
        widths={["48mm", "62mm", "68mm"]}
        small
      />
      <P>Every member should still be able to answer the first 20 questions in Part 13.</P>
    </Chapter>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <H3>{title}</H3>
      {children}
    </>
  );
}

export function PartViva() {
  return (
    <Chapter num="13" kicker="Practise these" title="Viva question bank, with model answers" intro="Grouped by topic. Answers are short enough to say aloud; expand with details from the earlier parts if asked to go deeper.">
      <Group title="A · The project and the problem">
        <QA q="Explain your project in one minute.">See the 30-second pitch in Part 0, then add: three goals (find, get, share with control), eight features, a user-centred process with drafts and testing, and a real backend for sharing.</QA>
        <QA q="Why DigiLocker?">Everyone in the room uses it, the stakes are high (identity and marksheets under deadlines), nobody else redesigns government apps, and our test users are our classmates, so the 3–5 users per round the brief demands are easy to find.</QA>
        <QA q="Who is your primary user and why?">College students: the heaviest users under the most pressure (APAAR drives, admissions, placement background checks). Primary persona: Ananya, ‘The Deadline Applicant’. The problems (provenance, failed fetches, over-sharing) are universal, so the design generalises.</QA>
        <QA q="What's wrong with the current DigiLocker?">Issued and uploaded documents look alike; finding takes too long and uses jargon; fetching means guessing the issuer and formats; ‘record not found’ is a dead end; sharing means forwarding full PDFs, including full Aadhaar; you can't see or revoke who has access; APAAR/ABC/NAD are confusing.</QA>
        <QA q="What's good about DigiLocker?">Issuer-verified documents (hard to forge), legal parity with originals under Rule 9A, free and national, partner ecosystem and APAAR integration. We redesign the experience, not the infrastructure.</QA>
        <QA q="What's the difference between an issued and an uploaded document?">Issued comes directly from the issuer's system, is identified by a URI, and is legally at par with the original (Rule 9A). Uploaded is the user's own scan; nobody verified it. Our UI makes this structural: a security card with guilloché and a seal vs a dashed paper card.</QA>
        <QA q="What are APAAR, ABC and NAD?">APAAR is the 12-digit lifelong student ID (‘One Nation One Student ID’, NEP 2020). ABC, the Academic Bank of Credits, stores credits earned and is linked to APAAR. NAD, the National Academic Depository, stores degrees and marksheets digitally, delivered via DigiLocker.</QA>
        <QA q="Why does every screen say ‘not affiliated with MeitY, NeGD or DigiLocker’?">Honesty and law: this is a student concept, so nobody should mistake it for the official app. We also never use the State Emblem or the official logo (State Emblem Act 2005), and the ID cards are abstract, never realistic replicas.</QA>
        <QA q="What is your business model?">DigiLocker is a public good, so value is mostly saved cost: fewer helpdesk tickets and failed fetches, less fraud from forwarded PDFs. Revenue options: requester fees for verified-link checks (as DigiLocker's partner programme already charges) and a recruiter verification portal (B2B).</QA>
        <QA q="What are your sources for the numbers?">‘70+ crore’ is from DigiLocker's home page (primary). 72.43 crore users and 5,437 document types come from MeitY's reply in the Rajya Sabha (Aug 2026), as reported by IANS (secondary; we label it). Rule 9A is from the official 2017 gazette amendment.</QA>
      </Group>
      <Group title="B · Research and UCD method">
        <QA q="What is user-centred design?">An iterative process (ISO 9241-210): understand users and context → specify requirements → design → evaluate with users → repeat. Our milestones map one-to-one onto it.</QA>
        <QA q="What is usability?">ISO 9241-11: effectiveness, efficiency and satisfaction for specified users and goals. We measure them as task success; time and misclicks; and SEQ and SUS.</QA>
        <QA q="What's a persona? What are the five essentials?">A research-based archetype of a user group. The five essentials: name/age/photo, a quote, bio, personality and traits, goals and pain points. We add an archetype nickname.</QA>
        <QA q="Your personas say ‘proto’. Why?">Handout 01 says personas must be built after interviews. Before interviews they are assumption-based proto-personas (Gothelf's term). We update them, and the quote must come from a real interview.</QA>
        <QA q="What is a leading question? Give an example.">A question that suggests its answer. ‘Isn't it confusing that issued and uploaded look the same?’ leads; ‘Show me a document you'd hand to a college office. How do you know it's the right copy?’ doesn't. We ask about past behaviour, not hypotheticals.</QA>
        <QA q="Why both interviews and a survey?">Interviews give depth (why), surveys give breadth (how many). Mixed methods let us validate hypotheses qualitatively and size them quantitatively.</QA>
        <QA q="How do you analyse interviews?">Code notes against hypotheses, then affinity mapping (cluster into themes). Our script counts supporting vs contradicting evidence per hypothesis and gives a verdict: supported, contradicted or unclear.</QA>
        <QA q="What if research contradicts a hypothesis?">The feature built on it is reduced, changed or cut. That's why the traceability matrix links each feature to a hypothesis.</QA>
        <QA q="Name Nielsen's 10 heuristics.">Visibility of system status; match with the real world; user control and freedom; consistency and standards; error prevention; recognition rather than recall; flexibility and efficiency; aesthetic and minimalist design; help users recognise, diagnose and recover from errors; help and documentation.</QA>
        <QA q="What's the severity scale?">Nielsen 0–4: not a problem, cosmetic, minor, major, catastrophe. It is based on frequency, impact and persistence. Our worst is N9 (‘record not found’ with no explanation), proposed severity 4.</QA>
        <QA q="What is a sitemap, and why make it first?">A tree of every screen and how they nest. Handout 03 says start with it, because structure (what exists, where) must be right before drawing screens. Ours has the 4 tabs, the flows under each, and the essentials.</QA>
        <QA q="What is a wireflow?">Wireframes connected like a flow chart, with arrows labelled by the user's action (NN/g's term). It's what the brief means by ‘user flows’; our Draft 1b and 2b are wireflows.</QA>
        <QA q="Difference between user research and usability testing?">Research (interviews, surveys) studies people and their problems before design: <i>what should we build?</i> Usability testing watches people use a design: <i>does what we built work?</i> We do both.</QA>
        <QA q="Why only 3–5 users per test?">Nielsen and Landauer: problems found = 1 − (1 − 0.31)ⁿ, so 5 users find about 85%. Several small rounds with fixes in between beat one big round.</QA>
        <QA q="What is Wizard-of-Oz testing?">A human ‘wizard’ simulates the system: the participant sees one wireframe, says or taps what they'd do, and the wizard shows the next screen. It tests flows before anything is built. Rules: one user at a time, think-aloud, no prompting, follow-ups after.</QA>
        <QA q="What is think-aloud?">Participants verbalise what they're thinking while doing the task, so we hear expectations and confusion as they happen.</QA>
        <QA q="What are SEQ and SUS?">SEQ: one question after each task, ‘How easy or difficult was it?’ (1–7; about 5.5 is average). SUS: a 10-item questionnaire at the end (Brooke 1996): odd items score x−1, even items 5−x, sum × 2.5 → 0–100; 68 is average.</QA>
        <QA q="Compute SUS if someone answers 4 on every item.">Odd items: 4−1 = 3 each × 5 = 15. Even items: 5−4 = 1 each × 5 = 5. (15 + 5) × 2.5 = 50.</QA>
        <QA q="How does your test mode detect success?">The app emits events (e.g. share.created with the doc list, doc.fetched with the type, id.copied). Each task defines a success condition on those events, so there is no subjective judging. It also logs taps for misclick counts and first-click heatmaps.</QA>
        <QA q="How do you protect participants?">Consent script, right to stop, participant codes (P1…) instead of names (the server rejects names), raw notes kept private and out of git, and fictional personas, so no real documents are ever involved.</QA>
      </Group>
      <Group title="C · Requirements and design">
        <QA q="What are your three goals?">G1 Find and show in seconds; G2 Get what's missing without guessing, and know why when it fails; G3 Share exactly what's needed, for as long as needed, and take it back.</QA>
        <QA q="List your eight features.">F1 sign-in and first use (discovery); F2 wallet home with issued/uploaded distinction; F3 everyday-word + Hindi search; F4 guided Get; F5 mismatch resolver; F6 controlled sharing; F7 access and consent centre; F8 academic hub.</QA>
        <QA q="Why fewer than 10 features?">The brief's MVP rule. Focus makes testing meaningful, and each feature must trace to a validated problem.</QA>
        <QA q="What is requirement traceability?">A matrix linking every feature to the user problem (hypothesis), the heuristic it fixes, the screens, the test task, and the success metric. It proves nothing was built without a reason.</QA>
        <QA q="Wireframe vs mockup vs prototype?">Wireframe: low-fi structure, no visual design. Mockup: hi-fi but static. Prototype: hi-fi and interactive. Our Draft 1/2 are wireframes, the Before → After boards are mockups, and Draft 3/4 is the prototype.</QA>
        <QA q="Why grayscale wireframes with handwriting fonts?">Handout 02: so testers critique structure, not colours, and so it looks unfinished, which invites honest criticism. Two fonts maximum, ✕ for images, ▷ for video.</QA>
        <QA q="What changed from Draft 1 to Draft 2, and why?">Seven changes, C1–C7: a share-pack shortcut (N7), Get split into 4 guided steps (N5/N6), the mismatch resolver (N9), share in 3 steps with masking by default (N3), search shows ‘you can get’ (N6), tabs renamed to match goals (N2/N10), and a provenance line on the document (N4). Each is labelled with its driver.</QA>
        <QA q="Why tabs Locker / Get / Access / Academic?">They mirror the three goals plus the student-specific hub. Navigation then explains what the app does (match with the real world), and only 4 choices keeps it fast (Hick's law).</QA>
        <QA q="Why is Aadhaar masked by default?">Privacy by default and data minimisation (DPDP Act). Most recipients only need the last 4 digits; UIDAI itself promotes masked Aadhaar. Users can deliberately reveal more.</QA>
        <QA q="Walk me through W2 with the name mismatch.">Get → ‘Class XII marksheet’ → suggested issuer KSEAB (because Karnataka) → year (smart default) and register no. with a format hint → consent → fetching in 3 stages → the board record says ‘ANANYA S RAO’, Aadhaar says ‘Ananya Rao’ → the resolver explains initials and offers: accept as mine with OTP (the note is recorded) or contact the board → success seal.</QA>
        <QA q="What is the guilloché and why use it?">The fine engraved line pattern on banknotes and certificates. It signals ‘official’. We generate it mathematically (seeded polar curves), unique per document, and show it only on issued documents, so verified things look verified.</QA>
        <QA q="Why OKLCH colours?">A perceptual colour space: equal lightness numbers look equally light, so light/dark themes and contrast are predictable. All 66 text/background pairs are checked against WCAG AA at build time.</QA>
        <QA q="Which design laws did you apply?">Hick's law (fewer choices, faster decisions: 4 tabs, one question per Get step); Fitts's law (big, close targets: 44 px, bottom buttons); Gestalt similarity (issued docs share one look); progressive disclosure (optional fields hidden until needed).</QA>
        <QA q="Why ‘packs’ for sharing?">Recruiters and colleges ask for the same sets every time. A pack turns 5 separate shares into one decision (efficiency, N7), with a suggested purpose and expiry, so the safe choice is the default.</QA>
        <QA q="Why bottom sheets on mobile?">They keep context visible, are reachable with the thumb, and can be dragged away (Vaul). Each has one primary action and a visible close, per Handout 04's modal rule.</QA>
        <QA q="How did you design for accessibility?">WCAG 2.2 AA contrast, keyboard access, ARIA via Radix, 44 px targets, reduced-motion support, screen-reader labels, Hindi UI. axe-core reports 0 serious issues.</QA>
        <QA q="How do you handle errors and edge states?">Every screen has loading, empty, error and offline states. Errors say what happened, why, and what to do (N9). Destructive actions have a confirm and an undo.</QA>
        <QA q="Did you use the 12-column grid and 8-point system?">Yes: desktop uses a 1200 px container, 12 columns, 24 px gutters; spacing is in 4/8 px steps; titles are 40–60 px and body 16–18 px, per Handouts 03/04.</QA>
        <QA q="Why both mobile and desktop?">Handout 03 makes mobile mandatory; our hypothesis H10 says portals are filled in on laptops. Desktop has ⌘K search, a two-pane view, a share modal and drag-out documents.</QA>
      </Group>
      <Group title="D · Technology">
        <QA q="What tech stack did you use?">React 19 + TypeScript, Vite, Tailwind v4 with our OKLCH tokens, Radix/shadcn components, Motion, Zustand, React Router, Fuse.js search, a PWA via Workbox, Supabase for the backend, GitHub Pages hosting, and Playwright for tests, screenshots, PDFs and the demo video.</QA>
        <QA q="Why code and not Figma?">Our key moments need real behaviour: a link opened on another phone, live view counts, take back, real typing, Hindi search, offline. Code also gives built-in metrics and a precise developer hand-off. We still provide a Figma import route.</QA>
        <QA q="What is React? What is a component? State?">A UI library where screens are composed of components: functions from inputs (props) to UI. State is data that changes over time; when it changes React re-renders only what's affected.</QA>
        <QA q="What does Zustand do?">Global state: documents, shares, settings in one store, with selective subscriptions and persistence to localStorage.</QA>
        <QA q="What is Tailwind?">A utility-first CSS framework: styles are composed from small classes. Our tokens are registered in its theme, so only on-brand values exist.</QA>
        <QA q="What is a PWA?">A web app with a manifest (installable) and a service worker (caches files to work offline and controls updates). Ours installs to the home screen and opens offline.</QA>
        <QA q="What is Vite?">A build tool: an instant dev server and optimised production bundles with code-splitting. We also use it to prerender the landing page.</QA>
        <QA q="What is code-splitting / lazy loading?">Each screen's code is downloaded only when needed. It cut our initial JavaScript from 825 KB to 331 KB.</QA>
        <QA q="How does fuzzy search work?">Fuse.js scores approximate matches (tolerating typos) over document names plus a bilingual synonym list (‘10th’, ‘matric’, ‘दसवीं’).</QA>
        <QA q="How does the Hindi translation work?">Every string is a key in en.ts and hi.ts (~300 each); a t() function picks the active language; Devanagari uses Noto Sans Devanagari.</QA>
        <QA q="How is it hosted?">Static files on GitHub Pages (free CDN). A pre-generated index.html per route plus a 404.html app shell make deep links and dynamic share codes work.</QA>
        <QA q="How did you make the PDF report and deck?">They're React pages rendered by Playwright to PDF, reading the same data files as the app and the same real screenshots, so they never disagree. One command rebuilds everything.</QA>
        <QA q="How was the demo video made?">Playwright drives the real app and records the browser; we inject captions and a cursor overlay; ffmpeg encodes H.264 1080p. 2:45 long, under the 5-minute limit.</QA>
        <QA q="Why no arrow functions?">A team code rule: named functions give readable stack traces and self-documenting code. ESLint enforces it.</QA>
        <QA q="Why TypeScript instead of plain JavaScript?">Types catch mistakes before the code runs (e.g. passing the wrong document type to the share flow) and make the code self-documenting for a developer hand-off. We use strict mode.</QA>
        <QA q="What is SSR and hydration?">Server-side rendering (here, at build time) produces real HTML so the page appears immediately; hydration is React attaching click handlers to that HTML afterwards. It took the landing page to 96–100 on Lighthouse mobile.</QA>
        <QA q="How does the verify QR on a document work?">It encodes a link to /v/persona/document on our site, which shows the issuer, status and provenance. In production it would point to DigiLocker's verification of the document URI, so a screenshot can always be checked against the live source.</QA>
        <QA q="Tell us about a bug you fixed.">Installed copies (PWA) kept showing an old build because the service worker served its cache. We switched to immediate activation (skipWaiting, clientsClaim), clean up old caches, and check for updates every 60 seconds. Also the Discovery button bug (Part 5).</QA>
        <QA q="How do you ensure code quality?">Strict TypeScript, ESLint, Prettier, Playwright end-to-end tests, axe accessibility tests, contrast checks, and GitHub Actions CI on every push.</QA>
      </Group>
      <Group title="E · Backend and security">
        <QA q="What does your backend do?">Real share links across devices with live view counts and take back; landing-page sign-ups with a Founding Tester number; uploads of usability-test sessions for the team.</QA>
        <QA q="What is Supabase?">An open-source backend-as-a-service: PostgreSQL, an auto-generated API, auth and storage. It's the open-source alternative to Firebase, with real SQL.</QA>
        <QA q="Your API key is in the website. Isn't that insecure?">That publishable key is designed to be public: it only identifies the project. Permissions are enforced inside the database by Row Level Security, revoked grants and validated functions. The secret service-role key is never in the browser or the repo.</QA>
        <QA q="What is Row Level Security?">A Postgres feature that filters which rows a user can see or change, per query, based on policies (e.g. owner = auth.uid()). Ours denies everything by default.</QA>
        <QA q="What is SECURITY DEFINER, and isn't it dangerous?">The function runs with its creator's rights, so it can read locked tables in a controlled way. The risk is search-path hijacking, so we pin search_path and validate every input inside the function.</QA>
        <QA q="How do you know who owns a share without accounts?">Each device signs in anonymously and gets a stable user id (JWT). Shares record it as owner; only that id can revoke. Tested: another device's revoke fails.</QA>
        <QA q="What's stored on your server?">No document contents: just references (persona, doc ids, which fields are revealed), purpose, recipient label, expiry, revoked flag, and view timestamps. The recipient page rebuilds documents from the fictional catalogue.</QA>
        <QA q="Can someone guess a share link?">The codes are 8 characters from 31 symbols, about 8.5 × 10¹¹ combinations. There are also flood limits, expiry and revocation. Production would add signed tokens.</QA>
        <QA q="How fast does take back work?">The recipient page checks status every 4 seconds, so access disappears within about 4 s. Production could push it instantly with realtime channels.</QA>
        <QA q="How did you test the backend?">A 25-check script (sign-up validation, duplicate handling, data leaks, forged payloads, expiry limits, cross-device open/revoke/undo, team passcode) plus 3 browser tests against the public site. All pass; test data is cleaned afterwards.</QA>
        <QA q="How would real DigiLocker implement your design?">Citizen login; issuer APIs with URI documents; OAuth 2.0 consent for requesters; short-lived signed tokens with field-level disclosure; consent revocation with an audit log; issuers returning structured mismatch reasons, which is the main dependency and risk.</QA>
        <QA q="What laws apply?">IT Act 2000 and the Digital Locker Rules (Rule 9A); the DPDP Act 2023 and Rules 2025 (consent, purpose, minimisation); Aadhaar masking guidance; and the State Emblem Act 2005, which is why we use no emblem or official logos.</QA>
      </Group>
      <Group title="F · Testing, results, and tough questions">
        <QA q="How does your design help older users?">Four reading aids: text size from 100% to 150% (offered on the very first screen, before sign-in, and saved on the device), high contrast, read aloud in English or Hindi on the device (ID numbers only as their last four digits), and a large view of the key details for reading out at a counter. Layouts adapt: the overlapping card stack becomes a plain list. An automated test opens every screen at 150% on a 360 × 640 phone and fails if any control can't be reached; it caught a real bug (the search Cancel button was pushed off-screen), which we fixed.</QA>
        <QA q="Why export as JSON or XML?">So document details can be reused by other systems (college portals, HR tools, archives) without re-typing. PDF is for people; JSON and XML are for machines. The format is versioned (dlu-document/1). Whatever the app hides stays hidden: the ID and masked fields are exported masked, and the file is saved on the device only. A test downloads both formats, parses them, and checks the full ID never appears.</QA>
        <QA q="How did you compare with the real app?">We captured the public DigiLocker website in a normal mobile browser (no login, emblems blurred) and set it side by side with our screens, naming the heuristic each time and giving credit where it's due: the site has pause controls, A+/A/A− text sizes on desktop and an Aadhaar/VID fallback. The issues we show are the promotional first screen and floating buttons covering body text. Logged-in screens are compared through the heuristic review, because capturing them would expose personal data.</QA>
        <QA q="What did your survey find?">Eleven genuine responses (report pages 9–10). 6 of 11 last shared a document by forwarding the PDF (supports H5); 7 of the 10 who tried a fetch had it fail and 5 gave up (supports H3/H4); “I know who can still see it” averaged 2.7/5 (supports H7); 5 of 11 are unclear on APAAR ID vs roll number (mixed, H8). Findability (3.9/5) and telling genuine documents apart (4.0/5) were better than we assumed, so we don't present those as headline problems. DigiLocker averaged 7.1/10.</QA>
        <QA q="Only 11 responses? And why did you exclude 22?">It's a small convenience sample, so we report it descriptively, with no significance claims, and with a signal rule fixed before analysis. We received 33; an initial batch of 22 had free-text answers repeated word for word across respondents, which independent people don't produce, so we excluded it during data cleaning and say so in the report. We'd rather show 11 real answers than 33 doubtful ones.</QA>
        <QA q="Where is your user-testing data?">The survey is done (n = 11). Interviews and the prototype test rounds use instruments and tools that are complete and verified with a labelled dry run; the sessions are run by the team. We refuse to invent data; the pipeline fills those sections when the data arrives. (Say this calmly and confidently.)</QA>
        <QA q="Then how do you justify the Draft 2 changes?">By the heuristic evaluation: each change cites the heuristic it fixes and is labelled ‘basis: heuristic’. When testing results arrive, the change is confirmed with participant codes or reverted.</QA>
        <QA q="How will you show the design improved?">The same tasks are measured in the Draft 3 and Draft 4 rounds (success, time, misclicks, SEQ, SUS), plus a benchmark of the same tasks on the current app.</QA>
        <QA q="What would you do differently?">Run interviews before any design work, recruit beyond engineering students (e.g. parents, job seekers), and partner with an issuer to learn real mismatch reasons.</QA>
        <QA q="Isn't this just a prettier DigiLocker?">No. It changes behaviour and risk: shares become minimal, expiring and revocable instead of permanent PDFs; fetch failures become recoverable; provenance becomes visible. Those are usability and safety outcomes, not just looks.</QA>
        <QA q="What's the biggest risk to your idea?">Issuers returning structured mismatch details (the resolver depends on it) and requester adoption of links instead of PDFs. Mitigations: start with the largest boards and university issuers; offer the recruiter portal free.</QA>
        <QA q="What if a recipient screenshots the shared document?">Screenshots can't be prevented on any platform. The design limits the damage: masked fields, minimal disclosure, a purpose label, and the verify QR proves authenticity live, so a stale screenshot is not proof.</QA>
        <QA q="How is this different from DigiLocker's existing share option?">Today, students mostly share by downloading PDFs and forwarding them, which can't be recalled. Our design makes the safe path the easy path: field-level masking by default, purpose-bound packs, expiry, a single access centre with live views, and one-tap take back. (Confirm the exact current-app share options on the live app before the viva; that's part of the heuristic audit.)</QA>
        <QA q="What did each member do?">See the run-sheet roles: Krish (product, implementation, backend, demo), Rhea (research and testing), Arsh (design system and growth), Sivansh (flows, wireframes, ideas). Everyone worked on the prototype and the testing sessions.</QA>
        <QA q="How would you measure success after launch?">Product metrics: share links created vs PDFs downloaded, % shares with Aadhaar masked, fetch success rate and resolver recoveries, time to first share, revocations used; plus SUS from periodic surveys. For the campaign: sign-ups per channel via UTMs.</QA>
        <QA q="How is your report different from the sample report?">The sample covered 4 heuristics; we cover all 10 with severity. We add traceability, goals/features/business logic, a live backend, an automated test mode, accessibility and performance evidence, and source grading. Every number is generated from data files, never typed in.</QA>
        <QA q="What did you learn?">Usability problems are often structural (min-h-0 hid a button; one bug became an automated test); honesty in research matters more than polished numbers; privacy can be the default without adding friction.</QA>
      </Group>
    </Chapter>
  );
}

export function PartGlossary() {
  const terms: [string, string][] = [
    ["Affinity map", "Clustering research notes into themes to find patterns."],
    ["Anonymous auth", "Signing a device in without an account, giving it a stable user id."],
    ["APAAR / ABC / NAD", "Student ID / Academic Bank of Credits / National Academic Depository."],
    ["Archetype", "A nickname summarising a persona's behaviour (‘The Deadline Applicant’)."],
    ["axe-core", "Automated accessibility rule engine."],
    ["Code-splitting", "Delivering code in chunks, loaded on demand."],
    ["Consent artefact", "A machine-readable record of what a user agreed to share, with whom and for how long."],
    ["DPDP Act", "Digital Personal Data Protection Act 2023 (Rules notified Nov 2025)."],
    ["Guilloché", "Engraved interlaced line pattern used in security printing."],
    ["Heuristic evaluation", "Expert review against usability principles (Nielsen's 10)."],
    ["Hydration", "React attaching interactivity to server-rendered HTML."],
    ["Issuer / Requester", "Organisation that publishes documents / that consumes them with consent."],
    ["Lighthouse", "Google audit for performance, accessibility, best practices, SEO."],
    ["MVP", "Minimum viable product: the smallest set of features that delivers the core value."],
    ["OKLCH", "Perceptual colour space: Lightness, Chroma, Hue."],
    ["Persona / proto-persona", "Research-based user archetype / assumption-based version before research."],
    ["PWA", "Progressive Web App: installable, offline-capable website."],
    ["RLS", "Row Level Security: per-row access policies in Postgres."],
    ["RPC", "Remote procedure call: here, a database function called from the app."],
    ["Rule 9A", "Digital Locker rule making shared issued documents at par with originals."],
    ["SEQ", "Single Ease Question, 1–7, after each task."],
    ["Service worker", "Background script that caches and serves files offline."],
    ["Severity", "Nielsen 0–4 rating of a usability problem."],
    ["SUS", "System Usability Scale, 10 items → 0–100; 68 = average."],
    ["Think-aloud", "Participants say their thoughts while doing tasks."],
    ["Traceability matrix", "Feature ↔ problem ↔ heuristic ↔ screen ↔ task ↔ metric."],
    ["URI (DigiLocker)", "Unique id of an issued document: IssuerId-DocType-DocId."],
    ["WCAG 2.2 AA", "Web accessibility standard; AA requires 4.5:1 text contrast."],
    ["Wireflow", "Wireframes connected as a flow chart (NN/g)."],
    ["Wizard-of-Oz", "Test where a human simulates the system behind the scenes."],
    ["Zustand", "Small React state-management library."],
  ];
  return (
    <Chapter num="14" kicker="Reference" title="Glossary A–Z and quick reference">
      <Tbl head={["Term", "Meaning"]} rows={terms.map(function row([a, b]) {
        return [<B key={a}>{a}</B>, b];
      })} widths={["44mm", "134mm"]} small />
      <H2>Where everything lives</H2>
      <Tbl
        head={["Deliverable", "Path / URL"]}
        rows={[
          ["Report (40 pp)", "deliverables/Report/DigiLocker-Unlocked-Report.pdf"],
          ["Deck (19 slides) + speaker notes", "deliverables/Presentation/"],
          ["Demo video (2:45)", "deliverables/Final/demo.mp4 (+ script, captions)"],
          ["Written answers M0–M11", "deliverables/Written Answers/"],
          ["Drafts 1a, 1b, 2a, 2b, 3, 4 + testing folders", "deliverables/Draft */"],
          ["Brief checklist", "docs/brief/BRIEF_CHECKLIST.md"],
          ["Hub / app / live / landing", `${LIVE}/app/ · /app/m · /app/live · /`],
        ]}
        widths={["66mm", "112mm"]}
        small
      />
      <Note title="Last word" tone="ink">
        Confidence comes from knowing why. Every choice in this project has a reason: a user problem, a heuristic, a handout rule, or a test. If you're unsure in the viva, go back to the chain: <b>problem → hypothesis → feature → screen → test → metric</b>. Good luck tomorrow, Team CSBS2.
      </Note>
    </Chapter>
  );
}
