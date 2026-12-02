import { useMemo, useState } from "react";
import { ReadingButton } from "@/components/a11y/reading";
import { Link, useNavigate } from "react-router";
import { Bell, ChevronRight, CloudOff, FilePlus2, KeyRound, Search, Send, Wallet } from "lucide-react";
import { useApp } from "@/store/app-store";
import { useUi } from "@/store/ui-store";
import type { Category, Doc } from "@/data/types";
import { DocCard, DocThumb } from "@/components/brand/doc-card";
import { StatusBadge } from "@/components/brand/status";
import { Guilloche } from "@/components/brand/guilloche";
import { Button, IconButton } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { EmptyState, ErrorState, SectionLabel, Skeleton } from "@/components/ui/states";
import { Screen } from "@/components/shell/page";
import { useL, useLang, useT } from "@/i18n";
import { formatDuration, greetingKey } from "@/lib/format";
import { purposeLabel } from "@/lib/purpose";
import { cn } from "@/lib/cn";
import { staggerDelay } from "@/lib/motion";
import { useScreenState } from "@/lib/screen-state";
import { useNow } from "@/lib/use-now";

const CATEGORY_ORDER: Category[] = ["identity", "education", "vehicle", "finance", "health", "other"];

function isPinned(doc: Doc): boolean {
  return doc.pinned;
}

export function activeShareCount(shares: { expiresAt: number; revokedAt?: number }[], now: number): number {
  let count = 0;
  for (const share of shares) {
    if (!share.revokedAt && share.expiresAt > now) count += 1;
  }
  return count;
}

function HomeHeader() {
  const t = useT();
  const navigate = useNavigate();
  const profile = useApp(function select(s) {
    return s.profile;
  });
  const lang = useLang();
  const unread = profile.notices.some(function isUnread(n) {
    return !n.read;
  });
  const name = lang === "hi" ? profile.nameHi : profile.firstName;
  function openNotifications() {
    navigate("/m/notifications");
  }
  function openSettings() {
    navigate("/m/settings");
  }
  return (
    <header className="flex items-center justify-between gap-3 px-5 pt-2 pb-4">
      <div className="min-w-0">
        <p className="text-footnote text-ink-2">{t(greetingKey(), { name: "" }).replace(/[,\s]+$/, "")}</p>
        <h1 className="truncate text-title1 font-semibold tracking-tight">{name}</h1>
      </div>
      <div className="flex items-center gap-1">
        <ReadingButton />
        <IconButton label={t("nav.notifications")} onClick={openNotifications}>
          <Bell />
          {unread ? <span aria-hidden className="absolute top-2.5 right-2.5 size-2.5 rounded-full bg-danger ring-2 ring-paper" /> : null}
        </IconButton>
        <button type="button" onClick={openSettings} aria-label={t("nav.settings")} className="grid size-11 place-items-center rounded-full">
          <span className="grid size-9 place-items-center rounded-full bg-ink text-footnote font-semibold text-on-ink">{profile.firstName.slice(0, 1)}</span>
        </button>
      </div>
    </header>
  );
}

export function SearchTrigger({ className }: { className?: string }) {
  const t = useT();
  const navigate = useNavigate();
  function open() {
    navigate("/m/search");
  }
  return (
    <button type="button" onClick={open} className={cn("flex h-13 w-full items-center gap-3 rounded-[16px] bg-surface px-4 text-left shadow-1 ring-1 ring-line transition-shadow hover:shadow-2", className)}>
      <Search aria-hidden className="size-5 shrink-0 text-ink-2" strokeWidth={1.75} />
      <span className="truncate text-body text-ink-3">{t("home.search")}</span>
    </button>
  );
}

function PinnedStack({ docs, offline }: { docs: Doc[]; offline?: boolean }) {
  const navigate = useNavigate();
  const l = useL();
  // With larger text the card headers grow, so the overlapping wallet stack would hide titles:
  // switch to a plain list of full cards instead.
  const stacked = useApp(function select(s) {
    return s.textScale === "default";
  });
  function renderCard(doc: Doc, index: number) {
    function open() {
      navigate(`/m/doc/${doc.id}`);
    }
    const last = index === docs.length - 1;
    return (
      <li key={doc.id} className={cn("rise-in relative", !last && (stacked ? "-mb-[136px]" : "mb-3"))} style={{ zIndex: index, animationDelay: `${staggerDelay(index)}s` }}>
        <button type="button" onClick={open} aria-label={l(doc.title)} className="block w-full rounded-card text-left transition-transform duration-150 active:scale-[0.985]">
          <DocCard doc={doc} layoutId={`card-${doc.id}`} dim={offline && !doc.offline} />
        </button>
      </li>
    );
  }
  return <ul className="px-4">{docs.map(renderCard)}</ul>;
}

