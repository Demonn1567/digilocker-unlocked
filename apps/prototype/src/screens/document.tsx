import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";
import {
  ChevronRight,
  Download,
  FileCode2,
  FileJson,
  FileQuestion,
  FileText,
  Info,
  Pin,
  PinOff,
  QrCode,
  Send,
  Square,
  Volume2,
  ZoomIn,
} from "lucide-react";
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
import { canSpeak, lastDigits, speak, stopSpeaking } from "@/lib/speech";
import { exportFileName, saveFile, toExport, toJson, toXml } from "@/lib/export";

export function shareStatsFor(
  docId: string,
  shares: { docIds: string[]; expiresAt: number; revokedAt?: number }[],
) {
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
    <div
      className={cn(
        "flex gap-3 rounded-[16px] p-4",
        issued ? "bg-verified-soft" : "bg-self-soft",
        className,
      )}
    >
      {issued ? (
        <MiniSeal className="mt-0.5 shrink-0 text-verified" />
      ) : (
        <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-self" strokeWidth={1.75} />
      )}
      <div className="min-w-0">
        <p className={cn("text-footnote font-semibold", issued ? "text-verified" : "text-self")}>
          {issued ? t("status.issuedBy", { issuer: doc.issuerShort }) : t("status.uploaded")}
        </p>
        <p className="mt-0.5 text-footnote text-ink-2 text-pretty">
          {issued
            ? t("status.verifiedExplain", { issuer: doc.issuerShort })
            : t("status.uploadedNote")}
        </p>
      </div>
    </div>
  );
}

function ActionButton({
  label,
  icon,
  onClick,
  primary,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-1 flex-col items-center gap-2 rounded-[14px] py-1 transition-transform active:scale-[0.96]"
    >
      <span
        className={cn(
          "grid size-13 place-items-center rounded-full transition-colors [&_svg]:size-[22px] [&_svg]:stroke-[1.75]",
          primary
            ? "bg-seal text-on-seal shadow-2"
            : "bg-surface text-ink shadow-1 ring-1 ring-line group-hover:bg-paper-2",
        )}
      >
        {icon}
      </span>
      <span className="text-caption font-medium text-ink">{label}</span>
    </button>
  );
}

// Read aloud + magnified view: for older users and anyone with low vision. Speech never says a full
// ID number, only its last digits, and runs on the device (no audio leaves the phone).
function ReadingActions({ doc }: { doc: Doc }) {
  const t = useT();
  const l = useL();
  const lang = useLang();
  const [speaking, setSpeaking] = useState(false);
  const [large, setLarge] = useState(false);

  useEffect(function stopOnLeave() {
    return function cleanup() {
      stopSpeaking();
    };
  }, []);

  function spokenText(): string {
    const parts = [
      l(doc.title),
      doc.provenance === "issued"
        ? t("a11y.spokenIssued", { issuer: doc.issuer })
        : t("a11y.spokenUploaded"),
      t("a11y.idEnding", { label: l(doc.idLabel), digits: lastDigits(doc.idMasked) }),
    ];
    for (const field of doc.fields) {
      if (field.masked) continue;
      parts.push(`${l(field.label)}: ${field.value}`);
    }
    return parts.join(". ");
  }
  function done() {
    setSpeaking(false);
  }
  function toggleSpeech() {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }
    if (!speak(spokenText(), lang, done)) {
      toast(t("a11y.noVoice"));
      return;
    }
    setSpeaking(true);
    emit("a11y.readAloud", { docId: doc.id });
  }
  function openLarge() {
    setLarge(true);
    emit("a11y.largeView", { docId: doc.id });
  }
  return (
    <>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={toggleSpeech}
          aria-pressed={speaking}
          disabled={!canSpeak()}
          className={cn(
            "flex min-h-12 items-center justify-center gap-2 rounded-[14px] px-3 text-footnote font-medium ring-1 transition-colors disabled:opacity-45 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:stroke-[1.75]",
            speaking
              ? "bg-seal text-on-seal ring-seal"
              : "bg-surface text-ink ring-line hover:bg-paper-2",
          )}
        >
          {speaking ? <Square /> : <Volume2 />}
          {speaking ? t("a11y.stop") : t("a11y.readAloud")}
        </button>
        <button
          type="button"
          onClick={openLarge}
          className="flex min-h-12 items-center justify-center gap-2 rounded-[14px] bg-surface px-3 text-footnote font-medium text-ink ring-1 ring-line transition-colors hover:bg-paper-2 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:stroke-[1.75]"
        >
          <ZoomIn />
          {t("a11y.largeView")}
        </button>
      </div>
      <LargeViewSheet doc={doc} open={large} onOpenChange={setLarge} />
    </>
  );
}

