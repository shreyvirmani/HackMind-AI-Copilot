"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger delay in seconds. */
  delay?: number;
  /** Direction the content travels in from. */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Distance in px for the travel direction. */
  distance?: number;
}

const OFFSETS: Record<
  NonNullable<RevealProps["direction"]>,
  { x?: number; y?: number }
> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 28 },
  right: { x: -28 },
  none: {},
};

/**
 * Fades + slides content into place once it enters the viewport.
 * Animates a single time (no re-trigger on scroll-out) and collapses
 * to a plain fade when the user prefers reduced motion.
 */
export default function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const offset = OFFSETS[direction];
  const initialOffset = distance
    ? {
        x: offset.x ? (offset.x > 0 ? distance : -distance) : undefined,
        y: offset.y ? (offset.y > 0 ? distance : -distance) : undefined,
      }
    : offset;

  if (prefersReducedMotion) {
    return (
      <div className={className} style={{ opacity: 1 }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
