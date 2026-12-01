import { B, Chapter, H2, M, Note, P, Phones, Tbl, Ul, Wide } from "./kit";

export function PartTheory() {
  return (
    <Chapter num="3" kicker="Foundations" title="The usability theory behind every decision" intro="Teachers test whether you understand the methods, not just whether you used them. Each concept below has a definition, why it matters, and exactly where we applied it.">
      <H2>Usability and user-centred design (UCD)</H2>
      <P>
        <B>Usability</B> (ISO 9241-11) is the extent to which specified users can achieve specified goals with <B>effectiveness</B> (can they do it?), <B>efficiency</B> (how much time and effort?) and <B>satisfaction</B> (how do they feel?). Every metric we built maps to one of the three: task success → effectiveness; time on task and misclicks → efficiency; SEQ and SUS → satisfaction.
      </P>
      <P>
        <B>User-centred design</B> (ISO 9241-210) is an iterative cycle: <i>understand the context of use → specify user requirements → produce design solutions → evaluate against requirements → repeat</i>. The “Elly” case study (Milestone 0c) shows this cycle in practice. Our milestones follow it literally:
      </P>
      <Tbl
        head={["UCD stage", "Our milestones", "Artefacts"]}
        rows={[
          ["Understand context", "M1–M3", "Hypotheses, proto-personas, interview guide, survey, current-app audit"],
          ["Specify requirements", "M4, W, H", "3 goals, 8 features, traceability matrix, heuristic review"],
          ["Design solutions", "M5, M7, M8a", "Draft 1 → Draft 2 wireframes → Draft 3 hi-fi prototype"],
          ["Evaluate", "M6, M8b", "Wizard-of-Oz on wireframes; two hi-fi test rounds with SEQ/SUS"],
          ["Iterate", "M7, Draft 4", "Change log C1–C7 and the Draft 4 change list, each with its driver"],
        ]}
        widths={["38mm", "32mm", "108mm"]}
      />
      <H2>Assumptions and hypotheses</H2>
      <P>Designers start with beliefs about users. UCD says: write them down so they can be proven wrong. Our ten pain points are written as hypotheses (H1–H10) that research can <B>support, contradict or leave unclear</B>. The ingestion script tallies supporting vs contradicting interview quotes per hypothesis and gives each a verdict. If a hypothesis is contradicted, the feature built on it is cut or changed. That is the whole point of validation.</P>
      <H2>Personas (Handout 01)</H2>
      <P>A persona is a fictional but research-based archetype of a user group, used so the team designs for a specific person rather than “everyone”. The handout's <B>five essentials</B> are: (1) name, age, gender, photo/avatar; (2) a short quote; (3) bio/background; (4) personality and traits; (5) goals and pain points. The handout adds an <B>archetype nickname</B>, and says personas must be <B>built after interviews</B>.</P>
      <Tbl
        head={["", "Ananya Rao · “The Deadline Applicant”", "Priyanshu Yadav · “The Paperwork Fresher”"]}
        rows={[
          ["Who", "21, B.E. CoE Year 4, from Bengaluru, Patiala hostel", "18, B.E. Electronics Year 1, from Patna"],
          ["Situation", "Placement season; shares documents with recruiters late at night", "Just through admission verification; told to create APAAR in a hostel drive"],
          ["Key pain", "Class XII (KSEAB) not in DigiLocker; name mismatch ‘ANANYA S RAO’", "Board says ‘PRIYANSHU KUMAR YADAV’, Aadhaar says ‘Priyanshu Yadav’; APAAR vs ABC confusion"],
          ["Tech comfort", "High", "Medium"],
          ["Drives", "W1 Share, W2 Get (with mismatch), Access", "W3 APAAR, onboarding, first use"],
        ]}
        widths={["24mm", "77mm", "77mm"]}
        small
      />
      <Note title="Why ‘proto-personas’?" tone="warn">
        Because the handout requires interviews first, and we have not fabricated any. A <i>proto-persona</i> is the recognised name (Gothelf) for an assumption-based persona used before research and updated after it. Until interviews supply a real anonymised quote, each persona shows its core need instead of an invented quote. Avatars are drawn illustrations, not photos of real people.
      </Note>
      <H2>Interviews, surveys and leading questions (Milestone 2)</H2>
      <P>
        <B>Interviews</B> are qualitative: they reveal <i>why</i>, through stories. <B>Surveys</B> are quantitative: they show <i>how many</i>. We use both, so this is a mixed-methods design. The golden rule is to avoid <B>leading questions</B>: wording that suggests the answer. We ask about past behaviour (“Tell me about the last time you had to send a document to someone”), not hypotheticals or opinions (“Wouldn't it be better if…”).
      </P>
      <Tbl
        head={["Leading (bad)", "Neutral (ours)", "Why"]}
        rows={[
          ["“Isn't it confusing that issued and uploaded docs look the same?”", "“Show me a document you'd hand to a college office. How do you know it's the right copy?”", "Doesn't plant ‘confusing’; observes real knowledge"],
          ["“Would you like an expiry on shared links?”", "“After you send documents to someone, what happens to them?”", "Hypothetical ‘would you’ answers are unreliable"],
          ["“How annoying is ‘record not found’?”", "“Tell me about a time a document didn't come through. What did you do next?”", "Past behaviour, open-ended"],
        ]}
        widths={["58mm", "70mm", "50mm"]}
        small
      />
      <P>
        Survey design: 15 questions, Likert scales, one multi-select, open text last, and nothing that identifies the respondent. Interview analysis: <B>affinity mapping</B> (group coded notes into themes) and <B>thematic coding</B> by hypothesis. Both are automated by <M>scripts/ingest-research.mjs</M> so the report updates when data arrives.
      </P>
      <H2>Nielsen's 10 usability heuristics and severity</H2>
      <P>A heuristic evaluation is an expert review against ten general principles (Jakob Nielsen, 1994). The sample report covered only 4; we covered all 10, each with a candidate issue in today's DigiLocker, a proposed severity and our fix.</P>
      <Tbl
        head={["#", "Heuristic (meaning)", "Issue we found in DigiLocker", "Our fix"]}
        rows={[
          ["N1", "Visibility of system status: always show what's happening", "No progress shown while fetching a document", "3-stage status (connecting → matching → saving) + success seal"],
          ["N2", "Match with the real world: users' language", "‘Pull’, ‘Issuer’, ‘URI’, ‘Partner’", "Plain words, Hindi, synonyms (‘10th’, ‘दसवीं’)"],
          ["N3", "User control and freedom: undo, exits", "Can't take back a shared PDF", "Expiring links, Access centre, take back + undo"],
          ["N4", "Consistency and standards", "Issued and uploaded look alike", "Stock card + guilloché + seal vs dashed paper"],
          ["N5", "Error prevention", "No format hints or validation in fetch forms", "Hints, examples, smart defaults, inline checks"],
          ["N6", "Recognition rather than recall", "Must remember the issuer's exact name", "Start from ‘What do you need?’; suggest the issuer"],
          ["N7", "Flexibility and efficiency: shortcuts for experts", "Sharing many docs is one-by-one", "Share packs; ⌘K search on desktop"],
          ["N8", "Aesthetic and minimalist design", "Crowded home with promos and categories", "Wallet home: pinned cards, one search"],
          ["N9", "Help users recognise, diagnose, recover from errors", "‘Record not found’ with no reason", "Mismatch resolver: what, why, next steps"],
          ["N10", "Help and documentation", "APAAR/ABC/NAD never explained", "Academic hub + ‘Which ID goes where?’"],
        ]}
        widths={["9mm", "50mm", "56mm", "63mm"]}
        small
      />
      <P>
        <B>Severity scale</B> (Nielsen): 0 not a problem · 1 cosmetic · 2 minor · 3 major · 4 catastrophe. Severity combines <i>frequency</i>, <i>impact</i> and <i>persistence</i>. Our severities are marked “proposed” until a team member reproduces each issue on the live app and saves a dated screenshot.
      </P>
      <H2>Fidelity: wireframe → mockup → prototype</H2>
      <P>
        <B>Low fidelity</B> (wireframes) is cheap and fast; users critique structure rather than colours. <B>High fidelity</B> (prototype) tests real interactions and feelings. The brief makes you test low-fi first (Wizard-of-Oz), then hi-fi twice, because fixing structure late is expensive. Handout 02's rules for wireframes (grayscale, ≤ 2 fonts, ✕ boxes for images) exist so nobody gets distracted by visual design too early.
      </P>
      <H2>Wizard-of-Oz testing (Milestone 6)</H2>
      <P>
        A test where the system is faked by a human “wizard”. The participant sees one wireframe at a time and says what they'd tap; the wizard shows the next screen. The method comes from IBM's 1980s “listening typewriter” study, where a human hidden behind the curtain typed what the participant dictated. Rules in the brief: one user at a time, <B>think-aloud</B>, the facilitator does <B>not prompt</B>, and follow-up questions come only after the task. We built tooling for it: <M>/wire/test</M> is the participant's full-screen viewer, <M>/wire/remote</M> is the wizard's remote on another device, and every tap is logged.
      </P>
      <H2>Usability metrics we collect</H2>
      <Tbl
        head={["Metric", "What it is", "How we compute it", "Target"]}
        rows={[
          ["Task success", "Did the participant complete the scenario?", "Automatic: the app emits an event (e.g. share.created with ≥ 3 docs)", "≥ 80% (≥ 90% for some)"],
          ["Time on task", "Seconds from start to success", "Timer in test mode; median reported", "Per feature (e.g. revoke ≤ 20 s)"],
          ["Misclicks", "Taps that don't advance the task", "Tap logger; first-click heatmap", "Low; shown per screen"],
          ["SEQ", "Single Ease Question: “Overall, how difficult or easy was the task?” 1–7", "Asked after each task", "≥ 5.5 (industry average ≈ 5.5)"],
          ["SUS", "System Usability Scale: 10 items, 1–5, alternating positive/negative (Brooke, 1996)", "Odd: (x−1); even: (5−x); sum × 2.5 → 0–100", "> 68 is above average; ≥ 80 excellent"],
        ]}
        widths={["22mm", "52mm", "64mm", "40mm"]}
        small
      />
      <Note title="SUS worked example (be ready to compute)" tone="seal">
        Answers 5,1,5,1,5,1,5,1,5,1 → odd items each (5−1)=4 ×5 = 20; even items each (5−1)=4 ×5 = 20; total 40 × 2.5 = <b>100</b>. Answers all 3 → each item contributes 2 → 20 × 2.5 = <b>50</b>. Our automated test checks a known answer set scores 85.
      </Note>
      <H2>Why 3–5 users per round?</H2>
      <P>Nielsen and Landauer (1993) showed that the number of problems found follows 1 − (1 − L)ⁿ, where L ≈ 31% is the chance one user exposes a given problem. Five users find about 85%. It is better to run several small rounds and fix things in between than one big round. That is exactly why the brief prescribes Draft 1 testing → Draft 2 → Draft 3 testing → Draft 4 testing.</P>
      <H2>Other principles we applied</H2>
      <Ul
        items={[
          <>
            <B>Hick's law:</B> decision time grows with the number of choices. That's why there are only 4 tabs, and Get starts with one question.
          </>,
          <>
            <B>Fitts's law:</B> bigger, closer targets are faster to hit. We use 44 px minimum touch targets and bottom-anchored primary buttons.
          </>,
          <>
            <B>Progressive disclosure:</B> show advanced options only when needed. Optional fields are hidden by default when sharing.
          </>,
          <>
            <B>Privacy by default</B> (DPDP Act's data minimisation): Aadhaar is masked unless the user deliberately reveals it.
          </>,
          <>
            <B>Forgiveness:</B> every destructive action (take back) has a confirm plus an undo toast.
          </>,
          <>
            <B>Gestalt</B> (proximity, similarity): issued documents share one visual family; uploaded share another.
          </>,
          <>
            <B>Accessibility (WCAG 2.2 AA):</B> contrast 4.5:1 for text, keyboard reachable, screen-reader labels, reduced motion respected.
          </>,
        ]}
      />
    </Chapter>
  );
}

export function PartProcess() {
  return (
    <Chapter num="4" kicker="Our process" title="What we did, milestone by milestone" intro="The story of the project in chronological order, with the artefact produced at each step and where to find it.">
      <H2>M0: Setup</H2>
      <Ul
        items={[
          <>
            <B>0a, the app in one paragraph:</B> “DigiLocker, Unlocked is a student-first redesign of DigiLocker that helps college students find, get and share their official documents with confidence…”
          </>,
          <>
            <B>0b, tool choice:</B> the brief lists Figma, Sketch, Balsamiq, Marvel, InVision. We built the prototype <i>in code</i> (React) because DigiLocker's hardest moments (live expiry, take back, a real QR, Hindi search, offline) can't be faked in Figma. We still provide a Figma import route (<M>Draft 3/FIGMA_IMPORT.md</M>, via html.to.design) for the visual review. The brief says “choose one”; ours is the coded prototype, and every member worked in it.
          </>,
          <>
            <B>0c, Elly case study:</B> read by each member (checklist in M0). Our process mirrors its UCD cycle.
          </>,
        ]}
      />
      <H2>M1–M3: Understand the users</H2>
      <Ul
        items={[
          "Wrote hypotheses H1–H10, each answering the brief's five questions.",
          "Built two proto-personas from the hypotheses.",
          "Wrote a 14-question interview guide (warm-up → story prompts → wrap-up), a 15-question survey, a consent script, and a role rotation so every member facilitates once.",
          "Prepared a current-app audit kit: what to screenshot, how to name files, how to record app version and date.",
          "Wrote the ingestion script: interview notes (markdown with tags) + survey CSV → affinity map, hypothesis verdicts, charts in the report.",
        ]}
      />
      <H2>M4: Goals, features, business logic</H2>
      <Tbl
        head={["Goal", "User statement"]}
        rows={[
          ["G1 Find & show", "When someone asks for a document, I can find and show it in seconds."],
          ["G2 Get what's missing", "I can get a missing document without guessing, and when it fails I know why and what to do."],
          ["G3 Share with control", "I can share exactly what's needed, with whom and for how long, and take it back."],
        ]}
        widths={["40mm", "138mm"]}
      />
      <P>
        <B>Acquisition</B> (how users find us): college orientation and APAAR drives, placement cells, WhatsApp batch groups, Instagram reels; DigiLocker itself could ship it as an update. <B>Execution</B> (how it gets built): the same APIs DigiLocker already exposes (issuer pull, URI documents, OAuth consent for partners), plus our share-link service. <B>Business logic:</B> a public-good service. Value comes from fewer helpdesk tickets, fewer failed fetches, fewer forwarded Aadhaar PDFs, and requester fees for verified-link checks (the model DigiLocker's partner programme already uses).
      </P>
      <H2>W: Three workflows (and why they beat the alternatives)</H2>
      <Tbl
        head={["Workflow", "Steps in our design", "Alternative today", "Why ours is better"]}
        rows={[
          ["W1 Share a placement pack", "Home → Share a pack → pick pack (ID + education) → choose what to reveal (Aadhaar masked) → recipient, purpose, expiry → link/QR", "Download PDFs one by one, email/WhatsApp them", "One flow, minimal data, expires, revocable, view count"],
          ["W2 Get Class XII marksheet", "Get → ‘What do you need?’ → suggested issuer (KSEAB) → year + register no. with hints → consent → fetching → mismatch resolver → confirm → seal", "Find the board in a long list, guess the format, ‘record not found’", "No recall needed; explains failure; recovery path"],
          ["W3 APAAR ID onto clipboard", "Academic tab → APAAR card → Copy (toast) + ‘Which ID goes where?’", "Hunt through issued documents; confuse ABC/APAAR", "One tap; explains the IDs"],
        ]}
        widths={["30mm", "64mm", "40mm", "44mm"]}
        small
      />
      <H2>M5: Draft 1 (1a wireframes, 1b flows)</H2>
      <P>Started with a <B>sitemap</B> (Handout 03 says sitemap first). Then 19 low-fi screens covering onboarding, home, document, search, get, share, access and academic, in grayscale with two handwriting fonts (Kalam, Caveat), ✕ boxes for images, and red markup labels. A separate <B>testing copy</B> has no annotations, as the brief requires. Draft 1b links the same screens into wireflows with labelled arrows.</P>
      <div className="guide-avoid my-[4mm] grid grid-cols-4 gap-[3mm]">
        {["01-splash", "06-discovery", "07-home", "08-doc"].map(function w(n) {
          return <img key={n} src={`/wire/d1/${n}.png`} alt={`Draft 1 ${n}`} className="w-full rounded-[2mm] ring-1 ring-line" />;
        })}
      </div>
      <p className="-mt-[2mm] text-center text-[7.8pt] text-ink-2">Draft 1a wireframes: splash, discovery, home, document.</p>
      <H2>M6: Wizard-of-Oz testing → Draft 1 Testing</H2>
      <P>Protocol: consent → think-aloud warm-up → scenario cards T0–T4 read aloud → participant taps on <M>/wire/test</M> → the wizard advances screens from <M>/wire/remote</M> → after each task, SEQ and follow-up questions. 3–5 participants, one at a time. Results go to <M>research/raw/sessions</M>. The tooling is built and was verified with a labelled dry run (P99, excluded from analysis); the real sessions are the team's job (see Part 11).</P>
      <H2>M7: Draft 2 (2a, 2b), with a change log</H2>
      <Tbl
        head={["#", "Screen", "Draft 1", "Draft 2", "Driver"]}
        rows={[
          ["C1", "Home", "No multi-document share shortcut", "‘Share a pack’ quick action", "N7"],
          ["C2", "Get", "One long form, issuer dropdown first", "4 steps with progress: what → issuer → details → consent", "N5, N6"],
          ["C3", "Mismatch", "‘Name mismatch. Contact issuer.’ + OK", "Resolver: side-by-side, why, ranked next steps", "N9"],
          ["C4", "Share", "One sheet; masking under ‘Advanced’", "3 steps; masked by default; expiry a full step", "N3"],
          ["C5", "Search", "Locker only; dead end", "‘You can get’ results start the Get flow", "N6"],
          ["C6", "Tabs", "Home, Search, Shared, Profile", "Locker, Get, Access, Academic (= the goals)", "N2, N10"],
          ["C7", "Document", "Provenance not explained", "‘Issued by X, treated like the original’ line", "N4"],
        ]}
        widths={["9mm", "20mm", "50mm", "70mm", "29mm"]}
        small
      />
      <P>Draft 2a grew to 29 screens (including desktop). Each change is currently justified by the heuristic review and labelled <i>basis: heuristic</i>; when the Wizard-of-Oz findings come in, the basis becomes <i>testing</i> with participant codes, or the change is reverted.</P>
      <div className="guide-avoid my-[4mm] grid grid-cols-4 gap-[3mm]">
        {["11-get-what", "16-mismatch", "19-share-reveal", "22-access"].map(function w(n) {
          return <img key={n} src={`/wire/d2/${n}.png`} alt={`Draft 2 ${n}`} className="w-full rounded-[2mm] ring-1 ring-line" />;
        })}
      </div>
      <p className="-mt-[2mm] text-center text-[7.8pt] text-ink-2">Draft 2a: Get step 1, mismatch resolver, share reveal step, access centre.</p>
      <H2>M8: Draft 3 (hi-fi), testing, Draft 4</H2>
      <P>Draft 3 is the coded interactive prototype: every flow, every state, phone and desktop, English and Hindi, light and dark. It has a built-in <B>test mode</B> (<M>/test</M>): pick round and participant, and the phone shows scenario cards. Success is detected automatically from app events, and SEQ, SUS, time and misclicks are recorded, uploaded to the cloud, and turned into a results table with first-click heatmaps. Draft 4 lists the changes after the Draft 3 round, and Draft 4 Testing re-measures the same tasks so we can show improvement.</P>
      <H2>M9: Final + demo video</H2>
      <P>
        <M>Final/demo.mp4</M>: 2 min 45 s, 1080p, 15 chapters. It introduces the problem, then shows onboarding, W1, the recipient view and take back, W2 with the mismatch resolver, W3, Hindi and dark mode, and desktop. The video is recorded automatically by Playwright with captions and a cursor overlay, so it is exactly reproducible. A narration script and SRT captions are included, ready for the team's voiceover.
      </P>
      <H2>M10–M11: Landing page and campaign</H2>
      <P>See Part 10.</P>
    </Chapter>
  );
}

export function PartProduct() {
  return (
    <Chapter num="5" kicker="The product" title="Every feature, every flow, every screen" intro="What a user actually sees, in order, and the reasoning behind each design choice. Use this part to narrate the live demo.">
      <H2>Information architecture</H2>
      <P>
        Four tabs mirror the three goals plus the student-specific hub: <B>Locker</B> (G1 find & show) · <B>Get</B> (G2) · <B>Access</B> (G3) · <B>Academic</B> (APAAR/ABC). Search is a persistent field on Locker, not a tab, because it's used from everywhere. Settings, Help and Notifications sit behind the header (brief essentials). Desktop uses the same structure with a sidebar and ⌘K command search.
      </P>
      <Wide src="/wire/sitemap.png" caption="Sitemap (Handout 03: sitemap first)." height={78} />
      <H2>F1: Onboarding and first use</H2>
      <P>
        Splash → 3-card welcome (what, why, privacy) → sign in with mobile number → OTP (auto-advance, resend timer, error state) → 6-digit PIN → optional biometric → <B>Discovery</B>. Discovery solves H9 “empty first use”: instead of an empty locker, it searches issuers linked to your Aadhaar and shows “We found 8 documents issued to you”, each tickable. The brief demands onboarding, first-use and login flows; this is all three.
      </P>
      <Phones
        items={[
          ["m-02-welcome", "Welcome"],
          ["m-05-otp", "OTP"],
          ["m-06-pin", "PIN"],
          ["m-09-discovery-found", "Discovery: 8 found"],
        ]}
        width={33}
      />
      <Note title="The bug we fixed (a good viva story)" tone="warn">
        On short phones the Discovery screen's “Open my locker” button rendered below the screen and the list couldn't scroll. The cause was a flexbox child without <code>min-h-0</code>, so it couldn't shrink. We fixed it, then wrote an automated <b>reachability test</b> that opens every onboarding screen at three phone sizes (iPhone SE, 13, Pro Max) and fails if any primary button is off-screen. We proved the test catches the bug by reverting the fix. Lesson: <i>a usability defect became a regression test</i>.
      </Note>
      <H2>F2: Wallet home, issued vs uploaded</H2>
      <P>
        Issued documents are drawn as <B>printed security cards</B>: a coloured stock, a generative guilloché pattern (the fine line pattern on banknotes and certificates) and an embossed seal. Uploaded documents are a plain <B>dashed paper</B> card with “Uploaded by you, not verified”. The difference is structural, not just a label, so it's recognisable at a glance (N4, Gestalt similarity). The detail page states provenance in one line: “Issued by UIDAI. Treated like the original” (Rule 9A).
      </P>
      <Phones
        items={[
          ["m-10-home", "Home"],
          ["m-12-doc-issued", "Issued detail"],
          ["m-13-doc-qr", "Verify QR"],
          ["m-14-doc-uploaded", "Uploaded detail"],
        ]}
        width={33}
      />
      <P>
        Every state is designed: <B>loading</B> (skeletons), <B>empty</B> (new user), <B>error</B> (retry), <B>offline</B> (cached documents still open, a banner explains). The app is a PWA, so it installs to the home screen and opens offline.
      </P>
      <H2>F3: Search in everyday words and Hindi</H2>
      <P>
        Fuse.js fuzzy search over document names <i>plus a synonym list</i>: “10th”, “matric”, “दसवीं”, “licence”, “placement”. Searching for something you don't have shows “You can get” results that start the Get flow (C5), so search is never a dead end. On desktop, ⌘K opens a command palette (cmdk).
      </P>
      <Phones
        items={[
          ["m-17-search-12th", "‘12th’ → can get"],
          ["m-16-search-hindi", "Hindi query"],
          ["m-18-search-placement", "‘placement’ → pack"],
        ]}
        width={33}
      />
      <H2>F4 + F5: Guided Get, and the mismatch resolver</H2>
      <P>
        Step 1 asks <i>what</i> you need in plain words. Step 2 <B>suggests the issuer with a reason</B> (“You studied in Karnataka → KSEAB”). Step 3 asks for details with format hints, an example value and a smart default (Class XII year = Class X year + 2). Step 4 is consent (what will be fetched, from whom). Fetching shows three stages (N1). For Ananya, register number 604417 triggers a <B>name mismatch</B>: the resolver compares “ANANYA S RAO” (board) with “Ananya Rao” (Aadhaar), explains why (initials), and ranks options: accept as yours with OTP confirmation (recorded on the document), or contact the board with a pre-filled request. A wrong number gives a clear “not found” with checks to try.
      </P>
      <Phones
        items={[
          ["m-31-get-2-who", "Suggested issuer"],
          ["m-32-get-3-details", "Details + hints"],
          ["m-36-get-mismatch", "Mismatch resolver"],
          ["m-39-get-success-seal", "Success seal"],
        ]}
        width={33}
      />
      <H2>F6: Controlled sharing</H2>
      <P>
        Three steps. <B>1 · What</B>: a pack (Placement = Aadhaar + PAN + Class X + Class XII + semester grade card; also Admission and Rental/PG packs) or single documents. <B>2 · Reveal</B>: per field. Aadhaar number is <B>masked by default</B> (XXXX XXXX 1234), and DOB and address are off; you deliberately turn things on (privacy by default, DPDP data minimisation). <B>3 · Terms</B>: recipient, purpose, expiry (1 hour, 24 hours, 7 days or 30 days; the pack suggests one). Result: a short link, a QR, copy and share buttons, and a “Live link” badge once the server confirms.
      </P>
      <Phones
        items={[
          ["m-20-share-1-pack", "1 · Pack"],
          ["m-21-share-2-reveal", "2 · Reveal (masked)"],
          ["m-22-share-3-terms", "3 · Terms"],
          ["m-25-share-live", "Live link + QR"],
        ]}
        width={33}
      />
      <H2>The recipient's view, and take back</H2>
      <P>Anyone who opens the link (on any device) sees only the revealed fields; hidden ones say “Hidden by the sender”. A banner shows who shared it, for what purpose, and when it expires. If the sender takes access back, the recipient's page flips to “Access taken back” within seconds.</P>
      <Phones
        items={[
          ["m-95-recipient", "Recipient sees"],
          ["m-96-recipient-revoked", "After take back"],
          ["m-50-access-links", "Access centre"],
          ["m-52-access-revoked-undo", "Revoked + undo"],
        ]}
        width={33}
      />
      <H2>F7: Access & consent centre</H2>
      <P>One place for everything you've shared: active links with view counts and expiry, connected apps (partner consents), and an activity log. Take back is a two-tap action (confirm sheet) followed by a toast with an Undo button, which is forgiving (N3).</P>
      <H2>F8: Academic hub</H2>
      <P>APAAR ID, ABC ID and enrolment number side by side, each with one-tap copy, plus a “Which ID goes where?” explainer (APAAR for national forms and credit transfer; ABC for credits; college roll number for internal exams). It solves H8 and covers N10 (help and documentation).</P>
      <Phones
        items={[
          ["m-60-academic", "Academic hub"],
          ["m-61-academic-copied", "Copied"],
          ["m-80-home-hi", "हिंदी"],
          ["m-83-home-dark", "Dark mode"],
        ]}
        width={33}
      />
      <H2>Desktop web (H10)</H2>
      <P>Portals for admissions and jobs are filled in on laptops, so desktop is a first-class platform: sidebar navigation, ⌘K search, a two-pane document view, a share modal (one CTA + visible close, per Handout 04), and drag a document card out of the app (e.g. onto a portal's upload field).</P>
      <Wide src="/shots/d-01-home.png" caption="Desktop home (1440 px, 12-column grid)." height={86} />
      <H2>Essentials (the brief says keep these)</H2>
      <Ul items={["Settings: language (EN/हिंदी), appearance (light/dark/system), security (PIN, biometric, auto-lock), devices, sign out.", "Help: FAQs in plain language.", "Notifications: e.g. ‘Your recruiter link was opened’, ‘Link expires tomorrow’.", "Session re-lock: PIN screen after inactivity."]} />
      <H2>Data: all fictional, all masked</H2>
      <P>
        Two personas with full fictional lockers, plus a brand-new empty user. Document numbers are invalid by construction (Aadhaar shown masked; the PAN pattern is fictional). Issuers are named as text only. There is <B>no State Emblem, no official DigiLocker logo and no realistic ID replica</B> (our cards are abstract), and every screen shows “Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker”. This protects us legally (the State Emblem of India (Prohibition of Improper Use) Act, 2005) and ethically.
      </P>
    </Chapter>
  );
}

export function PartDesign() {
  return (
    <Chapter num="6" kicker="Visual design" title="The design system" intro="A design system is the single source of truth for colours, type, spacing, components and motion, so every screen is consistent and a developer can implement it exactly. Ours lives in code (packages/design-tokens) and is documented live at /system.">
      <H2>Concept: “a printed document you can trust”</H2>
      <P>Official paper documents earn trust through security printing: guilloché lines, seals, numbered stock. We borrowed that visual language, original and generative (not copied from any real ID), so verified things <i>look</i> verified. The rest of the UI is calm and quiet (paper and ink), so the document is the hero.</P>
      <H2>Colour</H2>
      <P>
        Defined in <B>OKLCH</B>, a modern perceptual colour space (Lightness, Chroma, Hue). Equal lightness steps look equally different to the eye, so light and dark themes can be generated predictably and contrast stays reliable. Every colour is a <B>semantic token</B> (meaning-based names), not a raw value:
      </P>
      <Tbl
        head={["Token", "Light", "Meaning"]}
        rows={[
          ["paper", "oklch(0.974 0.006 85), warm off-white", "Background"],
          ["ink", "oklch(0.215 0.03 262), deep blue-black", "Text, primary surfaces"],
          ["seal", "oklch(0.43 0.165 268), indigo", "Primary actions, brand, issued seal"],
          ["verified", "oklch(0.47 0.11 155), green", "Issued / verified / success"],
          ["warn / danger", "amber / red", "Mismatch / destructive (take back)"],
        ]}
        widths={["30mm", "80mm", "68mm"]}
      />
      <P>
        A build script checks <B>66 foreground/background pairs</B> in both themes against WCAG 2.2 (4.5:1 for body text, 3:1 for large text and UI) and fails the build if any pair fails. All 66 pass. Example of a fix it forced: in dark mode, white text on the red danger button failed, so we added an <M>on-danger</M> token.
      </P>
      <H2>Typography</H2>
      <P>
        <B>Geist</B> (sans, variable) for the UI, <B>Geist Mono</B> for numbers and IDs (tabular figures so digits align), <B>Noto Sans Devanagari</B> for Hindi. The type scale runs from caption 12 → body 16 → callout 18 → title 22/28/34 → display 40/48/60, matching Handout 04 (titles 40–60 px, body 16–18 px). Tracking tightens as size grows.
      </P>
      <H2>Spacing, grid, radius, elevation</H2>
      <Ul
        items={[
          "4/8-point spacing system: every measurement divisible by 4 or 8 (Handout 04 says ÷8 or ÷10).",
          "Desktop: 12-column grid, 1200 px container, 24 px gutters (Handout 03/04: ~1140–1200 px, 15–30 px gutters).",
          "Radius scale by object: chip 999, input 12, button 14, card 20, panel 24, sheet 28. Bigger objects get rounder corners.",
          "Four elevation levels of layered, tinted shadows (not flat grey).",
        ]}
      />
      <H2>Motion</H2>
      <P>
        Springs (stiffness 400, damping 32) for interactive elements, so things feel physical rather than linear. Durations: fast 150 ms, base 220 ms, slow 300 ms; the success seal stamps in 880 ms. Lists stagger 30 ms. Buttons press to 0.97 scale. <B>Reduced motion</B> is respected: if the OS setting is on, animations become instant (<M>MotionConfig reducedMotion="user"</M>).
      </P>
      <H2>The guilloché engine</H2>
      <P>
        Guilloché is drawn mathematically as <B>braided polar curves</B>: for angle θ the radius is r(θ) = base · (1 + a · swell(θ) · sin(petals·θ + phase)), where swell(θ) = 1 + depth · sin(envelope·θ) slowly widens and narrows the wave. Each band contains ~22 rings, each with a slightly larger base radius and a shifted phase, so neighbouring curves cross at regular intervals and weave the lattice seen on banknotes. It's all vector lines, with no image textures. The parameters come from a <B>seeded random generator</B> (seed = document id), so every document has its own unique but stable pattern, like a fingerprint. Performance work: results are cached, sample density scales with size, drawing waits until the browser is idle, and large background patterns are pre-rendered SVGs used as CSS masks.
      </P>
      <H2>Components</H2>
      <P>Built on <B>Radix UI</B> primitives (accessible dialogs, switches, tabs) styled with Tailwind. Every primitive follows shadcn/ui conventions: <B>Vaul</B> for bottom sheets (drag to dismiss), <B>Sonner</B> for toasts, <B>cmdk</B> for the command palette. Each has documented variants and states (default, hover, pressed, focus, disabled, loading) on the /system page.</P>
      <Wide src="/shots/d-09-system.png" caption="/system: live design system documentation: tokens, contrast results, type, components, motion." height={58} />
      <H2>Wireframe kit (low-fi)</H2>
      <P>A separate component kit renders the same screens in low-fi: grayscale, Kalam/Caveat handwriting fonts, a hand-drawn wobble filter, ✕ image boxes, ▷ video boxes, red markup labels. It meets Handout 02's rules while letting us iterate as fast as code.</P>
    </Chapter>
  );
}
