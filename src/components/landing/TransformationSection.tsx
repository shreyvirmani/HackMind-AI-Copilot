"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import Reveal from "@/components/landing/Reveal";

const PIPELINE = ["Idea", "Research", "Architecture", "Roadmap", "Evaluation", "Pitch"];

export default function TransformationSection() {
  return (
    <section className="bg-[#0b0f17] py-28 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black text-white sm:text-5xl">
            From a single idea to a
            <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
              {" "}
              full project
            </span>
          </h2>
        </Reveal>

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
          {/* LEFT: raw idea */}
          <Reveal direction="right">
            <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.02] p-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
                Your Idea
              </p>
              <p className="mt-5 text-xl leading-8 text-zinc-300">
                &ldquo;An AI-powered solution for helping college students
                discover affordable food near campus.&rdquo;
              </p>
              <div className="mt-8 flex flex-1 flex-col justify-end gap-3">
                {PIPELINE.map((step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="flex items-center gap-3 text-sm text-cyan-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    {step}
                    {i < PIPELINE.length - 1 && (
                      <span className="text-zinc-700">→</span>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* CENTER connector */}
          <div className="hidden items-center justify-center lg:flex">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10">
              <ArrowRight className="text-cyan-300" size={22} />
            </div>
          </div>

          {/* RIGHT: polished result */}
          <Reveal direction="left">
            <div className="h-full rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/[0.06] via-blue-500/[0.04] to-violet-500/[0.06] p-8">
              <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">
                Your Hackathon Project
              </p>
              <h3 className="mt-3 text-xl font-bold text-white">
                CampusPlate &mdash; Affordable Food Finder
              </h3>

              <div className="mt-6 space-y-4 text-sm">
                <ResultRow label="Solution" value="Real-time deal aggregator with student verification" />
                <ResultRow label="Tech Stack" value="Next.js, FastAPI, PostgreSQL, Gemini" />
                <ResultRow label="Architecture" value="4-layer: client, API, AI layer, database" />
                <ResultRow label="Roadmap" value="6 milestones across a 36-hour build window" />
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-5 py-4">
                <span className="text-sm text-zinc-400">Hackathon Readiness Score</span>
                <span className="text-lg font-bold text-cyan-300">8.7 / 10</span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-sm text-emerald-400">
                <CheckCircle2 size={16} />
                Pitch deck generated
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-1 border-b border-white/5 pb-3">
      <span className="text-xs uppercase tracking-widest text-zinc-500">
        {label}
      </span>
      <span className="text-zinc-200">{value}</span>
    </div>
  );
}
