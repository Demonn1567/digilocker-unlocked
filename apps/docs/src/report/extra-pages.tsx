import type { ReactNode } from "react";
import { ananya } from "@/data/profiles";
import { toExport, toXml } from "@/lib/export";
import { Phone } from "@local/components/kit";
import { ProcessDiagram, TraceDiagram } from "@local/components/diagrams";
import { shot } from "@local/content/data";
import { P, Page, SubHead, Table } from "./Page";

// Additional report pages: design process, comparison with the live DigiLocker website, reading
// comfort and data export, and the share-link sequence.

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="mb-[3mm] font-mono text-[8pt] font-semibold tracking-[0.14em] text-seal uppercase">
      {children}
    </p>
  );
}

function PageTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-[2mm] text-[16pt] font-semibold tracking-[-0.015em]">{children}</h2>;
}

export function ProcessPage(n: number) {
  return (
    <Page number={n}>
      <Kicker>01 • Method</Kicker>
      <PageTitle>Design process and traceability</PageTitle>
      <P className="text-ink-2">
        The project follows the user-centred design cycle of ISO 9241-210 (understand the context,
        specify requirements, design, evaluate, iterate). Each milestone of the brief is one stage;
        the two testing milestones feed changes back into the design before the next draft.
      </P>
      <figure className="mt-[4mm] rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line">
        <ProcessDiagram className="w-full" />
        <figcaption className="mt-[2mm] text-[7.5pt] text-ink-2">
          Figure 1. Milestones M1–M9 mapped to the user-centred design cycle. Dashed arrows: test
          findings returning to design.
        </figcaption>
      </figure>
      <SubHead>From a user problem to a measurable test</SubHead>
      <P className="text-ink-2">
        Every feature is traced to the problem it addresses, the heuristic it repairs, the screens
        that implement it, the task that tests it and the pass criterion fixed before testing (full
        matrix in §06). One chain, as an example:
      </P>
      <figure className="mt-[3mm] rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line">
        <TraceDiagram className="w-full" />
        <figcaption className="mt-[2mm] text-[7.5pt] text-ink-2">
          Figure 2. Traceability for hypothesis H4. The same chain exists for all eight features.
        </figcaption>
      </figure>
      <div className="mt-auto">
        <Table
          head={["Stage", "Question it answers", "Evidence produced"]}
          rows={[
            [
              "Understand",
              "Who uses DigiLocker, and where does it fail them?",
              "Hypotheses H1–H10, proto-personas, survey (n = 11), heuristic review",
            ],
            [
              "Specify",
              "What must the redesign achieve?",
              "3 goals, 8 features, traceability matrix, risk register",
            ],
            [
              "Design",
              "What should it look like and how should it flow?",
              "Sitemap, Draft 1–2 wireframes and flows, Draft 3 prototype",
            ],
            [
              "Evaluate",
              "Does it work for real users?",
              "Wizard-of-Oz protocol, test mode with SEQ/SUS, current-app benchmark",
            ],
            [
              "Deliver",
              "Can a developer build it?",
              "Design system, working backend, demo video, this report",
            ],
          ]}
          widths={["24mm", "68mm", "82mm"]}
          small
        />
      </div>
    </Page>
  );
}

interface Pair {
  title: string;
  heuristic: string;
  current: string;
  currentLabel: string;
  ours: string;
  oursLabel: string;
  today: string;
  credit?: string;
  redesign: string;
  wide?: boolean;
}

function PairRow({ pair }: { pair: Pair }) {
  return (
    <div className="grid grid-cols-[44mm_44mm_1fr] items-start gap-[4mm] rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line">
      <Phone
        src={`/current/${pair.current}`}
        width={42}
        alt={pair.currentLabel}
        label={pair.currentLabel}
      />
      <Phone src={shot(pair.ours)} width={42} alt={pair.oursLabel} label={pair.oursLabel} />
      <div className="space-y-[2mm]">
        <p className="font-mono text-[7.5pt] text-seal">{pair.heuristic}</p>
        <p className="text-[11pt] font-semibold tracking-[-0.01em]">{pair.title}</p>
        <p className="text-[8.6pt] leading-[1.5] text-ink-2 text-pretty">
          <b className="text-ink">Current: </b>
          {pair.today}
        </p>
        {pair.credit ? (
          <p className="text-[8.6pt] leading-[1.5] text-ink-2 text-pretty">
            <b className="text-verified">Works well: </b>
            {pair.credit}
          </p>
        ) : null}
        <p className="text-[8.6pt] leading-[1.5] text-ink-2 text-pretty">
          <b className="text-seal">Redesign: </b>
          {pair.redesign}
        </p>
      </div>
    </div>
  );
}

const CAPTURE_NOTE =
  "Current screens captured on 2 December 2026 from the public DigiLocker website (www.digilocker.gov.in) in a standard mobile browser at 390 × 844. Government emblems and department seals are blurred; no account or personal data was used. Screens behind login are compared in the Before → After boards using the heuristic review.";

