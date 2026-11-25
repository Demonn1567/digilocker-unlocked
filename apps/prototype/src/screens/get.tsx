import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { ArrowRight, BellRing, Check, ChevronRight, CircleHelp, Fingerprint, Landmark, Lightbulb, Search, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import { useApp } from "@/store/app-store";
import { useUi } from "@/store/ui-store";
import { catalogue } from "@/data/catalogue";
import type { CatalogueEntry, Doc, IssuerOption } from "@/data/types";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Sheet } from "@/components/ui/sheet";
import { StepProgress } from "@/components/ui/states";
import { SealStamp } from "@/components/brand/seal";
import { DocCard } from "@/components/brand/doc-card";
import { Guilloche } from "@/components/brand/guilloche";
import { TopBar } from "@/components/shell/page";
import { useL, useLang, useT } from "@/i18n";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import { normalize } from "@/lib/search";
import { emit } from "@/lib/events";
import { spring } from "@/lib/motion";

type Phase = "form" | "fetching" | "mismatch" | "notfound" | "success";

const MISMATCH_ROLLS: Record<string, string> = { ananya: "604417", priyanshu: "260052" };

function suggestedIssuer(entry: CatalogueEntry, state: string): IssuerOption | undefined {
  if (state === "Bihar") {
    return (
      entry.issuers.find(function isBseb(i) {
        return i.id === "bseb";
      }) ?? entry.issuers[0]
    );
  }
  return entry.issuers[0];
}

function useRecordName(): string {
  const profileId = useApp(function select(s) {
    return s.profile.id;
  });
  return profileId === "priyanshu" ? "PRIYANSHU KUMAR YADAV" : "ANANYA S RAO";
}

// ─── Step 1 ───────────────────────────────────────────────────────────────────────────────
function StepWhat({ onPick }: { onPick: (entry: CatalogueEntry) => void }) {
  const t = useT();
  const l = useL();
  const docs = useApp(function select(s) {
    return s.profile.docs;
  });
  const [query, setQuery] = useState("");
  const owned = new Set(
    docs.map(function typeOf(d) {
      return d.typeId;
    }),
  );
  const options = catalogue.filter(function notOwned(entry) {
    if (owned.has(entry.typeId)) return false;
    const q = normalize(query);
    if (!q) return true;
    if (normalize(entry.title.en).includes(q) || entry.title.hi.includes(q)) return true;
    return entry.synonyms.some(function matches(s) {
      const word = normalize(s);
      return word.includes(q) || q.includes(word);
    });
  });
  function handleQuery(event: React.ChangeEvent<HTMLInputElement>) {
    setQuery(event.target.value);
  }
  function renderOption(entry: CatalogueEntry) {
    function pick() {
      onPick(entry);
    }
    return (
      <li key={entry.typeId}>
        <button type="button" onClick={pick} className="flex min-h-[68px] w-full items-center gap-3.5 rounded-[16px] bg-surface p-3.5 text-left shadow-1 ring-1 ring-line transition-[box-shadow,transform] hover:shadow-2 active:scale-[0.99]">
          <span className="grid size-11 shrink-0 place-items-center rounded-[12px]" style={{ backgroundColor: `var(--cat-${entry.category}-tint)`, color: `var(--cat-${entry.category}-deep)` }}>
            <Landmark aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-body font-medium">{l(entry.title)}</p>
            <p className="truncate text-caption text-ink-2">
              {entry.issuers
                .slice(0, 3)
                .map(function short(i) {
                  return i.short;
                })
                .join(" · ")}
            </p>
          </div>
          <ChevronRight aria-hidden className="size-5 text-ink-3" strokeWidth={1.75} />
        </button>
      </li>
    );
  }
  return (
    <div>
      <h1 className="text-title1 font-semibold tracking-tight">{t("get.s1")}</h1>
      <p className="mt-2 text-body text-ink-2">{t("get.s1Body")}</p>
      <div className="mt-6 flex h-13 items-center gap-2.5 rounded-[16px] bg-surface px-4 shadow-1 ring-1 ring-outline focus-within:ring-2 focus-within:ring-focus">
        <Search aria-hidden className="size-5 text-ink-2" strokeWidth={1.75} />
        <input aria-label={t("get.s1")} value={query} onChange={handleQuery} placeholder="12th, PUC, degree, income…" className="h-full flex-1 bg-transparent text-body outline-none placeholder:text-ink-3" />
      </div>
      <p className="mt-6 mb-3 text-footnote font-semibold text-ink-2">{t("get.popular")}</p>
      <ul className="space-y-2.5">{options.map(renderOption)}</ul>
    </div>
  );
}

