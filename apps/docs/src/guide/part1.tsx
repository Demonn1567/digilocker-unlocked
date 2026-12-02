import { Guilloche } from "@/components/brand/guilloche";
import { Glyph } from "@/components/brand/wordmark";
import { B, Chapter, H2, H3, KeyNums, M, Note, P, Phones, Tbl, Ul } from "./kit";

const LIVE = "https://demonn1567.github.io/digilocker-unlocked-site";

export function Cover() {
  return (
    <section className="guide-cover relative overflow-hidden bg-ink text-on-ink" style={{ height: "297mm", margin: "-14mm -16mm 0" }}>
      <Guilloche seed="guide-cover" variant="rosette" width={900} height={900} color="var(--on-ink)" opacity={0.16} strokeWidth={0.5} rings={22} className="absolute -top-[50mm] -right-[90mm] size-[260mm]" />
      <div className="absolute inset-x-[18mm] top-[18mm] flex items-center justify-between">
        <span className="flex items-center gap-[3mm] text-[11pt] font-semibold">
          <Glyph size={34} />
          DigiLocker, Unlocked
        </span>
        <span className="font-mono text-[8pt] tracking-[0.14em] text-on-ink/70 uppercase">Project guide · presentation & viva</span>
      </div>
      <div className="absolute inset-x-[18mm] top-[88mm]">
        <p className="font-mono text-[9pt] tracking-[0.16em] text-on-ink/70 uppercase">Everything we built, why, and how · A to Z</p>
        <h1 className="mt-[4mm] text-[44pt] leading-[0.98] font-semibold tracking-[-0.04em]">
          The complete
          <br />
          project guide.
        </h1>
        <p className="mt-[7mm] max-w-[130mm] text-[12pt] leading-[1.5] text-on-ink/80">From the course brief to the last line of code: the problem, the research method, every design decision, every screen, the full tech stack, the live backend, how we tested it, and a viva question bank with answers.</p>
      </div>
      <div className="absolute inset-x-[18mm] bottom-[18mm] grid grid-cols-2 gap-[10mm] border-t border-white/15 pt-[6mm] text-[9pt] text-on-ink/80">
        <div className="space-y-[1mm]">
          <p className="font-semibold text-on-ink">UCT701 · Usability Design of Software Applications</p>
          <p>Department of Computer Science and Engineering</p>
          <p>Thapar Institute of Engineering & Technology, Patiala</p>
        </div>
        <div className="space-y-[1mm]">
          <p className="font-semibold text-on-ink">Team CSBS2</p>
          <p>Krish Sharma · Rhea Singhal</p>
          <p>Arsh Chatrath · Sivansh Satpathy</p>
          <p className="pt-[2mm] text-[8pt] text-on-ink/60">Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker</p>
        </div>
      </div>
    </section>
  );
}

