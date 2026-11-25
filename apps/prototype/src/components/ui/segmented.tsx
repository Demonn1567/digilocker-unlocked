import { motion } from "motion/react";
import { useId } from "react";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}

export function Segmented<T extends string>({ options, value, onChange, label, className }: SegmentedProps<T>) {
  const groupId = useId();
  function renderOption(option: SegmentOption<T>) {
    const active = option.value === value;
    function handleClick() {
      onChange(option.value);
    }
    return (
      <button
        key={option.value}
        type="button"
        role="radio"
        aria-checked={active}
        onClick={handleClick}
        className={cn("relative h-10 flex-1 rounded-[10px] px-3 text-footnote font-medium transition-colors", active ? "text-ink" : "text-ink-2 hover:text-ink")}
      >
        {active ? <motion.span layoutId={`seg-${groupId}`} transition={spring} className="absolute inset-0 rounded-[10px] bg-surface shadow-1" /> : null}
        <span className="relative">{option.label}</span>
      </button>
    );
  }
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex gap-1 rounded-[14px] bg-paper-2 p-1", className)}>
      {options.map(renderOption)}
    </div>
  );
}
