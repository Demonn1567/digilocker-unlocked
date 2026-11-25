import { useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";
import { cn } from "@/lib/cn";
import { useT } from "@/i18n";

// Press-and-hold to reveal. Releasing (or 4s, or leaving the screen) hides it again, so an ID is
// never left visible on a phone handed across a counter.
export function MaskedId({ masked, full, label, className }: { masked: string; full: string; label: string; className?: string }) {
  const t = useT();
  const [shown, setShown] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const canReveal = masked !== full;

  function hide() {
    setShown(false);
    window.clearTimeout(timer.current);
  }
  function show() {
    if (!canReveal) return;
    setShown(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(hide, 4000);
  }
  function handleKey(event: React.KeyboardEvent) {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      if (shown) hide();
      else show();
    }
  }
  useEffect(function cleanup() {
    return function clear() {
      window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex min-h-11 items-center justify-between gap-3">
        <p className="text-caption text-ink-2">{label}</p>
        {canReveal ? (
          <button
            type="button"
            onPointerDown={show}
            onPointerUp={hide}
            onPointerLeave={hide}
            onPointerCancel={hide}
            onKeyDown={handleKey}
            onContextMenu={preventMenu}
            aria-pressed={shown}
            className={cn("relative -mr-1 flex h-9 shrink-0 items-center gap-1.5 rounded-chip px-3 text-caption font-medium transition-colors select-none after:absolute after:-inset-y-1 after:inset-x-0 after:content-['']", shown ? "bg-ink text-on-ink" : "bg-paper-2 text-ink-2 hover:text-ink")}
          >
            <Eye aria-hidden className="size-4" strokeWidth={1.75} />
            {t("doc.hold")}
          </button>
        ) : null}
      </div>
      <p aria-live="polite" className={cn("font-mono tracking-[0.04em] text-ink tabular break-all", full.length > 18 ? "text-body" : "text-title3")}>
        {shown ? full : masked}
      </p>
    </div>
  );
}

function preventMenu(event: React.MouseEvent) {
  event.preventDefault();
}
