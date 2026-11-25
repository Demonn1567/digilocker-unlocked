import type { ReactNode } from "react";
import { useNavigate } from "react-router";
import { ChevronLeft } from "lucide-react";
import { IconButton } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useT } from "@/i18n";

// Large-title page header for tab roots.
export function PageHeader({ title, subtitle, actions, className }: { title: string; subtitle?: ReactNode; actions?: ReactNode; className?: string }) {
  return (
    <header className={cn("flex items-end justify-between gap-3 px-5 pt-3 pb-4", className)}>
      <div className="min-w-0">
        <h1 className="text-title1 font-semibold tracking-tight text-balance">{title}</h1>
        {subtitle ? <div className="mt-1 text-footnote text-ink-2">{subtitle}</div> : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-1">{actions}</div> : null}
    </header>
  );
}

// Compact bar for pushed screens: back, centred title, optional trailing action.
export function TopBar({ title, onBack, trailing, transparent }: { title?: string; onBack?: () => void; trailing?: ReactNode; transparent?: boolean }) {
  const navigate = useNavigate();
  const t = useT();
  function goBack() {
    if (onBack) onBack();
    else navigate(-1);
  }
  return (
    <div className={cn("relative z-20 flex h-13 shrink-0 items-center px-2", !transparent && "bg-paper")}>
      <IconButton label={t("common.back")} onClick={goBack}>
        <ChevronLeft />
      </IconButton>
      {title ? <p className="absolute left-1/2 max-w-[60%] -translate-x-1/2 truncate text-body font-semibold">{title}</p> : null}
      <div className="ml-auto flex items-center">{trailing}</div>
    </div>
  );
}

export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain", className)}>{children}</div>;
}
