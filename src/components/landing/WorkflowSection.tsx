"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Search,
  Layers,
  Map,
  Scale,
  Presentation,
  FileText,
} from "lucide-react";

import Reveal from "@/components/landing/Reveal";
import HackMindCore from "@/components/landing/HackMindCore";

const STEPS = [
  {
    icon: Lightbulb,
    title: "Generate Idea",
    text: "Describe your interests or constraints and get a scoped, buildable project brief.",
  },
  {
    icon: Search,
    title: "Research",
    text: "The Research Agent gathers market context, prior art and validation signals.",
  },
  {
    icon: Layers,
    title: "Design Architecture",
    text: "System design, database schema, API layer and deployment plan, generated together.",
  },
  {
    icon: Map,
    title: "Build Roadmap",
    text: "A realistic, milestone-based plan for building the project in your hackathon window.",
  },
  {
    icon: Scale,
    title: "Evaluate",
    text: "The AI Judge scores innovation, feasibility, impact and execution before you build.",
  },
  {
    icon: Presentation,
    title: "Create Pitch",
    text: "A structured, investor-style pitch deck generated straight from your project.",
  },
  {
    icon: FileText,
    title: "Export Project Report",
    text: "Everything compiled into one branded PDF, plus a starter prompt for your coding LLM.",
  },
];

const CORE_NODES = STEPS.slice(0, 6).map((s) => ({
  label: s.title.split(" ")[0],
  icon: s.icon,
}));

export default function WorkflowSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="workflow" className="bg-[#0b0f17] py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Workflow
          </p>
          <h2 className="mt-5 text-3xl font-black text-white sm:text-5xl">
            How HackMind Works
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400">
            A specialized AI agent pipeline turns a single idea into an
            implementation-ready project &mdash; report, architecture and
            starter prompt included.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:mt-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16">
          {/* Core anchor -- visible on every breakpoint. HackMindCore
              already fits itself to the viewport on mobile, so this
              renders as a compact, still-fully-3D version rather than
              being hidden outright. */}
          <Reveal direction="right" className="flex justify-center lg:justify-self-center">
            <HackMindCore
              nodes={CORE_NODES}
              size={340}
              activeIndex={active < 6 ? active : undefined}
            />
          </Reveal>

          <ol className="space-y-3">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isActive = active === i;
              return (
                <motion.li
                  key={step.title}
                  onViewportEnter={() => setActive(i)}
                  viewport={{ margin: "-45% 0px -45% 0px" }}
                  className={`relative flex gap-5 rounded-2xl border p-6 transition-colors duration-500 ${
                    isActive
                      ? "border-cyan-400/40 bg-cyan-500/[0.06]"
                      : "border-white/10 bg-white/[0.02]"
                  }`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors duration-500 ${
                      isActive
                        ? "bg-gradient-to-br from-cyan-500 to-blue-600 text-white"
                        : "bg-white/5 text-zinc-500"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Icon
                        size={18}
                        className={isActive ? "text-cyan-300" : "text-zinc-500"}
                      />
                      <h3 className="text-lg font-bold text-white">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                      {step.text}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
