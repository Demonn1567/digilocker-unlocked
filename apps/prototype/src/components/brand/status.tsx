import { BadgeCheck, FileUp } from "lucide-react";
import type { Doc } from "@/data/types";
import { cn } from "@/lib/cn";
import { useT } from "@/i18n";

export function StatusBadge({ doc, className, compact }: { doc: Doc; className?: string; compact?: boolean }) {
  const t = useT();
  const issued = doc.provenance === "issued";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-chip font-medium",
        compact ? "text-caption" : "px-2.5 py-1 text-caption",
        !compact && (issued ? "bg-verified-soft text-verified" : "bg-self-soft text-self"),
        compact && (issued ? "text-verified" : "text-self"),
        className,
      )}
    >
      {issued ? <BadgeCheck aria-hidden className="size-3.5" strokeWidth={2} /> : <FileUp aria-hidden className="size-3.5" strokeWidth={2} />}
      {issued ? t("status.issued") : t("status.uploaded")}
    </span>
  );
}
