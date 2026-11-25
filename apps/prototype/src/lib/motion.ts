import type { Transition } from "motion/react";

export const spring: Transition = { type: "spring", stiffness: 400, damping: 32 };
export const springSoft: Transition = { type: "spring", stiffness: 260, damping: 30 };
export const fade: Transition = { duration: 0.2, ease: [0.2, 0, 0, 1] };
export const STAGGER = 0.03;
export const PRESS_SCALE = 0.97;

export function staggerDelay(index: number): number {
  return Math.min(index, 12) * STAGGER;
}
