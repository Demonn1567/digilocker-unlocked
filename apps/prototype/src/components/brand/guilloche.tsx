import { memo, useMemo } from "react";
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

function GuillocheBase({ seed, width, height, variant = "card", color = "currentColor", opacity = 0.22, strokeWidth = 0.55, rings, draw, className }: GuillocheProps) {
  const reduce = useReducedMotion();
  const paths = useMemo(
    function buildPaths() {
      if (variant === "band") return bandPaths({ seed, width, height });
      if (variant === "rosette") {
        const r = Math.min(width, height) / 2;
        return rosettePaths({ seed, cx: width / 2, cy: height / 2, radius: r * 0.96, rings });
      }
      return rosettePaths({ seed, cx: width * 0.9, cy: height * 0.62, radius: height * 1.05, rings });
    },
    [seed, width, height, variant, rings],
  );
  const animate = draw && !reduce;
  function renderPath(d: string, index: number) {
    if (!animate) return <path key={index} d={d} />;
    return <motion.path key={index} d={d} initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.75, delay: (index % 22) * 0.006, ease: [0.2, 0, 0, 1] }} />;
  }
  return (
    <svg aria-hidden viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" className={cn("pointer-events-none", className)} fill="none" stroke={color} strokeWidth={strokeWidth} strokeOpacity={opacity} vectorEffect="non-scaling-stroke">
      {paths.map(renderPath)}
    </svg>
  );
}

export const Guilloche = memo(GuillocheBase);
