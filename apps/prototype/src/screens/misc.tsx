import { useNavigate } from "react-router";
import { InstallCard } from "@/components/install-card";
import { ReadingControls } from "@/components/a11y/reading";
import { toast } from "sonner";
import { Bell, CheckCheck, ChevronRight, CircleHelp, KeyRound, Languages, Laptop, Lock, LogOut, Moon, Smartphone, Fingerprint, Timer } from "lucide-react";
import { useApp, type ThemeChoice } from "@/store/app-store";
import type { Lang, Notice } from "@/data/types";
import { Segmented } from "@/components/ui/segmented";
import { Switch } from "@/components/ui/switch";
import { EmptyState, SectionLabel } from "@/components/ui/states";
import { ConceptTag } from "@/components/brand/wordmark";
import { IconButton } from "@/components/ui/button";
import { Screen, TopBar } from "@/components/shell/page";
import { useL, useLang, useT, type MessageKey } from "@/i18n";
import { formatRelative } from "@/lib/format";
import { cn } from "@/lib/cn";

export function NotificationsScreen() {
  const t = useT();
  const l = useL();
  const lang = useLang();
  const navigate = useNavigate();
  const notices = useApp(function select(s) {
    return s.profile.notices;
  });
  const markRead = useApp(function select(s) {
    return s.markNoticesRead;
  });
  function renderNotice(notice: Notice) {
    function open() {
      if (notice.docId) navigate(`/m/doc/${notice.docId}`);
    }
    return (
      <li key={notice.id}>
        <button type="button" onClick={open} className="flex w-full gap-3.5 px-5 py-4 text-left transition-colors hover:bg-paper-2">
          <span className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", notice.read ? "bg-transparent" : "bg-seal")} aria-hidden />
          <span className="min-w-0 flex-1">
            <span className={cn("block text-body text-pretty", !notice.read && "font-semibold")}>{l(notice.title)}</span>
            <span className="mt-0.5 block text-footnote text-ink-2 text-pretty">{l(notice.body)}</span>
            <span className="mt-1 block text-caption text-ink-3">{formatRelative(notice.at, lang)}</span>
          </span>
        </button>
      </li>
    );
  }
  return (
    <Screen>
      <TopBar
        title={t("notif.title")}
        trailing={
          notices.length > 0 ? (
            <IconButton label={t("notif.markRead")} onClick={markRead}>
              <CheckCheck />
            </IconButton>
          ) : null
        }
      />
      {notices.length === 0 ? <EmptyState icon={<Bell />} title={t("notif.empty")} body={t("discovery.body")} /> : <ul className="divide-y divide-line">{notices.map(renderNotice)}</ul>}
    </Screen>
  );
}

function Row({ icon, label, value, onClick, trailing, danger }: { icon: React.ReactNode; label: string; value?: string; onClick?: () => void; trailing?: React.ReactNode; danger?: boolean }) {
  const content = (
    <>
      <span className={cn("grid size-9 shrink-0 place-items-center rounded-[10px] [&_svg]:size-[18px] [&_svg]:stroke-[1.75]", danger ? "bg-danger-soft text-danger" : "bg-paper-2 text-ink-2")}>{icon}</span>
      <span className={cn("min-w-0 flex-1 text-body", danger && "text-danger")}>{label}</span>
      {value ? <span className="text-footnote text-ink-2">{value}</span> : null}
      {trailing ?? (onClick ? <ChevronRight aria-hidden className="size-5 text-ink-3" strokeWidth={1.75} /> : null)}
    </>
  );
  if (onClick && !trailing) {
    return (
      <button type="button" onClick={onClick} className="flex min-h-14 w-full items-center gap-3.5 px-4 text-left transition-colors hover:bg-paper-2">
        {content}
      </button>
    );
  }
  return <div className="flex min-h-14 items-center gap-3.5 px-4">{content}</div>;
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="px-4 pt-6">
      <SectionLabel className="px-1">{title}</SectionLabel>
      <div className="divide-y divide-line overflow-hidden rounded-[20px] bg-surface shadow-1 ring-1 ring-line">{children}</div>
    </section>
  );
}

