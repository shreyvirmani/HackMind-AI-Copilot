"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Compass, Layers3, Clock, ArrowRight } from "lucide-react";

import Reveal from "@/components/landing/Reveal";

const PROBLEMS = [
  {
    icon: Compass,
    title: "Idea",
    problem: "Unclear direction",
    solution: "A guided AI Idea Generator gives you a scoped, buildable brief.",
  },
  {
    icon: Layers3,
    title: "Research",
    problem: "Information overload",
    solution: "The Research Agent distills market and tech context into what matters.",
  },
  {
    icon: Clock,
    title: "Execution",
    problem: "Lack of time",
    solution: "Architecture, roadmap and pitch are generated in minutes, not days.",
  },
];

export default function ProblemSection() {
  // Touch devices have no real `:hover`, so the "reveal the solution"
  // interaction is driven by tap/click state here and merely
  // *enhanced* by hover on pointer devices, rather than relying on
  // hover alone (which would leave the solution copy permanently
  // hidden on phones -- the primary audience for this page).
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative mx-auto max-w-7xl px-6 py-28 sm:py-32">
      <Reveal className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-black leading-tight text-white sm:text-5xl">
          Hackathons don&rsquo;t fail because teams
          <br className="hidden sm:block" /> lack ideas.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
          They fail because turning an idea into a complete, technically
          sound project takes too much time.
        </p>
      </Reveal>

      <div className="mt-20 grid gap-6 lg:grid-cols-3">
        {PROBLEMS.map((item, i) => {
          const Icon = item.icon;
          const isActive = active === i;

          return (
            <Reveal key={item.title} delay={i * 0.12}>
              <motion.button
                type="button"
                aria-expanded={isActive}
                onClick={() => setActive((prev) => (prev === i ? null : i))}
                onHoverStart={() => setActive(i)}
                onHoverEnd={() =>
                  setActive((prev) => (prev === i ? null : prev))
                }
                whileTap={{ scale: 0.98 }}
                animate={{ y: isActive ? -4 : 0 }}
                transition={{ duration: 0.3 }}
                className={`relative h-full w-full overflow-hidden rounded-3xl border p-8 text-left transition-colors duration-300 ${
                  isActive
                    ? "border-cyan-400/30 bg-white/[0.05]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br transition-colors duration-500 ${
                    isActive
                      ? "from-cyan-500 to-blue-600"
                      : "from-zinc-700 to-zinc-800"
                  }`}
                >
                  <Icon
                    className={`transition-colors duration-500 ${
                      isActive ? "text-white" : "text-zinc-300"
                    }`}
                    size={26}
                  />
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  {item.title}
                </p>
                <p
                  className={`mt-2 text-2xl font-bold transition-colors duration-500 ${
                    isActive ? "text-zinc-500 line-through" : "text-white/70"
                  }`}
                >
                  {item.problem}
                </p>

                {/* Solution reveal -- tap-driven, mirrored by hover on desktop */}
                <div
                  className={`mt-5 flex items-start gap-2 border-t border-white/10 pt-5 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <ArrowRight
                    size={18}
                    className="mt-0.5 shrink-0 text-cyan-400"
                  />
                  <p className="text-sm leading-6 text-cyan-200">
                    {item.solution}
                  </p>
                </div>

                {!isActive && (
                  <p className="mt-5 border-t border-white/10 pt-5 text-xs font-medium uppercase tracking-widest text-zinc-600">
                    Tap to see the fix
                  </p>
                )}
              </motion.button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
