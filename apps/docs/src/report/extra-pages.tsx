import type { ReactNode } from "react";
import { ananya } from "@/data/profiles";
import { toExport, toXml } from "@/lib/export";
import { Phone, Tag } from "@local/components/kit";
import { ProcessDiagram, ShareSequence, TraceDiagram } from "@local/components/diagrams";
import { shot } from "@local/content/data";
import { Callout, P, Page, SubHead, Table } from "./Page";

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

export function ComparisonPage1(n: number) {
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
        "after sign-in, Home opens on the user's pinned documents with one search field and two actions (share a pack, get a document). Nothing moves on its own.",
    },
    {
      title: "Signing in",
      heuristic: "N5 · Error prevention · N9 · Error recovery",
      current: "m-signin.png",
      currentLabel: "Current · sign-in",
      ours: "m-04-signin-error",
      oursLabel: "Redesign · sign-in with inline error",
      today:
        "a fixed “DigiLocker is better on mobile app” banner covers the bottom of the screen while the user is trying to sign in.",
      credit:
        "one clearly labelled field, a QR alternative and an Aadhaar/VID fallback: a good pattern we kept.",
      redesign:
        "the same single-field pattern, with errors that state the rule in plain words (“Mobile numbers have 10 digits. You typed 5.”) and no overlays.",
    },
  ];
  return (
    <Page number={n}>
      <Kicker>09 • Comparison with the live DigiLocker</Kicker>
      <PageTitle>Current website and redesign, side by side</PageTitle>
      <P className="mb-[3mm] text-ink-2">
        Each comparison names the heuristic involved, records what the current design does well, and
        states the change.
      </P>
      <div className="space-y-[4mm]">
        {pairs.map(function row(p) {
          return <PairRow key={p.title} pair={p} />;
        })}
      </div>
      <p className="mt-auto text-[7.2pt] leading-[1.45] text-ink-2">{CAPTURE_NOTE}</p>
    </Page>
  );
}

export function ComparisonPage2(n: number) {
  const pairs: Pair[] = [
    {
      title: "Content hidden under floating buttons",
      heuristic: "N8 · Minimalist design · WCAG 2.4.11 (focus not obscured)",
      current: "m-home-scrolled.png",
      currentLabel: "Current · scrolled home",
      ours: "m-87-home-largest",
      oursLabel: "Redesign · home at 150% text",
      today:
        "while scrolling, the floating accessibility, chatbot and back-to-top buttons sit on top of body text and links (here, over “authentic digital documents”).",
      redesign:
        "reading controls live in the header (“Aa”) and in Settings; nothing floats over content, even at the largest text size, where the card stack becomes a plain list.",
    },
    {
      title: "Making text larger",
      heuristic: "Accessibility · WCAG 1.4.4 Resize text",
      current: "m-home.png",
      currentLabel: "Current · widget button (bottom right)",
      ours: "m-86-welcome-reading",
      oursLabel: "Redesign · text size on the first screen",
      today: "on a phone, text resizing is reached through the floating accessibility widget.",
      credit:
        "the desktop website offers A+ / A / A− text controls in the header and a full accessibility widget, which is better than many government sites.",
      redesign:
        "four sizes up to 150% with a live preview, offered on the very first Welcome screen and saved on the device. An automated test checks that every control stays reachable at 150% on a 360 × 640 phone.",
    },
  ];
  return (
    <Page number={n}>
      <Kicker>09 • Comparison with the live DigiLocker (continued)</Kicker>
      <div className="space-y-[4mm]">
        {pairs.map(function row(p) {
          return <PairRow key={p.title} pair={p} />;
        })}
      </div>
      <figure className="mt-[4mm] overflow-hidden rounded-[3mm] ring-1 ring-line">
        <div className="h-[50mm] overflow-hidden">
          <img
            src="/current/web-home.png"
            alt="Current DigiLocker website, desktop"
            className="block w-full"
          />
        </div>
        <figcaption className="bg-surface px-[3mm] py-[2mm] text-[7.5pt] text-ink-2">
          Current desktop website (1440 × 900): text-size controls (A+ / A / A−) and “Skip to main
          content” in the top bar are good accessibility practice; the floating widget and chatbot
          remain over content.
        </figcaption>
      </figure>
      <p className="mt-auto text-[7.2pt] leading-[1.45] text-ink-2">{CAPTURE_NOTE}</p>
    </Page>
  );
}

