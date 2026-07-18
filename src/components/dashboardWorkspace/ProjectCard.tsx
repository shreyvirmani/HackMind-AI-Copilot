"use client";

import Link from "next/link";
import { ArrowUpRight, Calendar, Trophy, Trash2 } from "lucide-react";

interface Props {
  project: {
    id: number;
    project_title: string;
    overall_score: number;
    status: string;
    created_at: string;
  };
  onDelete: (id: number) => void;
}

export default function ProjectCard({
  project,
  onDelete,
}: Props) {
  const date = new Date(project.created_at);

  return (
    <div
      className="
        rounded-3xl
        border
        border-white/10
        bg-[#0d1117]
        p-6
        transition-all
        duration-300
        hover:border-cyan-500/40
        hover:shadow-[0_0_30px_rgba(34,211,238,0.12)]
      "
    >
      {/* Header */}

      <div className="flex items-start justify-between">

        <div>

          <h3 className="text-xl font-semibold text-white">
            {project.project_title}
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            {project.status}
          </p>

        </div>

        <div className="rounded-xl bg-cyan-500/10 p-3">
          <Trophy
            className="text-cyan-400"
            size={20}
          />
        </div>

      </div>

      {/* Score */}

      <div className="mt-8 flex items-center justify-between">

        <div>

          <p className="text-sm text-zinc-500">
            AI Score
          </p>

          <h2 className="text-3xl font-bold text-cyan-400">
            {project.overall_score}
          </h2>

        </div>

        <div className="flex items-center gap-2 text-zinc-500">

          <Calendar size={15} />

          <span className="text-sm">
            {date.toLocaleDateString()}
          </span>

        </div>

      </div>

      {/* Buttons */}

      <div className="mt-8 flex gap-3">

        <Link
          href={`/projects/${project.id}`}
          className="
            flex-1
            flex
            items-center
            justify-center
            gap-2
            rounded-2xl
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            px-5
            py-3
            font-semibold
            text-white
          "
        >
          Open
          <ArrowUpRight size={18} />
        </Link>

        <button
          onClick={() => {
            onDelete(project.id);
          }}
          className="
            rounded-2xl
            bg-red-500/10
            px-4
            text-red-400
            transition
            hover:bg-red-500/20
          "
        >
          <Trash2 size={18} />
        </button>

      </div>

    </div>
  );
}