import { motion } from "motion/react";
import { FileText } from "lucide-react";
import type { Doc } from "@/data/types";
import { Guilloche } from "./guilloche";
import { MiniSeal } from "./seal";
import { cn } from "@/lib/cn";
import { useL, useT } from "@/i18n";

export interface DocCardProps {
  doc: Doc;
  size?: "full" | "hero";
  layoutId?: string;
  className?: string;
  showId?: boolean;
  dim?: boolean;
}

// The wallet card. Issued documents are printed "stock" with the issuer's guilloché and a seal;
// uploaded files are plain paper with a dashed edge and no seal. The difference is structural,
// not just a label (H6 · see docs/DECISIONS.md D-04).
export function DocCard({ doc, size = "full", layoutId, className, showId = true, dim }: DocCardProps) {
  const t = useT();
  const l = useL();
  const hero = size === "hero";
  const issued = doc.provenance === "issued";
  const height = hero ? 216 : 200;

  if (!issued) {
    return (
      <motion.div
        layoutId={layoutId}
        className={cn("relative flex flex-col justify-between overflow-hidden rounded-card border-[1.5px] border-dashed border-self/45 bg-self-soft p-5 text-ink", dim && "opacity-55", className)}
        style={{ height }}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-caption font-medium tracking-[0.06em] text-self uppercase">{t(`cat.${doc.category}`)}</p>
            <p className={cn("mt-1 font-semibold tracking-[-0.015em] text-balance", hero ? "text-title2" : "text-title3")}>{l(doc.title)}</p>
          </div>
          <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-surface text-self ring-1 ring-self/25">
            <FileText aria-hidden className="size-5" strokeWidth={1.75} />
          </span>
        </div>
        <div className="flex items-end justify-between gap-3">
          {showId ? <p className="truncate font-mono text-footnote text-ink-2">{doc.idMasked}</p> : <span />}
          <p className="shrink-0 text-caption font-medium text-self">{t("status.uploaded")}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layoutId={layoutId}
      className={cn("@container relative isolate flex flex-col justify-between overflow-hidden rounded-card p-5 text-on-stock shadow-card", dim && "opacity-55 grayscale-[0.4]", className)}
      style={{ height, backgroundColor: `var(--cat-${doc.category}-stock)` }}
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_100%_0%,oklch(1_0_0/0.10),transparent_60%)]" />
      <Guilloche seed={doc.typeId + doc.category} width={358} height={height} color="var(--on-stock)" opacity={0.15} className="fade-left-mask absolute inset-0 -z-10 size-full" />
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-caption font-medium tracking-[0.06em] text-on-stock-muted uppercase">{doc.issuerShort}</p>
          <p className={cn("mt-1 font-semibold tracking-[-0.015em] text-balance", hero ? "text-title2" : "text-title3")}>{l(doc.title)}</p>
        </div>
        {doc.isNew ? <span className="shrink-0 rounded-chip bg-white/16 px-2.5 py-1 text-caption font-semibold backdrop-blur-sm">{t("common.new")}</span> : null}
      </div>
      <div className="flex items-end justify-between gap-3">
        {showId ? (
          <div className="min-w-0">
            <p className="text-caption text-on-stock-muted">{l(doc.idLabel)}</p>
            <p className="truncate font-mono text-body tracking-[0.02em] tabular">{doc.idMasked}</p>
          </div>
        ) : (
          <span />
        )}
        <span className="flex shrink-0 items-center gap-1.5 text-caption font-medium">
          <MiniSeal className="text-on-stock" />
          <span className="sr-only @[330px]:not-sr-only">{t("status.issued")}</span>
        </span>
      </div>
    </motion.div>
  );
}

// Small 44×30 thumbnail for list rows; keeps the issued/uploaded distinction at a glance.
export function DocThumb({ doc, className }: { doc: Doc; className?: string }) {
  if (doc.provenance === "uploaded") {
    return (
      <span aria-hidden className={cn("grid h-9 w-13 shrink-0 place-items-center rounded-[8px] border-[1.5px] border-dashed border-self/50 bg-self-soft text-self", className)}>
        <FileText className="size-4" strokeWidth={1.75} />
      </span>
    );
  }
  return (
    <span aria-hidden className={cn("relative isolate h-9 w-13 shrink-0 overflow-hidden rounded-[8px] shadow-1", className)} style={{ backgroundColor: `var(--cat-${doc.category}-stock)` }}>
      <Guilloche seed={doc.typeId + doc.category} width={52} height={36} variant="rosette" rings={8} color="var(--on-stock)" opacity={0.35} strokeWidth={0.5} className="absolute inset-0 size-full" />
    </span>
  );
}
