import { useState } from "react";
import { Contrast, Type } from "lucide-react";
import { TEXT_SCALES, useApp, type TextScale } from "@/store/app-store";
import { Segmented } from "@/components/ui/segmented";
import { Sheet } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { useT, type MessageKey } from "@/i18n";
import { cn } from "@/lib/cn";

const ORDER: TextScale[] = ["default", "large", "larger", "largest"];
const NAMES: Record<TextScale, MessageKey> = {
  default: "a11y.default",
  large: "a11y.large",
  larger: "a11y.larger",
  largest: "a11y.largest",
};

// Text size + contrast, shared by Settings, the Home "Aa" button and the first Welcome screen,
// so someone who struggles to read can fix it before doing anything else.
export function ReadingControls({ className }: { className?: string }) {
  const t = useT();
  const textScale = useApp(function select(s) {
    return s.textScale;
  });
  const setTextScale = useApp(function select(s) {
    return s.setTextScale;
  });
  const highContrast = useApp(function select(s) {
    return s.highContrast;
  });
  const setHighContrast = useApp(function select(s) {
    return s.setHighContrast;
  });
  return (
    <div className={cn("space-y-4", className)}>
      <div>
        <p className="mb-2 flex items-center gap-2 text-footnote font-semibold">
          <Type aria-hidden className="size-4" strokeWidth={1.75} />
          {t("a11y.textSize")} ·{" "}
          <span className="font-normal text-ink-2">{t(NAMES[textScale])}</span>
        </p>
        <Segmented
          label={t("a11y.textSize")}
          value={textScale}
          onChange={setTextScale}
          options={ORDER.map(function option(value) {
            return { value, label: `${Math.round(TEXT_SCALES[value] * 100)}%` };
          })}
        />
        <p className="mt-3 rounded-[14px] bg-paper-2 px-4 py-3 text-body text-pretty">
          {t("a11y.preview")}
        </p>
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-start gap-2">
          <Contrast aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          <div className="min-w-0">
            <p className="text-footnote font-semibold">{t("a11y.contrast")}</p>
            <p className="text-caption text-ink-2 text-pretty">{t("a11y.contrastHint")}</p>
          </div>
        </div>
        <Switch
          checked={highContrast}
          onCheckedChange={setHighContrast}
          label={t("a11y.contrast")}
        />
      </div>
    </div>
  );
}

export function ReadingSheet({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useT();
  return (
    <Sheet
      open={open}
      onOpenChange={onOpenChange}
      title={t("a11y.title")}
      description={t("a11y.sheetBody")}
      testId="reading-sheet"
    >
      <ReadingControls className="pb-4" />
    </Sheet>
  );
}

// "Aa" button: opens the reading sheet. Large enough to find without reading anything.
export function ReadingButton({
  className,
  withLabel,
}: {
  className?: string;
  withLabel?: boolean;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  // At the two largest sizes the word label would wrap; the "Aa" glyph alone stays recognisable.
  const roomForLabel = useApp(function select(s) {
    return s.textScale === "default" || s.textScale === "large";
  });
  function show() {
    setOpen(true);
  }
  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label={t("a11y.open")}
        data-testid="reading-button"
        className={cn(
          "inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full px-3 text-ink transition-colors hover:bg-paper-2 active:scale-[0.96]",
          withLabel && "bg-surface shadow-1 ring-1 ring-line",
          className,
        )}
      >
        <span aria-hidden className="font-semibold leading-none">
          <span className="text-footnote">A</span>
          <span className="text-title3">a</span>
        </span>
        {withLabel && roomForLabel ? (
          <span className="text-footnote font-medium whitespace-nowrap">{t("a11y.textSizeShort")}</span>
        ) : null}
      </button>
      <ReadingSheet open={open} onOpenChange={setOpen} />
    </>
  );
}