// ─── Step 2 ───────────────────────────────────────────────────────────────────────────────
function IssuerOptionCard({ issuer, selected, onSelect, suggested }: { issuer: IssuerOption; selected: boolean; onSelect: () => void; suggested?: boolean }) {
  const l = useL();
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn("flex w-full items-start gap-3.5 rounded-[16px] bg-surface p-4 text-left ring-1 transition-[box-shadow] ring-inset", selected ? "shadow-2 ring-2 ring-seal" : "shadow-1 ring-line hover:shadow-2")}
    >
      <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ring-[1.5px] ring-inset", selected ? "bg-seal ring-seal" : "ring-outline")}>{selected ? <span className="size-2 rounded-full bg-white" /> : null}</span>
      <div className="min-w-0 flex-1">
        <p className="text-body font-semibold">{issuer.short}</p>
        <p className="text-caption text-ink-2">{issuer.name}</p>
        <p className={cn("mt-1.5 flex items-center gap-1.5 text-caption", suggested ? "font-medium text-seal" : "text-ink-2")}>
          {suggested ? <Sparkles aria-hidden className="size-3.5" strokeWidth={1.75} /> : null}
          {l(issuer.hint)}
        </p>
      </div>
    </button>
  );
}

function StepWho({ entry, issuerId, onSelect }: { entry: CatalogueEntry; issuerId: string; onSelect: (id: string) => void }) {
  const t = useT();
  const state = useApp(function select(s) {
    return s.profile.state;
  });
  const suggestion = suggestedIssuer(entry, state);
  const others = entry.issuers.filter(function notSuggested(i) {
    return i.id !== suggestion?.id;
  });
  function renderOther(issuer: IssuerOption) {
    function select() {
      onSelect(issuer.id);
    }
    return <IssuerOptionCard key={issuer.id} issuer={issuer} selected={issuerId === issuer.id} onSelect={select} />;
  }
  function selectSuggestion() {
    if (suggestion) onSelect(suggestion.id);
  }
  return (
    <div role="radiogroup" aria-label={t("get.s2")}>
      <h1 className="text-title1 font-semibold tracking-tight">{t("get.s2")}</h1>
      {suggestion ? (
        <>
          <p className="mt-6 mb-3 text-footnote font-semibold text-ink-2">{t("get.suggested")}</p>
          <IssuerOptionCard issuer={suggestion} selected={issuerId === suggestion.id} onSelect={selectSuggestion} suggested />
        </>
      ) : null}
      <p className="mt-6 mb-3 text-footnote font-semibold text-ink-2">{t("get.others")}</p>
      <div className="space-y-2.5">{others.map(renderOther)}</div>
    </div>
  );
}

