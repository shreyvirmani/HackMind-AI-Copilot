"use client";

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
          return (
            <Reveal key={item.title} delay={i * 0.12}>
              <motion.div
                className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-8"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-zinc-700 to-zinc-800 transition-colors duration-500 group-hover:from-cyan-500 group-hover:to-blue-600">
                  <Icon className="text-zinc-300 transition-colors duration-500 group-hover:text-white" size={26} />
                </div>

                <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-zinc-500">
                  {item.title}
                </p>
                <p className="mt-2 text-2xl font-bold text-white/70 transition-colors duration-500 group-hover:text-zinc-500 group-hover:line-through">
                  {item.problem}
                </p>

                {/* Solution reveal */}
                <div className="mt-5 flex items-start gap-2 border-t border-white/10 pt-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <ArrowRight size={18} className="mt-0.5 shrink-0 text-cyan-400" />
                  <p className="text-sm leading-6 text-cyan-200">
                    {item.solution}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