// Download: PDF for people, JSON/XML for systems (portals, HR tools, archives). Masked values stay masked.
export function DownloadSheet({
  doc,
  open,
  onOpenChange,
}: {
  doc: Doc;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useT();
  const l = useL();
  const profileId = useApp(function select(s) {
    return s.profile.id;
  });
  function pdf() {
    onOpenChange(false);
    toast(t("doc.downloaded"), { description: `${l(doc.shortTitle)}.pdf` });
    emit("doc.exported", { docId: doc.id, format: "pdf" });
  }
  function data(format: "json" | "xml") {
    const payload = toExport(doc, profileId);
    const name = exportFileName(doc, format);
    if (format === "json") saveFile(name, "application/json", toJson(payload));
    else saveFile(name, "application/xml", toXml(payload));
    onOpenChange(false);
    toast(t("export.saved", { file: name }));
    emit("doc.exported", { docId: doc.id, format });
  }
  function json() {
    data("json");
  }
  function xml() {
    data("xml");
  }
  const options: {
    key: string;
    icon: React.ReactNode;
    title: string;
    hint: string;
    onClick: () => void;
  }[] = [
    {
      key: "pdf",
      icon: <FileText />,
      title: t("export.pdf"),
      hint: t("export.pdfHint"),
      onClick: pdf,
    },
    {
      key: "json",
      icon: <FileJson />,
      title: t("export.json"),
      hint: t("export.jsonHint"),
      onClick: json,
    },
    {
      key: "xml",
      icon: <FileCode2 />,
      title: t("export.xml"),
      hint: t("export.xmlHint"),
      onClick: xml,
    },
  ];
  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={t("export.title")}
      description={t("export.body")}
      testId="download-sheet"
    >
      <div className="space-y-2 pb-4">
        {options.map(function option(o) {
          return (
            <button
              key={o.key}
              type="button"
              onClick={o.onClick}
              className="flex min-h-16 w-full items-center gap-3.5 rounded-[16px] bg-surface px-4 py-3 text-left ring-1 ring-line transition-colors hover:bg-paper-2 active:scale-[0.99]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-seal-soft text-seal [&_svg]:size-5 [&_svg]:stroke-[1.75]">
                {o.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-body font-semibold">{o.title}</span>
                <span className="block text-caption text-ink-2 text-pretty">{o.hint}</span>
              </span>
              <Download aria-hidden className="size-5 shrink-0 text-ink-3" strokeWidth={1.75} />
            </button>
          );
        })}
        <p className="flex items-start gap-2 px-1 pt-2 text-caption text-ink-2">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          {t("export.privacy")}
        </p>
      </div>
    </Sheet>
  );
}

export function LargeViewSheet({
  doc,
  open,
  onOpenChange,
}: {
  doc: Doc;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useT();
  const l = useL();
  const issued = doc.provenance === "issued";
  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={t("a11y.largeTitle")}
      tall
      testId="large-view"
    >
      <div className="space-y-5 pb-6">
        <div>
          <p className="text-title1 leading-tight font-semibold text-balance">{l(doc.title)}</p>
          <p
            className={cn("mt-2 text-title3 font-semibold", issued ? "text-verified" : "text-self")}
          >
            {issued ? t("status.issuedBy", { issuer: doc.issuerShort }) : t("status.uploaded")}
          </p>
        </div>
        <div className="rounded-[18px] bg-paper-2 px-5 py-4">
          <p className="text-callout text-ink-2">{l(doc.idLabel)}</p>
          <p className="mt-1 font-mono text-title1 font-semibold tracking-wide break-all">
            {doc.idMasked}
          </p>
        </div>
        <dl className="divide-y divide-line">
          {doc.fields.map(function row(field) {
            return (
              <div key={field.key} className="py-3">
                <dt className="text-callout text-ink-2">{l(field.label)}</dt>
                <dd className="mt-0.5 text-title3 font-semibold text-pretty">
                  {field.masked ?? field.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </Sheet>
  );
}

export function QrSheet({
  doc,
  open,
  onOpenChange,
}: {
  doc: Doc;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useT();
  const profileId = useApp(function select(s) {
    return s.profile.id;
  });
  const l = useL();
  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={t("doc.qrTitle")}
      description={t("doc.qrBody")}
    >
      <div className="flex flex-col items-center pb-4">
        <div className="rounded-[24px] bg-white p-5 shadow-2 ring-1 ring-line">
          <QRCodeSVG
            title="QR code"
            value={appUrl(`v/${profileId}/${doc.id}`)}
            size={208}
            level="M"
            fgColor="#141a2b"
            bgColor="#ffffff"
          />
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
  const [downloadOpen, setDownloadOpen] = useState(false);
  function download() {
    setDownloadOpen(true);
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
        <dd className="min-w-0 text-right text-footnote font-medium text-pretty">
          {field.masked ?? field.value}
        </dd>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <ProvenancePanel doc={doc} />
      {doc.confirmedOn ? (
        <div className="flex gap-3 rounded-[16px] bg-warn-soft p-4">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-warn" strokeWidth={1.75} />
          <p className="text-footnote text-ink text-pretty">
            {t("doc.nameNote", { date: formatDate(doc.confirmedOn, lang) })}
          </p>
        </div>
      ) : null}

      <div className={cn("flex justify-between gap-1 px-1 pt-2", compact && "pt-0")}>
        <ActionButton primary label={t("common.share")} icon={<Send />} onClick={share} />
        <ActionButton label={t("doc.showQr")} icon={<QrCode />} onClick={showQr} />
        <ActionButton label={t("common.download")} icon={<Download />} onClick={download} />
        <ActionButton
          label={doc.pinned ? t("doc.unpin") : t("doc.pin")}
          icon={doc.pinned ? <PinOff /> : <Pin />}
          onClick={pin}
        />
      </div>

      <ReadingActions doc={doc} />
      <DownloadSheet doc={doc} open={downloadOpen} onOpenChange={setDownloadOpen} />

      <div className="rounded-[20px] bg-surface px-4 shadow-1 ring-1 ring-line">
        <MaskedId
          className="border-b border-line py-4"
          masked={doc.idMasked}
          full={doc.idFull}
          label={l(doc.idLabel)}
        />
        <dl className="divide-y divide-line">
          <div className="flex items-baseline justify-between gap-4 py-3">
            <dt className="shrink-0 text-footnote text-ink-2">{t("doc.issuer")}</dt>
            <dd className="min-w-0 text-right text-footnote font-medium text-pretty">
              {doc.issuer}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3">
            <dt className="shrink-0 text-footnote text-ink-2">{t("doc.issuedOn")}</dt>
            <dd className="font-mono text-footnote font-medium tabular">
              {formatDate(doc.issuedOn, lang)}
            </dd>
          </div>
          {doc.fields.map(renderField)}
        </dl>
      </div>

      <button
        type="button"
        onClick={manage}
        className="flex w-full items-center gap-3 rounded-[16px] bg-surface p-4 text-left shadow-1 ring-1 ring-line transition-shadow hover:shadow-2"
      >
        <div className="min-w-0 flex-1">
          <p className="text-footnote font-semibold">
            {stats.total === 0
              ? t("doc.neverShared")
              : t("doc.sharedSummary", { n: stats.total, a: stats.active })}
          </p>
          <p className="text-caption text-ink-2">{t("doc.manageAccess")}</p>
        </div>
        <ChevronRight aria-hidden className="size-5 text-ink-3" strokeWidth={1.75} />
      </button>

      <div className="flex items-center justify-between gap-3 rounded-[16px] bg-surface p-4 shadow-1 ring-1 ring-line">
        <div>
          <p className="text-footnote font-semibold">{t("doc.offline")}</p>
          <p className="text-caption text-ink-2">
            {doc.offline ? t("doc.offlineOn") : t("offline.needsInternet")}
          </p>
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
        <EmptyState
          icon={<FileQuestion />}
          title={t("doc.notFound")}
          body={t("home.missingBody")}
          action={
            <Link to="/m/home" className="text-seal underline">
              {t("tab.locker")}
            </Link>
          }
        />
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
          <IconButton
            label={doc.pinned ? t("doc.unpin") : t("doc.pin")}
            onClick={pin}
            aria-pressed={doc.pinned}
          >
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
