import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import { ChevronRight, Download, FileQuestion, Info, Pin, PinOff, QrCode, Send } from "lucide-react";
import { useApp, useDoc } from "@/store/app-store";
import { useUi } from "@/store/ui-store";
import type { Doc } from "@/data/types";
import { DocCard } from "@/components/brand/doc-card";
import { MaskedId } from "@/components/brand/masked-id";
import { MiniSeal } from "@/components/brand/seal";
import { IconButton } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { EmptyState } from "@/components/ui/states";
import { Screen, TopBar } from "@/components/shell/page";
import { useL, useLang, useT } from "@/i18n";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/cn";
import { emit } from "@/lib/events";
import { useBasePath } from "@/lib/base-path";
import { appUrl } from "@/lib/backend";

export function shareStatsFor(docId: string, shares: { docIds: string[]; expiresAt: number; revokedAt?: number }[]) {
  let total = 0;
  let active = 0;
  const now = Date.now();
  for (const share of shares) {
    if (!share.docIds.includes(docId)) continue;
    total += 1;
    if (!share.revokedAt && share.expiresAt > now) active += 1;
  }
  return { total, active };
}

export function ProvenancePanel({ doc, className }: { doc: Doc; className?: string }) {
  const t = useT();
  const issued = doc.provenance === "issued";
  return (
    <div className={cn("flex gap-3 rounded-[16px] p-4", issued ? "bg-verified-soft" : "bg-self-soft", className)}>
      {issued ? <MiniSeal className="mt-0.5 shrink-0 text-verified" /> : <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-self" strokeWidth={1.75} />}
      <div className="min-w-0">
        <p className={cn("text-footnote font-semibold", issued ? "text-verified" : "text-self")}>{issued ? t("status.issuedBy", { issuer: doc.issuerShort }) : t("status.uploaded")}</p>
        <p className="mt-0.5 text-footnote text-ink-2 text-pretty">{issued ? t("status.verifiedExplain", { issuer: doc.issuerShort }) : t("status.uploadedNote")}</p>
      </div>
    </div>
  );
}

function ActionButton({ label, icon, onClick, primary }: { label: string; icon: React.ReactNode; onClick: () => void; primary?: boolean }) {
  return (
    <button type="button" onClick={onClick} className="group flex flex-1 flex-col items-center gap-2 rounded-[14px] py-1 transition-transform active:scale-[0.96]">
      <span className={cn("grid size-13 place-items-center rounded-full transition-colors [&_svg]:size-[22px] [&_svg]:stroke-[1.75]", primary ? "bg-seal text-on-seal shadow-2" : "bg-surface text-ink shadow-1 ring-1 ring-line group-hover:bg-paper-2")}>{icon}</span>
      <span className="text-caption font-medium text-ink">{label}</span>
    </button>
  );
}

export function QrSheet({ doc, open, onOpenChange }: { doc: Doc; open: boolean; onOpenChange: (open: boolean) => void }) {
  const t = useT();
  const profileId = useApp(function select(s) {
    return s.profile.id;
  });
  const l = useL();
  return (
    <Sheet open={open} onOpenChange={onOpenChange} title={t("doc.qrTitle")} description={t("doc.qrBody")}>
      <div className="flex flex-col items-center pb-4">
        <div className="rounded-[24px] bg-white p-5 shadow-2 ring-1 ring-line">
          <QRCodeSVG title="QR code" value={appUrl(`v/${profileId}/${doc.id}`)} size={208} level="M" fgColor="#141a2b" bgColor="#ffffff" />
        </div>
        <p className="mt-4 text-body font-semibold">{l(doc.title)}</p>
        <p className="font-mono text-footnote text-ink-2">{doc.idMasked}</p>
      </div>
    </Sheet>
  );
}

export function DocumentBody({ doc, compact }: { doc: Doc; compact?: boolean }) {
  const t = useT();
  const l = useL();
  const lang = useLang();
  const navigate = useNavigate();
  const shares = useApp(function select(s) {
    return s.profile.shares;
  });
  const togglePin = useApp(function select(s) {
    return s.togglePin;
  });
  const toggleOffline = useApp(function select(s) {
    return s.toggleOffline;
  });
  const openShare = useUi(function select(s) {
    return s.openShare;
  });
  const [qrOpen, setQrOpen] = useState(false);
  const base = useBasePath();
  const stats = shareStatsFor(doc.id, shares);

  function share() {
    openShare({ docIds: [doc.id] });
  }
  function showQr() {
    setQrOpen(true);
  }
  function download() {
    toast(t("doc.downloaded"), { description: `${l(doc.shortTitle)}.pdf` });
  }
  function pin() {
    togglePin(doc.id);
  }
  function offline() {
    toggleOffline(doc.id);
  }
  function manage() {
    navigate(`${base}/access`);
  }

  function renderField(field: Doc["fields"][number]) {
    return (
      <div key={field.key} className="flex items-baseline justify-between gap-4 py-3">
        <dt className="shrink-0 text-footnote text-ink-2">{l(field.label)}</dt>
        <dd className="min-w-0 text-right text-footnote font-medium text-pretty">{field.masked ?? field.value}</dd>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ProvenancePanel doc={doc} />
      {doc.confirmedOn ? (
        <div className="flex gap-3 rounded-[16px] bg-warn-soft p-4">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-warn" strokeWidth={1.75} />
          <p className="text-footnote text-ink text-pretty">{t("doc.nameNote", { date: formatDate(doc.confirmedOn, lang) })}</p>
        </div>
      ) : null}

      <div className={cn("flex justify-between gap-1 px-1 pt-2", compact && "pt-0")}>
        <ActionButton primary label={t("common.share")} icon={<Send />} onClick={share} />
        <ActionButton label={t("doc.showQr")} icon={<QrCode />} onClick={showQr} />
        <ActionButton label={t("common.download")} icon={<Download />} onClick={download} />
        <ActionButton label={doc.pinned ? t("doc.unpin") : t("doc.pin")} icon={doc.pinned ? <PinOff /> : <Pin />} onClick={pin} />
      </div>

      <div className="rounded-[20px] bg-surface px-4 shadow-1 ring-1 ring-line">
        <MaskedId className="border-b border-line py-4" masked={doc.idMasked} full={doc.idFull} label={l(doc.idLabel)} />
        <dl className="divide-y divide-line">
          <div className="flex items-baseline justify-between gap-4 py-3">
            <dt className="shrink-0 text-footnote text-ink-2">{t("doc.issuer")}</dt>
            <dd className="min-w-0 text-right text-footnote font-medium text-pretty">{doc.issuer}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3">
            <dt className="shrink-0 text-footnote text-ink-2">{t("doc.issuedOn")}</dt>
            <dd className="font-mono text-footnote font-medium tabular">{formatDate(doc.issuedOn, lang)}</dd>
          </div>
          {doc.fields.map(renderField)}
        </dl>
      </div>

      <button type="button" onClick={manage} className="flex w-full items-center gap-3 rounded-[16px] bg-surface p-4 text-left shadow-1 ring-1 ring-line transition-shadow hover:shadow-2">
        <div className="min-w-0 flex-1">
          <p className="text-footnote font-semibold">{stats.total === 0 ? t("doc.neverShared") : t("doc.sharedSummary", { n: stats.total, a: stats.active })}</p>
          <p className="text-caption text-ink-2">{t("doc.manageAccess")}</p>
        </div>
        <ChevronRight aria-hidden className="size-5 text-ink-3" strokeWidth={1.75} />
      </button>

      <div className="flex items-center justify-between gap-3 rounded-[16px] bg-surface p-4 shadow-1 ring-1 ring-line">
        <div>
          <p className="text-footnote font-semibold">{t("doc.offline")}</p>
          <p className="text-caption text-ink-2">{doc.offline ? t("doc.offlineOn") : t("offline.needsInternet")}</p>
        </div>
        <Switch checked={doc.offline} onCheckedChange={offline} label={t("doc.offline")} />
      </div>

      <QrSheet doc={doc} open={qrOpen} onOpenChange={setQrOpen} />
    </div>
  );
}

export function DocumentScreen() {
  const { id } = useParams();
  const doc = useDoc(id);
  const t = useT();
  const l = useL();
  const togglePin = useApp(function select(s) {
    return s.togglePin;
  });

  useEffect(
    function reportOpen() {
      if (doc) emit("doc.opened", { docId: doc.id, typeId: doc.typeId });
    },
    [doc],
  );

  if (!doc) {
    return (
      <Screen>
        <TopBar />
        <EmptyState icon={<FileQuestion />} title={t("doc.notFound")} body={t("home.missingBody")} action={<Link to="/m/home" className="text-seal underline">{t("tab.locker")}</Link>} />
      </Screen>
    );
  }
  function pin() {
    if (doc) togglePin(doc.id);
  }
  return (
    <Screen className="pb-8">
      <TopBar
        title={l(doc.shortTitle)}
        trailing={
          <IconButton label={doc.pinned ? t("doc.unpin") : t("doc.pin")} onClick={pin} aria-pressed={doc.pinned}>
            <Pin className={doc.pinned ? "fill-current text-seal" : undefined} />
          </IconButton>
        }
      />
      <div className="px-4 pt-1">
        <DocCard doc={doc} size="hero" layoutId={`card-${doc.id}`} />
      </div>
      <div className="px-4 pt-4">
        <DocumentBody doc={doc} />
      </div>
    </Screen>
  );
}