export function HowToUse() {
  return (
    <section className="guide-chapter">
      <h1 className="text-[22pt] font-semibold tracking-[-0.025em]">How to use this guide</h1>
      <P>This is your single source for the presentation and the viva. It explains every part of the project at three depths: <B>what</B> (the plain idea), <B>why</B> (the reasoning a teacher will probe), and <B>how</B> (the mechanism, down to code and database level). Read the cheat sheet tonight, skim Parts 1–6 for the story, use Parts 7–9 for technical questions, Part 12 for tomorrow's running order, and Part 13, a bank of likely viva questions with model answers, to practise.</P>
      <Tbl
        head={["Part", "What it covers", "Read it if you're asked about…"]}
        rows={[
          ["0", "Cheat sheet: pitches and key numbers", "Anything, in 30 seconds"],
          ["1", "The course brief and how we met every requirement", "“Where is milestone X?”"],
          ["2", "DigiLocker from scratch, and the problem", "“What is DigiLocker? Why this app?”"],
          ["3", "User-centred design theory we applied", "Personas, heuristics, Wizard-of-Oz, SUS, SEQ"],
          ["4", "What we did, milestone by milestone", "Process, drafts, deliverables"],
          ["5", "The product: goals, features, flows, every screen", "“Walk me through W1 / W2 / W3”"],
          ["6", "Design system: colour, type, grid, motion, guilloché", "Visual design choices, accessibility"],
          ["7", "Tech stack A–Z and architecture", "“How is it built? Why React? What's Zustand?”"],
          ["8", "Live backend, security, and how real DigiLocker would do it", "Supabase, RLS, share links, legal"],
          ["9", "Quality: tests, accessibility, performance", "“How do you know it works?”"],
          ["10", "Growth: landing page and campaign", "M10 / M11"],
          ["11", "Research status and honesty", "“Where is your user data?”"],
          ["12", "Presentation run-sheet and live demo", "Tomorrow's sequence"],
          ["13", "Viva question bank (90+ Q&A)", "Practice"],
          ["14", "Glossary A–Z and quick reference", "Any term you forget"],
        ]}
        widths={["10mm", "88mm", "80mm"]}
      />
      <Note title="The one-line story" tone="ink">
        DigiLocker holds 70+ crore people's documents, but finding, fetching and sharing them is confusing and unsafe. We redesigned it around three moments (<b>Find, Get, Share</b>) using a user-centred process, built a bilingual, installable, fully interactive prototype with a real backend for sharing, and made every claim traceable to evidence or clearly marked as a hypothesis.
      </Note>
    </section>
  );
}

export function CheatSheet() {
  return (
    <Chapter num="0" kicker="Memorise tonight" title="Cheat sheet" intro="If you remember only one page, remember this one.">
      <H2>The 30-second pitch</H2>
      <Note title="Say this" tone="seal">
        “DigiLocker is India's government document wallet: Aadhaar, PAN, marksheets, licences, over 70 crore users. But using it is stressful: you can't tell an issued document from an uploaded one, fetching a missing marksheet means guessing formats and hitting ‘record not found’, and the only easy way to share is a permanent PDF with your full Aadhaar number. We redesigned it around three moments: <b>find</b> any document in seconds, <b>get</b> a missing one without guesswork, and <b>share</b> only what's needed, for as long as you choose, and take it back. It's a working, bilingual prototype with a real backend, and we can show it live on your phone.”
      </Note>
      <H2>The 2-minute version (add these beats)</H2>
      <Ul
        ordered
        items={[
          <>
            <B>Who:</B> college students, the heaviest users under the most pressure (APAAR drives, admissions, placement background checks), and abundantly available for testing, as the brief requires.
          </>,
          <>
            <B>How we worked:</B> user-centred design. Hypotheses → proto-personas → non-leading interview guide and survey → all 10 Nielsen heuristics → sitemap → rough wireframes (Draft 1) → Wizard-of-Oz testing → revised wireframes (Draft 2) → hi-fi interactive prototype (Drafts 3–4) with built-in usability metrics.
          </>,
          <>
            <B>What we built:</B> 3 goals, 8 features (MVP rule: fewer than 10), every screen in every state (loading, empty, error, offline), English + Hindi, light + dark, phone + desktop, installable as an app.
          </>,
          <>
            <B>What makes it different:</B> a <i>live</i> share link: the audience scans, sees only what we revealed, our screen counts the views, and when we press “Take back” their page flips to “revoked”.
          </>,
          <>
            <B>Honesty:</B> every number is sourced; every untested claim is labelled a hypothesis; studies not yet run are shown as protocols with pass criteria fixed in advance, and the survey reports only genuine responses (n = 11).
          </>,
        ]}
      />
      <H2>Numbers to know</H2>
      <KeyNums
        items={[
          ["70+ cr", "DigiLocker registered users (its home page, Nov 2026)"],
          ["72.43 cr", "registered users per MeitY reply in Rajya Sabha (Aug 2026, via IANS)"],
          ["5,437", "document types/services on DigiLocker (as on 31 Jul 2026)"],
          ["Rule 9A", "issued docs accepted at par with originals (2017 amendment)"],
          ["3 · 8", "primary goals · features (brief: ≤3 goals, <10 features)"],
          ["10 / 10", "Nielsen heuristics evaluated (sample covered only 4)"],
          ["19 → 29", "wireframe screens in Draft 1a → Draft 2a"],
          ["75", "real prototype screenshots used across report & deck"],
          ["66 / 66", "colour pairs pass WCAG 2.2 AA (light + dark)"],
          ["0", "serious/critical accessibility violations (axe-core)"],
          ["25 + 16", "backend checks + browser tests, all passing"],
          ["2:45", "demo video length (limit 5:00), 1080p MP4"],
        ]}
      />
      <H2>Links</H2>
      <Tbl
        head={["What", "Link"]}
        rows={[
          ["Start here: hub of every artefact", `${LIVE}/app/`],
          ["Phone app (from splash)", `${LIVE}/app/m`],
          ["Live demo for the projector", `${LIVE}/app/live`],
          ["Landing page (M10)", `${LIVE}/`],
          ["Design system (developer hand-off)", `${LIVE}/app/system`],
          ["Wireframes / flows / sitemap", `${LIVE}/app/wire/draft-1 · /wire/flows/1 · /wire/sitemap`],
        ]}
        widths={["62mm", "116mm"]}
        small
      />
    </Chapter>
  );
}

