import type { ReactNode } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ArrowRight, BadgeCheck, FilePlus2, Mail, Search, Send } from "lucide-react";
import { Guilloche } from "@/components/brand/guilloche";
import { Glyph } from "@/components/brand/wordmark";
import { DocCard } from "@/components/brand/doc-card";
import { ananya } from "@/data/profiles";
import {
  assumptions,
  benchmark,
  contrast,
  heuristics,
  metrics,
  personas,
  status,
  survey,
  team,
  teamNames,
  traceability,
  shot,
} from "@local/content/data";
import { Architecture } from "@local/components/architecture";
import { shortLabel } from "@local/content/labels";
import { HBar } from "@local/components/survey-charts";
import { cn } from "@/lib/cn";

const DECK_WIDE = { width: 1040, rowHeight: 40, fontSize: 20, marginLeft: 280 };

const DISCLAIMER = "Student concept redesign · not affiliated with MeitY, NeGD or DigiLocker";

function Slide({
  n,
  children,
  dark,
  className,
  chrome = true,
}: {
  n: number;
  children: ReactNode;
  dark?: boolean;
  className?: string;
  chrome?: boolean;
}) {
  return (
    <section
      className={cn("slide", dark && "bg-ink! text-on-ink", className)}
      data-slide={n}
      style={dark ? { background: "var(--ink)" } : undefined}
    >
      {children}
      {chrome ? (
        <footer
          className={cn(
            "absolute inset-x-[96px] bottom-[44px] flex items-center justify-between text-[18px]",
            dark ? "text-on-ink/55" : "text-ink-3",
          )}
        >
          <span className="flex items-center gap-3">
            <Glyph size={22} />
            DigiLocker, Unlocked · UCT701
          </span>
          <span className="font-mono tabular">{String(n).padStart(2, "0")}</span>
        </footer>
      ) : null}
    </section>
  );
}

function Kicker({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={cn(
        "font-mono text-[22px] font-semibold tracking-[0.14em] uppercase",
        dark ? "text-on-ink/60" : "text-seal",
      )}
    >
      {children}
    </p>
  );
}

function H({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2
      className={cn(
        "text-[76px] leading-[1.02] font-semibold tracking-[-0.035em] text-balance",
        className,
      )}
    >
      {children}
    </h2>
  );
}

function Panel({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col rounded-[28px] bg-surface p-10 ring-1 ring-line", className)}>
      <p className="text-[28px] font-semibold">{title}</p>
      <div className="mt-6 flex-1">{children}</div>
    </div>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <div className="divide-y divide-line">
      {rows.map(function row([k, v]) {
        return (
          <div
            key={k + v}
            className="grid grid-cols-[110px_1fr] gap-5 py-[14px] text-[22px] leading-[1.3]"
          >
            <span className="font-mono font-semibold text-seal">{k}</span>
            <span className="text-ink-2">{v}</span>
          </div>
        );
      })}
    </div>
  );
}

function PhoneShot({
  file,
  width = 300,
  label,
  className,
}: {
  file: string;
  width?: number;
  label?: string;
  className?: string;
}) {
  return (
    <figure className={cn("flex flex-col items-center gap-4", className)}>
      <div
        className="rounded-[46px] bg-[oklch(0.17_0.01_262)] p-[9px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)]"
        style={{ width }}
      >
        <img src={shot(file)} alt={label ?? file} className="block w-full rounded-[38px]" />
      </div>
      {label ? <figcaption className="text-[20px] text-ink-2">{label}</figcaption> : null}
    </figure>
  );
}

// ─── Slides ─────────────────────────────────────────────────────────────────────────────
function Title(n: number) {
  return (
    <Slide n={n} dark chrome={false}>
      <Guilloche
        seed="deck-title"
        variant="rosette"
        width={1300}
        height={1300}
        color="var(--on-ink)"
        opacity={0.14}
        strokeWidth={0.55}
        rings={22}
        className="absolute top-1/2 -right-[260px] size-[1300px] -translate-y-1/2"
      />
      <div className="absolute top-[96px] left-[120px] flex items-center gap-5">
        <Glyph size={64} />
        <span className="text-[34px] font-semibold tracking-[-0.02em]">
          DigiLocker<span className="font-normal text-on-ink/55">, Unlocked</span>
        </span>
      </div>
      <div className="absolute top-[230px] left-[120px] max-w-[1000px]">
        <p className="font-mono text-[24px] tracking-[0.16em] text-on-ink/60 uppercase">
          UCT701 · Usability design project
        </p>
        <h1 className="mt-6 text-[112px] leading-[0.98] font-semibold tracking-[-0.045em]">
          A user-centred redesign
          <br />
          of DigiLocker
        </h1>
        <p className="mt-8 max-w-[900px] text-[32px] leading-[1.4] text-on-ink/75">
          Finding, getting and sharing official documents, tested with students.
        </p>
      </div>
      <div className="absolute bottom-[90px] left-[120px] space-y-2 text-[24px] text-on-ink/75">
        <p className="font-semibold text-on-ink">{team.course}</p>
        <p>{team.institute}</p>
        <p>
          Team {team.group} · {teamNames()}
        </p>
        <p className="pt-3 text-[20px] text-on-ink/50">{DISCLAIMER}</p>
      </div>
    </Slide>
  );
}

