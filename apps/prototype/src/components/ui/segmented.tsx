import { cn } from "@/lib/cn";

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

// The selection pill slides with a CSS transform (no layout measurement), so it stays cheap on
// low-end phones.
export function Segmented<T extends string>({ options, value, onChange, label, className }: SegmentedProps<T>) {
  const index = Math.max(
    0,
    options.findIndex(function isActive(o) {
      return o.value === value;
    }),
  );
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
        className={cn("relative z-10 h-10 flex-1 rounded-[10px] px-3 text-footnote font-medium transition-colors", active ? "text-ink" : "text-ink-2 hover:text-ink")}
      >
        {option.label}
      </button>
    );
  }
  return (
    <div role="radiogroup" aria-label={label} className={cn("relative flex rounded-[14px] bg-paper-2 p-1", className)}>
      <span
        aria-hidden
        className="absolute top-1 bottom-1 left-1 rounded-[10px] bg-surface shadow-1 transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)]"
        style={{ width: `calc((100% - 8px) / ${options.length})`, transform: `translateX(${index * 100}%)` }}
      />
      {options.map(renderOption)}
    </div>
  );
}
