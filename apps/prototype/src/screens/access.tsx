import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { AppWindow, Clock3, Eye, History, Link2, Plus, ShieldOff, Undo2 } from "lucide-react";
import { useApp } from "@/store/app-store";
import { useUi } from "@/store/ui-store";
import type { ActivityItem, Doc, PartnerApp, Share } from "@/data/types";
import { DocThumb } from "@/components/brand/doc-card";
import { Button, IconButton } from "@/components/ui/button";
import { Segmented } from "@/components/ui/segmented";
import { Sheet } from "@/components/ui/sheet";
import { EmptyState, ErrorState, SectionLabel, Skeleton } from "@/components/ui/states";
import { PageHeader, Screen } from "@/components/shell/page";
import { useL, useLang, useT } from "@/i18n";
import { formatDate, formatDuration, formatRelative } from "@/lib/format";
import { purposeLabel } from "@/lib/purpose";
import { useScreenState } from "@/lib/screen-state";
import { cn } from "@/lib/cn";
import { useNow } from "@/lib/use-now";
import { shortLink } from "@/lib/backend";

type Tab = "links" | "apps" | "activity";

function isActive(share: Share, now: number): boolean {
  return !share.revokedAt && share.expiresAt > now;
}

function DocStack({ docIds, docs }: { docIds: string[]; docs: Doc[] }) {
  const items = [];
  for (const id of docIds.slice(0, 4)) {
    const doc = docs.find(function byId(d) {
      return d.id === id;
    });
    if (doc) items.push(<DocThumb key={id} doc={doc} className="-ml-3 h-8 w-11 ring-2 ring-surface first:ml-0" />);
  }
  return <div className="flex">{items}</div>;
}

export function ShareCard({ share, onRevoke }: { share: Share; onRevoke?: (share: Share) => void }) {
  const t = useT();
  const lang = useLang();
  const docs = useApp(function select(s) {
    return s.profile.docs;
  });
  const now = useNow(30000);
  const active = isActive(share, now);
  const remaining = share.expiresAt - now;
  const total = share.expiresAt - share.createdAt;
  const fraction = active ? Math.max(0.04, Math.min(1, remaining / total)) : 0;
  function revoke() {
    onRevoke?.(share);
  }
  return (
    <article className={cn("rounded-[20px] bg-surface p-4 shadow-1 ring-1 ring-line", !active && "bg-paper-2 shadow-none")}>
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-body font-semibold">{purposeLabel(share.purpose, lang)}</h3>
          <p className="truncate text-caption text-ink-2">{share.recipient !== share.purpose ? share.recipient : t("common.documents", { n: share.docIds.length })}</p>
        </div>
        <DocStack docIds={share.docIds} docs={docs} />
      </div>
      <div className="mt-4 flex items-center gap-4 text-footnote">
        <span className="flex items-center gap-1.5 text-ink-2">
          <Eye aria-hidden className="size-4" strokeWidth={1.75} />
          <span className="tabular">{share.views === 0 ? t("access.noViews") : share.views === 1 ? t("access.view") : t("access.views", { n: share.views })}</span>
        </span>
        <span className={cn("flex items-center gap-1.5", active && remaining < 24 * 3600 * 1000 ? "font-medium text-warn" : "text-ink-2")}>
          <Clock3 aria-hidden className="size-4" strokeWidth={1.75} />
          {share.revokedAt
            ? t("access.revokedOn", { date: formatDate(share.revokedAt, lang) })
            : active
              ? t("access.expiresIn", { time: formatDuration(remaining, lang) })
              : t("access.expiredOn", { date: formatDate(share.expiresAt, lang) })}
        </span>
      </div>
      {active ? (
        <>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-line" aria-hidden>
            <div className="h-full rounded-full bg-seal transition-[width] duration-700" style={{ width: `${fraction * 100}%` }} />
          </div>
          {onRevoke ? (
            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="min-w-0 truncate font-mono text-caption text-ink-3">{shortLink(share.code)}</span>
              <Button variant="dangerSoft" size="sm" onClick={revoke}>
                <ShieldOff />
                {t("access.revoke")}
              </Button>
            </div>
          ) : null}
        </>
      ) : null}
    </article>
  );
}

