import NumberFlow from "@number-flow/react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { BadgeCheck, Building2, Copy, Lightbulb, Send } from "lucide-react";
import { useApp } from "@/store/app-store";
import { useUi } from "@/store/ui-store";
import { Guilloche } from "@/components/brand/guilloche";
import { MiniSeal } from "@/components/brand/seal";
import { Button } from "@/components/ui/button";
import { SectionLabel, Skeleton } from "@/components/ui/states";
import { PageHeader, Screen } from "@/components/shell/page";
import { useT, type MessageKey } from "@/i18n";
import { emit } from "@/lib/events";
import { useScreenState } from "@/lib/screen-state";
import { spring } from "@/lib/motion";

const EXPLAINER: { term: string; body: MessageKey; tone: string }[] = [
  { term: "APAAR ID", body: "academic.apaarWhat", tone: "var(--cat-education-stock)" },
  { term: "ABC", body: "academic.abcWhat", tone: "var(--cat-identity-stock)" },
  { term: "DigiLocker", body: "academic.dlWhat", tone: "var(--ink)" },
  { term: "Roll / Enrolment no.", body: "academic.rollWhat", tone: "var(--cat-other-stock)" },
];

export function ApaarCard() {
  const t = useT();
  const profile = useApp(function select(s) {
    return s.profile;
  });
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.apaarId.replaceAll(" ", ""));
    } catch {
      // Clipboard may be blocked; the confirmation still shows in the prototype.
    }
    emit("id.copied", { id: "apaar" });
    toast(t("academic.idCopied"), { description: profile.apaarId, icon: <Copy className="size-5" /> });
  }
  return (
    <div className="relative isolate overflow-hidden rounded-card p-5 text-on-stock shadow-card" style={{ backgroundColor: "var(--cat-education-stock)" }}>
      <Guilloche seed="apaar-hub" width={358} height={236} color="var(--on-stock)" opacity={0.15} className="fade-left-mask absolute inset-0 -z-10 size-full" />
      <div className="flex items-center justify-between">
        <p className="text-caption font-medium tracking-[0.06em] text-on-stock-muted uppercase">{t("academic.apaar")}</p>
        <span className="flex items-center gap-1.5 text-caption font-medium">
          <MiniSeal className="text-on-stock" />
          {t("status.issued")}
        </span>
      </div>
      <p className="mt-6 font-mono text-[30px] leading-9 font-medium tracking-[0.06em] tabular" aria-label={profile.apaarId.split("").join(" ")}>
        {profile.apaarId}
      </p>
      <p className="mt-1 text-footnote text-on-stock-muted">{profile.name}</p>
      <Button variant="secondary" size="md" className="mt-5 w-full" onClick={copy}>
        <Copy />
        {t("academic.copyId")}
      </Button>
    </div>
  );
}

function Credits() {
  const t = useT();
  const credits = useApp(function select(s) {
    return s.profile.credits;
  });
  const max = Math.max(
    24,
    ...credits.bySemester.map(function value(s) {
      return s.credits;
    }),
  );
  function renderBar(sem: { label: string; credits: number }, index: number) {
    return (
      <div key={sem.label} className="flex flex-1 flex-col items-center gap-1.5">
        <span className="font-mono text-caption text-ink-2 tabular">{sem.credits}</span>
        <div className="flex h-16 w-full items-end">
          <motion.div initial={{ height: 0 }} animate={{ height: `${(sem.credits / max) * 100}%` }} transition={{ ...spring, delay: 0.1 + index * 0.04 }} className="w-full rounded-t-[6px] bg-cat-education/85" />
        </div>
        <span className="text-caption text-ink-3">{sem.label}</span>
      </div>
    );
  }
  return (
    <div className="rounded-[20px] bg-surface p-5 shadow-1 ring-1 ring-line">
      <p className="text-footnote font-semibold text-ink-2">{t("academic.credits")}</p>
      {credits.earned === 0 ? (
        <p className="mt-2 text-body text-pretty">{t("academic.notLinked")}</p>
      ) : (
        <>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-[40px] leading-[48px] font-semibold tracking-tight tabular">
              <NumberFlow value={credits.earned} />
            </span>
            <span className="text-footnote text-ink-2">{t("academic.ofTarget", { n: credits.target })}</span>
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={credits.target} aria-valuenow={credits.earned} aria-label={t("academic.credits")}>
            <motion.div initial={{ width: 0 }} animate={{ width: `${(credits.earned / credits.target) * 100}%` }} transition={{ ...spring, delay: 0.1 }} className="h-full rounded-full bg-cat-education" />
          </div>
          <div className="mt-5 flex gap-2.5">{credits.bySemester.map(renderBar)}</div>
        </>
      )}
    </div>
  );
}

export function AcademicScreen() {
  const t = useT();
  const state = useScreenState();
  const profile = useApp(function select(s) {
    return s.profile;
  });
  const openShare = useUi(function select(s) {
    return s.openShare;
  });
  function shareCard() {
    openShare({ docIds: ["apaar"] });
  }
  function renderTerm(item: (typeof EXPLAINER)[number]) {
    return (
      <div key={item.term} className="flex gap-3 py-3.5">
        <span aria-hidden className="mt-1.5 size-2.5 shrink-0 rounded-full" style={{ backgroundColor: item.tone }} />
        <div className="min-w-0">
          <dt className="text-footnote font-semibold">{item.term}</dt>
          <dd className="mt-0.5 text-footnote text-ink-2 text-pretty">{t(item.body)}</dd>
        </div>
      </div>
    );
  }
  if (state === "loading") {
    return (
      <Screen>
        <PageHeader title={t("academic.title")} />
        <div className="space-y-4 px-4" aria-busy="true">
          <Skeleton className="h-[236px] rounded-card" />
          <Skeleton className="h-48 rounded-[20px]" />
        </div>
      </Screen>
    );
  }
  return (
    <Screen className="pb-8">
      <PageHeader title={t("academic.title")} subtitle={profile.programme.en === "" ? undefined : profile.institution} />
      <div className="space-y-4 px-4">
        <ApaarCard />
        <Button variant="soft" size="md" block onClick={shareCard}>
          <Send />
          {t("academic.shareCard")}
        </Button>
        <Credits />
        <div className="flex items-center gap-3.5 rounded-[20px] bg-surface p-4 shadow-1 ring-1 ring-line">
          <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-cat-education-tint text-cat-education-deep">
            <Building2 aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-caption text-ink-2">{t("academic.linked")}</p>
            <p className="text-footnote font-semibold text-pretty">{profile.institution}</p>
            {profile.credits.earned > 0 ? (
              <p className="mt-0.5 flex items-center gap-1 text-caption text-verified">
                <BadgeCheck aria-hidden className="size-3.5" strokeWidth={2} />
                {t("academic.synced")}
              </p>
            ) : null}
          </div>
        </div>
        <section className="pt-2">
          <SectionLabel>{t("academic.whichId")}</SectionLabel>
          <dl className="divide-y divide-line rounded-[20px] bg-surface px-4 shadow-1 ring-1 ring-line">{EXPLAINER.map(renderTerm)}</dl>
          <p className="mt-3 flex gap-2 rounded-[16px] bg-seal-soft p-4 text-footnote text-seal-strong">
            <Lightbulb aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
            <span className="text-pretty">{t("academic.askTip")}</span>
          </p>
        </section>
      </div>
    </Screen>
  );
}
