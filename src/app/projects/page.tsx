"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { authFetch } from "@/lib/authFetch";

interface Project {
  id: number;
  project_title: string;
  idea: string;
  overall_score: number;
  status: string;
  created_at: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  async function loadProjects() {
    try {
      const res = await authFetch("/projects");

      if (!res.ok) throw new Error();

      const data = await res.json();

      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center text-zinc-400">
        Loading projects...
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <div>

        <h1 className="text-4xl font-bold text-white">
          My Projects
        </h1>

        <p className="mt-2 text-zinc-500">
          Continue working on your HackMind AI projects.
        </p>

      </div>

      {projects.length === 0 ? (

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-12 text-center">

          <h2 className="text-2xl font-semibold text-white">
            No Projects Yet
          </h2>

          <p className="mt-3 text-zinc-500">
            Generate your first project from the Dashboard.
          </p>

          <Link
            href="/dashboard"
            className="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
          >
            Create Project
          </Link>

        </div>

      ) : (

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {projects.map((project) => (

            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-blue-500/30 hover:bg-white/[0.05]"
            >

              <h2 className="text-xl font-semibold text-white">
                {project.project_title}
              </h2>

              <p className="mt-3 line-clamp-3 text-sm text-zinc-400">
                {project.idea}
              </p>

              <div className="mt-6 flex items-center justify-between">

                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400">
                  Score {project.overall_score}
                </span>

                <span className="text-sm text-zinc-500">
                  →
                </span>

              </div>

            </Link>

          ))}

        </div>

      )}

    </div>
  );
}