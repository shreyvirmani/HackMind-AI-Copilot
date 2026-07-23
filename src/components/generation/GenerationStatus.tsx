"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import AgentCard from "./AgentCard";
import { useWorkflowSocket } from "@/hooks/useWorkflowSocket";

export default function GenerationStatus() {

  const router = useRouter();

  const {
    planner,
    research,
    judge,
    pitch,
    finished,
    failed,
    projectId,
    error,
  } = useWorkflowSocket();

  useEffect(() => {

    if (finished && projectId) {

      sessionStorage.setItem(
        "hackmind-project-id",
        projectId
      );

      router.replace(
        `/projects/${projectId}`
      );

    }

  }, [
    finished,
    projectId,
    router,
  ]);

  if (failed) {

    return (
      <section
        className="
        mx-auto
        max-w-4xl
        rounded-3xl
        border
        border-red-500/20
        bg-[#0d1117]
        p-10
        "
      >

        <h1 className="text-3xl font-bold text-red-400">
          Workflow Failed
        </h1>

        <p className="mt-4 text-zinc-400">
          {error}
        </p>

      </section>
    );

  }

  return (

    <section
      className="
      mx-auto
      max-w-5xl
      rounded-3xl
      border
      border-white/10
      bg-[#0d1117]
      p-10
      "
    >

      <div className="mb-10 text-center">

        <h1
          className="
          text-4xl
          font-bold
          text-white
          "
        >
          🚀 Building Your Startup
        </h1>

        <p
          className="
          mt-3
          text-zinc-400
          "
        >
          HackMind AI agents are collaborating in real time.
        </p>

      </div>

      <div
        className="
        grid
        gap-6
        md:grid-cols-2
        "
      >

        <AgentCard
          title="Planner Agent"
          description="Creating roadmap and architecture"
          status={planner}
        />

        <AgentCard
          title="Research Agent"
          description="Finding competitors, APIs and insights"
          status={research}
        />

        <AgentCard
          title="Judge Agent"
          description="Evaluating idea quality"
          status={judge}
        />

        <AgentCard
          title="Pitch Deck Agent"
          description="Preparing investor presentation"
          status={pitch}
        />

      </div>

    </section>

  );

}