// ─── Step 3 ───────────────────────────────────────────────────────────────────────────────
function RollHelpSheet({ open, onOpenChange, hint }: { open: boolean; onOpenChange: (open: boolean) => void; hint: string }) {
  const t = useT();
  return (
    <Sheet open={open} onOpenChange={onOpenChange} title={t("get.whereRoll")} description={hint}>
      {/* Deliberately abstract: never a replica of a real marksheet layout. */}
      <div className="relative mx-auto mb-4 aspect-[3/4] w-[220px] overflow-hidden rounded-[14px] bg-surface p-4 shadow-2 ring-1 ring-line">
        <Guilloche seed="roll-help" variant="band" width={220} height={60} color="var(--ink)" opacity={0.12} className="absolute inset-x-0 top-0 h-[60px] w-full" />
        <div className="relative flex justify-between">
          <div className="space-y-1.5 pt-1">
            <div className="h-2 w-20 rounded bg-line" />
            <div className="h-2 w-14 rounded bg-line" />
          </div>
          <motion.div animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 1.6, repeat: Infinity }} className="rounded-[8px] bg-seal-soft px-2 py-1 ring-2 ring-seal">
            <p className="font-mono text-caption font-semibold text-seal">604417</p>
          </motion.div>
        </div>
        <div className="relative mt-8 space-y-2.5">
          {[0, 1, 2, 3, 4, 5].map(function line(i) {
            return <div key={i} className="h-2 rounded bg-line" style={{ width: `${88 - (i % 3) * 16}%` }} />;
          })}
        </div>
      </div>
    </Sheet>
  );
}

interface DetailsState {
  values: Record<string, string>;
  touched: Record<string, boolean>;
}

function fieldError(entry: CatalogueEntry, key: string, value: string, lang: "en" | "hi"): string | undefined {
  const spec = entry.fields.find(function byKey(f) {
    return f.key === key;
  });
  if (!spec || value.length === 0) return undefined;
  if (new RegExp(spec.pattern).test(value)) return undefined;
  return spec.error[lang].replace("{n}", String(value.length));
}

function StepDetails({ entry, details, setDetails, suggestedYear }: { entry: CatalogueEntry; details: DetailsState; setDetails: (d: DetailsState) => void; suggestedYear?: string }) {
  const t = useT();
  const l = useL();
  const lang = useLang();
  const profile = useApp(function select(s) {
    return s.profile;
  });
  const [helpOpen, setHelpOpen] = useState(false);
  function renderField(spec: CatalogueEntry["fields"][number]) {
    const value = details.values[spec.key] ?? "";
    const error = details.touched[spec.key] || value.length >= spec.maxLength ? fieldError(entry, spec.key, value, lang) : undefined;
    const valid = value.length > 0 && new RegExp(spec.pattern).test(value);
    function change(event: React.ChangeEvent<HTMLInputElement>) {
      const next = spec.inputMode === "numeric" ? event.target.value.replace(/\D/g, "") : event.target.value;
      setDetails({ values: { ...details.values, [spec.key]: next.slice(0, spec.maxLength) }, touched: details.touched });
    }
    function blur() {
      setDetails({ values: details.values, touched: { ...details.touched, [spec.key]: true } });
    }
    function useSuggestion() {
      if (suggestedYear) setDetails({ values: { ...details.values, [spec.key]: suggestedYear }, touched: details.touched });
    }
    function openHelp() {
      setHelpOpen(true);
    }
    const isYear = spec.key === "year";
    return (
      <div key={spec.key}>
        <Field
          label={l(spec.label)}
          hint={l(spec.hint)}
          error={error}
          valid={valid}
          mono
          inputMode={spec.inputMode}
          maxLength={spec.maxLength}
          placeholder={`${lang === "hi" ? "जैसे" : "e.g."} ${spec.example}`}
          value={value}
          onChange={change}
          onBlur={blur}
          name={spec.key}
        />
        {isYear && suggestedYear && value !== suggestedYear ? (
          <button type="button" onClick={useSuggestion} className="mt-2.5 inline-flex h-9 items-center gap-1.5 rounded-chip bg-seal-soft px-3 text-footnote font-medium text-seal">
            <Lightbulb aria-hidden className="size-4" strokeWidth={1.75} />
            {suggestedYear}?
          </button>
        ) : null}
        {!isYear ? (
          <button type="button" onClick={openHelp} className="mt-2.5 inline-flex h-9 items-center gap-1.5 text-footnote font-medium text-seal underline-offset-4 hover:underline">
            <CircleHelp aria-hidden className="size-4" strokeWidth={1.75} />
            {t("get.whereRoll")}
          </button>
        ) : null}
        {!isYear ? <RollHelpSheet open={helpOpen} onOpenChange={setHelpOpen} hint={l(spec.hint)} /> : null}
      </div>
    );
  }
  return (
    <div>
      <h1 className="text-title1 font-semibold tracking-tight">{t("get.s3")}</h1>
      <div className="mt-6 rounded-[16px] bg-paper-2 p-4">
        <p className="flex items-center gap-2 text-footnote font-semibold">
          <UserRound aria-hidden className="size-4 text-ink-2" strokeWidth={1.75} />
          {t("get.fromAadhaar")}
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <dt className="text-caption text-ink-2">{lang === "hi" ? "नाम" : "Name"}</dt>
            <dd className="text-body font-medium">{profile.aadhaarName}</dd>
          </div>
          <div>
            <dt className="text-caption text-ink-2">{lang === "hi" ? "जन्म तिथि" : "Date of birth"}</dt>
            <dd className="font-mono text-body font-medium tabular">{profile.dob}</dd>
          </div>
        </dl>
        <p className="mt-3 text-caption text-ink-2">{t("get.fromAadhaarNote")}</p>
      </div>
      <div className="mt-6 space-y-6">{entry.fields.map(renderField)}</div>
    </div>
  );
}