function LinksTab() {
  const t = useT();
  const lang = useLang();
  const shares = useApp(function select(s) {
    return s.profile.shares;
  });
  const revokeShare = useApp(function select(s) {
    return s.revokeShare;
  });
  const restoreShare = useApp(function select(s) {
    return s.restoreShare;
  });
  const openShare = useUi(function select(s) {
    return s.openShare;
  });
  const [pending, setPending] = useState<Share | undefined>();
  const now = useNow();
  const active = shares.filter(function filterActive(s) {
    return isActive(s, now);
  });
  const past = shares.filter(function filterPast(s) {
    return !isActive(s, now);
  });

  function askRevoke(share: Share) {
    setPending(share);
  }
  function closeConfirm(open: boolean) {
    if (!open) setPending(undefined);
  }
  function confirmRevoke() {
    if (!pending) return;
    const id = pending.id;
    revokeShare(id);
    setPending(undefined);
    function undo() {
      restoreShare(id);
    }
    toast(t("access.revoked"), { action: { label: t("common.undo"), onClick: undo }, icon: <Undo2 className="size-5" /> });
  }
  function newShare() {
    openShare({});
  }
  function renderActive(share: Share) {
    return <ShareCard key={share.id} share={share} onRevoke={askRevoke} />;
  }
  function renderPast(share: Share) {
    return <ShareCard key={share.id} share={share} />;
  }

  return (
    <div className="space-y-6">
      <section>
        <SectionLabel>{t("access.active")}</SectionLabel>
        {active.length === 0 ? (
          <EmptyState
            className="rounded-[20px] bg-surface py-8 ring-1 ring-line"
            icon={<Link2 />}
            title={t("access.emptyLinks")}
            body={t("access.emptyLinksBody")}
            action={
              <Button size="md" onClick={newShare}>
                <Plus />
                {t("access.newShare")}
              </Button>
            }
          />
        ) : (
          <div className="space-y-3">{active.map(renderActive)}</div>
        )}
      </section>
      {past.length > 0 ? (
        <section>
          <SectionLabel>{t("access.expired")}</SectionLabel>
          <div className="space-y-3">{past.map(renderPast)}</div>
        </section>
      ) : null}
      <Sheet
        open={Boolean(pending)}
        onOpenChange={closeConfirm}
        title={t("access.confirmTitle")}
        description={pending ? t("access.confirmBody", { recipient: pending.recipient === pending.purpose ? purposeLabel(pending.purpose, lang) : pending.recipient }) : undefined}
        footer={
          <Button block variant="danger" onClick={confirmRevoke}>
            <ShieldOff />
            {t("access.confirmCta")}
          </Button>
        }
      >
        {pending ? <ShareCard share={pending} /> : null}
      </Sheet>
    </div>
  );
}

function AppsTab() {
  const t = useT();
  const l = useL();
  const lang = useLang();
  const partners = useApp(function select(s) {
    return s.profile.partners;
  });
  const docs = useApp(function select(s) {
    return s.profile.docs;
  });
  const revokePartner = useApp(function select(s) {
    return s.revokePartner;
  });
  const restorePartner = useApp(function select(s) {
    return s.restorePartner;
  });
  const [pending, setPending] = useState<PartnerApp | undefined>();
  function closeConfirm(open: boolean) {
    if (!open) setPending(undefined);
  }
  function confirm() {
    if (!pending) return;
    const { id, name } = pending;
    revokePartner(id);
    setPending(undefined);
    function undo() {
      restorePartner(id);
    }
    toast(t("access.appRemoved", { name }), { action: { label: t("common.undo"), onClick: undo } });
  }
  function docNames(ids: string[]): string {
    const names: string[] = [];
    for (const id of ids) {
      const doc = docs.find(function byId(d) {
        return d.id === id;
      });
      if (doc) names.push(l(doc.shortTitle));
    }
    return names.join(", ");
  }
  function renderPartner(partner: PartnerApp) {
    function ask() {
      setPending(partner);
    }
    const revoked = Boolean(partner.revokedAt);
    return (
      <article key={partner.id} className={cn("rounded-[20px] bg-surface p-4 shadow-1 ring-1 ring-line", revoked && "bg-paper-2 opacity-70 shadow-none")}>
        <div className="flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-paper-2 text-ink-2">
            <AppWindow aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-body font-semibold text-pretty">{partner.name}</h3>
            <p className="text-caption text-ink-2">{l(partner.purpose)}</p>
            <p className="mt-2 text-footnote">{t("access.appCan", { docs: docNames(partner.docIds) })}</p>
            <p className="mt-0.5 text-caption text-ink-3">{revoked && partner.revokedAt ? t("access.revokedOn", { date: formatDate(partner.revokedAt, lang) }) : t("access.granted", { date: formatDate(partner.grantedAt, lang) })}</p>
          </div>
        </div>
        {!revoked ? (
          <div className="mt-3 flex justify-end">
            <Button variant="dangerSoft" size="sm" onClick={ask}>
              <ShieldOff />
              {t("access.removeApp")}
            </Button>
          </div>
        ) : null}
      </article>
    );
  }
  return (
    <div>
      <p className="mb-4 text-footnote text-ink-2">{t("access.appsIntro")}</p>
      {partners.length === 0 ? <EmptyState icon={<AppWindow />} title={t("access.apps")} body={t("access.appsIntro")} /> : <div className="space-y-3">{partners.map(renderPartner)}</div>}
      <Sheet
        open={Boolean(pending)}
        onOpenChange={closeConfirm}
        title={t("access.removeApp")}
        description={pending ? t("access.appRemoved", { name: pending.name }) : undefined}
        footer={
          <Button block variant="danger" onClick={confirm}>
            {t("access.removeApp")}
          </Button>
        }
      >
        <span />
      </Sheet>
    </div>
  );
}

