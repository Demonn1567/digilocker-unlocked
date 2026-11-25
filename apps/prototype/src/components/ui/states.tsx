import type { ReactNode } from "react";
import { CloudOff, RefreshCw, TriangleAlert } from "lucide-react";
import { Button } from "./button";
import { cn } from "@/lib/cn";
import { useT } from "@/i18n";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("skeleton rounded-[10px]", className)} />;
}

export interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  body: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, body, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center px-6 py-10 text-center", className)}>
      <div className="mb-5 grid size-16 place-items-center rounded-[20px] bg-surface text-ink-2 shadow-1 ring-1 ring-line [&_svg]:size-7 [&_svg]:stroke-[1.5]">{icon}</div>
      <h2 className="text-title3 font-semibold text-balance">{title}</h2>
      <p className="mt-2 max-w-[30ch] text-footnote text-ink-2 text-pretty">{body}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

export function ErrorState({ onRetry, className }: { onRetry?: () => void; className?: string }) {
  const t = useT();
  return (
    <EmptyState
      className={className}
      icon={<TriangleAlert className="text-danger" />}
      title={t("error.title")}
      body={t("error.body")}
      action={
        <Button variant="secondary" size="md" onClick={onRetry}>
          <RefreshCw />
          {t("common.retry")}
        </Button>
      }
    />
  );
}

export function OfflineBanner() {
  const t = useT();
  return (
    <div role="status" className="flex items-center gap-2.5 bg-ink px-4 py-2.5 text-footnote text-on-ink">
      <CloudOff aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
      <span>{t("offline.banner")}</span>
    </div>
  );
}

export function StepProgress({ step, total, label }: { step: number; total: number; label: string }) {
  const items = [];
  for (let i = 1; i <= total; i += 1) {
    items.push(<span key={i} className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= step ? "bg-seal" : "bg-line")} />);
  }
  return (
    <div role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-label={label} className="flex gap-1.5">
      {items}
    </div>
  );
}

export function SectionLabel({ children, action, className }: { children: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-end justify-between gap-3 pb-3", className)}>
      <h2 className="text-footnote font-semibold tracking-[0.01em] text-ink-2">{children}</h2>
      {action}
    </div>
  );
}
