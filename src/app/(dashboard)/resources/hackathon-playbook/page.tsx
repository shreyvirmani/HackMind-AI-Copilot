"use client";

import Link from "next/link";
import {
  Trophy,
  ArrowLeft,
  Target,
  Lightbulb,
  Users,
  CheckCircle2,
  XCircle,
  Sparkles,
} from "lucide-react";

const phases = [
  {
    title: "1. Problem Selection",
    description:
      "Choose a real-world problem with measurable impact. Avoid generic AI ideas and focus on solving a pain point.",
  },
  {
    title: "2. Solution Design",
    description:
      "Design an MVP that judges can understand in under two minutes. Simplicity beats unnecessary complexity.",
  },
  {
    title: "3. Validation",
    description:
      "Research competitors, users and existing products. Show why your approach is different.",
  },
  {
    title: "4. Build Fast",
    description:
      "Prioritize core features first. Finish an MVP before adding extra functionality.",
  },
  {
    title: "5. Presentation",
    description:
      "Tell a story instead of explaining features. Judges remember impact more than implementation.",
  },
];

const mistakes = [
  "Trying to build too many features",
  "Poor presentation despite a good project",
  "No market research",
  "Weak problem statement",
  "No demo",
];

const checklist = [
  "Working MVP",
  "Research completed",
  "Architecture diagram",
  "GitHub repository",
  "Pitch Deck",
  "Live Demo",
];

export default function HackathonPlaybookPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10">

      <Link
        href="/resources"
        className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition"
      >
        <ArrowLeft size={18} />
        Back to Resources
      </Link>

      {/* Hero */}

      <section className="rounded-3xl border border-white/10 bg-[#0d1117] p-10">

        <div className="flex items-center gap-5">

          <div className="rounded-3xl bg-gradient-to-br from-yellow-500 to-orange-500 p-5">
            <Trophy className="text-white" size={34} />
          </div>

          <div>

            <span className="rounded-full bg-yellow-500/10 px-3 py-1 text-sm text-yellow-400">
              Resource Guide
            </span>

            <h1 className="mt-4 text-5xl font-bold text-white">
              Hackathon Playbook
            </h1>

            <p className="mt-4 max-w-3xl text-lg text-zinc-400">
              Learn the complete workflow used by winning hackathon teams —
              from selecting the right idea to delivering an unforgettable
              final presentation.
            </p>

          </div>

        </div>

      </section>

      {/* Workflow */}

      <section>

        <h2 className="mb-6 text-3xl font-bold text-white">
          Winning Workflow
        </h2>

        <div className="space-y-5">

          {phases.map((phase, index) => (

            <div
              key={phase.title}
              className="rounded-2xl border border-white/10 bg-[#0d1117] p-6"
            >

              <div className="flex items-start gap-5">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 font-bold">
                  {index + 1}
                </div>

                <div>

                  <h3 className="text-xl font-semibold text-white">
                    {phase.title}
                  </h3>

                  <p className="mt-2 leading-7 text-zinc-400">
                    {phase.description}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Tips */}

      <div className="grid gap-6 lg:grid-cols-2">

        <section className="rounded-3xl border border-green-500/20 bg-green-500/5 p-8">

          <div className="flex items-center gap-3">

            <CheckCircle2 className="text-green-400" />

            <h2 className="text-2xl font-bold text-white">
              What Judges Love
            </h2>

          </div>

          <ul className="mt-6 space-y-4 text-zinc-300">

            <li>✔ Clear problem statement</li>

            <li>✔ Real-world impact</li>

            <li>✔ Working demo</li>

            <li>✔ Market validation</li>

            <li>✔ Beautiful presentation</li>

            <li>✔ Strong teamwork</li>

          </ul>

        </section>

        <section className="rounded-3xl border border-red-500/20 bg-red-500/5 p-8">

          <div className="flex items-center gap-3">

            <XCircle className="text-red-400" />

            <h2 className="text-2xl font-bold text-white">
              Common Mistakes
            </h2>

          </div>

          <ul className="mt-6 space-y-4 text-zinc-300">

            {mistakes.map((item) => (
              <li key={item}>✖ {item}</li>
            ))}

          </ul>

        </section>

      </div>

      {/* Final Checklist */}

      <section className="rounded-3xl border border-white/10 bg-[#0d1117] p-8">

        <div className="flex items-center gap-3">

          <Target className="text-blue-400" />

          <h2 className="text-3xl font-bold text-white">
            Submission Checklist
          </h2>

        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

          {checklist.map((item) => (

            <div
              key={item}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
            >

              <CheckCircle2
                className="text-green-400"
                size={20}
              />

              <span className="text-white">
                {item}
              </span>

            </div>

          ))}

        </div>

      </section>

      {/* AI Tip */}

      <section className="rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-8">

        <div className="flex items-center gap-3">

          <Sparkles className="text-cyan-400" />

          <h2 className="text-2xl font-bold text-white">
            HackMind AI Tip
          </h2>

        </div>

        <p className="mt-5 text-lg leading-8 text-zinc-300">
          Winning hackathons isn't about writing the most code. It's about
          identifying the right problem, validating it quickly, building a
          polished MVP, and telling a compelling story. HackMind AI automates
          research, planning, judging, and pitch creation so your team can
          focus on execution.
        </p>

      </section>

    </div>
  );
}