export function DocRow({ doc, to, offline }: { doc: Doc; to: string; offline?: boolean }) {
  const l = useL();
  const t = useT();
  const unavailable = offline && !doc.offline;
  return (
    <Link to={to} className={cn("flex min-h-[68px] items-center gap-3.5 px-4 py-2.5 transition-colors hover:bg-paper-2 active:bg-line/60", unavailable && "opacity-55")}>
      <DocThumb doc={doc} />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 truncate text-body font-medium">
          <span className="truncate">{l(doc.title)}</span>
          {doc.isNew ? <span className="shrink-0 rounded-chip bg-seal-soft px-2 py-0.5 text-caption font-semibold text-seal">{t("common.new")}</span> : null}
        </p>
        <p className="mt-0.5 flex items-center gap-1.5 truncate text-caption text-ink-2">
          {unavailable ? (
            <>
              <CloudOff aria-hidden className="size-3.5" strokeWidth={1.75} />
              {t("offline.needsInternet")}
            </>
          ) : (
            <>
              <span className="truncate">{doc.issuerShort}</span>
              <span aria-hidden>·</span>
              <StatusBadge doc={doc} compact />
            </>
          )}
        </p>
      </div>
      <ChevronRight aria-hidden className="size-5 shrink-0 text-ink-3" strokeWidth={1.75} />
    </Link>
  );
}

function AccessSummary() {
  const t = useT();
  const lang = useLang();
  const shares = useApp(function select(s) {
    return s.profile.shares;
  });
  const now = useNow();
  const active = activeShareCount(shares, now);
  const next = shares
    .filter(function isActive(s) {
      return !s.revokedAt && s.expiresAt > now;
    })
    .sort(function bySoonest(a, b) {
      return a.expiresAt - b.expiresAt;
    })[0];
  return (
    <Link to="/m/access" className="mx-4 flex items-center gap-3.5 rounded-[18px] bg-surface p-4 shadow-1 ring-1 ring-line transition-shadow hover:shadow-2">
      <span className="grid size-11 shrink-0 place-items-center rounded-[14px] bg-seal-soft text-seal">
        <KeyRound aria-hidden className="size-5" strokeWidth={1.75} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-body font-semibold">{active === 0 ? t("home.noLinks") : active === 1 ? t("home.activeLink") : t("home.activeLinks", { n: active })}</p>
        {next ? (
          <p className="truncate text-caption text-ink-2">
            {purposeLabel(next.purpose, lang)} · {t("access.expiresIn", { time: formatDuration(next.expiresAt - now, lang) })}
          </p>
        ) : null}
      </div>
      <ChevronRight aria-hidden className="size-5 text-ink-3" strokeWidth={1.75} />
    </Link>
  );
}

