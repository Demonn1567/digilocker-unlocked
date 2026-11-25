import { useEffect, useMemo, useState } from "react";
import { NavLink, Outlet, useNavigate, useParams } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Dialog as RadixDialog } from "radix-ui";
import { Bell, FilePlus2, GraduationCap, GripVertical, KeyRound, Package, Search, Send, Settings, Wallet, X, type LucideIcon } from "lucide-react";
import { useApp, useDoc } from "@/store/app-store";
import { useUi } from "@/store/ui-store";
import { bundles } from "@/data/catalogue";
import type { Category, Doc } from "@/data/types";
import { ConceptTag, Wordmark } from "@/components/brand/wordmark";
import { DocCard } from "@/components/brand/doc-card";
import { Guilloche } from "@/components/brand/guilloche";
import { Button, IconButton } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { EmptyState } from "@/components/ui/states";
import { Toaster } from "@/components/ui/toaster";
import { DocumentBody } from "@/screens/document";
import { SearchPanel } from "@/screens/search";
import { ShareSheet, bundleContents } from "@/screens/share";
import { GetFlow } from "@/screens/get";
import { AccessScreen } from "@/screens/access";
import { AcademicScreen } from "@/screens/academic";
import { SettingsScreen } from "@/screens/misc";
import { activeShareCount } from "@/screens/home";
import { BasePathContext } from "@/lib/base-path";
import { placeholderPdfUrl } from "@/lib/placeholder-pdf";
import { useL, useLang, useT, type MessageKey } from "@/i18n";
import { cn } from "@/lib/cn";
import { greetingKey } from "@/lib/format";
import { useNow } from "@/lib/use-now";
import { spring, staggerDelay } from "@/lib/motion";

interface NavItem {
  to: string;
  label: MessageKey;
  icon: LucideIcon;
  end?: boolean;
}

const NAV: NavItem[] = [
  { to: "/d", label: "tab.locker", icon: Wallet, end: true },
  { to: "/d/get", label: "home.missingCta", icon: FilePlus2 },
  { to: "/d/access", label: "tab.access", icon: KeyRound },
  { to: "/d/academic", label: "tab.academic", icon: GraduationCap },
  { to: "/d/settings", label: "nav.settings", icon: Settings },
];