// ─── Step 4 ───────────────────────────────────────────────────────────────────────────────
function StepReview({ entry, issuer, details, consent, setConsent }: { entry: CatalogueEntry; issuer: IssuerOption; details: DetailsState; consent: boolean; setConsent: (v: boolean) => void }) {
  const t = useT();
  const l = useL();
  const profile = useApp(function select(s) {
    return s.profile;
  });
  function toggle() {
    setConsent(!consent);
  }
  function renderValue(spec: CatalogueEntry["fields"][number]) {
    return (
      <div key={spec.key} className="flex justify-between gap-4 py-3">
        <dt className="text-footnote text-ink-2">{l(spec.label)}</dt>
        <dd className="font-mono text-footnote font-medium tabular">{details.values[spec.key]}</dd>
      </div>
    );
  }
  return (
    <div>
      <h1 className="text-title1 font-semibold tracking-tight">{t("get.s4")}</h1>
      <p className="mt-2 text-body text-ink-2 text-pretty">{t("get.review", { issuer: issuer.short, doc: l(entry.title) })}</p>
      <dl className="mt-6 divide-y divide-line rounded-[16px] bg-surface px-4 shadow-1 ring-1 ring-line">
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-footnote text-ink-2">{t("doc.issuer")}</dt>
          <dd className="text-right text-footnote font-medium">{issuer.short}</dd>
        </div>
        <div className="flex justify-between gap-4 py-3">
          <dt className="text-footnote text-ink-2">{t("get.fromAadhaar")}</dt>
          <dd className="text-right text-footnote font-medium">
            {profile.aadhaarName} · <span className="font-mono tabular">{profile.dob}</span>
          </dd>
        </div>
        {entry.fields.map(renderValue)}
      </dl>
      <button type="button" role="checkbox" aria-checked={consent} onClick={toggle} className="mt-5 flex w-full items-start gap-3 rounded-[16px] p-1 text-left">
        <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-[7px] ring-[1.5px] ring-inset transition-colors", consent ? "bg-seal ring-seal" : "bg-surface ring-outline")}>{consent ? <Check aria-hidden className="size-4 text-white" strokeWidth={2.5} /> : null}</span>
        <span className="text-footnote text-ink text-pretty">{t("get.consent", { issuer: issuer.short })}</span>
      </button>
    </div>
  );
}