export function InclusivePage(n: number) {
  return (
    <Page number={n}>
      <Kicker>10 • Inclusive design</Kicker>
      <PageTitle>Reading comfort for older users and low vision</PageTitle>
      <P className="text-ink-2">
        DigiLocker is used by parents and grandparents as well as students. Small type, low contrast
        and long numbers read aloud at a counter are common difficulties, so the prototype adds four
        reading aids. They are settings, not new product features, so the MVP remains at eight
        features.
      </P>
      <div className="mt-[4mm] flex justify-between">
        <Phone
          src={shot("m-86-welcome-reading")}
          width={38}
          alt="Text size on the Welcome screen"
          label="Text size, offered before sign-in"
        />
        <Phone
          src={shot("m-88-doc-largest")}
          width={38}
          alt="Document at 150% text"
          label="Document at 150%: Read aloud, View large"
        />
        <Phone
          src={shot("m-89-large-view")}
          width={38}
          alt="Large view"
          label="Large view of the key details"
        />
        <Phone
          src={shot("m-92-doc-contrast")}
          width={38}
          alt="High contrast"
          label="High contrast"
        />
      </div>
      <div className="mt-auto">
        <Table
          head={["Aid", "What it does", "Who it helps", "Reference"]}
          rows={[
            [
              "Text size",
              "100%, 115%, 130%, 150%; scales every type token, layouts adapt",
              "Older users, low vision",
              "WCAG 1.4.4 (with OS zoom)",
            ],
            [
              "High contrast",
              "Secondary text becomes full ink, borders darken, body text weight 500",
              "Low vision, bright sunlight",
              "Beyond the AA default (66/66 pairs)",
            ],
            [
              "Read aloud",
              "Speaks the title, issuer and details in English or Hindi on the device; ID numbers only as their last 4 digits",
              "Older users, low literacy, low vision",
              "WCAG 1.3.1 semantics; no audio leaves the phone",
            ],
            [
              "View large",
              "Full-screen view of the key details in large type",
              "Reading a number aloud at a counter",
              "Nielsen N6 recognition over recall",
            ],
            [
              "“Aa” control",
              "One tap from Welcome or Home, saved on the device",
              "Anyone who cannot read the first screen",
              "Settings remain the single source",
            ],
          ]}
          widths={["24mm", "68mm", "40mm", "42mm"]}
          small
        />
      </div>
    </Page>
  );
}

