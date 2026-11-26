import { Link, useNavigate } from "react-router";
import { motion } from "motion/react";
import { ArrowUpRight, Boxes, FlaskConical, GitBranch, LayoutTemplate, Map, Monitor, Palette, QrCode, Radio, Smartphone, Workflow, type LucideIcon } from "lucide-react";
import { useApp } from "@/store/app-store";
import type { ProfileKey } from "@/data/profiles";
import { Guilloche } from "@/components/brand/guilloche";
import { ConceptTag, Wordmark } from "@/components/brand/wordmark";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";

interface Entry {
  to: string;
  title: string;
  kind: "Prototype" | "Wireframe" | "Flow" | "Testing" | "System";
  body: string;
  icon: LucideIcon;
}

const ENTRIES: Entry[] = [
  { to: "/m", title: "Mobile app", kind: "Prototype", body: "The final hi-fi prototype (Draft 4) from the splash screen: onboarding, first use, sign-in, all three workflows.", icon: Smartphone },
  { to: "/d", title: "Desktop web", kind: "Prototype", body: "Responsive web for portal uploads: wallet grid, detail pane, share modal, ⌘K search, drag-to-download.", icon: Monitor },
  { to: "/wire/sitemap", title: "Sitemap", kind: "Wireframe", body: "Information architecture of the redesign (Draft 1a → 2a).", icon: Map },
  { to: "/wire/draft-1", title: "Wireframes · Draft 1a", kind: "Wireframe", body: "Low-fidelity screens with red markup, mobile and desktop.", icon: LayoutTemplate },
  { to: "/wire/flows/1", title: "User flows · Draft 1b", kind: "Flow", body: "Wireflows for W1, W2, W3 and onboarding, with trigger labels.", icon: Workflow },
  { to: "/wire/draft-2", title: "Wireframes · Draft 2a", kind: "Wireframe", body: "Revised after Wizard-of-Oz testing, every change traced to a finding.", icon: LayoutTemplate },
  { to: "/wire/flows/2", title: "User flows · Draft 2b", kind: "Flow", body: "Revised flows.", icon: GitBranch },
  { to: "/wire/test", title: "Wizard-of-Oz viewer", kind: "Testing", body: "One screen at a time, no hotspots, no annotations. Control it from /wire/remote.", icon: FlaskConical },
  { to: "/test", title: "Test mode", kind: "Testing", body: "Participant codes, tasks, auto success, SEQ + SUS, tap logs, heatmaps, CSV/JSON export.", icon: FlaskConical },
  { to: "/system", title: "Design system", kind: "System", body: "Tokens, contrast proof, type, motion, every component in every state. The developer handoff.", icon: Palette },
  { to: "/live", title: "Live demo (presenter)", kind: "Prototype", body: "For the seminar: the audience scans, documents open on their phones, views count live, and Take back flips every phone to revoked.", icon: Radio },
  { to: "/try", title: "Try on your phone", kind: "Testing", body: "QR code to install the prototype as an app on a tester's own phone.", icon: QrCode },
];

const KIND_STYLE: Record<Entry["kind"], string> = {
  Prototype: "bg-seal-soft text-seal",
  Wireframe: "bg-paper-2 text-ink-2 ring-1 ring-line",
  Flow: "bg-paper-2 text-ink-2 ring-1 ring-line",
  Testing: "bg-warn-soft text-warn",
  System: "bg-verified-soft text-verified",
};

const PERSONAS: { key: ProfileKey; label: string; note: string }[] = [
  { key: "ananya", label: "Ananya · The Deadline Applicant", note: "Year 4, placement season, Class XII missing" },
  { key: "priyanshu", label: "Priyanshu · The Paperwork Fresher", note: "Year 1, Bihar board, APAAR just created" },
  { key: "empty", label: "Brand-new account", note: "Empty locker state" },
];

export function HubPage() {
  const navigate = useNavigate();
  const profileKey = useApp(function select(s) {
    return s.profileKey;
  });
  const reset = useApp(function select(s) {
    return s.reset;
  });
  function renderEntry(entry: Entry, index: number) {
    const Icon = entry.icon;
    return (
      <motion.li key={entry.to} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: index * 0.03 }}>
        <Link to={entry.to} className="group flex h-full flex-col rounded-[22px] bg-surface p-6 shadow-1 ring-1 ring-line transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-2">
          <div className="flex items-start justify-between">
            <span className="grid size-11 place-items-center rounded-[14px] bg-paper-2 text-ink">
              <Icon aria-hidden className="size-5" strokeWidth={1.75} />
            </span>
            <span className={cn("rounded-chip px-2.5 py-1 text-caption font-semibold", KIND_STYLE[entry.kind])}>{entry.kind}</span>
          </div>
          <h2 className="mt-5 flex items-center gap-1.5 text-title3 font-semibold">
            {entry.title}
            <ArrowUpRight aria-hidden className="size-4 text-ink-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={2} />
          </h2>
          <p className="mt-1.5 text-footnote text-ink-2 text-pretty">{entry.body}</p>
          <p className="mt-auto pt-4 font-mono text-caption text-ink-3">{entry.to}</p>
        </Link>
      </motion.li>
    );
  }
  function renderPersona(persona: (typeof PERSONAS)[number]) {
    function choose() {
      reset(persona.key, "ready");
      navigate("/m/home");
    }
    const active = persona.key === profileKey;
    return (
      <button key={persona.key} type="button" onClick={choose} aria-pressed={active} className={cn("rounded-[16px] p-4 text-left ring-1 ring-inset transition-shadow", active ? "bg-ink text-on-ink ring-ink" : "bg-surface ring-line hover:shadow-2")}>
        <p className="text-footnote font-semibold">{persona.label}</p>
        <p className={cn("mt-0.5 text-caption", active ? "text-on-ink/75" : "text-ink-2")}>{persona.note}</p>
      </button>
    );
  }
  return (
    <div className="relative min-h-dvh overflow-hidden bg-paper">
      <Guilloche seed="hub" variant="rosette" width={1100} height={1100} color="var(--seal)" opacity={0.08} className="pointer-events-none absolute -top-[420px] -right-[300px] size-[1100px]" />
      <main className="relative mx-auto max-w-[1200px] px-4 py-12 md:px-10 md:py-16">
        <Wordmark size="lg" />
        <h1 className="mt-10 max-w-[18ch] text-display3 font-semibold tracking-tight text-balance md:text-display1">Every artefact of the redesign, in one place.</h1>
        <p className="mt-4 max-w-[60ch] text-callout text-ink-2 text-pretty">
          UCT701 Usability Design of Software Applications · Thapar Institute of Engineering &amp; Technology. Wireframes, flows, the hi-fi prototype, test tooling and the design system all live in one codebase.
        </p>
        <ConceptTag className="mt-6" text="Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker" />

        <section className="mt-12" aria-labelledby="persona-label">
          <h2 id="persona-label" className="mb-3 flex items-center gap-2 text-footnote font-semibold text-ink-2">
            <Boxes aria-hidden className="size-4" strokeWidth={1.75} />
            Open the prototype as
          </h2>
          <div className="grid gap-3 md:grid-cols-3">{PERSONAS.map(renderPersona)}</div>
        </section>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{ENTRIES.map(renderEntry)}</ul>
      </main>
    </div>
  );
}