function ColdOpen(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-0 grid grid-cols-2 items-center gap-16 px-[120px]">
        <div>
          <p className="font-mono text-[160px] leading-none font-semibold tracking-[-0.05em] tabular">
            9:04 pm
          </p>
          <p className="mt-10 max-w-[760px] text-[44px] leading-[1.2] font-medium text-balance">
            A recruiter needs your Aadhaar, PAN and marksheets for background verification. By
            tomorrow morning.
          </p>
          <p className="mt-8 text-[30px] text-ink-2">What do you do?</p>
        </div>
        <div className="space-y-6">
          <div className="rounded-[28px] bg-surface p-8 shadow-2 ring-1 ring-line">
            <p className="flex items-center gap-3 text-[22px] text-ink-2">
              <Mail className="size-7" strokeWidth={1.75} />
              HR · Background Verification
            </p>
            <p className="mt-4 text-[30px] font-semibold">Documents required by 9 am</p>
            <p className="mt-2 text-[24px] text-ink-2">
              Aadhaar · PAN · Class X & XII marksheets · latest grade card
            </p>
          </div>
          <div className="rounded-[28px] bg-danger-soft p-8">
            <p className="text-[26px] font-semibold text-danger">
              Today: download 5 PDFs, forward them on WhatsApp.
            </p>
            <p className="mt-2 text-[24px] text-ink">
              Full Aadhaar number. No expiry. No way to take it back. And your Class XII isn't even
              in DigiLocker.
            </p>
          </div>
        </div>
      </div>
    </Slide>
  );
}

