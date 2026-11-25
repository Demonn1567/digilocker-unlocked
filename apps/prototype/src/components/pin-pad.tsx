import { motion, useAnimate } from "motion/react";
import { Delete, Fingerprint } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/cn";
import { useT } from "@/i18n";

export interface PinPadProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  error?: string;
  onBiometric?: () => void;
  shakeKey?: number;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "bio", "0", "del"];

// Custom keypad: big 72px targets, dots instead of digits, shake on error.
export function PinPad({ value, onChange, length = 6, error, onBiometric, shakeKey = 0 }: PinPadProps) {
  const t = useT();
  const [scope, animate] = useAnimate();

  useEffect(
    function shakeOnError() {
      if (shakeKey > 0 && scope.current) {
        animate(scope.current, { x: [0, -10, 10, -7, 7, -3, 0] }, { duration: 0.42 });
      }
    },
    [shakeKey, animate, scope],
  );

  useEffect(
    function listenToKeyboard() {
      function onKey(event: KeyboardEvent) {
        if (/^\d$/.test(event.key) && value.length < length) onChange(value + event.key);
        if (event.key === "Backspace") onChange(value.slice(0, -1));
      }
      window.addEventListener("keydown", onKey);
      return function stop() {
        window.removeEventListener("keydown", onKey);
      };
    },
    [value, length, onChange],
  );

  const dots = [];
  for (let i = 0; i < length; i += 1) {
    const filled = i < value.length;
    dots.push(
      <motion.span
        key={i}
        animate={{ scale: filled ? 1 : 0.82 }}
        transition={{ type: "spring", stiffness: 600, damping: 28 }}
        className={cn("size-3.5 rounded-full transition-colors duration-150", filled ? (error ? "bg-danger" : "bg-ink") : "bg-transparent ring-[1.5px] ring-outline ring-inset")}
      />,
    );
  }

  function renderKey(key: string) {
    if (key === "bio") {
      if (!onBiometric) return <span key={key} />;
      return (
        <button key={key} type="button" onClick={onBiometric} aria-label={t("lock.useBio")} className="grid h-[72px] place-items-center rounded-full text-seal transition-colors hover:bg-paper-2 active:bg-line">
          <Fingerprint aria-hidden className="size-8" strokeWidth={1.5} />
        </button>
      );
    }
    if (key === "del") {
      function handleDelete() {
        onChange(value.slice(0, -1));
      }
      return (
        <button key={key} type="button" onClick={handleDelete} aria-label={t("pin.delete")} className="grid h-[72px] place-items-center rounded-full text-ink transition-colors hover:bg-paper-2 active:bg-line">
          <Delete aria-hidden className="size-7" strokeWidth={1.5} />
        </button>
      );
    }
    function handleDigit() {
      if (value.length < length) onChange(value + key);
    }
    return (
      <button key={key} type="button" onClick={handleDigit} className="grid h-[72px] place-items-center rounded-full font-mono text-[28px] font-medium text-ink tabular transition-[background-color,transform] duration-100 hover:bg-paper-2 active:scale-95 active:bg-line">
        {key}
      </button>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <div ref={scope} role="img" aria-label={`${value.length} / ${length}`} className="flex gap-4 py-2">
        {dots}
      </div>
      <p role="alert" className="mt-4 min-h-10 max-w-[30ch] text-center text-footnote text-danger text-pretty">
        {error ?? ""}
      </p>
      <div className="mt-2 grid w-full max-w-[300px] grid-cols-3 gap-x-6 gap-y-2">{KEYS.map(renderKey)}</div>
    </div>
  );
}