// ─── Fetching ─────────────────────────────────────────────────────────────────────────────
function Fetching({ issuer }: { issuer: IssuerOption }) {
  const t = useT();
  const [stage, setStage] = useState(0);
  useEffect(function advance() {
    const timers = [window.setTimeout(setStage, 700, 1), window.setTimeout(setStage, 1500, 2)];
    return function cancel() {
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, []);
  const steps = [t("get.fetch1", { issuer: issuer.short }), t("get.fetch2"), t("get.fetch3")];
  function renderStep(label: string, index: number) {
    const done = index < stage;
    const active = index === stage;
    return (
      <li key={label} className={cn("flex items-center gap-3 text-body transition-colors", done ? "text-ink" : active ? "font-medium text-ink" : "text-ink-3")}>
        <span className={cn("grid size-7 shrink-0 place-items-center rounded-full", done ? "bg-verified text-on-ink dark:text-ink" : active ? "bg-seal-soft" : "bg-paper-2")}>
          {done ? <Check aria-hidden className="size-4" strokeWidth={2.5} /> : active ? <motion.span animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }} className="block size-4 rounded-full border-2 border-seal border-t-transparent" /> : null}
        </span>
        {label}
      </li>
    );
  }
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8" aria-live="polite" aria-busy="true">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} className="size-36">
        <Guilloche seed={issuer.id} variant="rosette" width={144} height={144} color="var(--seal)" opacity={0.45} rings={14} className="size-full" />
      </motion.div>
      <ul className="mt-10 w-full max-w-[280px] space-y-4">{steps.map(renderStep)}</ul>
    </div>
  );
}

