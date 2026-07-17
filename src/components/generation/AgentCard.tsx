"use client";

import { CheckCircle2, Loader2, Clock3 } from "lucide-react";

type Status = "waiting" | "running" | "completed";

interface AgentCardProps {
  title: string;
  description: string;
  status: Status;
}

export default function AgentCard({
  title,
  description,
  status,
}: AgentCardProps) {
  const getIcon = () => {
    switch (status) {
      case "completed":
        return (
          <CheckCircle2
            className="text-emerald-400"
            size={24}
          />
        );

      case "running":
        return (
          <Loader2
            className="animate-spin text-cyan-400"
            size={24}
          />
        );

      default:
        return (
          <Clock3
            className="text-zinc-500"
            size={24}
          />
        );
    }
  };

  const getStatus = () => {
    switch (status) {
      case "completed":
        return "Completed";

      case "running":
        return "Generating...";

      default:
        return "Waiting";
    }
  };

  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-[#0d1117]
        p-5
        transition-all
      "
    >
      <div className="flex items-center justify-between">

        <div>

          <h3 className="text-lg font-semibold text-white">
            {title}
          </h3>

          <p className="mt-1 text-sm text-zinc-500">
            {description}
          </p>

        </div>

        {getIcon()}

      </div>

      <div className="mt-5">

        <div className="mb-2 flex justify-between">

          <span className="text-xs text-zinc-400">
            {getStatus()}
          </span>

        </div>

        <div className="h-2 overflow-hidden rounded-full bg-zinc-800">

          <div
            className={`
              h-full rounded-full transition-all duration-700

              ${
                status === "completed"
                  ? "w-full bg-emerald-500"
                  : status === "running"
                  ? "w-2/3 bg-cyan-500 animate-pulse"
                  : "w-0"
              }
            `}
          />

        </div>

      </div>
    </div>
  );
}