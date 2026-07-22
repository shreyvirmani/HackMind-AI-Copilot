"use client";

import Link from "next/link";
import {
  BookOpen,
  FileText,
  Lightbulb,
  Trophy,
  Rocket,
  ArrowRight,
} from "lucide-react";

const resources = [
  {
    title: "Hackathon Playbook",
    description:
      "Winning strategies, judging criteria and execution tips for hackathons.",
    href: "/resources/hackathon-playbook",
    icon: Trophy,
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "Startup Validation",
    description:
      "Learn how to validate ideas, identify users and build products people want.",
    href: "/resources/startup-validation",
    icon: Lightbulb,
    color: "from-cyan-500 to-blue-500",
  },
  {
    title: "Prompt Engineering",
    description:
      "Master AI prompting techniques to get better results from HackMind.",
    href: "/resources/prompt-engineering",
    icon: BookOpen,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Pitch Deck Guide",
    description:
      "Build investor-ready presentations with storytelling and metrics.",
    href: "/resources/pitch-deck-guide",
    icon: FileText,
    color: "from-emerald-500 to-green-500",
  },
  {
    title: "Launch Checklist",
    description:
      "Everything you should complete before submitting or launching.",
    href: "/resources/launch-checklist",
    icon: Rocket,
    color: "from-red-500 to-orange-500",
  },
];

export default function ResourcesPage() {
  return (
    <div className="space-y-10">
      <div>
        <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
          Knowledge Base
        </span>

        <h1 className="mt-5 text-5xl font-bold text-white">
          Resources
        </h1>

        <p className="mt-4 max-w-3xl text-lg text-zinc-400">
          Everything you need to build, validate and launch winning hackathon
          projects.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {resources.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="group rounded-3xl border border-white/10 bg-[#0d1117] p-6 transition hover:-translate-y-1 hover:border-blue-500/30"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color}`}
              >
                <Icon className="text-white" size={24} />
              </div>

              <h2 className="mt-6 text-xl font-semibold text-white">
                {item.title}
              </h2>

              <p className="mt-3 leading-7 text-zinc-400">
                {item.description}
              </p>

              <div className="mt-8 flex items-center gap-2 text-blue-400 transition group-hover:gap-3">
                Explore
                <ArrowRight size={16} />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}