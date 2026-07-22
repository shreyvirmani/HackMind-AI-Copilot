"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Sparkles,
  FolderKanban,
  ArrowRight,
  MessageSquare,
} from "lucide-react";

import { authFetch } from "@/lib/authFetch";

export default function CopilotPage() {
  const [latestProject, setLatestProject] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLatestProject() {
      try {
        const res = await authFetch("/projects");

        if (!res.ok) {
          throw new Error();
        }

        const projects = await res.json();

        if (projects.length > 0) {
          setLatestProject(projects[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    loadLatestProject();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-zinc-400">Loading AI Copilot...</p>
      </div>
    );
  }

  if (!latestProject) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <div className="rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-8">

          <Sparkles
            size={60}
            className="mx-auto text-cyan-400"
          />

          <h1 className="mt-6 text-4xl font-bold text-white">
            No Project Yet
          </h1>

          <p className="mt-4 max-w-lg text-zinc-400">
            Generate your first project before chatting with HackMind AI.
          </p>

          <Link
            href="/dashboard"
            className="
              mt-8
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              px-6
              py-3
              font-semibold
              text-white
            "
          >
            Generate Project
            <ArrowRight size={18} />
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">

      <div>

        <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
          AI Workspace
        </span>

        <h1 className="mt-5 text-5xl font-bold text-white">
          HackMind AI Copilot
        </h1>

        <p className="mt-4 max-w-3xl text-lg text-zinc-400">
          Continue working on your latest project using AI.
        </p>

      </div>

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-[#0d1117]
          p-8
        "
      >
        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-2xl font-semibold text-white">
              {latestProject.project_title}
            </h2>

            <p className="mt-3 text-zinc-400">
              Resume your latest workspace.
            </p>

          </div>

          <FolderKanban
            size={48}
            className="text-cyan-400"
          />

        </div>

        <div className="mt-8">

          <Link
            href={`/projects/${latestProject.id}`}
            className="
              inline-flex
              items-center
              gap-2
              rounded-xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              px-6
              py-3
              font-semibold
              text-white
            "
          >
            <MessageSquare size={18} />
            Open AI Workspace
          </Link>

        </div>

      </div>

    </div>
  );
}