export function PartBrief() {
  return (
    <Chapter num="1" kicker="The assignment" title="What the course asked for, and where we did it" intro="The brief (Handout 00) is the grading contract: 11 milestones, fixed folder names, a final checklist, a seminar and a critique. Four handouts add rules for personas, wireframes, process and Figma. Here is every requirement mapped to what we produced.">
      <H2>The goal of the project in one sentence</H2>
      <P>
        “Ideate and design (or redesign) an app that solves a real problem, and use <B>empirical user testing</B> to validate the idea and design.” The final deliverable is a <B>high-fidelity interactive prototype detailed enough to hand to a developer</B>, including onboarding, first-use and login flows, plus a demo video, written answers and a report.
      </P>
      <H2>Key terms the brief defines (know these exactly)</H2>
      <Tbl
        head={["Term", "Meaning in the brief", "Our example"]}
        rows={[
          ["User flow", "Flow chart where each screen is a shape (NN/g “wireflow”)", "Draft 1b/2b wireflows: screens linked by labelled actions"],
          ["Wireframe", "Low-fidelity: no colours/fonts/real content", "Draft 1a/2a: grayscale, 2 fonts, ✕ images, red markup"],
          ["Mockup", "High-fidelity but static", "Before → After boards (static hi-fi screens)"],
          ["Prototype", "High-fidelity and interactive: clicks transition", "Draft 3/4: the coded app at /app/m"],
        ]}
        widths={["24mm", "72mm", "82mm"]}
      />
      <H2>All milestones → our deliverables</H2>
      <Tbl
        head={["#", "What the brief asks", "What we delivered", "Status"]}
        rows={[
          ["0a", "Describe the app in one paragraph", "Written Answers/M0.md §0a; report §01", "Done"],
          ["0b", "Pick a tool; team familiar with it", "Coded prototype + Figma import (M0 §0b, Draft 3/FIGMA_IMPORT.md); per-member checklist", "Done"],
          ["0c", "Read the “Elly” UCD case study", "M0 §0c: per-member read checklist; how our process maps to the UCD cycle", "Team ticks"],
          ["1", "Primary persona; substantiate assumptions (5 questions)", "M1.md; 2 proto-personas; 10 hypotheses H1–H10 each answering the 5 questions", "Done (proto)"],
          ["2", "Questions that validate assumptions, non-leading", "M2.md; interview guide (14 Qs), survey (15 Qs), leading→neutral rewrite table", "Done"],
          ["3", "Interview users; validate; summarise findings", "M3.md auto-generated from coded notes; affinity map + verdicts", "Awaiting data"],
          ["4", "≤3 goals, <10 features; acquisition + execution", "M4.md: 3 goals, 8 features, business logic, risks, traceability", "Done"],
          ["W", "Describe 3 workflows and why they beat alternatives", "M4.md + report §06: W1 share, W2 get, W3 APAAR (+ onboarding)", "Done"],
          ["H", "Find flaws against heuristics; propose fixes", "All 10 Nielsen heuristics, severity 0–4, fix per issue", "Done (to confirm on live app)"],
          ["5a", "First wireframes → Draft 1a", "19 screens + testing copy + sitemap + PDF", "Done"],
          ["5b", "User flows → Draft 1b (separate copy)", "4 wireflows (Onboarding, W1, W2, W3) + PDF", "Done"],
          ["6", "Wizard-of-Oz with 3–5 users → Draft 1 Testing", "Viewer /wire/test + remote /wire/remote, protocol, templates", "Tooling done; sessions pending"],
          ["7", "Revise → Draft 2a/2b; explain changes", "29 screens + flows; change log C1–C7 with drivers", "Done (heuristic-driven)"],
          ["8a", "Hi-fi mockup/prototype → Draft 3", "Interactive prototype, 75 screenshots, design system", "Done"],
          ["8b", "Two more test rounds → Draft 3 Testing, Draft 4, Draft 4 Testing", "Test mode (SEQ, SUS, heatmaps, cloud upload); Draft 4 change list", "Tooling done; sessions pending"],
          ["9", "Final prototype + demo < 5 min .mp4 → Final", "Final/demo.mp4 (2:45), PROTOTYPE.md, narration script + captions", "Done"],
          ["10", "Public landing page with sign-up form", "Live on GitHub Pages; sign-ups stored in Supabase", "Done"],
          ["11", "Marketing campaign with channels, implementation, promo outline", "M11.md: 6 channels, 30-s shot list, calendar, UTMs, KPIs", "Done"],
        ]}
        widths={["9mm", "56mm", "88mm", "25mm"]}
        small
      />
      <H2>Final checklist (Handout 00, page 10)</H2>
      <Ul
        items={[
          <>
            <B>Written answers for six milestones</B> (M1, M2, M3, M4, M10, M11): <M>deliverables/Written Answers/</M>, plus M0 and the M5–9 summary.
          </>,
          <>
            <B>Three or more drafts</B> in separate folders for design, flows and testing: Draft 1a, 1b, 1 Testing, 2a, 2b, 3, 3 Testing, 4, 4 Testing.
          </>,
          <>
            <B>One final prototype</B> (Final/PROTOTYPE.md + live link) and <B>one demo video</B> (Final/demo.mp4).
          </>,
          <>
            <B>Requirement traceability:</B> every feature mapped to a user problem (report §06).
          </>,
          <>Only one member submits: Krish Sharma, on behalf of Group CSBS2.</>,
        ]}
      />
      <H2>The seminar: six points the presentation must cover</H2>
      <Tbl
        head={["Point", "Deck slide(s)"]}
        rows={[
          ["① Description of the product", "3 · DigiLocker: India's government document wallet"],
          ["② Why we should care", "3 · Scale and legal standing (70+ crore users, 5,437 document types, Rule 9A)"],
          ["③ What is good about it", "4 · What DigiLocker does well"],
          ["④ Limitations + how to overcome them", "5–6 · Where it falls short, current site vs redesign; 9–14 · our redesign"],
          ["⑤ How you'd implement it (logic flow, technologies)", "15 · Implementation; 16 · Live demo"],
          ["⑥ New apps, business models or ideas", "18 · Selective disclosure, recruiter portal, one-tap admission, consent manager"],
        ]}
        widths={["78mm", "100mm"]}
      />
      <Note title="The critique (after all presentations)" tone="warn">
        Each student writes about two <i>other</i> teams' innovations: summary (5%), was the presentation effective (6%), and original thoughts (9%). So pay attention to every presentation, and make ours easy to summarise: one clear problem, three moments, one memorable live demo.
      </Note>
      <H2>Rules from the other handouts we followed</H2>
      <Tbl
        head={["Rule", "Source", "How we met it"]}
        rows={[
          ["Persona: 5 essentials, archetype nickname, built after research", "H01", "Two proto-personas with all 5 essentials + archetypes; labelled ‘proto’ until interviews"],
          ["Wireframes grayscale, ≤2 fonts, ✕ for images, ▷ for video", "H02", "Grayscale filter, Kalam + Caveat only, ✕/▷/(L) symbols"],
          ["Sitemap first; red markup labels; mobile version mandatory", "H03", "Sitemap page; red Caveat labels; mobile + desktop wireframes"],
          ["12-column grid ~1140–1200 px; measurements ÷8", "H03/H04", "1200 px container, 12 cols, 24 px gutters; 4/8-pt spacing"],
          ["Hero above the fold; titles 40–60 px; body 16–18 px", "H04", "Landing hero ≈800 px; display 40–60 px; body 16–18 px"],
          ["Forms: left-aligned, one column, easy→hard, progress bar", "H04", "Get-a-document 4 steps with progress; landing form"],
          ["Modals: one CTA + visible close", "H04", "Desktop share modal; confirmation sheets"],
          ["No lorem ipsum", "H04", "Zero (verified by search)"],
        ]}
        widths={["62mm", "18mm", "98mm"]}
        small
      />
    </Chapter>
  );
}

