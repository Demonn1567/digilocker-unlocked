import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

export function Chip({ selected, className, children, type = "button", ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-chip px-4 text-footnote font-medium transition-[background-color,color,transform,box-shadow] duration-150 active:scale-[0.96] [&_svg]:size-4 [&_svg]:stroke-[1.75]",
        "relative after:absolute after:-inset-y-1 after:inset-x-0 after:content-['']",
        selected ? "bg-ink text-on-ink shadow-1" : "bg-surface text-ink ring-1 ring-inset ring-line hover:bg-paper-2",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
