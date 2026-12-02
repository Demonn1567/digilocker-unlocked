import { useEffect, useRef, type ReactNode } from "react";
import * as Plot from "@observablehq/plot";
import { Guilloche } from "@/components/brand/guilloche";
import { cn } from "@/lib/cn";

export function DataNeeded({ what, source, file, className, tall }: { what: string; source?: string; file?: string; className?: string; tall?: boolean }) {
  return (
    <div className={cn("flex flex-col justify-center rounded-[12px] border-[1.5px] border-dashed border-warn/60 bg-warn-soft/70 px-4 py-3", tall && "min-h-[38mm]", className)}>
      <p className="font-mono text-[8.5pt] font-semibold tracking-[0.04em] text-warn">⟦ DATA NEEDED ⟧</p>
      <p className="mt-1 text-[9pt] leading-snug text-ink text-pretty">{what}</p>
      {source || file ? (
        <p className="mt-1 font-mono text-[7.5pt] text-ink-2">
          {source ? `source: ${source}` : ""}
          {source && file ? " · " : ""}
          {file ? `file: ${file}` : ""}
        </p>
      ) : null}
    </div>
  );
}

export type ArtefactKind = "Wireframe" | "Mockup" | "Prototype" | "Hypothesis" | "Evidence";

const KIND: Record<ArtefactKind, string> = {
  Wireframe: "bg-paper-2 text-ink-2 ring-1 ring-line-strong",
  Mockup: "bg-self-soft text-self",
  Prototype: "bg-seal-soft text-seal",
  Hypothesis: "bg-warn-soft text-warn",
  Evidence: "bg-verified-soft text-verified",
};

export function Tag({ kind, children, className }: { kind: ArtefactKind; children?: ReactNode; className?: string }) {
  return <span className={cn("inline-flex w-fit self-start items-center rounded-full px-2.5 py-0.5 text-[7.5pt] font-semibold tracking-[0.06em] uppercase", KIND[kind], className)}>{children ?? kind}</span>;
}

export function Phone({ src, width = 52, alt, className, label }: { src: string; width?: number; alt: string; className?: string; label?: string }) {
  return (
    <figure className={cn("flex flex-col items-center gap-[2mm]", className)}>
      <div className="overflow-hidden rounded-[2.6mm] bg-white shadow-[0_0.6mm_2mm_-0.6mm_rgb(20_25_40/0.18)] ring-[0.3mm] ring-line-strong" style={{ width: `${width}mm` }}>
        <img src={src} alt={alt} className="block w-full" />
      </div>
      {label ? <figcaption className="text-center text-[7.5pt] leading-tight text-ink-2">{label}</figcaption> : null}
    </figure>
  );
}

export function PlotFigure({ options, className }: { options: Plot.PlotOptions; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(
    function render() {
      const node = ref.current;
      if (!node) return;
      const chart = Plot.plot({ style: { fontFamily: "Geist Variable, sans-serif", fontSize: "11px", background: "transparent" }, ...options });
      node.replaceChildren(chart);
      return function cleanup() {
        chart.remove();
      };
    },
    [options],
  );
  return <div ref={ref} className={cn("plot", className)} />;
}

export function Monogram({ initials, seed, size = 34 }: { initials: string; seed: string; size?: number }) {
  return (
    <div className="relative grid place-items-center rounded-full bg-ink text-on-ink" style={{ width: `${size}mm`, height: `${size}mm` }}>
      <Guilloche seed={seed} variant="rosette" width={200} height={200} rings={12} color="var(--on-ink)" opacity={0.28} className="absolute inset-0 size-full" />
      <span className="relative font-semibold tracking-[-0.03em]" style={{ fontSize: `${size * 0.95}pt` }}>
        {initials}
      </span>
    </div>
  );
}