// ─── Resolver ─────────────────────────────────────────────────────────────────────────────
export function MismatchResolver({ issuer, roll, year, onConfirmed }: { issuer: IssuerOption; roll: string; year: string; onConfirmed: () => void }) {
  const t = useT();
  const lang = useLang();
  const profile = useApp(function select(s) {
    return s.profile;
  });
  const recordName = useRecordName();
  const [otpOpen, setOtpOpen] = useState(false);
  const [code, setCode] = useState("");
  const [reminded, setReminded] = useState(false);
  function openOtp() {
    setOtpOpen(true);
  }
  function remind() {
    setReminded(true);
    const date = formatDate(Date.now() + 3 * 864e5, lang);
    toast(t("resolver.reminded", { date }), { icon: <BellRing className="size-5" /> });
  }
  function changeCode(event: React.ChangeEvent<HTMLInputElement>) {
    setCode(event.target.value.replace(/\D/g, "").slice(0, 6));
  }
  function confirm() {
    setOtpOpen(false);
    emit("resolver.confirmed", { issuer: issuer.id });
    onConfirmed();
  }
  function autofill() {
    setCode("731058");
  }
  useEffect(
    function simulateSms() {
      if (!otpOpen) return;
      const timer = window.setTimeout(autofill, 1400);
      return function cancel() {
        window.clearTimeout(timer);
      };
    },
    [otpOpen],
  );

  const rows = [
    { label: lang === "hi" ? "नाम" : "Name", record: recordName, aadhaar: profile.aadhaarName, match: false },
    { label: lang === "hi" ? "जन्म तिथि" : "Date of birth", record: profile.dob, aadhaar: profile.dob, match: true },
    { label: lang === "hi" ? "रजिस्टर नंबर" : "Register no.", record: roll, aadhaar: "—", match: true },
  ];
  function renderRow(row: (typeof rows)[number]) {
    return (
      <tr key={row.label} className="border-t border-line align-top">
        <th scope="row" className="py-3 pr-2 text-left text-caption font-normal text-ink-2">
          {row.label}
        </th>
        <td className={cn("py-3 pr-2 font-mono text-footnote font-medium break-words", !row.match && "text-warn")}>{row.record}</td>
        <td className="py-3 font-mono text-footnote font-medium break-words">{row.aadhaar}</td>
      </tr>
    );
  }

  return (
    <div className="pb-4">
      <span className="inline-flex items-center gap-1.5 rounded-chip bg-warn-soft px-3 py-1 text-caption font-semibold text-warn">
        <Fingerprint aria-hidden className="size-3.5" strokeWidth={2} />
        {t("resolver.differs")}
      </span>
      <h1 className="mt-3 text-title2 font-semibold tracking-tight text-balance">{t("resolver.title")}</h1>

      <h2 className="mt-6 text-footnote font-semibold text-ink-2">{t("resolver.what")}</h2>
      <p className="mt-1.5 text-body text-pretty">{t("resolver.whatBody", { issuer: issuer.short, roll, year })}</p>

      <div className="mt-4 overflow-hidden rounded-[16px] bg-surface px-4 shadow-1 ring-1 ring-line">
        <table className="w-full table-fixed">
          <thead>
            <tr>
              <th className="w-[28%] py-3 text-left" />
              <th scope="col" className="py-3 pr-2 text-left text-caption font-semibold text-ink-2">
                {t("resolver.onRecord", { issuer: issuer.short })}
              </th>
              <th scope="col" className="py-3 text-left text-caption font-semibold text-ink-2">
                {t("resolver.onAadhaar")}
              </th>
            </tr>
          </thead>
          <tbody>{rows.map(renderRow)}</tbody>
        </table>
      </div>

      <h2 className="mt-6 text-footnote font-semibold text-ink-2">{t("resolver.why")}</h2>
      <p className="mt-1.5 text-body text-pretty">{t("resolver.whyBody")}</p>

      <h2 className="mt-7 mb-3 text-footnote font-semibold text-ink-2">{t("resolver.options")}</h2>
      <div className="space-y-3">
        <div className="rounded-[18px] bg-surface p-4 shadow-2 ring-2 ring-seal">
          <div className="flex items-center justify-between gap-2">
            <p className="text-body font-semibold">{t("resolver.opt1")}</p>
            <span className="rounded-chip bg-seal-soft px-2.5 py-0.5 text-caption font-semibold text-seal">{t("common.recommended")}</span>
          </div>
          <p className="mt-1 text-footnote text-ink-2 text-pretty">{t("resolver.opt1Body")}</p>
          <Button className="mt-4" block size="md" onClick={openOtp}>
            <ShieldCheck />
            {t("resolver.opt1Cta")}
          </Button>
        </div>
        <div className="rounded-[18px] bg-surface p-4 shadow-1 ring-1 ring-line">
          <p className="text-body font-semibold">{t("resolver.opt2")}</p>
          <p className="mt-1 text-footnote text-ink-2 text-pretty">{t("resolver.opt2Body", { issuer: issuer.name })}</p>
          <Button className="mt-4" variant="secondary" size="md" onClick={remind} disabled={reminded}>
            <BellRing />
            {t("resolver.remind")}
          </Button>
        </div>
        <div className="rounded-[18px] bg-paper-2 p-4">
          <p className="text-footnote font-semibold">{t("resolver.opt3")}</p>
          <p className="mt-1 text-footnote text-ink-2 text-pretty">{t("resolver.opt3Body")}</p>
        </div>
      </div>

      <Sheet
        open={otpOpen}
        onOpenChange={setOtpOpen}
        title={t("resolver.confirmTitle")}
        description={t("resolver.confirmBody", { mobile: profile.mobileMasked })}
        footer={
          <Button block onClick={confirm} disabled={code.length < 6}>
            {t("resolver.confirmCta")}
          </Button>
        }
      >
        <Field label={t("otp.title")} mono inputMode="numeric" autoComplete="one-time-code" value={code} onChange={changeCode} placeholder="••••••" hint={code.length === 6 ? t("otp.autofilled") : undefined} valid={code.length === 6} />
      </Sheet>
    </div>
  );
}

