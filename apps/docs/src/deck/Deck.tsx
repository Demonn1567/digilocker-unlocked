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
import currentApp from "@local/content/current-app.json";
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

function hasCurrent(file: string): boolean {
  return (currentApp.files as string[]).includes(file);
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
      <div className="absolute top-[330px] left-[120px] max-w-[1000px]">
        <p className="font-mono text-[24px] tracking-[0.16em] text-on-ink/60 uppercase">
          A usability redesign
        </p>
        <h1 className="mt-6 text-[128px] leading-[0.95] font-semibold tracking-[-0.045em]">
          Your documents,
          <br />
          finally effortless.
        </h1>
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

function WhatItIs(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[110px]">
        <Kicker>1 · The product</Kicker>
        <H className="mt-4 max-w-[1300px]">DigiLocker: India's document wallet.</H>
        <p className="mt-6 max-w-[1250px] text-[32px] leading-[1.4] text-ink-2">
          Issuers (UIDAI, boards, universities, transport departments) push documents into your
          locker. Requesters (colleges, employers, banks) access them with your consent. Launched 1
          July 2015; built by MeitY through NeGD.
        </p>
      </div>
      <div className="absolute inset-x-[120px] top-[300px] bottom-[110px] grid content-center grid-cols-[1fr_auto_1.1fr_auto_1fr] items-center gap-8">
        {[
          { t: "Issuers", d: "UIDAI · CBSE · state boards · universities · RTOs" },
          { t: "Your locker", d: "Issued documents (by URI) + your uploads" },
          { t: "Requesters", d: "Colleges · employers · banks" },
        ].map(function node(x, i) {
          return (
            <div key={x.t} className={cn("contents")}>
              {i > 0 ? <ArrowRight className="size-12 text-ink-3" strokeWidth={1.5} /> : null}
              <div
                className={cn(
                  "rounded-[28px] p-8",
                  i === 1 ? "bg-ink text-on-ink" : "bg-surface ring-1 ring-line",
                )}
              >
                <p className="text-[34px] font-semibold">{x.t}</p>
                <p className={cn("mt-2 text-[22px]", i === 1 ? "text-on-ink/70" : "text-ink-2")}>
                  {x.d}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute inset-x-[120px] bottom-[110px] grid grid-cols-3 gap-8">
        {[
          ananya.docs[0]!,
          ananya.docs.find(function c10(d) {
            return d.typeId === "class10";
          })!,
          ananya.docs.find(function dl(d) {
            return d.typeId === "dl";
          })!,
        ].map(function card(d) {
          return <DocCard key={d.id} doc={d} />;
        })}
      </div>
    </Slide>
  );
}

function WhyCare(n: number) {
  const stats = [
    { v: "70+ cr", l: "registered users", s: "DigiLocker home page, Nov 2026" },
    {
      v: "5,437",
      l: "document types & services",
      s: "MeitY in Rajya Sabha, as on 31 Jul 2026 (IANS)",
    },
    {
      v: "Rule 9A",
      l: "issued docs accepted at par with originals",
      s: "IT Digital Locker Rules, 2017 amendment",
    },
  ];
  return (
    <Slide n={n} dark>
      <Guilloche
        seed="why"
        variant="rosette"
        width={900}
        height={900}
        color="var(--on-ink)"
        opacity={0.08}
        className="absolute -bottom-[400px] -left-[300px] size-[900px]"
      />
      <div className="absolute inset-x-[120px] top-[110px]">
        <Kicker dark>2 · Why we should care</Kicker>
        <H className="mt-4 max-w-[1500px]">
          Every student in this room has been pushed through it.
        </H>
        <p className="mt-6 max-w-[1300px] text-[30px] text-on-ink/70">
          APAAR ID drives. Admission verification. Placement background checks. High stakes, under
          deadline, at national scale.
        </p>
      </div>
      <div className="absolute inset-x-[120px] top-[470px] bottom-[110px] grid content-center grid-cols-3 gap-8">
        {stats.map(function stat(s) {
          return (
            <div key={s.l} className="rounded-[28px] bg-white/[0.06] p-10 ring-1 ring-white/10">
              <p className="font-mono text-[84px] leading-none font-semibold tracking-[-0.03em] tabular">
                {s.v}
              </p>
              <p className="mt-5 text-[30px] font-medium">{s.l}</p>
              <p className="mt-3 text-[20px] text-on-ink/55">{s.s}</p>
            </div>
          );
        })}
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
        <H className="mt-4">Credit where it's due.</H>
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
          <H className="mt-4">Where it goes wrong.</H>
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
        <H className="mt-4">Two students. Same app. Different panic.</H>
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
        <H className="mt-4">We asked before we drew.</H>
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
        <H className="mt-4">All ten heuristics. Not four.</H>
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
        <H className="mt-4">Three goals. Eight features. Nothing else.</H>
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
        <H className="mt-4">Calm Authority.</H>
        <p className="mt-6 text-[30px] leading-[1.4] text-on-ink/75">
          A beautifully made official object. Its signature, a generative guilloché like the
          linework on banknotes, appears <b className="text-on-ink">only</b> on documents an issuer
          sent. Uploads never get it. Trust you can see without reading.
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

function BeforeAfterSlide(
  n: number,
  b: {
    kicker: string;
    title: string;
    before: string;
    heuristic: string;
    after: string;
    points: string[];
  },
) {
  const issue = heuristics.items.find(function byId(h) {
    return h.id === b.heuristic;
  });
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker>{b.kicker}</Kicker>
        <H className="mt-4 text-[64px]">{b.title}</H>
      </div>
      <div className="absolute inset-x-[120px] bottom-[120px] grid grid-cols-[330px_80px_330px_1fr] items-center gap-6">
        {hasCurrent(b.before) ? (
          <figure className="flex flex-col items-center gap-4">
            <img
              src={`/current/${b.before}`}
              alt="Current app"
              className="w-[300px] rounded-[38px] ring-1 ring-line"
            />
            <figcaption className="text-[20px] text-ink-2">Before</figcaption>
          </figure>
        ) : (
          <figure className="flex flex-col items-center gap-4">
            <div className="flex h-[600px] w-[300px] flex-col rounded-[46px] border-[3px] border-line-strong bg-paper-2 p-9">
              <p className="text-[18px] font-semibold tracking-[0.1em] text-ink-2 uppercase">
                Today
              </p>
              <p className="mt-5 text-[24px] leading-[1.4] text-ink text-pretty">{issue?.issue}</p>
              <p className="mt-auto font-mono text-[18px] text-ink-2">
                {issue?.id} · severity {issue?.proposedSeverity}/4
              </p>
            </div>
            <figcaption className="text-[20px] text-ink-2">Before · current app</figcaption>
          </figure>
        )}
        <ArrowRight className="mx-auto size-14 text-ink-3" strokeWidth={1.5} />
        <PhoneShot file={b.after} label="After" width={300} />
        <ul className="space-y-6 pl-6">
          {b.points.map(function pt(p) {
            return (
              <li key={p} className="flex gap-4 text-[30px] leading-[1.3]">
                <span className="mt-3 size-3 shrink-0 rounded-full bg-seal" />
                {p}
              </li>
            );
          })}
        </ul>
      </div>
    </Slide>
  );
}

function FlowSlide(n: number, f: { kicker: string; title: string; steps: [string, string][] }) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker>{f.kicker}</Kicker>
        <H className="mt-4 text-[64px]">{f.title}</H>
      </div>
      <div className="absolute inset-x-[100px] bottom-[110px] flex items-start justify-between">
        {f.steps.map(function step([file, label], i) {
          return (
            <div key={file} className="flex items-start gap-3">
              {i > 0 ? (
                <ArrowRight className="mt-[250px] size-9 text-ink-3" strokeWidth={1.5} />
              ) : null}
              <PhoneShot file={file} label={`${i + 1}. ${label}`} width={268} />
            </div>
          );
        })}
      </div>
    </Slide>
  );
}

function Implementation(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker>5 · How we'd implement it</Kicker>
        <H className="mt-4 text-[64px]">Built on the roles DigiLocker already has.</H>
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
        <H className="mt-4 text-[64px]">Measured, not guessed.</H>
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

function GrowthSlide(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker>Growth</Kicker>
        <H className="mt-4 text-[64px]">Meet students where it hurts.</H>
      </div>
      <div className="absolute inset-x-[120px] bottom-[120px] grid grid-cols-[1.3fr_1fr] gap-12">
        <img
          src={shot("d-10-landing")}
          alt="Landing page"
          className="w-full rounded-[24px] shadow-3 ring-1 ring-line"
        />
        <div className="space-y-4 text-[26px]">
          {[
            "Placement cell & APAAR drives",
            "QR standees: admin block, mess",
            "Reels: 'DigiLocker in 10 seconds'",
            "WhatsApp class & hostel groups",
            "LinkedIn case study",
            "Fest stall: 'Beat the clock'",
          ].map(function ch(c) {
            return (
              <p
                key={c}
                className="flex items-center gap-4 rounded-[18px] bg-surface px-6 py-4 ring-1 ring-line"
              >
                <span className="size-3 rounded-full bg-seal" />
                {c}
              </p>
            );
          })}
          <p className="pt-2 text-[22px] text-ink-2">
            First 500 sign-ups: beta access + Founding Tester badge. UTM on every channel.
          </p>
        </div>
      </div>
    </Slide>
  );
}

function Ideas(n: number) {
  const ideas = [
    {
      t: "Prove it without showing it",
      d: "'I'm over 18' or 'I passed Class XII' as a verifiable yes, without revealing the date of birth or marks. Selective disclosure, as in modern digital-ID wallets.",
    },
    {
      t: "Recruiter verify portal",
      d: "The other side of the share: see exactly what was shared, why and until when, and verify with the issuer in one click. A B2B product for BGV firms.",
    },
    {
      t: "One-tap admission verification",
      d: "Colleges request a pack; students approve; no photocopy queues or attested copies.",
    },
    {
      t: "Consent manager",
      d: "One place to see and withdraw every consent across apps, as India's data-protection consent-manager framework matures.",
    },
  ];
  return (
    <Slide n={n} dark>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker dark>6 · New ideas it unlocks</Kicker>
        <H className="mt-4 text-[64px]">What comes after "Unlocked".</H>
      </div>
      <div className="absolute inset-x-[120px] top-[300px] bottom-[110px] grid content-center grid-cols-2 gap-8">
        {ideas.map(function idea(i) {
          return (
            <div key={i.t} className="rounded-[28px] bg-white/[0.06] p-10 ring-1 ring-white/10">
              <p className="text-[36px] font-semibold">{i.t}</p>
              <p className="mt-3 text-[24px] leading-[1.4] text-on-ink/70">{i.d}</p>
            </div>
          );
        })}
      </div>
    </Slide>
  );
}

function LiveDemo(n: number) {
  return (
    <Slide n={n}>
      <div className="absolute inset-x-[120px] top-[100px]">
        <Kicker>Live demo · on your phone</Kicker>
        <H className="mt-4 text-[64px]">You're the recruiter now.</H>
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
        <h2 className="mt-10 text-[112px] leading-[0.98] font-semibold tracking-[-0.045em]">
          Your documents,
          <br />
          finally effortless.
        </h2>
        <div className="mt-14 flex items-center gap-10">
          <div className="rounded-[24px] bg-white p-5">
            {url ? <QRCodeSVG value={url} size={180} /> : <div className="size-[180px]" />}
          </div>
          <div className="text-left text-[28px] text-on-ink/80">
            <p className="font-semibold text-on-ink">Try it on your phone.</p>
            <p>Thank you · Questions?</p>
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

export function Deck() {
  const slides = [
    Title,
    ColdOpen,
    WhatItIs,
    WhyCare,
    WhatsGood,
    Limitations,
    Users,
    Research,
    HeuristicSlide,
    GoalsSlide,
    Language,
    function ba1(n: number) {
      return BeforeAfterSlide(n, {
        kicker: "Before → After · find",
        title: "Issued or uploaded? Now you can see it.",
        before: "04-issued-list.png",
        heuristic: "N4",
        after: "m-10-home",
        points: [
          "Pinned wallet: what you show most, first",
          "Seal + guilloché only on issuer-sent documents",
          "Search that speaks student, in English and Hindi",
        ],
      });
    },
    function ba2(n: number) {
      return BeforeAfterSlide(n, {
        kicker: "Before → After · get",
        title: "'Record not found' becomes a next step.",
        before: "13-fetch-error.png",
        heuristic: "N9",
        after: "m-36-get-mismatch",
        points: [
          "What happened: side-by-side with Aadhaar",
          "Why: boards print initials",
          "What to do, ranked, with a reminder",
        ],
      });
    },
    function w1(n: number) {
      return FlowSlide(n, {
        kicker: "W1 · Share with control",
        title: "Recruiter at 9 pm? One pack, masked, seven days.",
        steps: SHARE_STEPS,
      });
    },
    function w2(n: number) {
      return FlowSlide(n, {
        kicker: "W2 · Get what's missing",
        title: "Class XII missing? No guessing, no dead end.",
        steps: GET_STEPS,
      });
    },
    function access(n: number) {
      return BeforeAfterSlide(n, {
        kicker: "Before → After · control",
        title: "Take it back, anytime.",
        before: "16-shared-history.png",
        heuristic: "N3",
        after: "m-50-access-links",
        points: [
          "Every link: views and time left",
          "Partner apps with access",
          "Take back with confirmation, then Undo",
        ],
      });
    },
    Implementation,
    LiveDemo,
    Evidence,
    GrowthSlide,
    Ideas,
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