export function SettingsScreen() {
  const t = useT();
  const navigate = useNavigate();
  const state = useApp();
  function setLang(lang: Lang) {
    state.setLang(lang);
  }
  function setTheme(theme: ThemeChoice) {
    state.setTheme(theme);
  }
  function lockNow() {
    state.lock();
  }
  function signOutOthers() {
    toast(t("settings.signedOutOthers"));
  }
  function help() {
    navigate("/m/help");
  }
  function signOut() {
    navigate("/m", { replace: true });
  }
  function changePin() {
    navigate("/m/pin");
  }
  const themeLabels: Record<ThemeChoice, MessageKey> = { system: "settings.system", light: "settings.light", dark: "settings.dark" };
  return (
    <Screen className="pb-10">
      <TopBar title={t("settings.title")} />
      <div className="flex items-center gap-4 px-5 pt-2">
        <span className="grid size-14 place-items-center rounded-full bg-ink text-title3 font-semibold text-on-ink">{state.profile.firstName.slice(0, 1)}</span>
        <div className="min-w-0">
          <p className="text-title3 font-semibold">{state.profile.name}</p>
          <p className="font-mono text-footnote text-ink-2">{state.profile.mobileMasked}</p>
        </div>
      </div>

      <Group title={t("settings.language")}>
        <div className="p-3">
          <Segmented
            label={t("settings.language")}
            value={state.lang}
            onChange={setLang}
            options={[
              { value: "en", label: "English" },
              { value: "hi", label: "हिन्दी" },
            ]}
          />
        </div>
      </Group>

      <Group title={t("settings.appearance")}>
        <div className="p-3">
          <Segmented
            label={t("settings.appearance")}
            value={state.theme}
            onChange={setTheme}
            options={(["system", "light", "dark"] as ThemeChoice[]).map(function option(value) {
              return { value, label: t(themeLabels[value]) };
            })}
          />
        </div>
      </Group>

      <Group title={t("a11y.title")}>
        <ReadingControls className="p-4" />
      </Group>

      <Group title={t("install.title")}>
        <InstallCard />
      </Group>

      <Group title={t("settings.security")}>
        <Row icon={<KeyRound />} label={t("settings.changePin")} onClick={changePin} />
        <Row icon={<Fingerprint />} label={t("settings.bio")} trailing={<Switch checked={state.biometric} onCheckedChange={state.setBiometric} label={t("settings.bio")} />} />
        <Row icon={<Timer />} label={t("settings.autolock")} value={t("settings.autolockValue")} />
        <Row icon={<Lock />} label={t("settings.lockNow")} onClick={lockNow} />
      </Group>

      <Group title={t("settings.devices")}>
        <Row icon={<Smartphone />} label={t("settings.thisDevice")} value={t("settings.activeNow")} />
        <Row icon={<Laptop />} label="Chrome · macOS" value={t("settings.lastUsed", { when: t("common.daysAgo", { n: 2 }) })} />
        <Row icon={<LogOut />} label={t("settings.signOutOthers")} onClick={signOutOthers} />
      </Group>

      <Group title={t("nav.help")}>
        <Row icon={<CircleHelp />} label={t("settings.help")} onClick={help} />
        <Row icon={<Languages />} label="Hindi / English" value={state.lang === "hi" ? "हिन्दी" : "English"} />
        <Row icon={<Moon />} label={t("settings.appearance")} value={t(themeLabels[state.theme])} />
      </Group>

      <div className="px-4 pt-6">
        <div className="overflow-hidden rounded-[20px] bg-surface shadow-1 ring-1 ring-line">
          <Row icon={<LogOut />} label={t("settings.signOut")} onClick={signOut} danger />
        </div>
      </div>
      <div className="flex flex-col items-center gap-2 px-6 pt-8 text-center">
        <ConceptTag text={t("app.concept")} />
        <p className="text-caption text-ink-3">{t("settings.version")}</p>
      </div>
    </Screen>
  );
}

const FAQ: { q: MessageKey; a: MessageKey }[] = [
  { q: "help.q1", a: "help.a1" },
  { q: "help.q2", a: "help.a2" },
  { q: "help.q3", a: "help.a3" },
  { q: "help.q4", a: "help.a4" },
  { q: "help.q5", a: "help.a5" },
];

export function HelpScreen() {
  const t = useT();
  function renderItem(item: (typeof FAQ)[number]) {
    return (
      <details key={item.q} className="group px-4 py-1 [&_summary::-webkit-details-marker]:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 text-body font-medium">
          <span className="text-pretty">{t(item.q)}</span>
          <ChevronRight aria-hidden className="size-5 shrink-0 text-ink-3 transition-transform group-open:rotate-90" strokeWidth={1.75} />
        </summary>
        <p className="pb-4 text-footnote text-ink-2 text-pretty">{t(item.a)}</p>
      </details>
    );
  }
  return (
    <Screen className="pb-10">
      <TopBar title={t("help.title")} />
      <div className="px-4 pt-2">
        <div className="divide-y divide-line overflow-hidden rounded-[20px] bg-surface shadow-1 ring-1 ring-line">{FAQ.map(renderItem)}</div>
        <p className="mt-6 text-center text-footnote text-ink-2">{t("help.contact")}</p>
      </div>
    </Screen>
  );
}
