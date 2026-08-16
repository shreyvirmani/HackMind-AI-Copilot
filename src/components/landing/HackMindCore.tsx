"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export interface CoreNode {
  label: string;
  icon: LucideIcon;
}

interface HackMindCoreProps {
  nodes: CoreNode[];
  /** Diameter of the orbit ring, in px, at desktop widths. */
  size?: number;
  /** Highlighted node index, e.g. synced to the active workflow step. */
  activeIndex?: number;
  /** Collapses nodes into the core (used by the final CTA). */
  collapsed?: boolean;
  className?: string;
}

/**
 * A CSS-3D "AI core" -- a glowing sphere with orbiting agent nodes,
 * built entirely from transforms + gradients (no WebGL). Rotation is
 * driven by CSS so it never blocks the main thread, and is disabled
 * automatically under prefers-reduced-motion via the motion-safe
 * variant.
 *
 * The box is a fixed pixel size for layout purposes (needed for the
 * node trigonometry below), so on narrow viewports we shrink the
 * *actual* size in JS rather than relying on a visual CSS `scale`,
 * which would leave the oversized layout box behind and cause
 * horizontal overflow on phones. Sizing starts at the desktop value
 * on both server and first client render (no hydration mismatch) and
 * settles to the viewport-fit value on mount.
 */
export default function HackMindCore({
  nodes,
  size = 420,
  activeIndex,
  collapsed = false,
  className = "",
}: HackMindCoreProps) {
  const prefersReducedMotion = useReducedMotion();
  const [effectiveSize, setEffectiveSize] = useState(size);

  useEffect(() => {
    const fit = () => {
      const available = window.innerWidth * 0.82;
      setEffectiveSize(Math.max(200, Math.min(size, available)));
    };
    fit();
    window.addEventListener("resize", fit, { passive: true });
    return () => window.removeEventListener("resize", fit);
  }, [size]);

  const radius = effectiveSize / 2;

  const positions = useMemo(
    () =>
      nodes.map((node, i) => {
        const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        const depth = Math.sin(angle * 1.7) * (radius * 0.35);
        return {
          ...node,
          x: Math.cos(angle) * radius * 0.86,
          y: Math.sin(angle) * radius * 0.5,
          z: depth,
        };
      }),
    [nodes, radius],
  );

  return (
    <div
      className={`relative mx-auto ${className}`}
      style={{
        width: effectiveSize,
        height: effectiveSize,
        perspective: 1200,
        transition: "width 0.3s ease, height 0.3s ease",
      }}
      aria-hidden="true"
    >
      {/* Ambient glow behind everything */}
      <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-cyan-500/25 via-blue-600/15 to-violet-600/25 blur-[90px]" />

      <div
        className="relative h-full w-full"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Core sphere */}
        <motion.div
          className="absolute left-1/2 top-1/2 rounded-full"
          style={{
            width: effectiveSize * 0.34,
            height: effectiveSize * 0.34,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle at 32% 28%, rgba(180,240,255,0.95), rgba(56,189,248,0.55) 38%, rgba(59,60,220,0.35) 68%, rgba(10,10,20,0.1) 100%)",
            boxShadow:
              "0 0 60px 10px rgba(56,189,248,0.35), 0 0 140px 40px rgba(124,58,237,0.2), inset 0 0 40px rgba(255,255,255,0.15)",
          }}
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: collapsed ? [1, 1.08, 1] : [1, 1.04, 1] }
          }
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Orbit rings, purely decorative */}
        <div
          className="motion-safe:animate-[spin_40s_linear_infinite] absolute left-1/2 top-1/2 rounded-full border border-cyan-400/15"
          style={{
            width: effectiveSize * 0.62,
            height: effectiveSize * 0.62,
            translate: "-50% -50%",
          }}
        />
        <div
          className="motion-safe:animate-[spin_60s_linear_infinite_reverse] absolute left-1/2 top-1/2 rounded-full border border-violet-400/10"
          style={{
            width: effectiveSize * 0.88,
            height: effectiveSize * 0.88,
            translate: "-50% -50%",
          }}
        />

        {/* Orbiting agent nodes */}
        {positions.map((node, i) => {
          const Icon = node.icon;
          const isActive = activeIndex === i;
          const targetX = collapsed ? 0 : node.x;
          const targetY = collapsed ? 0 : node.y;
          const targetZ = collapsed ? 0 : node.z;

          return (
            <motion.div
              key={node.label}
              className="absolute left-1/2 top-1/2 flex flex-col items-center gap-2"
              animate={{
                x: targetX,
                y: targetY,
                z: targetZ,
                opacity: collapsed ? 0 : 1,
                scale: collapsed ? 0.4 : isActive ? 1.12 : 1,
              }}
              initial={false}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.9,
                ease: [0.16, 1, 0.3, 1],
                delay: i * 0.03,
              }}
              style={{ translateX: "-50%", translateY: "-50%" }}
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl border backdrop-blur-xl transition-colors duration-300 sm:h-16 sm:w-16 ${
                  isActive
                    ? "border-cyan-300/70 bg-cyan-400/20 shadow-[0_0_30px_rgba(56,189,248,0.45)]"
                    : "border-white/15 bg-white/[0.04]"
                }`}
              >
                <Icon
                  size={22}
                  className={isActive ? "text-cyan-200" : "text-cyan-300/80"}
                />
              </div>
              <span
                className={`whitespace-nowrap text-[11px] font-medium uppercase tracking-widest ${
                  isActive ? "text-cyan-200" : "text-zinc-500"
                }`}
              >
                {node.label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