function WhatsGood(n: number) {
  const goods = [
    [
      "Issuer-verified, not scanned",
      "Documents come straight from the source, so forgery is much harder.",
    ],
    [
      "Legally valid",
      "Rule 9A lets requesters accept issued documents at par with paper originals.",
    ],
    [
      "Free and everywhere",
      "Phone number + OTP; works for crores of people across states and boards.",
    ],
    ["An ecosystem", "Consent-based access for partner apps; APAAR / ABC built on top."],
  ];
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[110px]">
        <Kicker>3 · What's good about it</Kicker>
        <H className="mt-4">What DigiLocker does well</H>
      </div>
      <div className="absolute inset-x-[120px] top-[300px] bottom-[110px] grid content-center grid-cols-2 gap-8">
        {goods.map(function good([t, d]) {
          return (
            <div key={t} className="flex gap-6 rounded-[28px] bg-surface p-9 ring-1 ring-line">
              <BadgeCheck className="size-12 shrink-0 text-verified" strokeWidth={1.5} />
              <div>
                <p className="text-[34px] font-semibold">{t}</p>
                <p className="mt-2 text-[24px] text-ink-2">{d}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Slide>
  );
}

function Limitations(n: number) {
  const top = assumptions.hypotheses.slice(0, 6);
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[110px] flex items-end justify-between">
        <div>
          <Kicker>4 · Its limitations</Kicker>
          <H className="mt-4">Where it falls short</H>
        </div>
        <p className="max-w-[520px] text-right text-[22px] text-ink-2">
          {status.interviews > 0
            ? `Validated with ${status.interviews} interviews and ${status.surveyN} survey responses.`
            : "Stated as hypotheses H1–H10 until our interviews and survey confirm them."}
        </p>
      </div>
      <div className="absolute inset-x-[120px] top-[300px] bottom-[110px] grid content-center grid-cols-3 gap-6">
        {top.map(function pain(h) {
          return (
            <div key={h.id} className="rounded-[28px] border-2 border-line p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[22px] text-seal">{h.id}</span>
                <span
                  className={cn(
                    "rounded-full px-4 py-1 text-[16px] font-semibold uppercase",
                    h.status === "validated"
                      ? "bg-verified-soft text-verified"
                      : "bg-warn-soft text-warn",
                  )}
                >
                  {h.status}
                </span>
              </div>
              <p className="mt-4 text-[30px] leading-[1.15] font-semibold text-balance">
                {h.title}
              </p>
            </div>
          );
        })}
      </div>
    </Slide>
  );
}

function Users(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[110px]">
        <Kicker>Who we design for</Kicker>
        <H className="mt-4">Two personas, two different needs</H>
      </div>
      <div className="absolute inset-x-[120px] top-[300px] bottom-[110px] grid content-center grid-cols-2 gap-10">
        {personas.personas.map(function persona(p) {
          return (
            <div
              key={p.id}
              className="relative overflow-hidden rounded-[32px] bg-ink p-12 text-on-ink"
            >
              <Guilloche
                seed={p.id}
                variant="rosette"
                width={600}
                height={600}
                color="var(--on-ink)"
                opacity={0.1}
                className="absolute -top-60 -right-60 size-[600px]"
              />
              <p className="relative font-mono text-[20px] tracking-[0.12em] text-on-ink/60 uppercase">
                {p.archetype}
              </p>
              <p className="relative mt-3 text-[56px] font-semibold tracking-[-0.03em]">{p.name}</p>
              <p className="relative text-[24px] text-on-ink/70">
                {p.age} · {p.occupation}
              </p>
              <p className="relative mt-6 text-[26px] leading-[1.4] text-on-ink/85">{p.bio}</p>
              <p className="relative mt-6 inline-block rounded-full bg-warn-soft px-4 py-1 text-[16px] font-semibold text-warn">
                PROTO-PERSONA · validated after interviews
              </p>
            </div>
          );
        })}
      </div>
    </Slide>
  );
}

function Research(n: number) {
  const q6 = survey.questions?.Q6?.counts ?? {};
  const q9 = survey.questions?.Q9?.counts ?? {};
  const data = Object.entries(q6).map(function pair([label, value]) {
    return { label: shortLabel(label), value };
  });
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[110px]">
        <Kicker>Research</Kicker>
        <H className="mt-4">What students told us</H>
      </div>
      <div className="absolute inset-x-[120px] top-[300px] bottom-[110px] grid content-center grid-cols-[520px_1fr] gap-12">
        <div className="space-y-6">
          {[
            status.interviews
              ? [status.interviews, "interviews · story-based, non-leading"]
              : ["14", "interview questions · story-based, non-leading"],
            status.surveyN
              ? [status.surveyN, "survey responses"]
              : ["15", "survey questions · target ≥ 40 students"],
            ["10", "Nielsen heuristics evaluated"],
          ].map(function stat([v, l]) {
            return (
              <div key={String(l)} className="rounded-[24px] bg-surface p-8 ring-1 ring-line">
                <p className="font-mono text-[64px] leading-none font-semibold tabular">{v}</p>
                <p className="mt-3 text-[22px] text-ink-2">{l}</p>
              </div>
            );
          })}
        </div>
        {survey.available && data.length > 0 ? (
          <div className="flex flex-col gap-6 rounded-[28px] bg-surface p-10 ring-1 ring-line">
            <div>
              <p className="text-[28px] font-semibold">How they last shared a document</p>
              <p className="mb-2 text-[20px] text-ink-2">
                {q6["Downloaded the PDF and sent the file (WhatsApp/email)"] ?? 0} of {survey.n}{" "}
                forwarded the PDF file: permanent, unmasked, impossible to take back (H5)
              </p>
              <HBar
                q="Q6"
                highlight={["Downloaded the PDF and sent the file (WhatsApp/email)"]}
                size={DECK_WIDE}
              />
            </div>
            <div>
              <p className="text-[28px] font-semibold">When they tried to fetch a document</p>
              <p className="mb-2 text-[20px] text-ink-2">
                {(q9["Yes, and I gave up"] ?? 0) + (q9["Yes, and I fixed it"] ?? 0)} of{" "}
                {(survey.n ?? 0) - (q9["Never tried"] ?? 0)} who tried had it fail;{" "}
                {q9["Yes, and I gave up"] ?? 0} gave up (H3, H4)
              </p>
              <HBar
                q="Q9"
                highlight={["Yes, and I gave up"]}
                order={["Yes, and I gave up", "Yes, and I fixed it", "No", "Never tried"]}
                size={DECK_WIDE}
              />
            </div>
            <p className="text-[18px] text-ink-2">
              Anonymous survey of TIET students, n = {survey.n}. Count · % of respondents.
            </p>
          </div>
        ) : (
          <Panel title="Every question tests a hypothesis">
            <Rows
              rows={[
                ["Q6", "How did you last send a document? → H5 PDF forwarding"],
                ["Q7", "“I can find the document I need quickly” (1–5) → H2"],
                ["Q8", "“I can tell which documents an office will accept” → H1"],
                ["Q9–10", "Fetch failures and the error text → H3, H4"],
                ["Q11", "Top 3 frustrations → priority across H1–H8"],
                ["Q12", "“I know who can still see it” (1–5) → H7"],
                ["Q13", "APAAR ID vs roll number → H8"],
              ]}
            />
          </Panel>
        )}
      </div>
    </Slide>
  );
}