export function ComparisonPage(n: number) {
  const pairs: Pair[] = [
    {
      title: "First screen: promotion or your documents?",
      heuristic: "N8 · Aesthetic and minimalist design",
      current: "m-home.png",
      currentLabel: "Current · public home",
      ours: "m-10-home",
      oursLabel: "Redesign · home after sign-in",
      today:
        "the first screen leads with a rotating promotional carousel and announcements of services from other states; a citizen's own documents sit behind the login.",
      credit:
        "the carousel has visible pause and next controls, and the language switch is always in the header.",
      redesign:
        "Home opens on the user's pinned documents with one search field and two actions. Nothing moves on its own.",
    },
    {
      title: "Content hidden under floating buttons",
      heuristic: "N8 · WCAG 2.4.11 (focus not obscured)",
      current: "m-home-scrolled.png",
      currentLabel: "Current · scrolled home",
      ours: "m-87-home-largest",
      oursLabel: "Redesign · home at 150% text",
      today:
        "while scrolling, the floating accessibility, chatbot and back-to-top buttons sit on top of body text and links (here, over “authentic digital documents”).",
      redesign:
        "reading controls live in the header (“Aa”) and in Settings; nothing floats over content, even at the largest text size.",
    },
  ];
  return (
    <Page number={n}>
      <Kicker>09 • Comparison with the live DigiLocker</Kicker>
      <PageTitle>Current website and redesign, side by side</PageTitle>
      <div className="space-y-[3.5mm]">
        {pairs.map(function row(p) {
          return <PairRow key={p.title} pair={p} />;
        })}
      </div>
      <Table
        className="mt-[3.5mm]"
        head={["Also compared", "Current website", "Redesign"]}
        rows={[
          [
            "Sign-in",
            "Works well: one labelled field, QR and Aadhaar/VID fallbacks. Issue: a fixed “better on mobile app” banner covers the bottom of the screen.",
            "Same single-field pattern; errors state the rule (“Mobile numbers have 10 digits. You typed 5.”); no overlays.",
          ],
          [
            "Text size",
            "Works well: A+ / A / A− controls in the desktop header. On a phone, resizing sits behind the floating widget.",
            "Four sizes to 150% with a preview, offered on the first screen and saved; tested for reachability at 150%.",
          ],
        ]}
        widths={["22mm", "76mm", "76mm"]}
        small
      />
      <p className="mt-auto text-[7.2pt] leading-[1.45] text-ink-2">{CAPTURE_NOTE}</p>
    </Page>
  );
}

export function InclusiveExportPage(n: number) {
  const doc = ananya.docs.find(function byId(d) {
    return d.id === "class10";
  });
  // The prototype builds verify links from the page's own address; print the public address instead.
  const xml = (
    doc ? toXml(toExport(doc, "ananya", new Date("2026-12-02T10:00:00+05:30"))) : ""
  ).replace(
    /https?:\/\/localhost:\d+(\/app)?/g,
    "https://demonn1567.github.io/digilocker-unlocked-site/app",
  );
  const preview = xml.split("\n").slice(2, 13).join("\n");
  return (
    <Page number={n}>
      <Kicker>10 • Inclusive design and data portability</Kicker>
      <PageTitle>Reading comfort for older users, and export</PageTitle>
      <P className="text-ink-2">
        DigiLocker is used by parents and grandparents as well as students. Four reading aids
        address small type, low contrast and long numbers read out at a counter. They are settings
        rather than new features, so the MVP stays at eight features.
      </P>
      <div className="mt-[3mm] flex justify-between">
        <Phone
          src={shot("m-86-welcome-reading")}
          width={34}
          alt="Text size on the Welcome screen"
          label="Text size, before sign-in"
        />
        <Phone
          src={shot("m-88-doc-largest")}
          width={34}
          alt="Document at 150% text"
          label="150% text: Read aloud, View large"
        />
        <Phone src={shot("m-89-large-view")} width={34} alt="Large view" label="Large view" />
        <Phone
          src={shot("m-94-download-sheet")}
          width={34}
          alt="Download sheet"
          label="Download: PDF, JSON or XML"
        />
      </div>
      <Table
        className="mt-[4mm]"
        head={["Aid", "What it does", "Reference"]}
        rows={[
          [
            "Text size",
            "100–150%; scales every type token, layouts adapt; offered on the first screen and saved",
            "WCAG 1.4.4 (with OS zoom)",
          ],
          [
            "High contrast",
            "Secondary text becomes full ink, borders darken, body text weight 500",
            "Beyond AA (66/66 pairs by default)",
          ],
          [
            "Read aloud",
            "English or Hindi on the device; ID numbers only as their last four digits",
            "No audio leaves the phone",
          ],
          [
            "View large",
            "Key details in large type, for reading out at a counter",
            "N6 recognition over recall",
          ],
          [
            "Export",
            "PDF for people; JSON or XML (format dlu-document/1) for portals and archives; masked values stay masked",
            "Tested: files parse, full ID never appears",
          ],
        ]}
        widths={["24mm", "100mm", "50mm"]}
        small
      />
      <div className="mt-auto">
        <pre className="overflow-hidden rounded-[2.5mm] bg-ink px-[4mm] py-[2.5mm] font-mono text-[6.5pt] leading-[1.5] whitespace-pre-wrap text-on-ink">
          {preview}
        </pre>
        <p className="mt-[1.5mm] text-[7.2pt] text-ink-2">
          Figure 3. XML export of a Class X marksheet (fictional data), as produced by the
          prototype.
        </p>
      </div>
    </Page>
  );
}
