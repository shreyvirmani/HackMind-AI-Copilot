"use client";

import { motion } from "framer-motion";

import Reveal from "@/components/landing/Reveal";

const CRITERIA = [
  { label: "Innovation", score: 88 },
  { label: "Technical Feasibility", score: 91 },
  { label: "Impact", score: 82 },
  { label: "Scalability", score: 79 },
  { label: "Execution", score: 85 },
  { label: "Presentation", score: 90 },
];

const READINESS = 86;
const CIRCUMFERENCE = 2 * Math.PI * 54;

export default function JudgeSection() {
  return (
    <section className="bg-[#0b0f17] py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
            AI Judge
          </p>
          <h2 className="mt-5 text-3xl font-black text-white sm:text-5xl">
            Know where your project stands
            <br className="hidden sm:block" /> before you build it.
          </h2>
        </Reveal>

        <Reveal className="mt-16">
          <div className="grid gap-10 rounded-[32px] border border-white/10 bg-white/[0.02] p-8 backdrop-blur-xl lg:grid-cols-[280px_1fr] lg:p-12">
            {/* Score ring */}
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="relative h-40 w-40">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="10"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="url(#judgeGradient)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    initial={{ strokeDashoffset: CIRCUMFERENCE }}
                    whileInView={{
                      strokeDashoffset:
                        CIRCUMFERENCE * (1 - READINESS / 100),
                    }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                  <defs>
                    <linearGradient id="judgeGradient" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#7c3aed" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-white">
                    {READINESS}
                  </span>
                  <span className="text-xs text-zinc-500">/ 100</span>
                </div>
              </div>
              <p className="text-center text-sm font-medium text-cyan-300">
                Hackathon Readiness Score
              </p>
              <p className="text-center text-xs text-zinc-500">
                Sample evaluation &mdash; your score depends on your project
              </p>
            </div>

            {/* Criteria bars */}
            <div className="space-y-5">
              {CRITERIA.map((c, i) => (
                <div key={c.label}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-zinc-300">{c.label}</span>
                    <span className="font-semibold text-cyan-300">
                      {c.score}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${c.score}%` }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.9, delay: i * 0.08, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
