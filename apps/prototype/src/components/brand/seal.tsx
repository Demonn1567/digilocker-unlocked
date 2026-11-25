import { motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { Guilloche } from "./guilloche";
import { spring } from "@/lib/motion";

// The one delightful moment: on a successful fetch the issuer's seal engraves itself, then the
// tick lands. Under 900ms; opacity-only under reduced motion.
export function SealStamp({ seed, size = 132 }: { seed: string; size?: number }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <Guilloche seed={seed} variant="rosette" width={size} height={size} color="var(--verified)" opacity={0.55} strokeWidth={0.6} rings={14} draw className="absolute inset-0 size-full" />
      <motion.div
        initial={reduce ? { opacity: 0 } : { scale: 0.4, opacity: 0 }}
        animate={reduce ? { opacity: 1 } : { scale: 1, opacity: 1 }}
        transition={reduce ? { duration: 0.2 } : { ...spring, delay: 0.55 }}
        className="grid size-14 place-items-center rounded-full bg-verified text-on-ink dark:text-ink shadow-2"
      >
        <Check aria-hidden className="size-7" strokeWidth={2.5} />
      </motion.div>
    </div>
  );
}

export function MiniSeal({ className }: { className?: string }) {
  return (
    <span className={className} aria-hidden>
      <svg viewBox="0 0 20 20" width="20" height="20" fill="none">
        <circle cx="10" cy="10" r="9" stroke="currentColor" strokeOpacity="0.55" strokeWidth="0.9" strokeDasharray="1.4 1.1" />
        <circle cx="10" cy="10" r="6.6" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1" />
        <path d="M7.2 10.2l1.9 1.9 3.8-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