function MissingCard() {
  const t = useT();
  const navigate = useNavigate();
  function open() {
    navigate("/m/get");
  }
  return (
    <div className="relative mx-4 overflow-hidden rounded-[22px] bg-ink p-5 text-on-ink">
      <Guilloche seed="missing" variant="rosette" width={260} height={260} color="var(--on-ink)" opacity={0.16} className="absolute -top-16 -right-16 size-[260px]" />
      <p className="relative text-title3 font-semibold">{t("home.missingTitle")}</p>
      <p className="relative mt-1.5 max-w-[26ch] text-footnote text-on-ink/75">{t("home.missingBody")}</p>
      <Button variant="secondary" size="md" className="relative mt-4" onClick={open}>
        <FilePlus2 />
        {t("home.missingCta")}
      </Button>
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div className="space-y-4 px-4" aria-busy="true">
      <Skeleton className="h-13 rounded-[16px]" />
      <div className="flex gap-3">
        <Skeleton className="h-14 flex-1 rounded-[16px]" />
        <Skeleton className="h-14 flex-1 rounded-[16px]" />
      </div>
      <Skeleton className="h-[200px] rounded-card" />
      <Skeleton className="-mt-[136px] h-[200px] rounded-card opacity-80" />
      {[0, 1, 2].map(function row(i) {
        return (
          <div key={i} className="flex items-center gap-3 py-2">
            <Skeleton className="h-9 w-13" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-3/5" />
              <Skeleton className="h-3 w-2/5" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function HomeScreen() {
  const t = useT();
  const navigate = useNavigate();
  const state = useScreenState();
  const docs = useApp(function select(s) {
    return s.profile.docs;
  });
  const online = useApp(function select(s) {
    return s.online;
  });
  const openShare = useUi(function select(s) {
    return s.openShare;
  });
  const [category, setCategory] = useState<Category | "all">("all");
  const offline = !online || state === "offline";
  const visibleDocs = useMemo(
    function pickVisible() {
      return state === "empty" ? [] : docs;
    },
    [state, docs],
  );

  const pinned = useMemo(
    function pickPinned() {
      return visibleDocs.filter(isPinned);
    },
    [visibleDocs],
  );
  const categories = useMemo(
    function presentCategories() {
      return CATEGORY_ORDER.filter(function hasDocs(c) {
        return visibleDocs.some(function inCategory(d) {
          return d.category === c;
        });
      });
    },
    [visibleDocs],
  );
  const listed = useMemo(
    function filterDocs() {
      if (category === "all") return visibleDocs;
      return visibleDocs.filter(function inCategory(d) {
        return d.category === category;
      });
    },
    [visibleDocs, category],
  );

  function sharePack() {
    openShare({ bundleId: "placement" });
  }
  function getDoc() {
    navigate("/m/get");
  }
  function renderChip(c: Category | "all") {
    function select() {
      setCategory(c);
    }
    return (
      <Chip key={c} selected={category === c} onClick={select}>
        {t(c === "all" ? "cat.all" : `cat.${c}`)}
      </Chip>
    );
  }
  function renderRow(doc: Doc) {
    return (
      <li key={doc.id}>
        <DocRow doc={doc} to={`/m/doc/${doc.id}`} offline={offline} />
      </li>
    );
  }

  if (state === "loading") {
    return (
      <Screen>
        <HomeHeader />
        <HomeSkeleton />
      </Screen>
    );
  }
  if (state === "error") {
    return (
      <Screen>
        <HomeHeader />
        <ErrorState className="flex-1 justify-center" />
      </Screen>
    );
  }

  return (
    <Screen className="pb-6">
      <HomeHeader />
      <div className="px-4">
        <SearchTrigger />
        <div className="mt-3 grid grid-cols-2 gap-3">
          <button type="button" onClick={sharePack} className="flex h-14 items-center gap-2.5 rounded-[16px] bg-seal px-4 text-left text-footnote font-semibold text-on-seal shadow-1 transition-transform active:scale-[0.98]">
            <Send aria-hidden className="size-5 shrink-0" strokeWidth={1.75} />
            {t("home.shareBundle")}
          </button>
          <button type="button" onClick={getDoc} className="flex h-14 items-center gap-2.5 rounded-[16px] bg-surface px-4 text-left text-footnote font-semibold shadow-1 ring-1 ring-line transition-transform active:scale-[0.98]">
            <FilePlus2 aria-hidden className="size-5 shrink-0 text-seal" strokeWidth={1.75} />
            {t("home.missingCta")}
          </button>
        </div>
      </div>

      {visibleDocs.length === 0 ? (
        <EmptyState
          className="mt-4"
          icon={<Wallet />}
          title={t("home.emptyTitle")}
          body={t("home.emptyBody")}
          action={
            <Button onClick={getDoc}>
              <FilePlus2 />
              {t("home.missingCta")}
            </Button>
          }
        />
      ) : (
        <>
          {pinned.length > 0 ? (
            <section className="mt-7" aria-labelledby="pinned-label">
              <SectionLabel className="px-5">
                <span id="pinned-label">{t("home.pinned")}</span>
              </SectionLabel>
              <PinnedStack docs={pinned} offline={offline} />
            </section>
          ) : null}

          <section className="mt-6">
            <AccessSummary />
          </section>

          <section className="mt-7" aria-labelledby="all-label">
            <SectionLabel className="px-5">
              <span id="all-label">
                {t("home.all")} <span className="font-normal text-ink-3 tabular">· {visibleDocs.length}</span>
              </span>
            </SectionLabel>
            <div className="no-scrollbar -mt-1 flex gap-2 overflow-x-auto px-4 pt-1 pb-3">{(["all", ...categories] as (Category | "all")[]).map(renderChip)}</div>
            <ul className="divide-y divide-line">{listed.map(renderRow)}</ul>
          </section>

          <section className="mt-6">
            <MissingCard />
          </section>
        </>
      )}
    </Screen>
  );
}
