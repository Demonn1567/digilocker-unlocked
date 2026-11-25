import { createContext, memo, useContext, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { bandPaths, rosettePaths } from "@dlu/design-tokens/guilloche";
import { cn } from "@/lib/cn";

export interface GuillocheProps {
  seed: string;
  width: number;
  height: number;
  variant?: "card" | "rosette" | "band";
  color?: string;
  opacity?: number;
  strokeWidth?: number;
  rings?: number;
  draw?: boolean;
  className?: string;
}

// When true (landing page), patterns are not serialised into prerendered HTML; they are drawn in
// idle time after hydration so they never delay first paint or block input.
export const GuillocheDeferContext = createContext(false);

function useIdleReady(defer: boolean): boolean {
  const [ready, setReady] = useState(!defer);
  useEffect(
    function waitForIdle() {
      if (!defer) return;
      const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
      function show() {
        setReady(true);
      }
      if (w.requestIdleCallback) {
        w.requestIdleCallback(show, { timeout: 1500 });
        return;
      }
      const timer = window.setTimeout(show, 200);
      return function cancel() {
        window.clearTimeout(timer);
      };
    },
    [defer],
  );
  return ready;
}

// Paths are deterministic, so compute each (seed, size, variant) once per page load.
const cache = new Map<string, string[]>();

function computePaths(seed: string, width: number, height: number, variant: string, rings: number | undefined): string[] {
  const key = `${seed}|${width}|${height}|${variant}|${rings ?? ""}`;
  const hit = cache.get(key);
  if (hit) return hit;
  let paths: string[];
  if (variant === "band") paths = bandPaths({ seed, width, height });
  else if (variant === "rosette") {
    const r = Math.min(width, height) / 2;
    // Sample density follows size: a 52-px thumbnail needs a fraction of a 600-px rosette's points.
    const samples = r < 40 ? 160 : r < 100 ? 320 : r > 300 ? 480 : 600;
    paths = rosettePaths({ seed, cx: width / 2, cy: height / 2, radius: r * 0.96, rings, samples });
  } else paths = rosettePaths({ seed, cx: width * 0.9, cy: height * 0.62, radius: height * 1.05, rings, samples: 360 });
  cache.set(key, paths);
  return paths;
}

function GuillocheBase({ seed, width, height, variant = "card", color = "currentColor", opacity = 0.22, strokeWidth = 0.55, rings, draw, className }: GuillocheProps) {
  const reduce = useReducedMotion();
  const defer = useContext(GuillocheDeferContext);
  const cached = cache.has(`${seed}|${width}|${height}|${variant}|${rings ?? ""}`);
  const ready = useIdleReady(defer && !cached);
  const paths = useMemo(
    function buildPaths() {
      return ready ? computePaths(seed, width, height, variant, rings) : [];
    },
    [ready, seed, width, height, variant, rings],
  );
  const animate = draw && !reduce;
  const fadeIn = defer && !cached && paths.length > 0;
  function renderPath(d: string, index: number) {
    if (!animate) return <path key={index} d={d} />;
    return <motion.path key={index} d={d} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.75, delay: (index % 22) * 0.006, ease: [0.2, 0, 0, 1] }} />;
  }
  return (
    <svg aria-hidden viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" className={cn("pointer-events-none", fadeIn && "guilloche-in", className)} fill="none" stroke={color} strokeWidth={strokeWidth} strokeOpacity={opacity} vectorEffect="non-scaling-stroke">
      {paths.map(renderPath)}
    </svg>
  );
}

export const Guilloche = memo(GuillocheBase);