export function PartProblem() {
  return (
    <Chapter num="2" kicker="Context" title="DigiLocker from scratch, and what's wrong with it" intro="Before defending a redesign you must be able to explain the original. This part assumes no prior knowledge.">
      <H2>What DigiLocker is</H2>
      <P>
        DigiLocker is the Government of India's <B>digital document wallet</B>, launched on 1 July 2015 and built by the Ministry of Electronics and IT (MeitY) through the National e-Governance Division (NeGD, now part of Digital India Corporation). It is part of the Digital India programme. A citizen signs in with their mobile number or Aadhaar and gets a "locker" that holds their official documents.
      </P>
      <H3>The three roles: issuers, requesters, holders</H3>
      <Tbl
        head={["Role", "Who", "What they do"]}
        rows={[
          ["Issuer", "UIDAI (Aadhaar), Income Tax Dept. (PAN), CBSE and state boards (marksheets), universities, transport departments (DL, RC)", "Publish documents into citizens' lockers, or expose them so the citizen can ‘pull’ them"],
          ["Requester", "Colleges, employers / background-verification firms, banks, government offices", "Access a citizen's documents with the citizen's consent"],
          ["Holder (citizen)", "You", "Store, view, fetch and share your documents"],
        ]}
        widths={["26mm", "80mm", "72mm"]}
      />
      <H3>Issued vs uploaded: the single most important idea</H3>
      <P>
        An <B>issued</B> document comes straight from the issuer's system and is identified by a <B>URI</B> (a unique address of the form <M>IssuerId-DocType-DocId</M>). An <B>uploaded</B> document is just a scan the user added; nobody has checked it. Legally they are very different: under <B>Rule 9A</B> of the Information Technology (Preservation and Retention of Information by Intermediaries Providing Digital Locker Facilities) Rules, 2016 (inserted on 8 Feb 2017 by G.S.R. 111(E)), issuers may issue and requesters may accept documents shared from a locker <i>“at par with the physical documents”</i>, and a document accessed by a requester through its URI is deemed shared by the issuer directly. An uploaded scan gets none of that. In the current app the two look almost identical. That is our pain point H1.
      </P>
      <H3>Fetching (“pulling”) a document</H3>
      <P>If a document isn't in your locker, you can ask the issuer for it by choosing the issuer and entering identifying details (for a marksheet: board, year, roll/register number). The issuer's system looks for a matching record; if the name on the record differs from your Aadhaar name (initials, a parent's name, spelling), the fetch can fail with a generic error. That is pain points H3 and H4.</P>
      <H3>APAAR, ABC, NAD: the confusing student IDs</H3>
      <Tbl
        head={["Term", "What it is"]}
        rows={[
          ["APAAR ID", "‘Automated Permanent Academic Account Registry’: a 12-digit student ID under ‘One Nation, One Student ID’ (NEP 2020). Created via your institution and pushed into DigiLocker as an issued document."],
          ["ABC", "Academic Bank of Credits: where the credits you earn are recorded, linked to your APAAR ID; regulated by UGC."],
          ["NAD", "National Academic Depository: the digital store of academic awards (degrees, marksheets), now delivered through DigiLocker."],
          ["Roll / enrolment no.", "Your college's own number; different from APAAR and changes if you change college."],
        ]}
        widths={["30mm", "148mm"]}
      />
      <P>Students are told to “create your ABC/APAAR ID” in hostel drives and then asked for “the ABC ID” on forms, without knowing which number is which. That is pain point H8, and why we built the Academic hub with a “Which ID goes where?” explainer.</P>
      <H2>Why DigiLocker, not Amazon/Swiggy/Instagram</H2>
      <Ul
        items={[
          <>
            <B>Everyone uses it, nobody redesigns it.</B> Classmates pick consumer apps; a government app is an open field.
          </>,
          <>
            <B>Our users are around us.</B> Every student has used it for APAAR, admissions or placement checks, so recruiting 3–5 testers per round, as the brief demands, is easy.
          </>,
          <>
            <B>High stakes.</B> These documents are needed under deadline pressure, and mistakes expose sensitive data (full Aadhaar numbers).
          </>,
          <>
            <B>A real architecture to explain.</B> Issuers, URIs, OAuth consent and legal rules make the seminar's “how would you implement it” point substantive.
          </>,
        ]}
      />
      <H2>The ten pain points (hypotheses H1–H10)</H2>
      <P>We wrote each pain point as a <B>falsifiable hypothesis</B> answering the brief's five questions (why they face it · how they cope · how we'd solve it · which platform · does it add stress?). They stay hypotheses until interviews and the survey confirm them.</P>
      <Tbl
        head={["#", "Hypothesis", "How we'd solve it", "Feature"]}
        rows={[
          ["H1", "Can't tell issued from uploaded", "Issued = printed card with guilloché + seal; uploaded = dashed paper", "F2"],
          ["H2", "Finding a document takes too long under pressure", "Everyday-word + Hindi search; pinned cards", "F3"],
          ["H3", "Getting a missing document means guessing issuer and ID format", "Guided 4-step Get with suggested issuer and format hints", "F4"],
          ["H4", "‘Record not found’ is an unexplained dead end", "Mismatch resolver: what happened, why, what to do", "F5"],
          ["H5", "Students share by forwarding PDFs", "Link-based sharing with expiry and QR", "F6"],
          ["H6", "Students over-share full Aadhaar, DOB, address", "Masked by default; optional fields off by default", "F6"],
          ["H7", "Nobody knows who still has access", "Access & consent centre with take back", "F7"],
          ["H8", "APAAR vs ABC vs NAD confusion", "Academic hub + explainer", "F8"],
          ["H9", "First use feels empty", "Auto-discovery: ‘We found 8 documents issued to you’", "F1"],
          ["H10", "Portals are on laptops; DigiLocker is on phones", "Responsive desktop web with drag-to-download", "Platform"],
        ]}
        widths={["10mm", "62mm", "86mm", "20mm"]}
        small
      />
      <H2>What's genuinely good about DigiLocker (say this fairly)</H2>
      <Ul items={["Issuer-verified documents make forgery much harder than scans.", "Legal validity (Rule 9A) means paper originals aren't needed where DigiLocker is accepted.", "Free, nationwide, works across states and boards; a phone number + OTP is enough to start.", "An ecosystem: partner apps get consent-based access; APAAR/ABC is built on top."]} />
      <Note title="Our position" tone="verified">
        We are not attacking DigiLocker's idea; the infrastructure is excellent. We redesign its <i>usability</i>: the moments where people get stuck, confused or exposed.
      </Note>
      <Phones
        items={[
          ["m-10-home", "Our wallet home"],
          ["m-12-doc-issued", "Issued document"],
          ["m-14-doc-uploaded", "Uploaded document"],
        ]}
        width={36}
      />
    </Chapter>
  );
}
