"use client";

import NumberFlow from "@number-flow/react";
import { MotionConfig, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Shared motion language (Motion + NumberFlow).
 * Standardised timings: 150ms press/hover, 300ms expand, 450ms entrance.
 * Easing: ease-out cubic-bezier(0.22, 1, 0.36, 1); springs only for small
 * indicators. Transform/opacity only, so mobile GPUs stay idle.
 * MotionConfig reducedMotion="user" honours prefers-reduced-motion for
 * every Motion component below it in the tree.
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fade-and-rise entrance for a page section, optionally staggered by delay. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Headline number that rolls like a mechanical counter when it changes
 * (NumberFlow). Falls back to a plain en-GB formatted number when the
 * user prefers reduced motion.
 */
export function AnimatedNumber({ value }: { value: number }) {
  const reduceMotion = useReducedMotion();
  if (reduceMotion) return <>{new Intl.NumberFormat("en-GB").format(value)}</>;
  return (
    <NumberFlow
      value={value}
      locales="en-GB"
      transformTiming={{ duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      spinTiming={{ duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      opacityTiming={{ duration: 300, easing: "ease-out" }}
    />
  );
}
