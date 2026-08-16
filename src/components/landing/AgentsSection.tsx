"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Search,
  Layers,
  Map,
  Scale,
  Presentation,
  Sparkles,
} from "lucide-react";

import Reveal from "@/components/landing/Reveal";

const AGENTS = [
  {
    icon: BrainCircuit,
    title: "AI Idea Generator",
    color: "from-cyan-500 to-blue-600",
    desc: "Turns a rough interest into a scoped, buildable project idea.",
  },
  {
    icon: Search,
    title: "Research Agent",
    color: "from-blue-500 to-indigo-600",
    desc: "Market research, prior art and validation, distilled fast.",
  },
  {
    icon: Layers,
    title: "Architecture Agent",
    color: "from-fuchsia-500 to-purple-600",
    desc: "System design, database schema, APIs and deployment plan.",
  },
  {
    icon: Map,
    title: "Project Roadmap",
    color: "from-indigo-500 to-violet-600",
    desc: "A milestone-based build plan sized to your timeframe.",
  },
  {
    icon: Scale,
    title: "AI Judge",
    color: "from-purple-500 to-pink-600",
    desc: "Scores innovation, feasibility, impact and execution.",
  },
  {
    icon: Presentation,
    title: "Pitch Deck Generator",
    color: "from-emerald-500 to-cyan-500",
    desc: "An investor-style pitch deck, generated from your project.",
  },
  {
    icon: Sparkles,
    title: "AI Suggestions",
    color: "from-amber-500 to-orange-600",
    desc: "Ongoing improvement suggestions as you edit your project.",
  },
];

export default function AgentsSection() {
  // As with ProblemSection: tap sets a "pinned" active card on touch
  // devices, hover still drives it on desktop -- so the glow/lift
  // treatment isn't a desktop-only effect.
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="agents" className="relative mx-auto max-w-7xl px-6 py-28 sm:py-32">
      <Reveal className="mx-auto max-w-3xl text-center">
        <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
          AI Agent Pipeline
        </p>
        <h2 className="mt-5 text-3xl font-black text-white sm:text-5xl">
          Meet Your AI Team
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          Instead of one general-purpose model, HackMind coordinates
          specialized agents that generate, research, architect, evaluate
          and pitch your project end-to-end.
        </p>
      </Reveal>

      <div className="mt-20 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {AGENTS.map((agent, i) => {
          const Icon = agent.icon;
          const isActive = active === i;

          return (
            <Reveal key={agent.title} delay={(i % 4) * 0.08}>
              <motion.button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive((prev) => (prev === i ? null : i))}
                onHoverStart={() => setActive(i)}
                onHoverEnd={() =>
                  setActive((prev) => (prev === i ? null : prev))
                }
                whileTap={{ scale: 0.98 }}
                animate={{ y: isActive ? -6 : 0 }}
                transition={{ duration: 0.3 }}
                className={`relative h-full w-full rounded-3xl border p-7 text-left backdrop-blur-xl transition-colors duration-300 ${
                  isActive
                    ? "border-cyan-400/40 bg-white/[0.06]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${agent.color} transition-shadow duration-300 ${
                    isActive ? "shadow-[0_0_30px_-4px_rgba(56,189,248,0.6)]" : ""
                  }`}
                >
                  <Icon className="text-white" size={26} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-white">
                  {agent.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  {agent.desc}
                </p>

                {/* Connection line hint to the core */}
                <div
                  className={`mt-5 h-px w-full bg-gradient-to-r from-cyan-400/60 to-transparent transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </motion.button>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
