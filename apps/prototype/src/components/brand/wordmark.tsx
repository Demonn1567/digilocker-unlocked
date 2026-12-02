import { cn } from "@/lib/cn";

// Original glyph: a rounded "locker" square with a small engraved rosette. Deliberately not the
// official DigiLocker logo and not any government emblem.
export function Glyph({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32" className={className}>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="var(--ink)" />
      <g fill="none" stroke="var(--paper)" strokeWidth="1.1" strokeLinecap="round">
        <circle cx="16" cy="16" r="7.25" strokeOpacity="0.9" />
        <path d="M16 8.75c2.6 2.2 2.6 12.3 0 14.5M16 8.75c-2.6 2.2-2.6 12.3 0 14.5M8.75 16c2.2-2.6 12.3-2.6 14.5 0M8.75 16c2.2 2.6 12.3 2.6 14.5 0" strokeOpacity="0.75" />
      </g>
      <circle cx="16" cy="16" r="1.6" fill="var(--paper)" />
    </svg>
  );
}

export function Wordmark({ className, size = "md" }: { className?: string; size?: "sm" | "md" | "lg" }) {
  const glyph = size === "lg" ? 40 : size === "sm" ? 24 : 28;
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Glyph size={glyph} />
      <span className={cn("font-semibold tracking-[-0.02em] whitespace-nowrap text-ink", size === "lg" ? "text-title2" : size === "sm" ? "text-footnote" : "text-callout")}>
        DigiLocker
        <span className="font-normal text-ink-3">, Unlocked</span>
      </span>
    </span>
  );
}

export function ConceptTag({ text, className, tone = "plain" }: { text: string; className?: string; tone?: "plain" | "onStock" }) {
  return (
    <p className={cn("inline-flex items-center gap-1.5 rounded-chip px-3 py-1 text-caption", tone === "plain" ? "bg-paper-2 text-ink-2" : "bg-white/10 text-on-stock-muted", className)}>
      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-warn" />
      {text}
    </p>
  );
}
