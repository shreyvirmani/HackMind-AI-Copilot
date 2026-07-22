"use client";

import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  BrainCircuit,
  Rocket,
  CheckCircle2,
} from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 lg:pt-28">

      {/* Background */}

      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute left-1/2 top-0 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[160px]" />

        <div className="absolute -left-20 bottom-10 h-[300px] w-[300px] rounded-full bg-purple-600/20 blur-[140px]" />

        <div className="absolute -right-16 top-40 h-[260px] w-[260px] rounded-full bg-blue-600/20 blur-[140px]" />

      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-12 lg:grid-cols-2 lg:py-16">

        {/* LEFT */}

        <div>

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300">

            <Sparkles size={16} />

            Multi-Agent AI Platform

          </div>

          <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white lg:text-7xl">

            Build Winning AI

            <span className="mt-2 block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

              Hackathon Projects

            </span>

            with Multi-Agent AI

          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">

            Transform a single startup idea into a complete hackathon-ready
            project. Planner, Research, Judge and Pitch AI agents work
            together to generate roadmaps, market research, technical
            architecture and investor-ready documentation.

          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:scale-105"
            >

              Start Building

              <ArrowRight size={20} />

            </Link>

            <a
              href="#dashboard"
              className="rounded-2xl border border-white/10 px-8 py-4 text-lg text-white transition hover:bg-white/10"
            >

              Live Preview

            </a>

          </div>

          {/* Stats */}

          <div className="mt-14 grid grid-cols-2 gap-8 sm:grid-cols-4">

            <Stat
              number="4+"
              label="AI Agents"
            />

            <Stat
              number="90%"
              label="Faster Planning"
            />

            <Stat
              number="50+"
              label="Project Templates"
            />

            <Stat
              number="Free"
              label="Beta Access"
            />

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative">

          {/* Planner */}

          <div className="absolute right-6 -top-16 hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl lg:block">

            <div className="flex items-center gap-3">

              <BrainCircuit className="text-cyan-400" />

              <div>

                <p className="font-semibold text-white">

                  Planner Agent

                </p>

                <p className="text-sm text-zinc-500">

                  Creating roadmap...

                </p>

              </div>

            </div>

          </div>

          {/* Pitch */}

          <div className="absolute right-6 -bottom-8 hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl lg:block">

            <div className="flex items-center gap-3">

              <Rocket className="text-cyan-400" />

              <div>

                <p className="font-semibold text-white">

                  Pitch Ready

                </p>

                <p className="text-sm text-zinc-500">

                  Investor deck generated

                </p>

              </div>

            </div>

          </div>

          {/* Dashboard */}

          <div className="rounded-[34px] border border-white/10 bg-gradient-to-br from-[#111827] to-[#0d1117] p-7 shadow-2xl shadow-cyan-500/10">

            <div className="mb-6 flex items-center justify-between">

              <div>

                <p className="text-sm text-zinc-500">

                  Workspace

                </p>

                <h3 className="mt-1 text-2xl font-bold text-white">

                  HackMind Dashboard

                </h3>

              </div>

              <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-300">

                AI Online

              </span>

            </div>

            <div className="grid grid-cols-2 gap-4">

              <Card
                title="Projects"
                value="143"
              />

              <Card
                title="AI Score"
                value="9.4/10"
              />

              <Card
                title="Research"
                value="Complete"
              />

              <Card
                title="AI Chat"
                value="Active"
              />

            </div>

                        <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">

              <div className="flex items-center gap-2">

                <CheckCircle2
                  className="text-green-400"
                  size={18}
                />

                <span className="font-semibold text-white">
                  AI Workflow Completed
                </span>

              </div>

              <p className="mt-3 text-sm leading-7 text-zinc-400">

                Planner, Research, Judge and Pitch AI agents
                successfully collaborated to build your project.

              </p>

            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">

              <h4 className="mb-4 font-semibold text-cyan-400">

                Recent AI Activity

              </h4>

              <div className="space-y-3 text-sm text-zinc-400">

                <div>✓ Roadmap generated successfully</div>

                <div>✓ Market research completed</div>

                <div>✓ Judge score: 9.4 / 10</div>

                <div>✓ Pitch deck prepared</div>

                <div>✓ AI Chat ready</div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

function Stat({
  number,
  label,
}: {
  number: string;
  label: string;
}) {
  return (
    <div>

      <h3 className="text-3xl font-bold text-cyan-400">
        {number}
      </h3>

      <p className="mt-2 text-sm text-zinc-500">
        {label}
      </p>

    </div>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition duration-300 hover:border-cyan-500/30 hover:bg-white/[0.06]">

      <p className="text-sm text-zinc-500">
        {title}
      </p>

      <h3 className="mt-2 text-3xl font-bold text-white">
        {value}
      </h3>

    </div>
  );
}