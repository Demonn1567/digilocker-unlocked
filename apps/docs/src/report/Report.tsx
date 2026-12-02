import type { ReactNode } from "react";
import * as Plot from "@observablehq/plot";
import { QRCodeSVG } from "qrcode.react";
import { ArrowRight } from "lucide-react";
import { Guilloche } from "@/components/brand/guilloche";
import { DocCard } from "@/components/brand/doc-card";
import { ananya } from "@/data/profiles";
import {
  type RoundMetrics,
  assumptions,
  affinity,
  benchmark,
  changelog,
  contrast,
  heuristics,
  metrics,
  personas,
  sources,
  status,
  survey,
  team,
  traceability,
  shot,
} from "@local/content/data";
import currentApp from "@local/content/current-app.json";
import cleaning from "@research/synthesis/survey-cleaning.json";
import { DataNeeded, Monogram, Phone, PlotFigure, Tag } from "@local/components/kit";
import {
  ChartCard,
  HBar,
  LikertChart,
  ProfileTile,
  RatingHistogram,
} from "@local/components/survey-charts";
import { Architecture } from "@local/components/architecture";
import { Callout, P, Page, SectionHead, SubHead, Table } from "./Page";
import {
  ComparisonPage1,
  ComparisonPage2,
  ExportPage,
  InclusivePage,
  ProcessPage,
  SequencePage,
} from "./extra-pages";

interface PageDef {
  toc?: { num: string; title: string };
  render: (n: number) => ReactNode;
}

const DISCLAIMER = "Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker";
const PROTOTYPE = team.prototypeUrl ?? "";
const LANDING = team.landingUrl ?? "";

type Hypothesis = (typeof assumptions.hypotheses)[number];
type Persona = (typeof personas.personas)[number];

function hasCurrent(file: string): boolean {
  return (currentApp.files as string[]).includes(file);
}

const SURVEY_ITEMS: [string, string, string, string][] = [
  ["Q1", "Which year are you in?", "Single choice", "—"],
  ["Q2", "How often do you use DigiLocker?", "Single choice", "—"],
  ["Q3", "Which board did you finish Class XII with?", "Single choice", "H3, H4"],
  ["Q4", "Have you created an APAAR ID?", "Single choice", "H8"],
  ["Q5", "What have you used DigiLocker for?", "Multi-select", "H2, H5"],
  [
    "Q6",
    "The last time you had to give someone a document, how did you send it?",
    "Single choice",
    "H5",
  ],
  ["Q7", "“I can find the document I need in DigiLocker quickly.”", "Scale 1–5", "H2"],
  ["Q8", "“I can tell which documents an office will accept as genuine.”", "Scale 1–5", "H1"],
  [
    "Q9",
    "Have you ever tried to get a document into DigiLocker and it failed?",
    "Single choice",
    "H3, H4",
  ],
  ["Q10", "If yes: what did the error say, as far as you remember?", "Short text", "H4"],
  [
    "Q11",
    "What frustrates you most about dealing with documents? (up to 3)",
    "Multi-select ≤ 3",
    "H1–H8",
  ],
  ["Q12", "“After I send a document, I know who can still see it.”", "Scale 1–5", "H7"],
  [
    "Q13",
    "Do you know the difference between your APAAR ID and your college roll number?",
    "Single choice",
    "H8",
  ],
  ["Q14", "If you rated DigiLocker out of 10, what would you give it?", "Scale 1–10", "—"],
  [
    "Q15",
    "Anything else about DigiLocker or documents you'd like to tell us?",
    "Open text",
    "open",
  ],
];

const CODING_FRAME: [string, string, string][] = [
  [
    "H1",
    "Unsure which copy is official; sent an uploaded scan when a verified one was needed",
    "“Show me a document you'd hand to a college office…”",
  ],
  [
    "H2",
    "Long searches, scrolling, giving up under time pressure",
    "“Tell me about the last time you needed a document quickly.”",
  ],
  [
    "H3",
    "Guessing the issuer, the category or the ID format",
    "“Walk me through getting a document that wasn't there.”",
  ],
  [
    "H4",
    "An error with no reason; dead ends; visiting an office instead",
    "“What happened when it didn't come through?”",
  ],
  [
    "H5",
    "Downloading and forwarding PDFs on WhatsApp or email",
    "“How did you send it? What happened next?”",
  ],
  [
    "H6",
    "Sharing more than was asked (full Aadhaar, DOB, address)",
    "“What exactly did the recipient get?”",
  ],
  ["H7", "No idea who still holds their documents", "“Who has copies of your documents today?”"],
  ["H8", "Confusing APAAR, ABC, NAD and roll numbers", "“Which ID did the last form ask for?”"],
  ["H9", "An empty or confusing first use", "“What did you do the first time you opened it?”"],
  ["H10", "Using a laptop for portals and forms", "“Where were you when you uploaded it?”"],
];

function BeforeCard({ heuristic }: { heuristic: string }) {
  const id = heuristic.split(" ")[0] ?? "";
  const item = heuristics.items.find(function byId(h) {
    return h.id === id;
  });
  return (
    <div className="flex h-[88mm] flex-col rounded-[6mm] border-[1.5px] border-line-strong bg-paper-2 p-[4mm]">
      <p className="text-[7.5pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">
        Before · current app
      </p>
      <p className="mt-[3mm] text-[9.5pt] leading-[1.5] text-ink text-pretty">{item?.issue}</p>
      <p className="mt-auto font-mono text-[7.5pt] text-ink-2">
        {id} · proposed severity {item?.proposedSeverity} / 4
      </p>
    </div>
  );
}

function statusChip(h: { status: string }) {
  if (h.status === "validated") return <Tag kind="Evidence">Validated</Tag>;
  if (h.status === "rejected") return <Tag kind="Wireframe">Rejected</Tag>;
  if (h.status === "partly") return <Tag kind="Mockup">Partly</Tag>;
  return <Tag kind="Hypothesis" />;
}

