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
    <section className="relative overflow-hidden pt-36">

      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-1/2 top-20 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[140px]" />

        <div className="absolute right-0 top-40 h-[300px] w-[300px] rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="absolute left-0 bottom-10 h-[280px] w-[280px] rounded-full bg-purple-600/20 blur-[120px]" />

      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 py-20 lg:grid-cols-2">

        {/* LEFT */}

        <div>

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">

            <Sparkles size={16} />

            AI Powered Multi-Agent Platform

          </div>

          <h1 className="text-5xl font-black leading-tight text-white lg:text-7xl">

            Build Winning

            <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

              Hackathon Projects

            </span>

            in Minutes

          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-zinc-400">

            HackMind AI Copilot transforms your raw idea into a complete
            startup-ready project using specialized AI agents for planning,
            research, judging, pitching, and continuous improvement.

          </p>

          <div className="mt-10 flex flex-wrap gap-5">

            <Link
              href="/signup"
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 text-lg font-semibold transition hover:scale-105"
            >
              Start Building

              <ArrowRight size={20} />

            </Link>

            <a
              href="#dashboard"
              className="rounded-2xl border border-white/10 px-7 py-4 text-lg transition hover:bg-white/10"
            >
              Live Preview
            </a>

          </div>

          <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">

            <Stat number="4" label="AI Agents" />

            <Stat number="10x" label="Faster Planning" />

            <Stat number="24/7" label="AI Assistant" />

            <Stat number="100%" label="Free Beta" />

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative">

          {/* Floating Card */}

          <div className="absolute -left-10 top-12 hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl lg:block">

            <div className="flex items-center gap-3">

              <BrainCircuit className="text-cyan-400" />

              <div>

                <p className="font-semibold text-white">

                  Planner Agent

                </p>

                <p className="text-sm text-zinc-500">

                  Building roadmap...

                </p>

              </div>

            </div>

          </div>

          <div className="absolute -right-6 bottom-8 hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl lg:block">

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

          <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-[#111827] to-[#0d1117] p-7 shadow-2xl shadow-cyan-500/10">

            {/* Top */}

            <div className="mb-6 flex items-center justify-between">

              <div>

                <p className="text-zinc-500">

                  Workspace

                </p>

                <h3 className="mt-1 text-2xl font-bold">

                  HackMind Dashboard

                </h3>

              </div>

              <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-cyan-400">

                AI Online

              </span>

            </div>

            {/* Analytics */}

            <div className="grid grid-cols-2 gap-4">

              <Card
                title="Projects"
                value="28"
              />

              <Card
                title="AI Score"
                value="94%"
              />

              <Card
                title="Research"
                value="Ready"
              />

              <Card
                title="Pitch"
                value="Complete"
              />

            </div>

            {/* AI */}

            <div className="mt-6 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-5">

              <div className="flex items-center gap-2">

                <CheckCircle2
                  className="text-green-400"
                  size={18}
                />

                <span className="font-semibold">

                  AI Workflow Completed

                </span>

              </div>

              <p className="mt-3 text-sm leading-7 text-zinc-400">

                Planner, Research, Judge and Pitch Agent successfully
                collaborated to build your startup.

              </p>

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

      <p className="mt-1 text-sm text-zinc-500">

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
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

      <p className="text-sm text-zinc-500">

        {title}

      </p>

      <h3 className="mt-2 text-3xl font-bold text-white">

        {value}

      </h3>

    </div>
  );
}