function NotFound({ issuer, roll, year, onEdit }: { issuer: IssuerOption; roll: string; year: string; onEdit: () => void }) {
  const t = useT();
  const checks = [t("resolver.check1"), t("resolver.check2"), t("resolver.check3")];
  function renderCheck(text: string, index: number) {
    return (
      <li key={index} className="flex gap-3 py-3">
        <span className="grid size-6 shrink-0 place-items-center rounded-full bg-paper-2 font-mono text-caption font-semibold">{index + 1}</span>
        <span className="text-footnote text-pretty">{text}</span>
      </li>
    );
  }
  return (
    <div>
      <h1 className="text-title2 font-semibold tracking-tight text-balance">{t("resolver.notFoundTitle")}</h1>
      <p className="mt-2 text-body text-ink-2 text-pretty">{t("resolver.notFoundBody", { issuer: issuer.short, roll, year })}</p>
      <h2 className="mt-6 text-footnote font-semibold text-ink-2">{t("resolver.notFoundCheck")}</h2>
      <ol className="mt-2 divide-y divide-line rounded-[16px] bg-surface px-4 shadow-1 ring-1 ring-line">{checks.map(renderCheck)}</ol>
      <Button className="mt-6" block onClick={onEdit}>
        {t("resolver.editDetails")}
      </Button>
    </div>
  );
}

function Success({ doc, issuer, basePath }: { doc: Doc; issuer: IssuerOption; basePath: string }) {
  const t = useT();
  const navigate = useNavigate();
  const openShare = useUi(function select(s) {
    return s.openShare;
  });
  function view() {
    navigate(`${basePath}/doc/${doc.id}`, { replace: true });
  }
  function share() {
    openShare({ docIds: [doc.id] });
  }
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <div className="flex flex-col items-center px-6 pt-6 text-center" aria-live="polite">
        <SealStamp seed={issuer.id} />
        <h1 className="mt-5 text-title1 font-semibold tracking-tight">{t("get.successTitle")}</h1>
        <p className="mt-2 text-body text-ink-2">{t("get.successBody", { issuer: issuer.short })}</p>
      </div>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.75 }} className="px-5 pt-8">
        <DocCard doc={doc} />
      </motion.div>
      <div className="mt-auto space-y-3 px-5 pt-6 pb-8">
        <Button block onClick={view}>
          {t("get.view")}
          <ArrowRight />
        </Button>
        <Button block variant="secondary" onClick={share}>
          {t("get.shareIt")}
        </Button>
      </div>
    </div>
  );
}