export function ExportPage(n: number) {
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
  const preview = xml.split("\n").slice(2, 16).join("\n");
  return (
    <Page number={n}>
      <Kicker>10 • Data portability and further improvements</Kicker>
      <PageTitle>Export each document as PDF, JSON or XML</PageTitle>
      <div className="grid grid-cols-[1fr_44mm] gap-[5mm]">
        <div>
          <P className="text-ink-2">
            Download opens a choice of three formats: PDF for people, and JSON or XML for other
            systems such as college portals, HR tools and archives. The format is versioned (
            <span className="font-mono">dlu-document/1</span>). Anything the app hides stays hidden:
            the ID number and masked fields are exported only in masked form, and the file is saved
            on the device without passing through a server. An automated test downloads both
            formats, parses them and checks that the full ID number never appears.
          </P>
          <pre className="mt-[3mm] overflow-hidden rounded-[2.5mm] bg-ink px-[4mm] py-[3mm] font-mono text-[6.8pt] leading-[1.55] whitespace-pre-wrap text-on-ink">
            {preview}
          </pre>
          <p className="mt-[1.5mm] text-[7.2pt] text-ink-2">
            Figure 3. XML export of a Class X marksheet (fictional data), as produced by the
            prototype.
          </p>
        </div>
        <Phone
          src={shot("m-94-download-sheet")}
          width={42}
          alt="Download sheet"
          label="Download: PDF, JSON or XML"
        />
      </div>
      <SubHead>Further usability improvements</SubHead>
      <Table
        head={["Improvement", "Problem it addresses", "Status"]}
        rows={[
          [
            "Text size, high contrast, read aloud, large view",
            "Small type and long numbers for older users",
            <Tag key="b" kind="Prototype">
              Built
            </Tag>,
          ],
          [
            "PDF / JSON / XML export",
            "Re-typing document details into other systems",
            <Tag key="b" kind="Prototype">
              Built
            </Tag>,
          ],
          [
            "Hindi interface and bilingual search",
            "English-only labels and jargon (N2)",
            <Tag key="b" kind="Prototype">
              Built
            </Tag>,
          ],
          [
            "Offline access to chosen documents",
            "No network at offices and exam centres",
            <Tag key="b" kind="Prototype">
              Built
            </Tag>,
          ],
          [
            "Voice search in Hindi and regional languages",
            "Typing in English is a barrier for many users",
            <Tag key="p" kind="Hypothesis">
              Proposed
            </Tag>,
          ],
          [
            "All 22 scheduled languages (e.g. via Bhashini)",
            "Hindi alone excludes most regions",
            <Tag key="p" kind="Hypothesis">
              Proposed
            </Tag>,
          ],
          [
            "Assisted mode for a family helper, with consent",
            "Older relatives who need help without sharing a PIN",
            <Tag key="p" kind="Hypothesis">
              Proposed
            </Tag>,
          ],
          [
            "Expiry reminders (licence, passport, certificates)",
            "Documents found to be expired only when needed",
            <Tag key="p" kind="Hypothesis">
              Proposed
            </Tag>,
          ],
          [
            "Simplified home with three large tiles",
            "First-time users overwhelmed by categories",
            <Tag key="p" kind="Hypothesis">
              Proposed
            </Tag>,
          ],
        ]}
        widths={["66mm", "78mm", "30mm"]}
        small
      />
    </Page>
  );
}

export function SequencePage(n: number) {
  return (
    <Page number={n}>
      <Kicker>10 • How a share link works</Kicker>
      <PageTitle>Share-link lifecycle</PageTitle>
      <P className="text-ink-2">
        The sequence below is what the working prototype does, and the shape a production
        implementation would keep. The backend stores references to documents, never their content,
        and every action goes through a validated database function; the tables themselves are
        closed to the public by row-level security.
      </P>
      <figure className="mt-[4mm] rounded-[3mm] bg-surface p-[4mm] ring-1 ring-line">
        <ShareSequence className="w-full" />
        <figcaption className="mt-[2mm] text-[7.5pt] text-ink-2">
          Figure 4. Creating, opening and taking back a share link. Blue arrows: take back and its
          effect on the recipient.
        </figcaption>
      </figure>
      <SubHead>The four database functions behind it</SubHead>
      <Table
        head={["Function", "Who may call it", "What it checks before acting"]}
        rows={[
          [
            "create_share",
            "A signed-in device (anonymous identity)",
            "Code format, document ids, profile, expiry ≤ 31 days, text lengths, payload < 4 KB, ≤ 40 shares per hour",
          ],
          [
            "open_share",
            "Anyone with the link",
            "Code exists, is not revoked and has not expired; logs one view; returns references only",
          ],
          [
            "share_status",
            "Anyone with the link",
            "Returns only ok, revoked, expired or not found, so open pages can update",
          ],
          [
            "set_share_revoked",
            "Only the device that created the share",
            "The owner matches the signed-in identity; any other caller is rejected",
          ],
        ]}
        widths={["30mm", "50mm", "94mm"]}
        small
      />
      <div className="mt-auto grid grid-cols-2 gap-[4mm]">
        <Callout title="Why references only">
          If the database were exposed, it would reveal which fictional documents were shared and
          when, not the documents themselves. Production DigiLocker would use signed, short-lived
          tokens that point to document URIs.
        </Callout>
        <Callout title="Verified by test" tone="verified">
          25 automated backend checks (forged payloads, other devices revoking, expiry limits, data
          leaks) and 3 cross-device browser tests against the public site, all passing.
        </Callout>
      </div>
    </Page>
  );
}