function HeuristicSlide(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[110px]">
        <Kicker>Heuristic evaluation</Kicker>
        <H className="mt-4">Heuristic evaluation: all ten heuristics</H>
      </div>
      <div className="absolute inset-x-[120px] top-[300px] bottom-[110px] grid content-center grid-cols-5 gap-5">
        {heuristics.items.map(function item(h) {
          const sev = h.confirmed && h.severity !== null ? h.severity : h.proposedSeverity;
          return (
            <div
              key={h.id}
              className="flex flex-col rounded-[24px] bg-surface p-7 ring-1 ring-line"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[20px] text-seal">{h.id}</span>
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-full font-mono text-[22px] font-semibold",
                    sev >= 4
                      ? "bg-danger text-white"
                      : sev >= 3
                        ? "bg-danger-soft text-danger"
                        : "bg-warn-soft text-warn",
                  )}
                >
                  {sev}
                </span>
              </div>
              <p className="mt-4 text-[22px] leading-[1.2] font-semibold">{h.heuristic}</p>
              <p className="mt-3 text-[17px] leading-[1.35] text-ink-2">{h.response}</p>
            </div>
          );
        })}
      </div>
      <p className="absolute right-[120px] bottom-[96px] text-[16px] text-ink-3">
        Severity 0–4 (Nielsen). Values are pre-test proposals until confirmed on the live app.
      </p>
    </Slide>
  );
}