// ─── Cover & front matter ───────────────────────────────────────────────────────────────
// Title page reproduces the department's project-file template (Times New Roman, centred title block,
// "Submitted by / Submitted to", department and institute logo), with this course and team.
function Cover(n: number) {
  const members = team.members as { name: string; roll: string }[];
  const serif = { fontFamily: '"Times New Roman", Times, serif' };
  return (
    <Page number={n} bare>
      <div className="absolute inset-0 bg-white text-black" style={serif}>
        <div className="absolute inset-x-[25.4mm] top-[34mm] text-center font-bold">
          <h1 className="text-[16pt] leading-[1.35]">
            DigiLocker, Unlocked: A User-Centred Redesign of India's Digital Document Wallet
          </h1>
          <p className="mt-[12mm] text-[14pt] leading-[2]">UCT701</p>
          <p className="text-[14pt] leading-[2]">Usability Design of Software Applications</p>
          <p className="text-[14pt] leading-[2]">Program: CSBS</p>
        </div>
        <div className="absolute inset-x-[25.4mm] top-[132mm] grid grid-cols-[1fr_62mm] gap-[8mm] text-[12pt] font-bold">
          <div>
            <p>Submitted by: {team.group ? `(Group ${team.group})` : "(Team Details)"}</p>
            <table className="mt-[4mm] border-collapse text-[12pt]">
              <tbody>
                {members.map(function member(m) {
                  return (
                    <tr key={m.roll}>
                      <td className="py-[1.6mm] pr-[8mm]">{m.name}</td>
                      <td className="py-[1.6mm] tabular">{m.roll}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div>
            <p>Submitted to:</p>
            {team.instructor ? <p className="mt-[4mm]">{team.instructor}</p> : null}
            <p className={team.instructor ? "mt-[1.6mm]" : "mt-[4mm]"}>Course Instructor</p>
          </div>
        </div>
        <div className="absolute inset-x-[25.4mm] top-[232mm] flex flex-col items-center text-center">
          <p className="text-[16pt] font-bold">{team.department}</p>
          <img
            src="/brand/tiet-logo.png"
            alt="Thapar Institute of Engineering & Technology"
            className="mt-[3mm] w-[46.6mm]"
          />
          <p className="mt-[3mm] text-[12pt] font-bold">{team.date}</p>
        </div>
        <p className="absolute inset-x-[25.4mm] bottom-[10mm] text-center text-[8pt] text-black/55">
          {DISCLAIMER}
        </p>
      </div>
    </Page>
  );
}

function Contents(n: number, entries: { num: string; title: string; page: number }[]) {
  return (
    <Page number={n}>
      <SectionHead num="00" kicker="Report structure" title="Contents" />
      <div className="grid grid-cols-[1fr_62mm] gap-[10mm]">
        <ol className="divide-y divide-line">
          {entries.map(function row(e) {
            return (
              <li
                key={e.num + e.title}
                className="flex items-baseline gap-[4mm] py-[2.2mm] text-[10pt]"
              >
                <span className="w-[8mm] font-mono text-[8.5pt] text-seal">{e.num}</span>
                <span className="flex-1">{e.title}</span>
                <span className="font-mono text-[8.5pt] text-ink-2 tabular">{e.page}</span>
              </li>
            );
          })}
        </ol>
        <div className="space-y-[4mm]">
          <Callout title="How to read this report">
            Each artefact is labelled by fidelity: <Tag kind="Wireframe" /> low-fi,{" "}
            <Tag kind="Mockup" /> static hi-fi, <Tag kind="Prototype" /> interactive.
          </Callout>
          <Callout title="Evidence and labelling" tone="warn">
            Claims not yet tested with users carry a <Tag kind="Hypothesis" /> label, and every
            study is reported with its protocol and the pass criteria fixed before data collection.
            No figure in this report is estimated or invented: every number traces to{" "}
            <span className="font-mono">research/</span> or the source list (Appendix E).
          </Callout>
          <Callout title="What this report contains" tone="ink">
            The problem and its evidence, two personas, a 10-heuristic evaluation, goals and
            traceability, three rounds of design (wireframes → revised wireframes → interactive
            prototype), a working backend, the full usability-test protocol, and the growth plan.
          </Callout>
        </div>
      </div>
    </Page>
  );
}

function Summary(n: number) {
  const items = [
    {
      k: "Problem",
      v: "DigiLocker holds 70+ crore people's most important documents, but finding, fetching and sharing them is confusing: issued vs uploaded is unclear, fetches fail without explanation, and sharing means forwarding permanent, unmasked PDFs.",
    },
    {
      k: "Users",
      v: "College students, who use DigiLocker most and under the most deadline pressure: placement background checks, admissions, APAAR/ABC drives.",
    },
    {
      k: "Approach",
      v: "User-centred design: proto-personas → interviews + survey → 10-heuristic evaluation → sitemap → wireframes (Draft 1a/1b) → Wizard-of-Oz tests → Draft 2 → interactive prototype (Draft 3/4) → measured usability tests and a current-app benchmark.",
    },
    {
      k: "Design",
      v: "Three goals (Find, Get, Share) and eight features, each traced to a user problem. A restrained visual language in which a generative guilloché pattern appears only on issuer-verified documents.",
    },
    {
      k: "Built",
      v: "A bilingual (English/हिंदी), installable prototype with every state (loading, empty, error, offline), a desktop web layout, a design system, built-in test instrumentation, a public landing page and a marketing plan.",
    },
  ];
  return (
    <Page number={n}>
      <SectionHead num="—" kicker="At a glance" title="Executive summary" />
      <div className="space-y-[3.5mm]">
        {items.map(function row(item) {
          return (
            <div
              key={item.k}
              className="grid grid-cols-[30mm_1fr] gap-[5mm] border-b border-line pb-[3.5mm]"
            >
              <p className="text-[9.5pt] font-semibold text-seal">{item.k}</p>
              <P>{item.v}</P>
            </div>
          );
        })}
      </div>
      <div className="mt-[6mm] grid grid-cols-3 gap-[4mm]">
        {[
          { n: "3", l: "primary goals" },
          { n: "8", l: "features (MVP < 10)" },
          { n: "57", l: "prototype screens & states captured" },
        ].map(function stat(s) {
          return (
            <div key={s.l} className="rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line">
              <p className="font-mono text-[22pt] leading-none font-semibold tabular">{s.n}</p>
              <p className="mt-[1.5mm] text-[8.5pt] text-ink-2">{s.l}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-[6mm] flex justify-between">
        {(
          [
            ["m-09-discovery-found", "First use"],
            ["m-10-home", "Find"],
            ["m-36-get-mismatch", "Get"],
            ["m-21-share-2-reveal", "Share"],
            ["m-50-access-links", "Control"],
          ] as [string, string][]
        ).map(function s([file, label]) {
          return <Phone key={file} src={shot(file)} width={30} alt={label} label={label} />;
        })}
      </div>
      <div className="mt-auto">
        {status.sessions === 0 ? (
          <Callout title="How success is judged" tone="verified">
            Each feature has a pass criterion fixed before testing (§06, §11): task success ≥ 80% (≥
            90% for revoke and APAAR), revoke in ≤ 20 s, ≥ 90% of shares with Aadhaar masked, SEQ ≥
            5.5 and SUS above the 68 average, measured identically for every participant by the
            prototype's built-in test mode.
          </Callout>
        ) : (
          <Callout title="Headline result" tone="verified">
            See §11 for measured results across {status.sessions} sessions.
          </Callout>
        )}
      </div>
    </Page>
  );
}

// ─── 01 Introduction ─────────────────────────────────────────────────────────────────────
function Introduction(n: number) {
  return (
    <Page number={n}>
      <SectionHead num="01" kicker="Context" title="Introduction" />
      <div className="grid grid-cols-[1fr_58mm] gap-[8mm]">
        <div className="space-y-[3.5mm]">
          <P>
            DigiLocker is the Government of India's digital document wallet. It was launched on 1
            July 2015 and is built by MeitY through the National e-Governance Division. Departments
            and boards (<i>issuers</i>) push documents such as Aadhaar, PAN, driving licences, board
            marksheets and degree certificates into a citizen's locker. Colleges, employers and
            banks (<i>requesters</i>) can then access them with the holder's consent.
          </P>
          <P>
            Its scale is national. The Minister of Electronics &amp; IT told the Rajya Sabha that
            DigiLocker has "more than 72.43 crore registered users", and that as on 31 July 2026,
            5,437 document types and services are available on the platform. Under Rule 9A of the
            Digital Locker rules, issued documents shared from a locker may be accepted "at par with
            the physical documents".
          </P>
          <P>
            Students meet DigiLocker at high-pressure moments: an APAAR ID drive in the hostel,
            admission verification, a recruiter's background-check email the night before a
            deadline. That is our user group, and the reason we chose this product over the consumer
            apps most teams redesign: every one of our classmates is a real user, so research and
            testing participants are abundant.
          </P>
          <Callout title="Project objective">
            Make the three moments that matter most (finding a document, getting a missing one,
            sharing it safely) fast, clear and private by default, and prove it with measured
            usability tests against the current app.
          </Callout>
          <SubHead>Our one-paragraph description (Milestone 0a)</SubHead>
          <P className="text-ink-2">
            <i>DigiLocker, Unlocked</i> redesigns the experience around three moments:{" "}
            <b>finding</b> the right document in seconds, <b>getting</b> a missing document without
            guesswork, and <b>sharing</b> it safely, controlling what is revealed and for how long.
            It is designed and validated with real students, the people who use DigiLocker most and
            under the most deadline pressure.
          </P>
        </div>
        <div className="space-y-[4mm]">
          {[
            {
              n: "70+ cr",
              l: "registered users",
              s: "DigiLocker home page · accessed 25 Nov 2026 (S3)",
            },
            {
              n: "72.43 cr",
              l: "registered users (Rajya Sabha reply)",
              s: "MeitY via IANS · Aug 2026 (S1)",
            },
            { n: "5,437", l: "document types / services", s: "as on 31 Jul 2026 (S2)" },
            {
              n: "Rule 9A",
              l: "issued = accepted at par with physical",
              s: "G.S.R. 111(E), 8 Feb 2017 (S4)",
            },
          ].map(function stat(s) {
            return (
              <div key={s.l} className="rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line">
                <p className="font-mono text-[17pt] leading-none font-semibold tracking-[-0.02em] tabular">
                  {s.n}
                </p>
                <p className="mt-[1.5mm] text-[8.5pt] font-medium">{s.l}</p>
                <p className="mt-[1mm] text-[7pt] text-ink-2">{s.s}</p>
              </div>
            );
          })}
          <p className="text-[7pt] leading-snug text-ink-3">
            S1/S2 are secondary (agency copy of the official statement) until the team locates the
            PIB/Sansad primary; see Appendix E.
          </p>
        </div>
      </div>
    </Page>
  );
}

// ─── 02 Pain points ───────────────────────────────────────────────────────────────────────
function PainPoints(n: number) {
  const rows = assumptions.hypotheses.map(function row(h: Hypothesis) {
    return [
      <span key="i" className="font-mono font-semibold text-seal">
        {h.id}
      </span>,
      <b key="t">{h.title}</b>,
      h.why,
      h.cope,
      statusChip(h),
    ];
  });
  return (
    <Page number={n}>
      <SectionHead
        num="02"
        kicker="Problem definition"
        title="Pain points"
        intro="Ten pain points, written as falsifiable hypotheses: why students face each one and how they cope today (Milestone 1). Interviews and the survey decide which survive (§04)."
      />
      <Table
        head={["#", "Pain point", "Why they face it", "How they cope today", "Status"]}
        rows={rows}
        widths={["9mm", "40mm", "54mm", "50mm", "21mm"]}
        dense
      />
      <p className="mt-[3mm] text-[8.5pt] text-ink-2">
        <b className="text-ink">Design direction:</b> make provenance visible, replace recall with
        recognition when fetching, explain every failure, and make the private way of sharing the
        easiest way.
      </p>
    </Page>
  );
}

// ─── 03 Personas ────────────────────────────────────────────────────────────────────────
const PERSONA_STORY: Record<string, { scenario: string; screens: [string, string][] }> = {
  "deadline-applicant": {
    scenario:
      "9:04 pm, Tuesday. An email from a recruiter's background-verification team asks for Aadhaar, PAN, Class X and XII marksheets and her latest grade card by 9 am. Class XII isn't in her locker, and last time she sent a full Aadhaar PDF to an HR address she'd never heard of.",
    screens: [
      ["m-20-share-1-pack", "Placement pack"],
      ["m-36-get-mismatch", "Class XII mismatch"],
      ["m-50-access-links", "Who has access"],
    ],
  },
  "paperwork-fresher": {
    scenario:
      "Week two of first year. The academic section wants his APAAR ID on a form, a senior says 'it's the ABC one', and his Class XII fetch fails because the board printed his middle name. He'd rather do it in Hindi.",
    screens: [
      ["m-82-academic-hi", "APAAR in Hindi"],
      ["m-81-get-hi", "Guided fetch"],
      ["m-09-discovery-found", "First use"],
    ],
  },
};

function PersonaPage(n: number, persona: Persona, first: boolean) {
  const story = PERSONA_STORY[persona.id];
  const sliders = Object.entries(persona.personality.sliders) as [string, number][];
  return (
    <Page number={n}>
      {first ? (
        <SectionHead
          num="03"
          kicker="User understanding"
          title="Personas"
          intro="Two proto-personas built on Handout 01's five essentials. Handout 01 warns that personas invented from assumptions become 'facts' nobody checks, so ours are labelled proto until interviews validate them."
        />
      ) : (
        <p className="mb-[5mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
          03 • Personas (continued)
        </p>
      )}
      <div className="overflow-hidden rounded-[4mm] bg-surface ring-1 ring-line">
        <div className="relative flex items-center gap-[6mm] bg-ink px-[6mm] py-[5mm] text-on-ink">
          <Guilloche
            seed={persona.id}
            variant="rosette"
            width={400}
            height={400}
            color="var(--on-ink)"
            opacity={0.1}
            className="absolute -top-[30mm] -right-[30mm] size-[110mm]"
          />
          <Monogram
            initials={persona.name
              .split(" ")
              .map(function first(p) {
                return p[0];
              })
              .join("")}
            seed={persona.id}
            size={26}
          />
          <div className="relative">
            <p className="font-mono text-[8pt] tracking-[0.12em] text-on-ink/70 uppercase">
              {persona.archetype}
            </p>
            <p className="text-[22pt] font-semibold tracking-[-0.02em]">{persona.name}</p>
            <p className="text-[9pt] text-on-ink/80">
              {persona.age} · {persona.gender} · {persona.occupation} · {persona.location}
            </p>
          </div>
          <span className="relative ml-auto rounded-full bg-warn-soft px-[3mm] py-[1mm] text-[7.5pt] font-semibold text-warn">
            PROTO · to be validated
          </span>
        </div>
        <div className="grid grid-cols-2 gap-[5mm] p-[5mm]">
          <div className="space-y-[3mm]">
            <div>
              <p className="text-[8pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">Bio</p>
              <P className="mt-[1mm]">{persona.bio}</P>
            </div>
            <div>
              <p className="text-[8pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">
                Personality
              </p>
              <p className="mt-[1mm] text-[9pt]">{persona.personality.traits.join(" · ")}</p>
              <div className="mt-[2.5mm] space-y-[2mm]">
                {sliders.map(function slider([label, value]) {
                  return (
                    <div key={label}>
                      <p className="text-[7.5pt] text-ink-2">{label}</p>
                      <div className="relative mt-[0.8mm] h-[1.2mm] rounded-full bg-line">
                        <span
                          className="absolute top-1/2 size-[3mm] -translate-y-1/2 rounded-full bg-seal ring-2 ring-surface"
                          style={{ left: `calc(${value * 100}% - 1.5mm)` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="text-[8pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">
                Channels · brands · media
              </p>
              <p className="mt-[1mm] text-[8.5pt] leading-relaxed">
                {persona.channels.join(", ")}
                <br />
                {persona.brands.join(", ")}
                <br />
                {persona.mediaDiet.join(", ")}
              </p>
              <p className="mt-[1.5mm] text-[8.5pt]">Tech comfort: {persona.techComfort}</p>
            </div>
          </div>
          <div className="space-y-[4mm]">
            <div className="rounded-[3mm] bg-verified-soft p-[4mm]">
              <p className="text-[8pt] font-semibold tracking-[0.08em] text-verified uppercase">
                Goals
              </p>
              <ul className="mt-[1.5mm] space-y-[1.2mm] text-[9pt]">
                {persona.goals.map(function goal(g) {
                  return <li key={g}>• {g}</li>;
                })}
              </ul>
            </div>
            <div className="rounded-[3mm] bg-danger-soft p-[4mm]">
              <p className="text-[8pt] font-semibold tracking-[0.08em] text-danger uppercase">
                Pain points
              </p>
              <ul className="mt-[1.5mm] space-y-[1.2mm] text-[9pt]">
                {persona.painPoints.map(function pain(p) {
                  return <li key={p}>• {p}</li>;
                })}
              </ul>
            </div>
            <div>
              <p className="text-[8pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">
                {persona.quote.startsWith("⟦") ? "Core need" : "In their words"}
              </p>
              {persona.quote.startsWith("⟦") ? (
                <p className="mt-[1mm] text-[11pt] leading-snug font-semibold text-pretty">
                  {persona.goals[0]}.
                </p>
              ) : (
                <p className="mt-[1mm] text-[11pt] leading-snug italic">“{persona.quote}”</p>
              )}
            </div>
          </div>
        </div>
      </div>
      {story ? (
        <div className="mt-auto grid grid-cols-[1fr_auto] items-end gap-[6mm] pt-[4mm]">
          <div>
            <p className="text-[8pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">
              A moment in their week
            </p>
            <P className="mt-[1.5mm]">{story.scenario}</P>
            <p className="mt-[2mm] text-[8pt] text-ink-2">
              Illustrative scenario for the proto-persona (a design tool, not interview data).
            </p>
          </div>
          <div className="flex gap-[3mm]">
            {story.screens.map(function scr([file, label]) {
              return <Phone key={file} src={shot(file)} width={19} alt={label} label={label} />;
            })}
          </div>
        </div>
      ) : null}
    </Page>
  );
}

// ─── 04 Survey & research ───────────────────────────────────────────────────────────────

function count(q: string, keys: string[]): number {
  const c = survey.questions?.[q]?.counts ?? {};
  let total = 0;
  for (const k of keys) total += c[k] ?? 0;
  return total;
}

function answered(q: string): number {
  const c = survey.questions?.[q]?.counts ?? {};
  let total = 0;
  for (const v of Object.values(c)) total += v;
  return total;
}

function share(part: number, whole: number): "Supports" | "Mixed" | "Not supported" {
  if (whole === 0) return "Mixed";
  const r = part / whole;
  return r >= 0.5 ? "Supports" : r >= 0.3 ? "Mixed" : "Not supported";
}

// Agreement items are worded so that a LOW score means the problem exists (e.g. "I can find… quickly").
function likert(mean: number | null | undefined): "Supports" | "Mixed" | "Not supported" {
  if (mean === null || mean === undefined) return "Mixed";
  return mean <= 3 ? "Supports" : mean < 3.5 ? "Mixed" : "Not supported";
}

function signalTag(v: "Supports" | "Mixed" | "Not supported") {
  if (v === "Supports") return <Tag kind="Evidence">Supports</Tag>;
  if (v === "Mixed") return <Tag kind="Mockup">Mixed</Tag>;
  return <Tag kind="Wireframe">Not supported</Tag>;
}

function SurveyFindings() {
  const n = survey.n ?? 0;
  const q = survey.questions ?? {};
  const pdf = count("Q6", ["Downloaded the PDF and sent the file (WhatsApp/email)"]);
  const q6 = answered("Q6");
  const tried = answered("Q9") - count("Q9", ["Never tried"]);
  const failed = count("Q9", ["Yes, and I gave up", "Yes, and I fixed it"]);
  const gaveUp = count("Q9", ["Yes, and I gave up"]);
  const unclear = count("Q13", ["No", "Somewhat"]);
  const q13 = answered("Q13");
  const fmt = function fmt(v: number | null | undefined) {
    return v === null || v === undefined ? "—" : v.toFixed(1);
  };
  const rows = [
    [
      "Q6",
      `${pdf} of ${q6} last shared a document by sending the PDF file`,
      "H5",
      signalTag(share(pdf, q6)),
    ],
    [
      "Q9",
      `${failed} of ${tried} who tried had a fetch fail; ${gaveUp} gave up`,
      "H3, H4",
      signalTag(share(failed, tried)),
    ],
    [
      "Q12",
      `“I know who can still see it”: mean ${fmt(q.Q12?.mean)} / 5`,
      "H7",
      signalTag(likert(q.Q12?.mean)),
    ],
    [
      "Q13",
      `${unclear} of ${q13} unclear on APAAR ID vs roll number`,
      "H8",
      signalTag(share(unclear, q13)),
    ],
    [
      "Q7",
      `“I can find documents quickly”: mean ${fmt(q.Q7?.mean)} / 5`,
      "H2",
      signalTag(likert(q.Q7?.mean)),
    ],
    [
      "Q8",
      `“I can tell which documents are genuine”: mean ${fmt(q.Q8?.mean)} / 5`,
      "H1",
      signalTag(likert(q.Q8?.mean)),
    ],
    [
      "Q14",
      `Overall rating: mean ${fmt(q.Q14?.mean)} / 10 (median ${q.Q14?.median ?? "—"})`,
      "—",
      "—",
    ],
  ];
  return (
    <>
      <SubHead>What the survey says (n = {n})</SubHead>
      <Table
        head={["Item", "Finding", "Tests", "Signal"]}
        rows={rows}
        widths={["12mm", "104mm", "18mm", "40mm"]}
        dense
      />
      <p className="mt-[1.5mm] text-[7.5pt] leading-[1.45] text-ink-2">
        Descriptive only: a small convenience sample of TIET students, so no significance testing.
        Signal rule (set before analysis): a share ≥ 50% supports, 30–49% is mixed; an agreement
        mean ≤ 3.0 supports, ≥ 3.5 does not.
        {cleaning.excluded
          ? ` Data cleaning: ${cleaning.excluded} of ${cleaning.received} submissions were excluded (${cleaning.reason}).`
          : ""}
      </p>
    </>
  );
}

function ResearchMethod(n: number) {
  return (
    <Page number={n}>
      <SectionHead
        num="04"
        kicker="User research"
        title="Survey & user research"
        intro="Two instruments mapped to the hypotheses: story-based interviews to learn why and how, and a 15-question survey to learn how common each problem is (Milestones 2–3)."
      />
      <div className="grid grid-cols-2 gap-[6mm]">
        <div className="rounded-[3mm] bg-surface p-[5mm] ring-1 ring-line">
          <p className="text-[8pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">
            Interviews
          </p>
          <p className="mt-[1mm] font-mono text-[20pt] font-semibold tabular">
            {status.interviews || "14 Qs"}
          </p>
          <P className="text-ink-2">
            {status.interviews
              ? "Interviews conducted. "
              : "A 14-question guide for 5–8 students matching the two personas. "}
            20–25 min, one at a time, consented, coded I1…In. "Tell me about the last time…"
            questions, no leading questions (Appendix A shows the rewrites).
          </P>
        </div>
        <div className="rounded-[3mm] bg-surface p-[5mm] ring-1 ring-line">
          <p className="text-[8pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">Survey</p>
          <p className="mt-[1mm] font-mono text-[20pt] font-semibold tabular">
            {status.surveyN || "15 Qs"}
          </p>
          <P className="text-ink-2">
            {status.surveyN
              ? "Responses received. "
              : "A 15-question form, built by script (research/kit/google-form.gs). "}
            Anonymous Google Form, target ≥ 40 TIET students, distributed with a tracked link.
            Likert items, a 1–10 rating and multi-select frustrations (Appendix B).
          </P>
        </div>
      </div>
      <SubHead>Decision rule, set before collecting data</SubHead>
      <P>
        A hypothesis is <b>validated</b> if at least half of interviewees describe it unprompted
        with no contradicting accounts and the related survey measure points the same way;{" "}
        <b>rejected</b> if most contradict it. Verdicts update automatically from coded interview
        notes.
      </P>
      <SubHead>The survey instrument</SubHead>
      <Table
        head={["#", "Question", "Format", "Tests"]}
        rows={SURVEY_ITEMS.map(function row(q) {
          return [
            <span key="i" className="font-mono font-semibold text-seal">
              {q[0]}
            </span>,
            q[1],
            q[2],
            q[3],
          ];
        })}
        widths={["10mm", "114mm", "30mm", "20mm"]}
        dense
      />
      <p className="mt-[1.5mm] text-[7.5pt] text-ink-2">
        Respondents who answer “Never” to Q2 skip to Q13. No name, email, roll number or ID is
        collected. Analysis: frequencies for single and multi-select items; mean and median for
        scales; open answers coded against H1–H10.
      </p>
    </Page>
  );
}

function SurveyResults(n: number) {
  const q9 = survey.questions?.Q9?.counts ?? {};
  const tried = (survey.n ?? 0) - (q9["Never tried"] ?? 0);
  return (
    <Page number={n}>
      <p className="mb-[2mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        04 • Survey results (Milestone 3)
      </p>
      <h2 className="text-[16pt] font-semibold tracking-[-0.015em]">
        Survey results (n = {survey.n})
      </h2>
      <P className="mb-[3mm] text-ink-2">
        Anonymous Google Form, filled in by students on their own phones. Each chart names the
        question it shows and the hypothesis it tests; bars show the count and the share of
        respondents.
      </P>
      <div className="grid grid-cols-4 gap-[2.5mm]">
        <ProfileTile q="Q1" title="Year of study" />
        <ProfileTile q="Q3" title="Class XII board" />
        <ProfileTile q="Q2" title="Uses DigiLocker" />
        <ProfileTile q="Q4" title="Created an APAAR ID" />
      </div>
      <div className="mt-[3.5mm] grid grid-cols-2 gap-[3.5mm]">
        <ChartCard title="How they last shared a document" note="Q6 · tests H5 (forwarding PDFs)">
          <HBar q="Q6" highlight={["Downloaded the PDF and sent the file (WhatsApp/email)"]} />
        </ChartCard>
        <ChartCard
          title="When they tried to fetch a document"
          note={`Q9 · tests H3, H4 · ${tried} of ${survey.n} had tried`}
        >
          <HBar
            q="Q9"
            highlight={["Yes, and I gave up"]}
            order={["Yes, and I gave up", "Yes, and I fixed it", "No", "Never tried"]}
          />
        </ChartCard>
      </div>
      <ChartCard
        className="mt-[3.5mm]"
        title="How far they agree with three statements"
        note="Q7, Q8, Q12 · 1–5 scale · bars centred on neutral: disagreement to the left, agreement to the right · numbers are respondents"
      >
        <LikertChart />
      </ChartCard>
      <div className="mt-[3.5mm] grid grid-cols-2 gap-[3.5mm]">
        <ChartCard title="DigiLocker, rated out of 10" note="Q14 · overall satisfaction">
          <RatingHistogram />
        </ChartCard>
        <ChartCard
          title="APAAR ID vs college roll number"
          note="Q13 · tests H8 · “Do you know the difference?”"
        >
          <HBar q="Q13" highlight={["No", "Somewhat"]} order={["Yes, clearly", "Somewhat", "No"]} />
        </ChartCard>
      </div>
    </Page>
  );
}

function SurveyResults2(n: number) {
  const open10 = (survey.questions?.Q10?.answers ?? []).filter(function real(a: string) {
    return a.trim().toLowerCase() !== "no";
  });
  const open15 = survey.questions?.Q15?.answers ?? [];
  return (
    <Page number={n}>
      <p className="mb-[3mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        04 • Survey results, continued
      </p>
      <div className="grid grid-cols-2 gap-[3.5mm]">
        <ChartCard
          title="What frustrates them most"
          note="Q11 · up to 3 per person · % of respondents · tests H1–H8"
        >
          <HBar q="Q11" highlight={["Finding the right one"]} />
        </ChartCard>
        <ChartCard
          title="What they have used DigiLocker for"
          note="Q5 · tick all · % of respondents · context for H2, H5"
        >
          <HBar q="Q5" highlight={["Showing ID (e.g. driving licence)"]} />
        </ChartCard>
      </div>
      <SurveyFindings />
      <SubHead>In their own words</SubHead>
      <P className="text-ink-2">
        Open answers were optional and sparse: {open10.length} error description
        {open10.length === 1 ? "" : "s"} for Q10
        {open10.length ? <> (“{open10.join("”, “")}”)</> : null} and {open15.length} comment
        {open15.length === 1 ? "" : "s"} for Q15. The depth behind these numbers comes from the
        interviews (coding frame on the next page).
      </P>
      <Callout title="Implications for the design" tone="ink">
        The strongest signals are where the redesign concentrates: failed fetches that end in giving
        up (F4 guided Get, F5 mismatch resolver), PDF forwarding (F6 controlled sharing) and not
        knowing who can still see a document (F7 access centre). Findability and telling genuine
        documents apart scored better than we assumed, so search (F3) and the issued/uploaded
        distinction (F2) stay, but we no longer present them as the headline problems.
      </Callout>
    </Page>
  );
}

function ResearchFindings(n: number) {
  const themes = affinity.themes ?? [];
  const verdicts = affinity.hypotheses ?? {};
  const rows = assumptions.hypotheses.map(function row(h: Hypothesis) {
    const v = verdicts[h.id];
    return [
      <span key="i" className="font-mono font-semibold text-seal">
        {h.id}
      </span>,
      h.title,
      v ? `${v.support} for · ${v.contra} against` : "—",
      v ? (
        <Tag key="v" kind={v.verdict === "validated" ? "Evidence" : "Hypothesis"}>
          {v.verdict}
        </Tag>
      ) : (
        statusChip(h)
      ),
    ];
  });
  return (
    <Page number={n}>
      <p className="mb-[5mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        04 • Findings (Milestone 3)
      </p>
      <SubHead className="mt-0">
        {themes.length === 0
          ? "Coding frame for the affinity map"
          : "Affinity map: what students told us"}
      </SubHead>
      {themes.length === 0 ? (
        <>
          <P className="mb-[2mm] text-ink-2">
            Interview notes are coded against this frame. Each tag records whether the participant's
            story supports or contradicts the hypothesis; the analysis script groups tags into
            themes and counts how many participants raised each.
          </P>
          <Table
            head={["Code", "What we listen for in a participant's story", "Interview prompt"]}
            rows={CODING_FRAME.map(function row(c) {
              return [
                <span key="c" className="font-mono font-semibold text-seal">
                  {c[0]}
                </span>,
                c[1],
                c[2],
              ];
            })}
            widths={["12mm", "104mm", "58mm"]}
            dense
          />
        </>
      ) : (
        <div className="grid grid-cols-2 gap-[3mm]">
          {themes.slice(0, 8).map(function theme(t) {
            return (
              <div key={t.theme} className="rounded-[3mm] bg-surface p-[3.5mm] ring-1 ring-line">
                <p className="text-[9pt] font-semibold">
                  {t.theme} <span className="font-mono text-ink-2">×{t.frequency}</span>
                </p>
                <p className="mt-[1mm] text-[8.5pt] text-ink-2 italic">
                  “{t.quotes[0]?.text}” ({t.quotes[0]?.participant})
                </p>
              </div>
            );
          })}
        </div>
      )}
      <SubHead>Hypotheses: validated or rejected</SubHead>
      <Table
        head={["#", "Hypothesis", "Interview evidence", "Verdict"]}
        rows={rows}
        widths={["9mm", "100mm", "40mm", "25mm"]}
        dense
      />
    </Page>
  );
}

// ─── 05 Heuristics ──────────────────────────────────────────────────────────────────────
function Heuristics(n: number) {
  const rows = heuristics.items.map(function row(h) {
    return [
      <span key="i" className="font-mono font-semibold text-seal">
        {h.id}
      </span>,
      <b key="h">{h.heuristic}</b>,
      h.issue,
      <span key="s" className="font-mono">
        {h.confirmed && h.severity !== null ? (
          <b>{h.severity}</b>
        ) : (
          <span className="text-warn">{h.proposedSeverity}*</span>
        )}
      </span>,
      h.response,
    ];
  });
  return (
    <Page number={n}>
      <SectionHead
        num="05"
        kicker="Evaluation"
        title="Heuristic evaluation"
        intro="All ten of Nielsen's heuristics, not the four the sample covered. Severity uses Nielsen's 0–4 scale. Each issue is rated by the team for frequency, impact and persistence."
      />
      <Table
        head={["#", "Heuristic", "Issue in the current app", "Sev.", "Redesign response"]}
        rows={rows}
        widths={["9mm", "30mm", "62mm", "11mm", "62mm"]}
        small
      />
      <p className="mt-[2mm] text-[7.5pt] text-ink-2">
        * Severity as rated in the team's expert review. Scale: 0 not a problem · 1 cosmetic · 2
        minor · 3 major · 4 catastrophe.
      </p>
      <div className="mt-auto grid grid-cols-[1fr_70mm] items-end gap-[6mm]">
        <PlotFigure
          options={{
            height: 120,
            width: 400,
            marginLeft: 30,
            x: { label: null },
            y: { domain: [0, 4], ticks: 5, grid: true, label: "severity (proposed)" },
            marks: [
              Plot.barY(heuristics.items, {
                x: "id",
                y: "proposedSeverity",
                fill: "var(--warn)",
                sort: { x: "-y" },
              }),
              Plot.ruleY([0]),
            ],
          }}
        />
        <Callout title="Heuristic review → redesign response">
          Every issue maps to a specific feature (F1–F8) and screen. The same IDs (N1–N10) appear in
          the traceability matrix (§06) and the Before → After boards (§09).
        </Callout>
      </div>
    </Page>
  );
}

// ─── 06 Goals, features, business logic ─────────────────────────────────────────────────
function Goals(n: number) {
  const rows = traceability.features.map(function row(f) {
    return [
      <span key="i" className="font-mono font-semibold text-seal">
        {f.id}
      </span>,
      <b key="n">{f.name}</b>,
      f.goals.join(", "),
      f.problem,
    ];
  });
  return (
    <Page number={n}>
      <SectionHead
        num="06"
        kicker="Requirements"
        title="Goals, features & business logic"
        intro="At most three primary goals and fewer than ten features (MVP rule, Handout 00), keeping the essentials: authentication and settings."
      />
      <div className="grid grid-cols-3 gap-[4mm]">
        {traceability.goals.map(function goal(g) {
          return (
            <div key={g.id} className="rounded-[3mm] bg-ink p-[5mm] text-on-ink">
              <p className="font-mono text-[9pt] text-on-ink/70">{g.id}</p>
              <p className="mt-[1mm] text-[14pt] font-semibold">{g.name}</p>
              <p className="mt-[2mm] text-[8.5pt] leading-snug text-on-ink/80 italic">
                “{g.statement}”
              </p>
            </div>
          );
        })}
      </div>
      <SubHead>Eight features</SubHead>
      <Table
        head={["#", "Feature", "Goal", "User problem it solves"]}
        rows={rows}
        widths={["9mm", "70mm", "16mm", "79mm"]}
        small
      />
      <SubHead>Deliberately left out</SubHead>
      <P className="text-ink-2">
        Document scanning / OCR, family accounts, licence-expiry reminders, chat support, rewards.
        All plausible, but none serves G1–G3 more than the eight above.
      </P>
      <p className="mt-[2mm] text-[8.5pt] text-ink-2">
        Essentials (not counted): {traceability.essentials.join(" · ")}.
      </p>
    </Page>
  );
}

function Workflows(n: number) {
  const flows = [
    {
      id: "W1",
      goal: "G3",
      title: "A recruiter needs your documents by tonight",
      ours: "Home → Share a pack → Placement pack (missing Class XII → Get it now) → What they see (Aadhaar masked; DOB, address off) → 7 days · purpose → link + QR → WhatsApp.",
      alt: "Open each document, download each PDF, forward the files.",
      why: "One flow instead of five; exactly what was asked; expires; reversible; no permanent unmasked Aadhaar.",
    },
    {
      id: "W2",
      goal: "G2",
      title: "Your Class XII marksheet isn't in DigiLocker",
      ours: "Search '12th' → You can get → KSEAB suggested (with reason) → Year 2023? + register number with format hint → consent → fetching (3 stages) → name written differently → resolver → Confirm it's you → seal.",
      alt: "Long issuer list → one form → 'record not found' → give up or visit the board.",
      why: "Recognition over recall; errors prevented by hints and validation; failures explained with ranked next steps.",
    },
    {
      id: "W3",
      goal: "G1",
      title: "Your college asks for your APAAR ID",
      ours: "Academic tab → APAAR card → Copy APAAR ID (one tap) → optional Share APAAR card; 'Which ID goes where?' explains APAAR vs ABC vs roll number.",
      alt: "Search the issued list, open the card, read and retype the number; ask friends what 'ABC ID' means.",
      why: "The most-requested student ID is one tap from a tab, with the explanation beside it.",
    },
  ];
  return (
    <Page number={n}>
      <p className="mb-[3mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        06 • Three common workflows
      </p>
      <h2 className="mb-[5mm] text-[16pt] font-semibold tracking-[-0.015em]">
        Workflows compared with current alternatives
      </h2>
      <div className="space-y-[4mm]">
        {flows.map(function flow(f) {
          return (
            <div key={f.id} className="overflow-hidden rounded-[3mm] ring-1 ring-line">
              <div className="flex items-baseline gap-[3mm] bg-paper-2 px-[5mm] py-[2.5mm]">
                <span className="font-mono text-[10pt] font-semibold text-seal">{f.id}</span>
                <span className="text-[11pt] font-semibold">“{f.title}”</span>
                <span className="ml-auto font-mono text-[8pt] text-ink-2">{f.goal}</span>
              </div>
              <div className="grid grid-cols-3 gap-[4mm] bg-surface px-[5mm] py-[3.5mm] text-[8.5pt] leading-[1.5]">
                <div>
                  <p className="font-semibold text-seal">Our path</p>
                  <p className="mt-[1mm]">{f.ours}</p>
                </div>
                <div>
                  <p className="font-semibold text-ink-2">Today's alternative</p>
                  <p className="mt-[1mm] text-ink-2">{f.alt}</p>
                </div>
                <div>
                  <p className="font-semibold text-verified">Why ours</p>
                  <p className="mt-[1mm]">{f.why}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <Callout className="mt-[4mm]" title="Onboarding, first use and login (required by the brief)">
        Splash with the student-concept notice → three skippable value panels → sign in with mobile
        or Aadhaar → OTP (SMS autofill, resend timer) → PIN (weak-PIN guard) → optional fingerprint
        → <b>auto-discovery</b> ("We found 8 documents issued to you") → locker. The app re-locks
        after 5 minutes idle.
      </Callout>
      <div className="mt-auto flex justify-between">
        {(
          [
            ["m-20-share-1-pack", "W1 · pack"],
            ["m-23-share-4-link", "W1 · link"],
            ["m-31-get-2-who", "W2 · issuer"],
            ["m-40-get-success", "W2 · seal"],
            ["m-61-academic-copied", "W3 · copied"],
          ] as [string, string][]
        ).map(function s([file, label]) {
          return <Phone key={file} src={shot(file)} width={25} alt={label} label={label} />;
        })}
      </div>
    </Page>
  );
}

function Business(n: number) {
  return (
    <Page number={n}>
      <p className="mb-[3mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        06 • Business logic (Milestone 4)
      </p>
      <div className="grid grid-cols-2 gap-[6mm]">
        <div className="space-y-[3mm]">
          <SubHead className="mt-0">How will it acquire users? Why switch?</SubHead>
          <P>
            DigiLocker already has the users; the problem is task success and trust. The redesign
            ships as an opt-in "Try the new DigiLocker" beta and becomes the default when beta
            metrics beat the current flow on success rate and time. It brings <b>speed</b>{" "}
            (everyday-word search, packs), <b>clarity</b> (visible provenance, self-explaining
            errors) and <b>control</b> (masked by default, expiring links, take back). For
            requesters, an expiring link showing only the needed fields is less liability.
          </P>
          <SubHead>Resources and data needed</SubHead>
          <P>
            Issuer APIs with <b>structured failure reasons</b>; issuer field metadata (format, where
            it's printed); field-level selective disclosure; link expiry and revocation
            infrastructure; a maintained bilingual synonym dictionary.
          </P>
          <SubHead>Stakeholders</SubHead>
          <P>
            MeitY / NeGD · UIDAI · issuers (CBSE, state boards, universities, transport departments,
            Income Tax Dept.) · Ministry of Education (APAAR / ABC) · requesters (employers and BGV
            firms, colleges, banks) · students.
          </P>
        </div>
        <div className="space-y-[3mm]">
          <SubHead className="mt-0">Legal and regulatory</SubHead>
          <P>
            <b>Rule 9A</b> (IT Digital Locker Rules, inserted 8 Feb 2017): documents shared from a
            locker may be accepted at par with physical documents, and access "through the URI"
            counts as sharing by the issuer directly (S4). Our link sharing must preserve URI-based,
            issuer-backed access.
          </P>
          <P>
            <b>DPDP Act 2023 / DPDP Rules 2025</b> (notified 14 Nov 2025, 18-month phased
            compliance): a clear, separate consent notice with a specific purpose; Consent Managers
            let people "give, manage, review or withdraw consent" (S6). Our purpose labels, explicit
            consent step and Access centre are designed in that spirit; a deployment needs legal
            review.
          </P>
          <P>
            <b>Aadhaar:</b> only UIDAI's masked format (last 4 digits) by default (S7).{" "}
            <b>Branding:</b> no State Emblem, no official logo.
          </P>
          <SubHead>Social barriers and dealbreakers</SubHead>
          <P>
            Barriers: jargon and low digital literacy (Hindi, plain language), shared phones
            (re-lock), distrust of links (purpose + expiry shown), PDF habit.
          </P>
        </div>
      </div>
      <SubHead>Risk register: potential dealbreakers</SubHead>
      <Table
        head={["Risk", "Likelihood", "Impact", "Mitigation"]}
        rows={[
          [
            "Issuers can't return which field failed",
            "High",
            "Resolver degrades to a generic checklist",
            "Ship the checklist first; request a structured error code (no record / name / DOB) in the issuer onboarding spec",
          ],
          [
            "No policy for holder-confirmed name variants",
            "Medium",
            "'Confirm it's you' unavailable",
            "Route to board correction with a reminder; pilot confirmation with one board",
          ],
          [
            "Recruiters insist on PDFs",
            "Medium",
            "Sharing reverts to downloads",
            "Keep download secondary; verify-portal for requesters (future work)",
          ],
          [
            "Distrust of links as scams",
            "Medium",
            "Low open rate",
            "Recognisable domain, purpose label, issuer seal on the viewer page",
          ],
          [
            "Shared family phones",
            "High",
            "Exposure of documents",
            "PIN re-lock after 5 min; masked by default; hold-to-reveal",
          ],
        ]}
        widths={["48mm", "18mm", "44mm", "64mm"]}
        small
      />
    </Page>
  );
}

function Traceability(n: number) {
  const rows = traceability.features.map(function row(f) {
    return [
      <span key="i" className="font-mono font-semibold text-seal">
        {f.id}
      </span>,
      f.problem,
      f.evidence.length ? (
        f.evidence.join(", ")
      ) : (
        <span key="e" className="text-ink-2">
          Expert review ({f.heuristics.join(", ")})
        </span>
      ),
      f.heuristics.join(", "),
      f.screens.join(", "),
      f.task,
      f.metric,
    ];
  });
  return (
    <Page number={n}>
      <p className="mb-[3mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        06 • Requirement traceability
      </p>
      <h2 className="mb-[2mm] text-[16pt] font-semibold tracking-[-0.015em]">
        Requirement traceability
      </h2>
      <P className="mb-[4mm] text-ink-2">
        Pain point → evidence → heuristic → feature → screens → test task → success metric. Evidence
        fills in automatically from coded interviews and the survey; the metric decides whether the
        feature stays after testing.
      </P>
      <Table
        head={["#", "Pain point", "Evidence", "Heur.", "Screens", "Task", "Success metric"]}
        rows={rows}
        widths={["8mm", "36mm", "18mm", "13mm", "38mm", "11mm", "50mm"]}
        dense
      />
      <SubHead>Coverage: every hypothesis is addressed</SubHead>
      <CoverageMatrix />
      <p className="mt-[1.5mm] text-[7.5pt] text-ink-2">
        † H10 is addressed by a platform decision rather than a feature: a responsive desktop web
        layout with drag-to-download (DECISIONS D-02).
      </p>
    </Page>
  );
}

function CoverageMatrix() {
  const features = traceability.features;
  return (
    <table className="w-full table-fixed border-collapse text-center text-[7pt]">
      <thead>
        <tr>
          <th className="w-[94mm] px-[2mm] py-[1.2mm] text-left font-semibold">Hypothesis</th>
          {features.map(function th(f) {
            return (
              <th key={f.id} className="px-[1mm] py-[1.5mm] font-mono font-semibold text-seal">
                {f.id}
              </th>
            );
          })}
          <th className="px-[1mm] py-[1.5mm] font-mono font-semibold text-ink-2">Web†</th>
        </tr>
      </thead>
      <tbody>
        {assumptions.hypotheses.map(function row(h, i) {
          return (
            <tr key={h.id} className={i % 2 ? "bg-paper-2" : "bg-surface"}>
              <td className="max-w-[92mm] truncate px-[2mm] py-[0.9mm] text-left">
                <span className="font-mono text-seal">{h.id}</span> {h.title}
              </td>
              {features.map(function cell(f) {
                const covered =
                  f.problem.includes(`${h.id} `) ||
                  f.problem.includes(`${h.id};`) ||
                  f.problem.endsWith(h.id);
                return (
                  <td key={f.id} className="py-[0.9mm]">
                    {covered ? (
                      <span className="inline-block size-[2.6mm] rounded-full bg-seal" />
                    ) : (
                      <span className="text-line-strong">·</span>
                    )}
                  </td>
                );
              })}
              <td className="py-[0.9mm]">
                {h.id === "H10" ? (
                  <span className="inline-block size-[2.6mm] rounded-full bg-ink-2" />
                ) : (
                  <span className="text-line-strong">·</span>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

// ─── 07 IA ──────────────────────────────────────────────────────────────────────────────
function Sitemap(n: number) {
  return (
    <Page number={n}>
      <SectionHead
        num="07"
        kicker="Information architecture"
        title="Sitemap"
        intro="Four tabs mirror the three goals plus the Academic hub; Share is a sheet reachable from anywhere rather than a destination. Settings sits behind the avatar."
      />
      <div className="rounded-[3mm] bg-white p-[3mm] ring-1 ring-line">
        <img src="/wire/sitemap.png" alt="Sitemap of the redesign" className="w-full" />
      </div>
      <div className="mt-[6mm] grid grid-cols-4 gap-[4mm]">
        {(
          [
            ["m-10-home", "Tab 1 · Locker", "G1 Find & show"],
            ["m-30-get-1-what", "Tab 2 · Get", "G2 Get what's missing"],
            ["m-50-access-links", "Tab 3 · Access", "G3 Share with control"],
            ["m-60-academic", "Tab 4 · Academic", "APAAR / ABC hub"],
          ] as [string, string, string][]
        ).map(function tab([file, title, goal]) {
          return (
            <div key={file} className="flex flex-col items-center gap-[2mm]">
              <Phone src={shot(file)} width={34} alt={title} />
              <p className="text-[8.5pt] font-semibold">{title}</p>
              <p className="-mt-[1.5mm] text-[7.5pt] text-ink-2">{goal}</p>
            </div>
          );
        })}
      </div>
      <Tag kind="Wireframe" className="mt-auto" />
    </Page>
  );
}

// ─── 08 Wireframes ──────────────────────────────────────────────────────────────────────
function WireframesPage(n: number) {
  const screens = [
    "07-home",
    "09-search",
    "10-get-form",
    "12-mismatch",
    "14-share-d1",
    "16-access",
  ];
  return (
    <Page number={n}>
      <SectionHead
        num="08"
        kicker="Low-fidelity design"
        title="Wireframes · Draft 1a"
        intro="Grayscale, two fonts, ✕ for images, ▷ for video, (L) for the logo, red markup naming each element (Handouts 02–03). The testing copy hides the markup and shows one screen at a time."
      />
      <div className="grid grid-cols-3 gap-[5mm]">
        {screens.map(function wire(s) {
          return (
            <figure key={s} className="flex flex-col items-center gap-[1.5mm]">
              <img src={`/wire/d1/${s}.png`} alt={`Draft 1a wireframe ${s}`} className="w-[44mm]" />
              <figcaption className="text-[7.5pt] text-ink-2">M/{s.slice(3)}</figcaption>
            </figure>
          );
        })}
      </div>
      <div className="mt-auto flex items-center gap-[3mm]">
        <Tag kind="Wireframe" />
        <p className="text-[8pt] text-ink-2">
          All 19 Draft 1a screens (incl. desktop) are in deliverables/Draft 1a/ and live at
          /wire/draft-1.
        </p>
      </div>
    </Page>
  );
}

function FlowsPage(n: number) {
  return (
    <Page number={n}>
      <p className="mb-[3mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        08 • User flows · Draft 1b → 2b
      </p>
      <h2 className="mb-[4mm] text-[16pt] font-semibold tracking-[-0.015em]">
        User flows (Draft 1b): each arrow is a user action
      </h2>
      <p className="mb-[2mm] text-[9pt] font-semibold">Draft 1b · W2 (before)</p>
      <img
        src="/wire/flows-1-w2.png"
        alt="Draft 1b W2 wireflow"
        className="w-full rounded-[2mm] ring-1 ring-line"
      />
      <p className="mt-[5mm] mb-[2mm] text-[9pt] font-semibold">
        Draft 2b · W1 (after) — note the intersection with W2 ("Class XII missing → Get it now")
      </p>
      <img
        src="/wire/flows-2-w1.png"
        alt="Draft 2b W1 wireflow"
        className="w-full rounded-[2mm] ring-1 ring-line"
      />
      <div className="mt-auto flex items-center gap-[3mm]">
        <Tag kind="Wireframe" />
        <p className="text-[8pt] text-ink-2">
          All flows (Onboarding, W1, W2, W3) for both drafts: deliverables/Draft 1b, Draft 2b.
        </p>
      </div>
    </Page>
  );
}

function TestingDraft1(n: number) {
  const rows = changelog.changes.map(function row(c) {
    return [
      <span key="i" className="font-mono font-semibold text-seal">
        {c.id}
      </span>,
      c.screen,
      c.draft1,
      c.draft2,
      c.finding.startsWith("⟦") ? `Heuristic ${c.heuristic}` : c.finding,
    ];
  });
  return (
    <Page number={n}>
      <p className="mb-[3mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        08 • Draft 1 testing → Draft 2 (Milestones 6–7)
      </p>
      <h2 className="mb-[3mm] text-[16pt] font-semibold tracking-[-0.015em]">
        Wizard-of-Oz testing and the Draft 2 changes
      </h2>
      <P className="mb-[3mm]">
        One participant at a time sees one wireframe on screen (/wire/test) while a teammate "plays
        the computer" from a hidden remote (/wire/remote). There are no hotspots and no annotations;
        the participant thinks aloud with no prompting, and follow-ups come only after the session.
      </P>
      <Table
        head={["Role", "Who does what in each session"]}
        rows={[
          [
            "Facilitator",
            "Consent, think-aloud warm-up, reads the task card aloud; never hints or answers 'what does this do?'",
          ],
          [
            "Wizard",
            "Advances screens from /wire/remote in response to the participant's taps; stays silent",
          ],
          ["Observer", "Logs hesitations, wrong paths and quotes per screen on the observer sheet"],
          [
            "Write-up",
            "Per participant: flow tested, observations, follow-up questions and answers, issues found (Draft 1 Testing/P#.md)",
          ],
        ]}
        widths={["24mm", "150mm"]}
        small
      />
      <div className="mb-[3mm]" />
      <Table
        head={["#", "Screen", "Draft 1", "Draft 2", "Driven by"]}
        rows={rows}
        widths={["8mm", "24mm", "52mm", "52mm", "38mm"]}
        small
      />
      <div className="mt-auto grid grid-cols-2 gap-[4mm]">
        <figure>
          <img
            src={shot("d-11-woz-viewer")}
            alt="Participant view"
            className="w-full rounded-[2mm] ring-1 ring-line"
          />
          <figcaption className="mt-[1.5mm] text-[7.5pt] text-ink-2">
            What the participant sees (/wire/test): one screen, no links, no markup.
          </figcaption>
        </figure>
        <figure>
          <img
            src={shot("d-12-woz-remote")}
            alt="Facilitator remote"
            className="w-full rounded-[2mm] ring-1 ring-line"
          />
          <figcaption className="mt-[1.5mm] text-[7.5pt] text-ink-2">
            The wizard's remote (/wire/remote): flows, screens and observer notes.
          </figcaption>
        </figure>
      </div>
    </Page>
  );
}

// ─── 09 Mockups, design system, Before → After ──────────────────────────────────────────
function DesignSystem(n: number) {
  const passes = contrast.pairs.filter(function pass(p) {
    return p.pass;
  }).length;
  const swatches = [
    "paper",
    "surface",
    "ink",
    "seal",
    "verified",
    "self",
    "warn",
    "danger",
  ] as const;
  return (
    <Page number={n}>
      <SectionHead
        num="09"
        kicker="High-fidelity design"
        title="Mockups & design system"
        intro="Design principles: one accent colour (indigo) for actions; green reserved for 'issued and verified'; a generated guilloché pattern printed only on documents sent by an issuer, so provenance is recognisable without reading a label."
      />
      <div className="grid grid-cols-[1fr_74mm] gap-[6mm]">
        <div className="space-y-[4mm]">
          <div className="grid grid-cols-4 gap-[2.5mm]">
            {swatches.map(function sw(name) {
              return (
                <div key={name} className="overflow-hidden rounded-[2mm] ring-1 ring-line">
                  <div className="h-[12mm]" style={{ background: `var(--${name})` }} />
                  <div className="bg-surface px-[2mm] py-[1.5mm]">
                    <p className="text-[7.5pt] font-semibold">{name}</p>
                    <p className="font-mono text-[6.5pt] text-ink-2">{contrast.hex.light[name]}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line">
            <p className="text-[8pt] font-semibold tracking-[0.08em] text-ink-2 uppercase">Type</p>
            <p className="mt-[1mm] text-[20pt] leading-tight font-semibold tracking-[-0.025em]">
              Geist · Interface typeface
            </p>
            <p className="font-mono text-[11pt] tracking-[0.04em]">Geist Mono · XXXX XXXX 4821</p>
            <p className="text-[12pt]" lang="hi">
              Noto Sans Devanagari · आपके दस्तावेज़, अब बिना झंझट।
            </p>
          </div>
          <Callout
            title={`Accessibility: ${passes} / ${contrast.pairs.length} colour pairs pass WCAG 2.2 AA`}
            tone="verified"
          >
            Checked by script on every build, in light and dark. Touch targets ≥ 44 px, no text
            below 12 px, motion swapped for opacity under reduced-motion.
          </Callout>
        </div>
        <div className="space-y-[3mm]">
          <DocCard doc={ananya.docs[0]!} />
          <DocCard
            doc={ananya.docs.find(function upload(d) {
              return d.provenance === "uploaded";
            })!}
          />
          <p className="text-[7.5pt] text-ink-2">
            Issued (stock + guilloché + seal) vs uploaded (dashed paper, no seal): the core
            usability fix, made structural (D-04).
          </p>
        </div>
      </div>
      <div className="mt-auto flex items-center gap-[3mm]">
        <Tag kind="Mockup" />
        <p className="text-[8pt] text-ink-2">
          Full system with every component and state: /system (developer hand-off).
        </p>
      </div>
    </Page>
  );
}

function BeforeAfter(
  n: number,
  boards: {
    title: string;
    before: string;
    after: string;
    afterLabel: string;
    callout: string;
    heuristic: string;
  }[],
) {
  return (
    <Page number={n}>
      <p className="mb-[3mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        09 • Before → After
      </p>
      <div className="flex flex-1 flex-col justify-between gap-[5mm]">
        {boards.map(function board(b) {
          return (
            <div
              key={b.title}
              className="grid grid-cols-[46mm_10mm_46mm_1fr] items-center gap-[3mm] rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line"
            >
              {hasCurrent(b.before) ? (
                <Phone
                  src={`/current/${b.before}`}
                  width={44}
                  alt={`Current app: ${b.title}`}
                  label="Before · current app"
                />
              ) : (
                <BeforeCard heuristic={b.heuristic} />
              )}
              <ArrowRight className="mx-auto size-[6mm] text-ink-3" strokeWidth={1.5} />
              <Phone src={shot(b.after)} width={44} alt={b.afterLabel} label="After · redesign" />
              <div>
                <p className="font-mono text-[8pt] text-seal">{b.heuristic}</p>
                <p className="mt-[1mm] text-[12pt] font-semibold tracking-[-0.01em]">{b.title}</p>
                <p className="mt-[1.5mm] text-[9pt] leading-[1.5] text-ink-2 text-pretty">
                  {b.callout}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-[3mm] flex items-center gap-[3mm]">
        <Tag kind="Mockup" />
        <p className="text-[8pt] text-ink-2">
          "After" screens are captured from the prototype. "Before" describes the current app's
          behaviour as recorded in the heuristic evaluation (§05); we do not redraw the official
          interface.
        </p>
      </div>
    </Page>
  );
}

// ─── 10 Prototype ───────────────────────────────────────────────────────────────────────
function FlowStrip({
  title,
  shots,
  caption,
}: {
  title: string;
  shots: [string, string][];
  caption: string;
}) {
  return (
    <div>
      <p className="text-[10pt] font-semibold">{title}</p>
      <p className="mb-[2mm] text-[8pt] text-ink-2">{caption}</p>
      <div className="flex items-start gap-[2mm]">
        {shots.map(function step([file, label], i) {
          return (
            <div key={file} className="flex items-start gap-[2mm]">
              {i > 0 ? (
                <ArrowRight
                  className="mt-[18mm] size-[4mm] shrink-0 text-ink-3"
                  strokeWidth={1.5}
                />
              ) : null}
              <Phone src={shot(file)} width={25} alt={label} label={label} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PrototypeIntro(n: number) {
  return (
    <Page number={n}>
      <SectionHead
        num="10"
        kicker="Interactive validation"
        title="Prototype · Draft 3 → 4"
        intro="A high-fidelity, interactive prototype detailed enough to hand to a developer, including onboarding, first use and login. Because it's a prototype, the transitions are the user flows (Handout 00)."
      />
      <div className="grid grid-cols-[1fr_52mm] gap-[6mm]">
        <div className="space-y-[2.5mm] text-[9pt]">
          {[
            [
              "Every state",
              "Loading skeletons, empty, error, offline, success: any screen accepts ?state=…",
            ],
            [
              "Bilingual",
              "English / हिंदी toggle; a typed dictionary means a missing Hindi string fails the build.",
            ],
            ["Installable", "PWA: testers install it on their own phone from the /try QR code."],
            [
              "Desktop web",
              "Wallet grid + detail pane, share modal, ⌘K search, drag a document onto a portal's upload box.",
            ],
            [
              "Instrumented",
              "Test mode records time on task, taps, misclicks, SEQ and SUS; first-click heatmaps.",
            ],
            [
              "Verified",
              "Playwright end-to-end tests run onboarding, W1, both W2 paths, W3, revoke + undo, Hindi search; reachability audit at 3 phone sizes.",
            ],
            [
              "Live backend",
              "Real share links across devices, live views, take back; sign-ups and test sessions stored (next page).",
            ],
          ].map(function row([k, v]) {
            return (
              <div
                key={k}
                className="grid grid-cols-[28mm_1fr] gap-[3mm] border-b border-line pb-[2mm]"
              >
                <p className="font-semibold">{k}</p>
                <p className="text-ink-2">{v}</p>
              </div>
            );
          })}
        </div>
        <div className="flex flex-col items-center gap-[3mm] rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line">
          {team.prototypeUrl ? (
            <QRCodeSVG value={team.prototypeUrl} size={150} />
          ) : (
            <DataNeeded
              what="QR to the deployed prototype"
              file="apps/docs/src/content/team.json (prototypeUrl)"
            />
          )}
          <p className="text-center font-mono text-[7pt] break-all text-ink-2">{PROTOTYPE}</p>
          <p className="text-center text-[7.5pt] text-ink-2">
            Run locally: pnpm install &amp;&amp; pnpm dev
          </p>
        </div>
      </div>
      <div className="mt-[6mm] flex justify-between">
        {(
          [
            ["m-01-splash", "Splash"],
            ["m-05-otp", "OTP autofill"],
            ["m-09-discovery-found", "First-use discovery"],
            ["m-10-home", "Wallet home"],
            ["m-12-doc-issued", "Document"],
          ] as [string, string][]
        ).map(function s([file, label]) {
          return <Phone key={file} src={shot(file)} width={30} alt={label} label={label} />;
        })}
      </div>
      <Tag kind="Prototype" className="mt-auto" />
    </Page>
  );
}

function PrototypeFlows(n: number) {
  return (
    <Page number={n}>
      <p className="mb-[4mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        10 • Main user flows in the prototype
      </p>
      <div className="flex flex-1 flex-col justify-between">
        <FlowStrip
          title="W1 · Sharing documents with a recruiter"
          caption="Pack → what they see (masked) → expiry & purpose → link + QR"
          shots={[
            ["m-10-home", "Home"],
            ["m-20-share-1-pack", "Pack"],
            ["m-21-share-2-reveal", "Reveal"],
            ["m-22-share-3-terms", "Expiry"],
            ["m-23-share-4-link", "Link"],
          ]}
        />
        <FlowStrip
          title="W2 · Class XII isn't in DigiLocker"
          caption="Suggested issuer → hints + validation → mismatch explained → confirm → seal"
          shots={[
            ["m-31-get-2-who", "Issuer"],
            ["m-33-get-3-error", "Validation"],
            ["m-36-get-mismatch", "Resolver"],
            ["m-38-get-confirm-otp", "Confirm"],
            ["m-40-get-success", "Seal"],
          ]}
        />
        <FlowStrip
          title="W3 · APAAR ID · and taking access back"
          caption="One tap to copy; links with live expiry; take back with undo"
          shots={[
            ["m-60-academic", "Academic"],
            ["m-61-academic-copied", "Copied"],
            ["m-50-access-links", "Access"],
            ["m-51-access-revoke-confirm", "Confirm"],
            ["m-52-access-revoked-undo", "Undo"],
          ]}
        />
      </div>
      <Tag kind="Prototype" className="mt-[3mm]" />
    </Page>
  );
}

function PrototypeStates(n: number) {
  return (
    <Page number={n}>
      <p className="mb-[4mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        10 • States, languages, desktop
      </p>
      <div className="flex justify-between">
        {(
          [
            ["m-11-home-loading", "Loading"],
            ["m-11-home-empty", "Empty"],
            ["m-11-home-offline", "Offline"],
            ["m-42-get-notfound", "No record"],
            ["m-80-home-hi", "हिंदी"],
            ["m-83-home-dark", "Dark"],
          ] as [string, string][]
        ).map(function s([file, label]) {
          return <Phone key={file} src={shot(file)} width={26} alt={label} label={label} />;
        })}
      </div>
      <p className="mt-[7mm] mb-[2mm] text-[10pt] font-semibold">
        Desktop web (1440): wallet grid + detail pane, and the share modal
      </p>
      <div className="grid grid-cols-2 gap-[4mm]">
        <img
          src={shot("d-02-detail")}
          alt="Desktop wallet with detail pane"
          className="w-full rounded-[2mm] ring-1 ring-line"
        />
        <img
          src={shot("d-03-share-modal")}
          alt="Desktop share modal"
          className="w-full rounded-[2mm] ring-1 ring-line"
        />
        <img
          src={shot("d-04-search")}
          alt="Desktop command search"
          className="w-full rounded-[2mm] ring-1 ring-line"
        />
        <img
          src={shot("d-05-get")}
          alt="Desktop get a document"
          className="w-full rounded-[2mm] ring-1 ring-line"
        />
      </div>
      <p className="mt-[5mm] mb-[2mm] text-[10pt] font-semibold">
        Developer hand-off: the design system, live in the same codebase
      </p>
      <div className="h-[58mm] overflow-hidden rounded-[2mm] ring-1 ring-line">
        <img src={shot("d-09-system")} alt="Design system page" className="w-full" />
      </div>
      <Tag kind="Prototype" className="mt-auto" />
    </Page>
  );
}

function BackendPage(n: number) {
  return (
    <Page number={n}>
      <p className="mb-[3mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
        10 • Working backend
      </p>
      <h2 className="mb-[2mm] text-[16pt] font-semibold tracking-[-0.015em]">
        Working backend: sharing across devices
      </h2>
      <P className="mb-[4mm] text-ink-2">
        The prototype runs on a live backend (Supabase: Postgres with row-level security, Mumbai
        region). A link created in the app opens on any phone, shows only what was revealed, counts
        views live in the sender's Access centre, and when the sender takes it back, the recipient's
        already-open page flips to “revoked” within seconds. Sign-ups and usability-test sessions
        are stored in the same database.
      </P>
      <div className="flex items-start justify-between gap-[3mm]">
        {(
          [
            ["m-25-share-live", "1 · Sender: live link"],
            ["m-95-recipient", "2 · Recipient's phone"],
            ["m-96-recipient-revoked", "3 · After take back"],
          ] as [string, string][]
        ).map(function s([file, label]) {
          return <Phone key={file} src={shot(file)} width={46} alt={label} label={label} />;
        })}
      </div>
      <div className="mt-[6mm] grid grid-cols-[1fr_74mm] gap-[5mm]">
        <figure>
          <img
            src={shot("d-14-live-projector")}
            alt="Presenter live demo"
            className="w-full rounded-[2mm] ring-1 ring-line"
          />
          <figcaption className="mt-[1.5mm] text-[7.5pt] text-ink-2">
            Presenter mode (/app/live): the audience scans, the count climbs on the projector, “Take
            back access” revokes every phone.
          </figcaption>
        </figure>
        <Table
          head={["Guarantee", "How it's enforced"]}
          rows={[
            ["No one reads others' data", "No table access; validating server functions only"],
            ["No fake documents", "Links store references; viewer renders built-in fictional data"],
            ["Links die on time", "Expiry checked server-side; max 31 days"],
            ["Take back works everywhere", "Open pages re-check status every 4 s"],
            ["Privacy", "Only voluntary sign-ups stored; no ID numbers, OTPs or logins"],
          ]}
          small
        />
      </div>
      <p className="mt-auto text-[7.5pt] text-ink-2">
        Verified by 25 automated backend checks and 3 cross-device browser tests (docs/SECURITY.md,
        docs/QA.md).
      </p>
      <Tag kind="Prototype" className="mt-[2mm]" />
    </Page>
  );
}

// ─── 11 Testing ─────────────────────────────────────────────────────────────────────────

function Testing(n: number) {
  const rounds: Record<string, RoundMetrics> = metrics.rounds ?? {};
  const roundNames = Object.keys(rounds);
  const tasks = [
    ["T0", "Onboarding", "Set the app up on this phone"],
    ["T1", "W1", "Send a recruiter what they need tonight"],
    ["T2", "W2", "Get the Class XII marksheet into the app"],
    ["T3", "W3", "Copy the APAAR ID for a form"],
    ["T4", "Access", "Make sure the hackathon lead can't open the documents"],
  ];
  return (
    <Page number={n}>
      <SectionHead
        num="11"
        kicker="Validation"
        title="Usability testing"
        intro="The sample report recommends reporting participants, task scenarios, success rate, difficulties, feedback and changes. Our protocol covers all of it, measured the same way for every participant by the prototype's test mode, with a benchmark against the current app."
      />
      <Table
        head={["Task", "Workflow", "Scenario (read aloud, non-leading)"]}
        rows={tasks.map(function row(t) {
          return [
            <span key="t" className="font-mono font-semibold text-seal">
              {t[0]}
            </span>,
            t[1],
            t[2],
          ];
        })}
        widths={["14mm", "22mm", "138mm"]}
        dense
      />
      <SubHead>
        {roundNames.length === 0 ? "Pass criteria, fixed before testing" : "Results by round"}
      </SubHead>
      {roundNames.length === 0 ? (
        <Table
          head={["Task", "Feature", "Pass criterion"]}
          rows={(
            traceability.features as { id: string; name: string; task: string; metric: string }[]
          ).map(function row(f) {
            return [
              <span key="t" className="font-mono font-semibold text-seal">
                {f.task}
              </span>,
              `${f.id} ${f.name}`,
              f.metric,
            ];
          })}
          widths={["18mm", "70mm", "86mm"]}
          dense
        />
      ) : (
        roundNames.map(function round(name) {
          const r = rounds[name]!;
          return (
            <div key={name} className="mb-[3mm]">
              <p className="mb-[1.5mm] text-[9pt] font-semibold">
                {name} · n = {r.n} · SUS {r.meanSus ?? "—"} (average ≈ 68)
              </p>
              <Table
                head={["Task", "Attempts", "Success", "Median time", "Misclicks", "SEQ"]}
                rows={Object.entries(r.tasks).map(function row([id, t]) {
                  return [
                    id,
                    t.attempts,
                    `${Math.round(t.successRate * 100)}%`,
                    t.medianTimeSec === null ? "—" : `${t.medianTimeSec} s`,
                    t.meanMisclicks ?? "—",
                    t.meanSeq ?? "—",
                  ];
                })}
                small
              />
            </div>
          );
        })
      )}
      <div className="mt-[4mm] grid grid-cols-2 gap-[4mm]">
        {benchmark.available ? (
          <Callout title="Current app vs redesign" tone="verified">
            Measured in a counterbalanced within-subjects benchmark; see the chart in the deck and
            research/synthesis/benchmark.json.
          </Callout>
        ) : (
          <Callout title="Benchmark: current app vs redesign">
            Same participants, same tasks, counterbalanced order (half start with the current app).
            Compared: success rate and median time.
          </Callout>
        )}
        <Callout title="Rounds and iteration">
          Draft 3 Testing → fixes in Draft 4/CHANGES.md → Draft 4 Testing on the same tasks, so each
          metric shows whether the iteration worked.
        </Callout>
      </div>
      <div className="mt-auto">
        <Table
          head={["Metric", "Definition"]}
          rows={[
            [
              "Success",
              "Task's success event fires (e.g. a link with ≥ 3 documents is created) before the participant gives up",
            ],
            [
              "Time on task",
              "From 'Start task' to the success event (successful attempts only; median reported)",
            ],
            ["Misclicks", "Taps on nothing interactive, logged in 390×844 coordinates"],
            ["SEQ", "Single Ease Question after each task, 1 (very difficult) to 7 (very easy)"],
            [
              "SUS",
              "System Usability Scale, 10 items, scored 0–100; ~68 is the commonly cited average",
            ],
          ]}
          widths={["24mm", "150mm"]}
          dense
        />
      </div>
    </Page>
  );
}

// ─── 12 Growth ──────────────────────────────────────────────────────────────────────────
function Growth(n: number) {
  return (
    <Page number={n}>
      <SectionHead
        num="12"
        kicker="Growth"
        title="Landing page & campaign"
        intro="Milestone 10: a public landing page with a sign-up form and a deal for early users. Milestone 11: a two-week campaign timed to the points at which students already use DigiLocker (admissions, APAAR drives, placements)."
      />
      <div className="grid grid-cols-[1fr_40mm] gap-[5mm]">
        <img
          src={shot("d-10-landing")}
          alt="Landing page, desktop"
          className="w-full rounded-[2mm] ring-1 ring-line"
        />
        <Phone src={shot("m-90-landing")} width={38} alt="Landing page, mobile" />
      </div>
      <p className="mt-[2mm] font-mono text-[8pt] text-ink-2">{LANDING}</p>
      <div className="mt-[4mm] grid grid-cols-2 gap-[5mm]">
        <div>
          <SubHead className="mt-0">The page</SubHead>
          <P className="text-ink-2">
            Hero above the fold with a live demo built from the real prototype components; sourced
            stats; Find · Get · Share; privacy by design; FAQ; a one-column form asking only name,
            email, college and year, never Aadhaar, OTPs or logins. First 500 sign-ups get beta
            access and a Founding Tester badge.
          </P>
        </div>
        <div>
          <SubHead className="mt-0">The campaign</SubHead>
          <Table
            head={["Channel", "Why it reaches students"]}
            rows={[
              ["Placement cell + APAAR drives", "Present at the exact moment of pain"],
              ["QR standees (admin, mess)", "High footfall where problems surface"],
              ["Reels: 'DigiLocker in 10 s'", "Where attention is; problem-first hooks"],
              ["WhatsApp groups", "Default forwarding behaviour"],
              ["LinkedIn case study", "Reaches recruiters on the other side"],
              ["Fest stall: 'Beat the clock'", "Turns testing into a game"],
            ]}
            small
          />
        </div>
      </div>
      <p className="mt-auto text-[8pt] text-ink-2">
        Full plan with the 30-second promo shot list, calendar, UTM scheme and KPIs: Written
        Answers/M11.md.
      </p>
    </Page>
  );
}

// ─── 13 Conclusion ──────────────────────────────────────────────────────────────────────
function Conclusion(n: number) {
  return (
    <Page number={n}>
      <SectionHead num="13" kicker="Reflection" title="Conclusion, limitations & future work" />
      <div className="grid grid-cols-2 gap-[7mm]">
        <div className="space-y-[3mm]">
          <SubHead className="mt-0">What we did</SubHead>
          <P>
            We framed DigiLocker's usability problems as ten testable hypotheses, evaluated the
            current app against all ten of Nielsen's heuristics, reduced the product to three goals
            and eight traceable features, and carried them from sitemap to rough wireframes to a
            measured, bilingual, installable prototype with a design system a developer could build
            from.
          </P>
          <SubHead>Limitations</SubHead>
          <ul className="space-y-[1.5mm] text-[9pt] leading-[1.5]">
            <li>
              • <b>User evidence is the next step.</b> The pain points rest on an expert heuristic
              review and cited sources; until the interviews, survey and test rounds described here
              are run, they stay labelled as hypotheses.
            </li>
            <li>
              • <b>Students only.</b> Older, less-literate and rural users may need different
              defaults (voice, larger type, assisted mode).
            </li>
            <li>
              • <b>Issuer dependency.</b> The mismatch resolver needs structured failure data and a
              holder-confirmation policy that may not exist.
            </li>
            <li>
              • <b>Illustrative formats.</b> Field formats and issuer suggestions are plausible
              examples, not verified specifications (D-11).
            </li>
            <li>
              • <b>Small samples.</b> 3–5 users per round finds most problems (NN/g) but can't
              establish statistical significance.
            </li>
          </ul>
        </div>
        <div className="space-y-[3mm]">
          <SubHead className="mt-0">Future work</SubHead>
          <ul className="space-y-[1.5mm] text-[9pt] leading-[1.5]">
            <li>
              • <b>Selective disclosure proofs:</b> "prove I'm over 18" or "prove I passed Class
              XII" without revealing the date of birth or marks.
            </li>
            <li>
              • <b>Requester-side verify portal:</b> recruiters and colleges see exactly what was
              shared, its purpose and expiry, and verify it with the issuer in one click.
            </li>
            <li>
              • <b>One-tap admission verification</b> for colleges, replacing photocopy queues.
            </li>
            <li>
              • <b>Consent-manager integration</b> as the DPDP consent-manager framework matures.
            </li>
            <li>
              • <b>Assisted mode</b> for family members helping elders, with on-device voice in
              regional languages.
            </li>
          </ul>
          <Callout title="Data integrity" tone="ink">
            Nothing in this report is invented. Every number traces to a cited source or to raw
            files in research/, and every claim not yet tested with users is labelled as a
            hypothesis.
          </Callout>
        </div>
      </div>
      <SubHead>Where each milestone lives</SubHead>
      <div>
        <Table
          dense
          head={["Milestone", "Artefact", "Milestone", "Artefact"]}
          rows={[
            [
              "0a–0c Idea, tools, Elly",
              "Written Answers/M0.md",
              "6 Draft 1 Testing",
              "Draft 1 Testing/ (WoZ)",
            ],
            [
              "1 Persona + assumptions",
              "M1.md · §02–03",
              "7 Draft 2a / 2b",
              "Draft 2a/, Draft 2b/ · change log §08",
            ],
            ["2 Questions", "M2.md · Appendix A–B", "8a Prototype", "Draft 3/ · §10 · /m, /d"],
            [
              "3 Interviews + findings",
              "M3.md · §04",
              "8b Two more rounds",
              "Draft 3 Testing/, Draft 4/, Draft 4 Testing/",
            ],
            ["4 Goals, features, logic", "M4.md · §06", "9 Final + demo", "Final/ (demo.mp4)"],
            [
              "3 workflows · heuristics",
              "M4.md · §05–06",
              "10–11 Landing, campaign",
              "M10.md, M11.md · §12",
            ],
            [
              "5a / 5b Wireframes, flows",
              "Draft 1a/, Draft 1b/ · §07–08",
              "Write-up · M5–9 summary",
              "M5-9_SUMMARY.md · this report",
            ],
          ]}
          widths={["34mm", "52mm", "34mm", "54mm"]}
          small
        />
      </div>
    </Page>
  );
}

// ─── Appendices ─────────────────────────────────────────────────────────────────────────
function AppendixInstruments(n: number) {
  return (
    <Page number={n}>
      <SectionHead num="A–C" kicker="Appendices" title="Research instruments" />
      <div className="grid grid-cols-2 gap-[6mm] text-[8.5pt] leading-[1.5]">
        <div>
          <p className="font-semibold text-seal">A · Interview guide (condensed)</p>
          <ol className="mt-[1.5mm] list-decimal space-y-[1mm] pl-[4mm]">
            <li>
              Tell me about the last time someone asked you for a document. What happened, step by
              step?
            </li>
            <li>How did you actually send it? What did the other person receive?</li>
            <li>After you sent it, what happened to that copy?</li>
            <li>Have you ever needed a document that wasn't in DigiLocker? Tell me about it.</li>
            <li>Has anything failed or shown an error? What did it say? What did you do?</li>
            <li>How do you know which documents an office will accept?</li>
            <li>What do you know about APAAR or the Academic Bank of Credits?</li>
            <li>What do you remember from your first time using DigiLocker?</li>
            <li>Do you handle these documents on a laptop? When?</li>
          </ol>
          <p className="mt-[3mm] font-semibold">Leading → neutral (examples)</p>
          <Table
            head={["Rejected", "Asked instead"]}
            rows={[
              [
                "Would you use a feature that hides your Aadhaar?",
                "Walk me through how you sent it.",
              ],
              ["Is it hard to find your marksheet?", "Where did you look first?"],
              ["Do you worry about privacy?", "After you sent it, what happened to that copy?"],
            ]}
            small
          />
        </div>
        <div>
          <p className="font-semibold text-seal">B · Survey (15 questions)</p>
          <p className="mt-[1.5mm] text-ink-2">
            Year · usage frequency · Class XII board · APAAR created? · uses (multi) · how you last
            sent a document · "I can find documents quickly" (1–5) · "I can tell which documents are
            genuine" (1–5) · fetch failures · error text · top frustrations (≤ 3) · "I know who can
            still see it" (1–5) · APAAR vs roll number · rating out of 10 · open comment.
          </p>
          <p className="mt-[3mm] font-semibold text-seal">C · Session protocol</p>
          <p className="mt-[1.5mm] text-ink-2">
            Consent → think-aloud script → tasks T0–T4 read verbatim → silence (only "What are you
            thinking right now?") → SEQ after each task → SUS at the end → follow-up questions only
            after all tasks. Wizard-of-Oz for Draft 1; test mode for Drafts 3–4; counterbalanced
            current-app benchmark.
          </p>
          <p className="mt-[3mm] text-ink-2">
            Full texts: research/kit/interview-guide.md, survey.md, session-protocol.md,
            benchmark-current-app.md.
          </p>
        </div>
      </div>
    </Page>
  );
}

function AppendixData(n: number) {
  const index = [
    [
      "research/raw/interviews/I*.md",
      "Coded interview notes",
      status.interviews ? `${status.interviews} files` : "fieldwork",
    ],
    [
      "research/raw/survey.csv",
      "Survey export",
      status.surveyN ? `${status.surveyN} responses` : "fieldwork",
    ],
    [
      "research/raw/sessions/*.json",
      "Test-mode session exports",
      status.sessions ? `${status.sessions} sessions` : "fieldwork",
    ],
    [
      "research/raw/benchmark.csv",
      "Current-app benchmark",
      status.benchmark ? "present" : "fieldwork",
    ],
    [
      "research/current-app/*.png",
      "Redacted current-app screenshots",
      (currentApp.files as string[]).length
        ? `${(currentApp.files as string[]).length} files`
        : "fieldwork",
    ],
    [
      "research/synthesis/*.json",
      "Generated synthesis (assumptions, personas, heuristics, affinity, metrics)",
      "generated",
    ],
    ["deliverables/Draft */", "Wireframes, flows, testing write-ups, prototype screens", "present"],
  ];
  return (
    <Page number={n}>
      <SectionHead
        num="D"
        kicker="Appendix"
        title="Raw-data index"
        intro="Every number in this report is generated from these files by one command (pnpm build:docs). Raw identifiable material (recordings, consent forms) never leaves the team's machines."
      />
      <Table
        head={["Path", "Contents", "Status"]}
        rows={index}
        widths={["62mm", "80mm", "32mm"]}
        small
      />
      <SubHead>Reproducing the report</SubHead>
      <div className="rounded-[3mm] bg-ink p-[5mm] font-mono text-[8.5pt] leading-[1.7] text-on-ink">
        <p>pnpm install</p>
        <p>pnpm research # raw data → research/synthesis/*.json</p>
        <p>pnpm build:docs # charts, written answers, report PDF, deck PDF + PNGs</p>
      </div>
    </Page>
  );
}

function AppendixSources(n: number) {
  return (
    <Page number={n}>
      <SectionHead num="E" kicker="Appendix" title="Sources" />
      <Table
        head={["ID", "Fact", "Grade", "Accessed"]}
        rows={sources.map(function row(s) {
          return [
            <span key="i" className="font-mono">
              {s.id}
            </span>,
            s.fact.replace(/\*\*/g, ""),
            s.grade,
            s.accessed,
          ];
        })}
        widths={["10mm", "130mm", "14mm", "20mm"]}
        small
      />
      <p className="mt-[2mm] text-[7.5pt] text-ink-2">
        P = primary text read by us · S = secondary (agency or news copy of an official statement).
        Full URLs: docs/SOURCES.md.
      </p>
    </Page>
  );
}

function AppendixImplementation(n: number) {
  return (
    <Page number={n}>
      <SectionHead
        num="F"
        kicker="Appendix"
        title="How it would be built"
        intro="High-level logic flow of the redesign on top of DigiLocker's existing roles: issuers push or expose documents by URI, requesters access them with the holder's consent (Rule 9A; partner API with OAuth 2.0 and PKCE, S4 and S8)."
      />
      <div className="rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line">
        <Architecture />
      </div>
      <SubHead>Logic flow, step by step</SubHead>
      <div className="grid grid-cols-3 gap-[4mm] text-[8.5pt] leading-[1.5]">
        {[
          [
            "Find",
            [
              "Query normalised (case, script, punctuation)",
              "Synonym map → document type ('दसवीं' → class10)",
              "Fuzzy match on titles and issuers",
              "Results split: in your locker / you can get / packs",
            ],
          ],
          [
            "Get",
            [
              "Type chosen → likely issuer from profile state",
              "Issuer field spec drives hints + validation",
              "Consent recorded → issuer Pull API",
              "Success → URI saved; failure → reason → resolver",
            ],
          ],
          [
            "Share",
            [
              "Pack or documents → field policy (masked default)",
              "Expiry + purpose attached to the grant",
              "Expiring link + QR minted; each view logged",
              "Revoke invalidates the grant immediately",
            ],
          ],
        ].map(function col([title, steps]) {
          return (
            <div
              key={title as string}
              className="rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line"
            >
              <p className="text-[10pt] font-semibold text-seal">{title as string}</p>
              <ol className="mt-[1.5mm] list-decimal space-y-[1mm] pl-[4mm]">
                {(steps as string[]).map(function step(st) {
                  return <li key={st}>{st}</li>;
                })}
              </ol>
            </div>
          );
        })}
      </div>
      <SubHead>Prototype technology (named)</SubHead>
      <P className="text-ink-2">
        React 19 + TypeScript (strict) + Vite 8 · Supabase (Postgres, row-level security, anonymous
        auth, security-definer functions) as the live backend · Tailwind CSS 4 with OKLCH tokens ·
        Radix + Vaul + Sonner + cmdk (shadcn pattern) · Motion · Zustand · React Router · Fuse.js +
        bilingual synonym map · qrcode.react · React Flow (sitemap, wireflows) · PWA · Playwright +
        axe-core + Lighthouse for testing and document generation · Observable Plot for every chart
        in this report.
      </P>
    </Page>
  );
}

// ─── Assembly ───────────────────────────────────────────────────────────────────────────
export function Report() {
  const boardsA = [
    {
      title: "Issued or uploaded, at a glance",
      before: "04-issued-list.png",
      after: "m-10-home",
      afterLabel: "Wallet home",
      callout:
        "Issued documents become printed 'stock' cards with the issuer's guilloché and a seal; uploads are dashed paper. Provenance is structural, not a label.",
      heuristic: "N4 · Consistency & standards",
    },
    {
      title: "Search that speaks student",
      before: "07-search-12th.png",
      after: "m-17-search-12th",
      afterLabel: "Search '12th'",
      callout:
        "'12th', 'दसवीं', 'licence' work. Results show what's in your locker and what you can get, so a missing document is no longer a dead end.",
      heuristic: "N2 · Match the real world",
    },
  ];
  const boardsB = [
    {
      title: "Errors that explain themselves",
      before: "13-fetch-error.png",
      after: "m-36-get-mismatch",
      afterLabel: "Resolver",
      callout:
        "'Record not found' becomes: what happened (side-by-side), why (initials), and ranked next steps.",
      heuristic: "N9 · Recover from errors",
    },
    {
      title: "Share only what's needed",
      before: "15-share-options.png",
      after: "m-21-share-2-reveal",
      afterLabel: "What they see",
      callout:
        "Aadhaar masked and optional fields off by default; expiry and purpose on every link; take back anytime.",
      heuristic: "N3 · User control",
    },
  ];

  const defs: PageDef[] = [
    { render: Cover },
    {
      render: function contents() {
        return null;
      },
    },
    { toc: { num: "—", title: "Executive summary" }, render: Summary },
    { toc: { num: "01", title: "Introduction" }, render: Introduction },
    { render: ProcessPage },
    { toc: { num: "02", title: "Pain points" }, render: PainPoints },
    {
      toc: { num: "03", title: "Personas" },
      render: function p1(n) {
        return PersonaPage(n, personas.personas[0]!, true);
      },
    },
    {
      render: function p2(n) {
        return PersonaPage(n, personas.personas[1]!, false);
      },
    },
    { toc: { num: "04", title: "Survey & user research" }, render: ResearchMethod },
    ...(survey.available && (survey.n ?? 0) > 0
      ? [{ render: SurveyResults }, { render: SurveyResults2 }]
      : []),
    { render: ResearchFindings },
    { toc: { num: "05", title: "Heuristic evaluation" }, render: Heuristics },
    { toc: { num: "06", title: "Goals, features & business logic" }, render: Goals },
    { render: Workflows },
    { render: Business },
    { render: Traceability },
    { toc: { num: "07", title: "Sitemap" }, render: Sitemap },
    { toc: { num: "08", title: "Wireframes, flows & Draft 1 testing" }, render: WireframesPage },
    { render: FlowsPage },
    { render: TestingDraft1 },
    { toc: { num: "09", title: "Mockups, design system & Before → After" }, render: DesignSystem },
    {
      render: function ba1(n) {
        return BeforeAfter(n, boardsA);
      },
    },
    {
      render: function ba2(n) {
        return BeforeAfter(n, boardsB);
      },
    },
    { render: ComparisonPage1 },
    { render: ComparisonPage2 },
    { toc: { num: "10", title: "Prototype" }, render: PrototypeIntro },
    { render: PrototypeFlows },
    { render: PrototypeStates },
    { render: InclusivePage },
    { render: ExportPage },
    { render: BackendPage },
    { render: SequencePage },
    { toc: { num: "11", title: "Usability testing" }, render: Testing },
    { toc: { num: "12", title: "Growth: landing page & campaign" }, render: Growth },
    { toc: { num: "13", title: "Conclusion, limitations & future work" }, render: Conclusion },
    { toc: { num: "A–C", title: "Appendix: research instruments" }, render: AppendixInstruments },
    { toc: { num: "D", title: "Appendix: raw-data index" }, render: AppendixData },
    { toc: { num: "E", title: "Appendix: sources" }, render: AppendixSources },
    { toc: { num: "F", title: "Appendix: how it would be built" }, render: AppendixImplementation },
  ];
  const entries: { num: string; title: string; page: number }[] = [];
  defs.forEach(function collect(d, i) {
    if (d.toc) entries.push({ ...d.toc, page: i + 1 });
  });
  return (
    <div data-doc="report">
      {defs.map(function render(d, i) {
        const n = i + 1;
        return <div key={n}>{i === 1 ? Contents(n, entries) : d.render(n)}</div>;
      })}
    </div>
  );
}