function ActivityTab() {
  const t = useT();
  const l = useL();
  const lang = useLang();
  const profile = useApp(function select(s) {
    return s.profile;
  });
  const now = useNow();
  const items = useMemo(
    function build() {
      const list: { id: string; at: number; text: string; kind: ActivityItem["kind"] }[] = [];
      for (const item of profile.activity) list.push({ id: item.id, at: item.at, text: l(item.text), kind: item.kind });
      for (const share of profile.shares) {
        if (share.createdAt > now - 60 * 60 * 1000) list.push({ id: `${share.id}-c`, at: share.createdAt, text: `${t("share.s4")} · ${purposeLabel(share.purpose, lang)}`, kind: "share" });
        if (share.revokedAt) list.push({ id: `${share.id}-r`, at: share.revokedAt, text: `${t("access.revoked")} · ${purposeLabel(share.purpose, lang)}`, kind: "revoke" });
      }
      return list.sort(function newest(a, b) {
        return b.at - a.at;
      });
    },
    [profile, l, t, lang, now],
  );
  function renderItem(item: (typeof items)[number], index: number) {
    const last = index === items.length - 1;
    return (
      <li key={item.id} className="relative flex gap-3.5 pb-5">
        {!last ? <span aria-hidden className="absolute top-7 bottom-0 left-[13px] w-px bg-line" /> : null}
        <span className={cn("relative grid size-7 shrink-0 place-items-center rounded-full ring-4 ring-paper", item.kind === "revoke" ? "bg-danger-soft text-danger" : item.kind === "fetch" ? "bg-verified-soft text-verified" : "bg-seal-soft text-seal")}>
          <History aria-hidden className="size-3.5" strokeWidth={2} />
        </span>
        <div className="min-w-0 pt-0.5">
          <p className="text-footnote font-medium text-pretty">{item.text}</p>
          <p className="text-caption text-ink-2">{formatRelative(item.at, lang)}</p>
        </div>
      </li>
    );
  }
  if (items.length === 0) return <EmptyState icon={<History />} title={t("access.activity")} body={t("access.emptyLinksBody")} />;
  return <ol>{items.map(renderItem)}</ol>;
}

export function AccessScreen() {
  const t = useT();
  const syncRemote = useApp(function select(s) {
    return s.syncRemoteShares;
  });
  useEffect(
    function liveViews() {
      void syncRemote();
      const timer = window.setInterval(function poll() {
        void syncRemote();
      }, 5000);
      return function stop() {
        window.clearInterval(timer);
      };
    },
    [syncRemote],
  );
  const state = useScreenState();
  const openShare = useUi(function select(s) {
    return s.openShare;
  });
  const [tab, setTab] = useState<Tab>("links");
  function newShare() {
    openShare({});
  }
  return (
    <Screen className="pb-8">
      <PageHeader
        title={t("access.title")}
        actions={
          <IconButton label={t("access.newShare")} tone="surface" onClick={newShare}>
            <Plus />
          </IconButton>
        }
      />
      <div className="px-4">
        <Segmented
          label={t("access.title")}
          value={tab}
          onChange={setTab}
          options={[
            { value: "links", label: t("access.links") },
            { value: "apps", label: t("access.apps") },
            { value: "activity", label: t("access.activity") },
          ]}
        />
      </div>
      <div className="px-4 pt-5">
        {state === "loading" ? (
          <div className="space-y-3" aria-busy="true">
            <Skeleton className="h-36 rounded-[20px]" />
            <Skeleton className="h-36 rounded-[20px]" />
          </div>
        ) : state === "error" ? (
          <ErrorState />
        ) : tab === "links" ? (
          <LinksTab />
        ) : tab === "apps" ? (
          <AppsTab />
        ) : (
          <ActivityTab />
        )}
      </div>
    </Screen>
  );
}