function GoalsSlide(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[110px]">
        <Kicker>The redesign</Kicker>
        <H className="mt-4">Three goals, eight features</H>
      </div>
      <div className="absolute inset-x-[120px] top-[300px] bottom-[110px] grid content-center grid-cols-3 gap-8">
        {traceability.goals.map(function goal(g) {
          const feats = traceability.features.filter(function inGoal(f) {
            return f.goals[0] === g.id;
          });
          const Icon = g.id === "G1" ? Search : g.id === "G2" ? FilePlus2 : Send;
          return (
            <div key={g.id} className="rounded-[32px] bg-surface p-10 shadow-2 ring-1 ring-line">
              <Icon className="size-12 text-seal" strokeWidth={1.5} />
              <p className="mt-5 text-[44px] font-semibold tracking-[-0.02em]">{g.name}</p>
              <p className="mt-3 text-[22px] leading-[1.35] text-ink-2 italic">“{g.statement}”</p>
              <ul className="mt-6 space-y-2 border-t border-line pt-5 text-[22px]">
                {feats.map(function feat(f) {
                  return (
                    <li key={f.id}>
                      <span className="font-mono text-seal">{f.id}</span> {f.name}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </Slide>
  );
}

function Language(n: number) {
  return (
    <Slide n={n} dark>
      <Guilloche
        seed="language"
        variant="rosette"
        width={1000}
        height={1000}
        color="var(--on-ink)"
        opacity={0.1}
        className="absolute top-1/2 -right-[300px] size-[1000px] -translate-y-1/2"
      />
      <div className="absolute inset-x-[120px] top-[110px] max-w-[900px]">
        <Kicker dark>Design language</Kicker>
        <H className="mt-4">Design system</H>
        <p className="mt-6 text-[30px] leading-[1.4] text-on-ink/75">
          A generated guilloché, like the linework on banknotes, appears{" "}
          <b className="text-on-ink">only</b> on documents sent by an issuer. Uploaded scans never
          carry it, so provenance is visible without reading a label.
        </p>
        <div className="mt-10 flex gap-4">
          {(["seal", "verified", "self", "warn", "danger"] as const).map(function sw(name) {
            return (
              <div key={name} className="text-center">
                <div
                  className="size-20 rounded-[20px]"
                  style={{ background: contrast.hex.light[name] }}
                />
                <p className="mt-2 font-mono text-[16px] text-on-ink/60">{name}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-[20px] text-on-ink/55">
          {
            contrast.pairs.filter(function p(x) {
              return x.pass;
            }).length
          }
          /{contrast.pairs.length} colour pairs pass WCAG 2.2 AA · Geist · Geist Mono · Noto Sans
          Devanagari
        </p>
      </div>
      <div className="absolute right-[160px] bottom-[150px] w-[520px] space-y-6">
        <DocCard doc={ananya.docs[0]!} size="hero" />
        <DocCard
          doc={ananya.docs.find(function upload(d) {
            return d.provenance === "uploaded";
          })!}
          size="hero"
        />
      </div>
    </Slide>
  );
}

function Implementation(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker>5 · How we'd implement it</Kicker>
        <H className="mt-4 text-[64px]">Built on the roles DigiLocker already has</H>
      </div>
      <div className="absolute inset-x-[120px] bottom-[120px] grid grid-cols-[1.6fr_1fr] gap-12">
        <div className="rounded-[28px] bg-surface p-8 ring-1 ring-line">
          <Architecture />
        </div>
        <div className="space-y-5 text-[24px] leading-[1.4]">
          <div>
            <p className="font-semibold">Logic flow</p>
            <p className="text-ink-2">
              Search resolves everyday words → document type → issuer. Get calls the issuer's Pull
              API with consent and gets a URI. Share mints an expiring, field-filtered link and logs
              every view.
            </p>
          </div>
          <div>
            <p className="font-semibold">Standards</p>
            <p className="text-ink-2">
              OAuth 2.0 (+ PKCE) partner consent · URI-addressed issued documents (Rule 9A) ·
              DPDP-style purpose and consent notices.
            </p>
          </div>
          <div>
            <p className="font-semibold">Our prototype stack</p>
            <p className="text-ink-2">
              React 19 · TypeScript · Tailwind 4 · Motion · PWA, with a live Supabase backend
              (Postgres + row-level security): real links, live views, take back.
            </p>
          </div>
        </div>
      </div>
    </Slide>
  );
}

function Evidence(n: number) {
  const rounds = Object.entries(metrics.rounds ?? {});
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker>Testing</Kicker>
        <H className="mt-4 text-[64px]">How the redesign is tested</H>
        <p className="mt-4 max-w-[1300px] text-[26px] text-ink-2">
          Wizard-of-Oz on wireframes → two rounds on the interactive prototype → the same tasks on
          the current app. Built-in test mode logs time on task, misclicks, first clicks, SEQ and
          SUS for every participant.
        </p>
      </div>
      <div className="absolute inset-x-[120px] top-[360px] bottom-[110px] grid grid-cols-[1fr_1fr_1.25fr] items-center gap-8">
        {rounds.length > 0 ? (
          <div className="rounded-[28px] bg-surface p-10 ring-1 ring-line">
            {rounds.map(function round([name, r]) {
              return (
                <div key={name} className="mb-6">
                  <p className="text-[28px] font-semibold">
                    {name} · n = {r.n} · SUS {r.meanSus ?? "—"}
                  </p>
                  <p className="mt-2 font-mono text-[22px] text-ink-2">
                    {Object.entries(r.tasks)
                      .map(function task([id, t]) {
                        return `${id} ${Math.round(t.successRate * 100)}%`;
                      })
                      .join(" · ")}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <Panel title="Pass criteria, set before testing" className="h-[560px]">
            <Rows
              rows={[
                ["T0", "Onboarding ≥ 90% complete, ≤ 90 s"],
                ["T1", "Share pack ≥ 80%; Aadhaar masked ≥ 90%"],
                ["T2", "Get Class XII ≥ 80% success"],
                ["T3", "Copy APAAR ≥ 90%, ≤ 15 s"],
                ["T4", "Take back ≥ 90%, ≤ 20 s"],
                ["SUS", "Above the 68 average"],
              ]}
            />
          </Panel>
        )}
        {benchmark.available ? (
          <div className="rounded-[28px] bg-surface p-10 ring-1 ring-line">
            <p className="text-[28px] font-semibold">Current app vs redesign</p>
          </div>
        ) : (
          <Panel title="Three rounds, one yardstick" className="h-[560px]">
            <Rows
              rows={[
                ["Draft 1", "Wizard-of-Oz on wireframes, 3–5 users, think-aloud"],
                ["Draft 3", "Interactive prototype, 3–5 users, tasks T0–T4"],
                ["Draft 4", "Same tasks after fixes: did each metric improve?"],
                ["Bench", "Same tasks on the current app, counterbalanced"],
              ]}
            />
          </Panel>
        )}
        <figure className="flex flex-col gap-3">
          <img
            src={shot("d-13-test-setup")}
            alt="Built-in test mode"
            className="w-full rounded-[20px] shadow-2 ring-1 ring-line"
          />
          <figcaption className="text-[18px] text-ink-2">
            Built-in test mode: participant codes, non-leading task cards, automatic success
            detection.
          </figcaption>
        </figure>
      </div>
    </Slide>
  );
}

function LiveDemo(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker>Live demo · on your phone</Kicker>
        <H className="mt-4 text-[64px]">Live demo: you are the recruiter</H>
        <p className="mt-4 max-w-[1300px] text-[26px] text-ink-2">
          Scan the code on the next screen. My placement pack opens on your phone, Aadhaar masked,
          and my screen counts you. Then I take it back, and your page changes in front of you.
        </p>
      </div>
      <div className="absolute inset-x-[120px] top-[360px] bottom-[110px] grid grid-cols-[1.5fr_auto_auto] items-center gap-12">
        <img
          src={shot("d-14-live-projector")}
          alt="Presenter screen"
          className="w-full rounded-[24px] shadow-3 ring-1 ring-line"
        />
        <PhoneShot file="m-95-recipient" label="Your phone" width={240} />
        <PhoneShot file="m-96-recipient-revoked" label="After I take it back" width={240} />
      </div>
    </Slide>
  );
}

function Close(n: number) {
  const url = team.prototypeUrl;
  return (
    <Slide n={n} dark chrome={false}>
      <Guilloche
        seed="deck-close"
        variant="rosette"
        width={1200}
        height={1200}
        color="var(--on-ink)"
        opacity={0.12}
        className="absolute top-1/2 left-1/2 size-[1200px] -translate-x-1/2 -translate-y-1/2"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <Glyph size={96} />
        <h2 className="mt-10 text-[96px] leading-[1] font-semibold tracking-[-0.04em]">
          Thank you
        </h2>
        <p className="mt-6 text-[32px] text-on-ink/75">
          Questions, and the prototype on your phone.
        </p>
        <div className="mt-14 flex items-center gap-10">
          <div className="rounded-[24px] bg-white p-5">
            {url ? <QRCodeSVG value={url} size={180} /> : <div className="size-[180px]" />}
          </div>
          <div className="text-left text-[28px] text-on-ink/80">
            <p className="font-semibold text-on-ink">Try the prototype on your phone</p>
            <p>Scan the code to open it</p>
          </div>
        </div>
        <p className="absolute bottom-[60px] text-[20px] text-on-ink/50">{DISCLAIMER}</p>
      </div>
    </Slide>
  );
}

const SHARE_STEPS: [string, string][] = [
  ["m-10-home", "Share a pack"],
  ["m-20-share-1-pack", "Placement pack"],
  ["m-21-share-2-reveal", "Masked by default"],
  ["m-22-share-3-terms", "7 days · purpose"],
  ["m-23-share-4-link", "Link + QR"],
];

const GET_STEPS: [string, string][] = [
  ["m-17-search-12th", "Search '12th'"],
  ["m-31-get-2-who", "Suggested board"],
  ["m-33-get-3-error", "Format help"],
  ["m-36-get-mismatch", "Mismatch explained"],
  ["m-40-get-success", "Verified"],
];

function ProductAndScale(n: number) {
  const stats = [
    { v: "70+ crore", l: "registered users", s: "DigiLocker home page, Nov 2026" },
    {
      v: "5,437",
      l: "document types and services",
      s: "MeitY, Rajya Sabha reply, 31 Jul 2026 (IANS)",
    },
    {
      v: "Rule 9A",
      l: "issued documents accepted at par with originals",
      s: "Digital Locker Rules, 2017 amendment",
    },
  ];
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker>1 · The product · 2 · Why it matters</Kicker>
        <H className="mt-4 max-w-[1500px] text-[64px]">
          DigiLocker: India's government document wallet
        </H>
        <p className="mt-5 max-w-[1500px] text-[28px] leading-[1.4] text-ink-2">
          Issuers push documents into a citizen's locker; requesters such as colleges and employers
          access them with consent. Launched in July 2015 by MeitY through NeGD. Every student meets
          it during admissions, APAAR drives and placement checks.
        </p>
      </div>
      <div className="absolute inset-x-[120px] top-[430px] grid grid-cols-[1fr_auto_1.1fr_auto_1fr] items-center gap-8">
        {[
          { t: "Issuers", d: "UIDAI · CBSE · state boards · universities · RTOs" },
          { t: "Citizen's locker", d: "Issued documents (by URI) and uploads" },
          { t: "Requesters", d: "Colleges · employers · banks" },
        ].map(function node(x, i) {
          return (
            <div key={x.t} className="contents">
              {i > 0 ? <ArrowRight className="size-12 text-ink-3" strokeWidth={1.5} /> : null}
              <div
                className={cn(
                  "rounded-[28px] p-8",
                  i === 1 ? "bg-ink text-on-ink" : "bg-surface ring-1 ring-line",
                )}
              >
                <p className="text-[32px] font-semibold">{x.t}</p>
                <p className={cn("mt-2 text-[22px]", i === 1 ? "text-on-ink/70" : "text-ink-2")}>
                  {x.d}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute inset-x-[120px] bottom-[110px] grid grid-cols-3 gap-8">
        {stats.map(function stat(x) {
          return (
            <div key={x.l} className="rounded-[28px] bg-surface p-9 ring-1 ring-line">
              <p className="font-mono text-[64px] leading-none font-semibold tracking-[-0.03em] tabular">
                {x.v}
              </p>
              <p className="mt-4 text-[26px] font-medium">{x.l}</p>
              <p className="mt-2 text-[18px] text-ink-2">{x.s}</p>
            </div>
          );
        })}
      </div>
    </Slide>
  );
}

function CompareShot({ src, label, current }: { src: string; label: string; current?: boolean }) {
  return (
    <figure className="flex flex-col items-center gap-3">
      <div
        className="rounded-[40px] bg-[oklch(0.17_0.01_262)] p-[8px] shadow-[0_24px_48px_-20px_rgb(0_0_0/0.4)]"
        style={{ width: 205 }}
      >
        <img src={src} alt={label} className="block w-full rounded-[33px]" />
      </div>
      <figcaption className={cn("text-[19px] font-medium", current ? "text-ink-2" : "text-seal")}>
        {label}
      </figcaption>
    </figure>
  );
}

function CurrentVsRedesign(n: number) {
  const pairs = [
    {
      current: "m-home.png",
      ours: "m-10-home",
      heuristic: "N8 · Minimalist design",
      title: "First screen",
      points: [
        "Today: rotating promotions and other states' announcements",
        "Redesign: the user's own documents and one search field",
      ],
    },
    {
      current: "m-home-scrolled.png",
      ours: "m-87-home-largest",
      heuristic: "N8 · WCAG 2.4.11",
      title: "Content under floating buttons",
      points: [
        "Today: accessibility, chat and back-to-top buttons cover text",
        "Redesign: controls in the header; nothing floats over content",
      ],
    },
  ];
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[90px]">
        <Kicker>4 · Limitations, on the live site</Kicker>
        <H className="mt-4 text-[60px]">The current DigiLocker and our redesign</H>
      </div>
      <div className="absolute inset-x-[100px] top-[270px] grid grid-cols-2 gap-12">
        {pairs.map(function pair(p) {
          return (
            <div key={p.title} className="rounded-[32px] bg-surface p-8 ring-1 ring-line">
              <div className="flex justify-center gap-6">
                <CompareShot src={`/current/${p.current}`} label="Current website" current />
                <CompareShot src={shot(p.ours)} label="Redesign" />
              </div>
              <p className="mt-6 font-mono text-[18px] text-seal">{p.heuristic}</p>
              <p className="mt-1 text-[30px] font-semibold">{p.title}</p>
              {p.points.map(function point(t) {
                return (
                  <p key={t} className="mt-2 text-[21px] leading-[1.35] text-ink-2">
                    {t}
                  </p>
                );
              })}
            </div>
          );
        })}
      </div>
      <p className="absolute inset-x-[120px] bottom-[66px] text-[16px] text-ink-2">
        Public DigiLocker website, captured 2 Dec 2026 in a mobile browser; emblems and seals
        blurred. Credit where due: the site offers pause controls, A+/A/A− text sizes on desktop and
        an Aadhaar/VID sign-in fallback.
      </p>
    </Slide>
  );
}

function WireframesAndFlow(n: number) {
  const frames: [string, string][] = [
    ["/wire/d1/07-home.png", "Draft 1 · Home"],
    ["/wire/d2/11-get-what.png", "Draft 2 · Get"],
    ["/wire/d2/16-mismatch.png", "Draft 2 · Mismatch"],
    ["/wire/d2/19-share-reveal.png", "Draft 2 · Share"],
  ];
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[90px]">
        <Kicker>Low fidelity · Drafts 1 and 2</Kicker>
        <H className="mt-4 text-[60px]">Wireframes and user flow</H>
      </div>
      <div className="absolute top-[260px] left-[120px] w-[760px]">
        <div className="flex justify-between">
          {frames.map(function frame([src, label]) {
            return (
              <figure key={src} className="flex flex-col items-center gap-2">
                <img
                  src={src}
                  alt={label}
                  className="h-[380px] rounded-[16px] bg-white ring-1 ring-line"
                />
                <figcaption className="text-[17px] text-ink-2">{label}</figcaption>
              </figure>
            );
          })}
        </div>
        <div className="mt-8 space-y-3 text-[21px] leading-[1.4]">
          <p>
            <b>Handout rules:</b>{" "}
            <span className="text-ink-2">
              grayscale, two handwriting fonts, ✕ for images, red markup labels, sitemap first, a
              clean testing copy.
            </span>
          </p>
          <p>
            <b>Draft 2 changes:</b>{" "}
            <span className="text-ink-2">
              Get split into four guided steps (N5, N6); the mismatch error became a resolver (N9);
              masking became the default (N3).
            </span>
          </p>
        </div>
      </div>
      <figure className="absolute top-[260px] right-[110px] w-[880px]">
        <div className="overflow-hidden rounded-[20px] bg-white p-4 ring-1 ring-line">
          <img
            src="/wire/flows-2-w2-trim.png"
            alt="Draft 2b user flow for getting a missing document"
            className="block w-full"
          />
        </div>
        <figcaption className="mt-3 text-[18px] leading-[1.4] text-ink-2">
          Draft 2b user flow for W2, getting a missing Class XII marksheet. Each arrow is a user
          action; the branch shows the name-mismatch path.
        </figcaption>
      </figure>
    </Slide>
  );
}

function BothFlows(n: number) {
  const rows: { kicker: string; title: string; steps: [string, string][] }[] = [
    {
      kicker: "W1 · Share with control",
      title: "Placement pack, Aadhaar masked, 7-day link",
      steps: SHARE_STEPS,
    },
    {
      kicker: "W2 · Get a missing document",
      title: "Search, suggested board, format help, resolver, done",
      steps: GET_STEPS,
    },
  ];
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[80px]">
        <Kicker>High fidelity · Draft 3 prototype</Kicker>
        <H className="mt-3 text-[56px]">The two main workflows</H>
      </div>
      <div className="absolute inset-x-[100px] top-[240px] space-y-8">
        {rows.map(function row(r) {
          return (
            <div key={r.kicker} className="grid grid-cols-[300px_1fr] items-center gap-8">
              <div>
                <p className="font-mono text-[18px] text-seal">{r.kicker}</p>
                <p className="mt-2 text-[26px] leading-[1.25] font-semibold">{r.title}</p>
              </div>
              <div className="flex items-start justify-between">
                {r.steps.map(function step([file, label], i) {
                  return (
                    <div key={file} className="flex items-start gap-2">
                      {i > 0 ? (
                        <ArrowRight className="mt-[150px] size-7 text-ink-3" strokeWidth={1.5} />
                      ) : null}
                      <figure className="flex flex-col items-center gap-2">
                        <div
                          className="rounded-[26px] bg-[oklch(0.17_0.01_262)] p-[6px]"
                          style={{ width: 168 }}
                        >
                          <img
                            src={shot(file)}
                            alt={label}
                            className="block w-full rounded-[21px]"
                          />
                        </div>
                        <figcaption className="text-[16px] text-ink-2">{label}</figcaption>
                      </figure>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Slide>
  );
}

function ReadingAndExport(n: number) {
  const shots: [string, string][] = [
    ["m-86-welcome-reading", "Text size before sign-in"],
    ["m-88-doc-largest", "150% text, Read aloud"],
    ["m-89-large-view", "Large view"],
    ["m-94-download-sheet", "PDF, JSON or XML"],
  ];
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[90px]">
        <Kicker>Inclusive design · data portability</Kicker>
        <H className="mt-4 text-[60px]">Reading comfort for older users, and export</H>
      </div>
      <div className="absolute top-[270px] left-[100px] flex gap-7">
        {shots.map(function s([file, label]) {
          return <PhoneShot key={file} file={file} label={label} width={250} />;
        })}
      </div>
      <div className="absolute top-[290px] right-[110px] w-[520px] space-y-5 text-[23px] leading-[1.4]">
        {[
          [
            "Text size 100–150%",
            "Offered on the first screen; layouts adapt and every control stays reachable (automated test).",
          ],
          ["High contrast", "Darker secondary text and visible borders."],
          [
            "Read aloud",
            "English or Hindi, on the device; ID numbers only as their last four digits.",
          ],
          ["View large", "Key details in large type, for reading out at a counter."],
          [
            "JSON / XML export",
            "Machine-readable copy for portals and archives; masked values stay masked.",
          ],
        ].map(function item([t, d]) {
          return (
            <div key={t}>
              <p className="font-semibold">{t}</p>
              <p className="text-ink-2">{d}</p>
            </div>
          );
        })}
      </div>
    </Slide>
  );
}

function GrowthAndIdeas(n: number) {
  const ideas = [
    [
      "Selective disclosure",
      "Prove “over 18” or “passed Class XII” without revealing the date of birth or marks.",
    ],
    [
      "Recruiter verification portal",
      "Employers see what was shared, why and until when, and verify it with the issuer (B2B).",
    ],
    [
      "One-tap admission verification",
      "Colleges request a pack; students approve; no photocopy queues.",
    ],
    [
      "Consent manager",
      "One place to see and withdraw every consent, as the DPDP framework matures.",
    ],
  ];
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[90px]">
        <Kicker>6 · New ideas · Growth</Kicker>
        <H className="mt-4 text-[60px]">New ideas and the route to users</H>
      </div>
      <div className="absolute inset-x-[120px] top-[280px] bottom-[110px] grid grid-cols-[1fr_1fr] gap-12">
        <div className="grid grid-cols-2 content-start gap-5">
          {ideas.map(function idea([t, d]) {
            return (
              <div key={t} className="rounded-[24px] bg-surface p-7 ring-1 ring-line">
                <p className="text-[26px] font-semibold">{t}</p>
                <p className="mt-2 text-[20px] leading-[1.4] text-ink-2">{d}</p>
              </div>
            );
          })}
        </div>
        <div className="space-y-5">
          <img
            src={shot("d-10-landing")}
            alt="Landing page"
            className="w-full rounded-[22px] shadow-2 ring-1 ring-line"
          />
          <p className="text-[22px] leading-[1.4] text-ink-2">
            Live landing page with sign-ups (first 500 get beta access). Campaign: placement cell
            and APAAR drives, QR standees, short videos, WhatsApp groups, LinkedIn, a fest stall; a
            UTM tag on every channel.
          </p>
        </div>
      </div>
    </Slide>
  );
}

export function Deck() {
  const slides = [
    Title,
    ColdOpen,
    ProductAndScale,
    WhatsGood,
    Limitations,
    CurrentVsRedesign,
    Users,
    Research,
    HeuristicSlide,
    GoalsSlide,
    WireframesAndFlow,
    Language,
    BothFlows,
    ReadingAndExport,
    Implementation,
    LiveDemo,
    Evidence,
    GrowthAndIdeas,
    Close,
  ];
  return (
    <div data-doc="deck">
      {slides.map(function render(s, i) {
        return <div key={i}>{s(i + 1)}</div>;
      })}
    </div>
  );
}