// ─── Flow ────────────────────────────────────────────────────────────────────────────────
export function GetFlow({ basePath = "/m", framed = true }: { basePath?: string; framed?: boolean }) {
  const t = useT();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const profile = useApp(function select(s) {
    return s.profile;
  });
  const online = useApp(function select(s) {
    return s.online;
  });
  const addFetchedDoc = useApp(function select(s) {
    return s.addFetchedDoc;
  });
  const recordFetchAttempt = useApp(function select(s) {
    return s.recordFetchAttempt;
  });
  const initialEntry = catalogue.find(function byType(e) {
    return e.typeId === params.get("type");
  });
  const [entry, setEntry] = useState<CatalogueEntry | undefined>(initialEntry);
  const [step, setStep] = useState(initialEntry ? 2 : 1);
  const [issuerId, setIssuerId] = useState(initialEntry ? (suggestedIssuer(initialEntry, profile.state)?.id ?? "") : "");
  const [details, setDetails] = useState<DetailsState>({ values: {}, touched: {} });
  const [consent, setConsent] = useState(false);
  const [phase, setPhase] = useState<Phase>("form");
  const [fetched, setFetched] = useState<Doc | undefined>();

  const issuer = entry?.issuers.find(function byId(i) {
    return i.id === issuerId;
  });
  const suggestedYear = useMemo(
    function inferYear() {
      const class10 = profile.docs.find(function isClass10(d) {
        return d.typeId === "class10";
      });
      const year = class10?.fields.find(function isYear(f) {
        return f.key === "year";
      })?.value;
      return year && entry?.typeId === "class12" ? String(Number(year) + 2) : undefined;
    },
    [profile.docs, entry],
  );

  const detailsValid =
    entry?.fields.every(function isValid(spec) {
      return new RegExp(spec.pattern).test(details.values[spec.key] ?? "");
    }) ?? false;
  const canContinue = step === 1 ? Boolean(entry) : step === 2 ? Boolean(issuer) : step === 3 ? detailsValid : consent && online;

  function pick(next: CatalogueEntry) {
    setEntry(next);
    setIssuerId(suggestedIssuer(next, profile.state)?.id ?? "");
    setDetails({ values: {}, touched: {} });
    setStep(2);
  }
  function back() {
    if (phase === "mismatch" || phase === "notfound") {
      setPhase("form");
      setStep(3);
      return;
    }
    if (step > 1) setStep(step - 1);
    else navigate(-1);
  }
  function submit() {
    if (!entry || !issuer) return;
    if (step < 4) {
      if (step === 3) {
        const touched: Record<string, boolean> = {};
        for (const spec of entry.fields) touched[spec.key] = true;
        setDetails({ values: details.values, touched });
        if (!detailsValid) return;
      }
      setStep(step + 1);
      return;
    }
    recordFetchAttempt();
    setPhase("fetching");
    window.setTimeout(function decide() {
      const roll = details.values.roll ?? "";
      if (entry.typeId === "class12" && roll === MISMATCH_ROLLS[profile.id]) {
        emit("doc.fetchFailed", { reason: "name-mismatch", typeId: entry.typeId });
        setPhase("mismatch");
      } else if (entry.typeId === "class12") {
        emit("doc.fetchFailed", { reason: "not-found", typeId: entry.typeId });
        setPhase("notfound");
      } else {
        setFetched(addFetchedDoc(entry.typeId));
        setPhase("success");
      }
    }, 2300);
  }
  function confirmed() {
    if (!entry) return;
    setFetched(addFetchedDoc(entry.typeId, true));
    setPhase("success");
  }
  function editDetails() {
    setPhase("form");
    setStep(3);
  }

  if (phase === "fetching" && issuer) return <Fetching issuer={issuer} />;
  if (phase === "success" && fetched && issuer) return <Success doc={fetched} issuer={issuer} basePath={basePath} />;

  const showFooter = phase === "form" && step > 1;
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {framed ? <TopBar onBack={back} title={phase === "form" ? t("common.step", { n: step, total: 4 }) : undefined} /> : null}
      {phase === "form" ? (
        <div className="px-6 pb-2">
          <StepProgress step={step} total={4} label={t("common.step", { n: step, total: 4 })} />
        </div>
      ) : null}
      <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-4 pb-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={`${phase}-${step}`} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.18 }}>
            {phase === "mismatch" && issuer ? <MismatchResolver issuer={issuer} roll={details.values.roll ?? ""} year={details.values.year ?? ""} onConfirmed={confirmed} /> : null}
            {phase === "notfound" && issuer ? <NotFound issuer={issuer} roll={details.values.roll ?? ""} year={details.values.year ?? ""} onEdit={editDetails} /> : null}
            {phase === "form" && step === 1 ? <StepWhat onPick={pick} /> : null}
            {phase === "form" && step === 2 && entry ? <StepWho entry={entry} issuerId={issuerId} onSelect={setIssuerId} /> : null}
            {phase === "form" && step === 3 && entry ? <StepDetails entry={entry} details={details} setDetails={setDetails} suggestedYear={suggestedYear} /> : null}
            {phase === "form" && step === 4 && entry && issuer ? <StepReview entry={entry} issuer={issuer} details={details} consent={consent} setConsent={setConsent} /> : null}
          </motion.div>
        </AnimatePresence>
      </div>
      {showFooter ? (
        <div className="border-t border-line bg-paper px-6 pt-4 pb-6">
          {!online && step === 4 ? <p className="mb-3 text-footnote text-warn">{t("get.offline")}</p> : null}
          <Button block onClick={submit} disabled={step === 4 ? !canContinue : step === 2 ? !canContinue : false}>
            {step === 4 ? t("get.cta") : t("common.continue")}
            {step < 4 ? <ArrowRight /> : null}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export function GetScreen() {
  return <GetFlow />;
}