function Sidebar() {
  const t = useT();
  const profile = useApp(function select(s) {
    return s.profile;
  });
  function renderItem(item: NavItem) {
    const Icon = item.icon;
    function className({ isActive }: { isActive: boolean }) {
      return cn("flex h-11 items-center gap-3 rounded-[12px] px-3 text-footnote font-medium transition-colors", isActive ? "bg-surface text-ink shadow-1 ring-1 ring-line" : "text-ink-2 hover:bg-paper-2 hover:text-ink");
    }
    return (
      <NavLink key={item.to} to={item.to} end={item.end} className={className}>
        <Icon aria-hidden className="size-[18px]" strokeWidth={1.75} />
        {t(item.label)}
      </NavLink>
    );
  }
  return (
    <aside className="sticky top-0 flex h-dvh w-[264px] shrink-0 flex-col border-r border-line bg-paper px-4 py-6">
      <div className="px-2">
        <Wordmark />
      </div>
      <nav aria-label="Main" className="mt-8 flex flex-col gap-1">
        {NAV.map(renderItem)}
      </nav>
      <div className="mt-auto space-y-4 px-2">
        <ConceptTag text={t("app.conceptShort")} />
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-ink text-footnote font-semibold text-on-ink">{profile.firstName.slice(0, 1)}</span>
          <div className="min-w-0">
            <p className="truncate text-footnote font-semibold">{profile.name}</p>
            <p className="truncate text-caption text-ink-2">{profile.mobileMasked}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function CommandSearch() {
  const t = useT();
  const open = useUi(function select(s) {
    return s.searchOpen;
  });
  const setOpen = useUi(function select(s) {
    return s.setSearchOpen;
  });
  useEffect(
    function hotkey() {
      function onKey(event: KeyboardEvent) {
        if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
          event.preventDefault();
          setOpen(true);
        }
      }
      window.addEventListener("keydown", onKey);
      return function stop() {
        window.removeEventListener("keydown", onKey);
      };
    },
    [setOpen],
  );
  function close() {
    setOpen(false);
  }
  return (
    <RadixDialog.Root open={open} onOpenChange={setOpen}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-40 bg-[oklch(0.2_0.02_262/0.36)] backdrop-blur-[2px]" />
        <RadixDialog.Content className="fixed top-[12vh] left-1/2 z-50 flex h-[min(560px,76vh)] w-[min(640px,calc(100%-48px))] -translate-x-1/2 flex-col rounded-panel bg-paper pt-3 shadow-3 outline-none">
          <RadixDialog.Title className="sr-only">{t("search.placeholder")}</RadixDialog.Title>
          <RadixDialog.Description className="sr-only">{t("search.placeholder")}</RadixDialog.Description>
          <SearchPanel onClose={close} basePath="/d" />
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}

function TopBar() {
  const t = useT();
  const navigate = useNavigate();
  const setSearchOpen = useUi(function select(s) {
    return s.setSearchOpen;
  });
  const openShare = useUi(function select(s) {
    return s.openShare;
  });
  const unread = useApp(function select(s) {
    return s.profile.notices.some(function isUnread(n) {
      return !n.read;
    });
  });
  function openSearch() {
    setSearchOpen(true);
  }
  function share() {
    openShare({});
  }
  function notifications() {
    navigate("/m/notifications");
  }
  return (
    <div className="sticky top-0 z-20 flex h-[72px] items-center gap-4 border-b border-line bg-paper/90 px-10 backdrop-blur-xl">
      <button type="button" onClick={openSearch} className="flex h-11 w-full max-w-[520px] items-center gap-3 rounded-[14px] bg-surface px-4 text-left shadow-1 ring-1 ring-line transition-shadow hover:shadow-2">
        <Search aria-hidden className="size-[18px] text-ink-2" strokeWidth={1.75} />
        <span className="flex-1 truncate text-footnote text-ink-3">{t("home.search")}</span>
        <kbd className="rounded-[6px] bg-paper-2 px-1.5 py-0.5 font-mono text-caption text-ink-2 ring-1 ring-line">⌘K</kbd>
      </button>
      <div className="ml-auto flex items-center gap-2">
        <IconButton label={t("nav.notifications")} onClick={notifications}>
          <Bell />
          {unread ? <span aria-hidden className="absolute top-2.5 right-2.5 size-2.5 rounded-full bg-danger ring-2 ring-paper" /> : null}
        </IconButton>
        <Button size="md" onClick={share}>
          <Send />
          {t("common.share")}
        </Button>
      </div>
    </div>
  );
}

export function DesktopShell() {
  return (
    <BasePathContext.Provider value="/d">
      <div className="flex min-h-dvh bg-paper">
        <Sidebar />
        <div className="min-w-0 flex-1">
          <TopBar />
          <main className="mx-auto w-full max-w-[1200px] px-10 pt-8 pb-16">
            <Outlet />
          </main>
        </div>
        <ShareSheet basePath="/d" />
        <CommandSearch />
        <Toaster position="bottom-right" />
      </div>
    </BasePathContext.Provider>
  );
}

// ─── Locker: grid + detail pane ─────────────────────────────────────────────────────────
const CATEGORY_ORDER: Category[] = ["identity", "education", "vehicle", "finance", "health", "other"];

function DraggableCard({ doc, selected }: { doc: Doc; selected: boolean }) {
  const l = useL();
  const t = useT();
  const navigate = useNavigate();
  const url = useMemo(
    function makeUrl() {
      return placeholderPdfUrl(l(doc.title));
    },
    [doc.title, l],
  );
  function open() {
    navigate(`/d/doc/${doc.id}`);
  }
  function dragStart(event: React.DragEvent) {
    const file = `${l(doc.shortTitle).replace(/\s+/g, "-")}.pdf`;
    event.dataTransfer.setData("DownloadURL", `application/pdf:${file}:${url}`);
    event.dataTransfer.setData("text/uri-list", url);
    event.dataTransfer.effectAllowed = "copy";
  }
  return (
    <button type="button" draggable onDragStart={dragStart} onClick={open} aria-current={selected} title={t("doc.dragHint")} className={cn("group relative block w-full rounded-card text-left transition-transform duration-150 active:scale-[0.985]", selected && "ring-[3px] ring-seal ring-offset-4 ring-offset-paper")}>
      <DocCard doc={doc} layoutId={`dcard-${doc.id}`} />
      <span className="pointer-events-none absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-black/25 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
        <GripVertical aria-hidden className="size-4" strokeWidth={2} />
      </span>
    </button>
  );
}

function OverviewPane() {
  const t = useT();
  const l = useL();
  const navigate = useNavigate();
  const docs = useApp(function select(s) {
    return s.profile.docs;
  });
  const shares = useApp(function select(s) {
    return s.profile.shares;
  });
  const openShare = useUi(function select(s) {
    return s.openShare;
  });
  const now = useNow();
  const active = activeShareCount(shares, now);
  function renderBundle(bundle: (typeof bundles)[number]) {
    const { present } = bundleContents(bundle, docs);
    function share() {
      openShare({ bundleId: bundle.id });
    }
    return (
      <button key={bundle.id} type="button" onClick={share} className="flex w-full items-center gap-3.5 rounded-[16px] bg-surface p-4 text-left shadow-1 ring-1 ring-line transition-shadow hover:shadow-2">
        <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-seal-soft text-seal">
          <Package aria-hidden className="size-5" strokeWidth={1.75} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-footnote font-semibold">{l(bundle.name)}</span>
          <span className="block truncate text-caption text-ink-2">{l(bundle.description)}</span>
        </span>
        <span className="font-mono text-caption text-ink-2 tabular">
          {present.length}/{bundle.typeIds.length}
        </span>
      </button>
    );
  }
  function goAccess() {
    navigate("/d/access");
  }
  function goGet() {
    navigate("/d/get");
  }
  return (
    <div className="space-y-6">
      <section>
        <h2 className="mb-3 text-footnote font-semibold text-ink-2">{t("share.packs")}</h2>
        <div className="space-y-2.5">{bundles.map(renderBundle)}</div>
      </section>
      <button type="button" onClick={goAccess} className="flex w-full items-center gap-3.5 rounded-[16px] bg-surface p-4 text-left shadow-1 ring-1 ring-line">
        <span className="grid size-10 place-items-center rounded-[12px] bg-seal-soft text-seal">
          <KeyRound aria-hidden className="size-5" strokeWidth={1.75} />
        </span>
        <span className="text-footnote font-semibold">{active === 1 ? t("home.activeLink") : t("home.activeLinks", { n: active })}</span>
      </button>
      <div className="relative overflow-hidden rounded-[22px] bg-ink p-6 text-on-ink">
        <Guilloche seed="missing-d" variant="rosette" width={300} height={300} color="var(--on-ink)" opacity={0.16} className="absolute -top-20 -right-20 size-[300px]" />
        <p className="relative text-title3 font-semibold">{t("home.missingTitle")}</p>
        <p className="relative mt-1.5 text-footnote text-on-ink/75">{t("home.missingBody")}</p>
        <Button variant="secondary" size="md" className="relative mt-4" onClick={goGet}>
          <FilePlus2 />
          {t("home.missingCta")}
        </Button>
      </div>
      <p className="text-caption text-ink-3">{t("doc.dragHint")} ↔</p>
    </div>
  );
}

function DetailPane({ doc }: { doc: Doc }) {
  const l = useL();
  const t = useT();
  const navigate = useNavigate();
  function close() {
    navigate("/d");
  }
  return (
    <motion.div key={doc.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={spring} className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-title3 font-semibold">{l(doc.shortTitle)}</h2>
        <IconButton label={t("common.close")} onClick={close} tone="surface">
          <X />
        </IconButton>
      </div>
      <DocCard doc={doc} size="hero" />
      <DocumentBody doc={doc} compact />
    </motion.div>
  );
}

export function DesktopLocker() {
  const t = useT();
  const lang = useLang();
  const { id } = useParams();
  const selected = useDoc(id);
  const docs = useApp(function select(s) {
    return s.profile.docs;
  });
  const profile = useApp(function select(s) {
    return s.profile;
  });
  const [category, setCategory] = useState<Category | "all">("all");
  const categories = CATEGORY_ORDER.filter(function present(c) {
    return docs.some(function inCategory(d) {
      return d.category === c;
    });
  });
  const listed =
    category === "all"
      ? docs
      : docs.filter(function inCategory(d) {
          return d.category === category;
        });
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
  function renderCard(doc: Doc, index: number) {
    return (
      <motion.li key={doc.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: staggerDelay(index) }}>
        <DraggableCard doc={doc} selected={doc.id === id} />
      </motion.li>
    );
  }
  const name = lang === "hi" ? profile.nameHi : profile.firstName;
  return (
    <div className="grid grid-cols-12 gap-x-8">
      <section className="col-span-7">
        <p className="text-footnote text-ink-2">{t(greetingKey(), { name: "" }).replace(/[,\s]+$/, "")}</p>
        <h1 className="text-display2 font-semibold tracking-tight">{name}</h1>
        <div className="mt-6 flex flex-wrap gap-2">{(["all", ...categories] as (Category | "all")[]).map(renderChip)}</div>
        {listed.length === 0 ? <EmptyState icon={<Wallet />} title={t("home.emptyTitle")} body={t("home.emptyBody")} /> : <ul className="mt-6 grid grid-cols-2 gap-5">{listed.map(renderCard)}</ul>}
      </section>
      <aside className="col-span-5">
        <div className="no-scrollbar sticky top-[104px] max-h-[calc(100dvh-128px)] overflow-y-auto pr-1 pb-8">
          <AnimatePresence mode="wait">{selected ? <DetailPane doc={selected} /> : <OverviewPane />}</AnimatePresence>
        </div>
      </aside>
    </div>
  );
}

export function DesktopGet() {
  const t = useT();
  return (
    <div className="mx-auto max-w-[640px]">
      <h1 className="mb-6 text-display3 font-semibold tracking-tight">{t("get.title")}</h1>
      <div className="flex min-h-[640px] flex-col overflow-hidden rounded-panel bg-paper ring-1 ring-line">
        <GetFlow basePath="/d" framed={false} />
      </div>
    </div>
  );
}

export function DesktopAccess() {
  return (
    <div className="mx-auto max-w-[760px]">
      <AccessScreen />
    </div>
  );
}

export function DesktopAcademic() {
  return (
    <div className="mx-auto max-w-[760px]">
      <AcademicScreen />
    </div>
  );
}

export function DesktopSettings() {
  return (
    <div className="mx-auto max-w-[640px]">
      <SettingsScreen />
    </div>
  );
}
