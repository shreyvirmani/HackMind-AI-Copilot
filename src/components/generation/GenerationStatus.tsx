"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  ClipboardList,
  Search,
  Boxes,
  Gavel,
  Presentation,
  Check,
  Loader2,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";

import { useWorkflowSocket } from "@/hooks/useWorkflowSocket";

type StepState = "pending" | "active" | "complete" | "error";

function normalize(status: unknown): StepState {
  const s = String(status ?? "").toLowerCase();
  if (/error|fail/.test(s)) return "error";
  if (/complete|done|success|finished/.test(s)) return "complete";
  if (/run|progress|active|working|start/.test(s)) return "active";
  return "pending";
}

type Step = {
  key: string;
  title: string;
  description: string;
  icon: LucideIcon;
  status: StepState;
};

function PipelineStep({ step, isLast }: { step: Step; isLast: boolean }) {
  const { title, description, icon: Icon, status } = step;

  const ring =
    status === "complete"
      ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
      : status === "active"
      ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
      : status === "error"
      ? "border-red-400/40 bg-red-400/10 text-red-300"
      : "border-white/10 bg-white/5 text-zinc-500";

  const lineFill = status === "complete" ? "bg-emerald-400/50" : "bg-white/10";

  const pill =
    status === "complete"
      ? "bg-emerald-400/10 text-emerald-300"
      : status === "active"
      ? "bg-cyan-400/10 text-cyan-300"
      : status === "error"
      ? "bg-red-400/10 text-red-300"
      : "bg-white/5 text-zinc-500";

  const pillLabel =
    status === "complete" ? "Complete" : status === "active" ? "In progress" : status === "error" ? "Failed" : "Queued";

  return (
    <div className="relative flex gap-5">
      <div className="flex flex-col items-center">
        <div
          className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${ring} transition-colors duration-500`}
        >
          {status === "active" && (
            <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400/20" />
          )}
          {status === "complete" ? (
            <Check size={18} />
          ) : status === "active" ? (
            <Loader2 size={18} className="animate-spin" />
          ) : status === "error" ? (
            <AlertTriangle size={18} />
          ) : (
            <Icon size={18} />
          )}
        </div>
        {!isLast && (
          <div className="my-1 w-px flex-1 overflow-hidden rounded-full bg-white/10" style={{ minHeight: 40 }}>
            <div
              className={`w-full transition-all duration-700 ${lineFill}`}
              style={{ height: status === "complete" ? "100%" : "0%" }}
            />
          </div>
        )}
      </div>

      <div className={`flex-1 pb-9 ${isLast ? "pb-0" : ""}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h3 className="text-base font-semibold text-white">{title}</h3>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${pill}`}>{pillLabel}</span>
        </div>
        <p className="mt-1 text-sm text-zinc-400">{description}</p>
      </div>
    </div>
  );
}

export default function GenerationStatus() {
  const router = useRouter();

  const {
    planner,
    research,
    architecture,
    judge,
    pitch,
    finished,
    failed,
    projectId,
    error,
  } = useWorkflowSocket();

  useEffect(() => {
    if (finished && projectId) {
      sessionStorage.setItem("hackmind-project-id", projectId);
      router.replace(`/projects/${projectId}`);
    }
  }, [finished, projectId, router]);

  const steps: Step[] = [
    { key: "planner", title: "Planner agent", description: "Creating roadmap and architecture", icon: ClipboardList, status: normalize(planner) },
    { key: "research", title: "Research agent", description: "Finding competitors, APIs and insights", icon: Search, status: normalize(research) },
    { key: "architecture", title: "Architecture agent", description: "Designing production-ready system architecture", icon: Boxes, status: normalize(architecture) },
    { key: "judge", title: "Judge agent", description: "Evaluating idea quality", icon: Gavel, status: normalize(judge) },
    { key: "pitch", title: "Pitch deck agent", description: "Preparing investor presentation", icon: Presentation, status: normalize(pitch) },
  ];

  const completeCount = steps.filter((s) => s.status === "complete").length;
  const progressPct = Math.round(
    (steps.reduce((sum, s) => sum + (s.status === "complete" ? 1 : s.status === "active" ? 0.5 : 0), 0) / steps.length) * 100,
  );

  if (failed) {
    return (
      <section className="mx-auto max-w-4xl rounded-3xl border border-red-500/20 bg-[#0d1117] p-10">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-red-400/30 bg-red-400/10 text-red-300">
            <AlertTriangle size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Workflow failed</h1>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {error || "Something went wrong while your agents were working. You can try again."}
            </p>
            <button
              onClick={() => router.push("/")}
              className="mt-6 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Start over
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-[#0d1117] p-10">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-white">Building your startup</h1>
        <p className="mt-3 text-zinc-400">HackMind AI agents are collaborating in real time.</p>

        <div className="mx-auto mt-7 max-w-sm">
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span>{completeCount} of {steps.length} agents complete</span>
            <span>{progressPct}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
        {steps.map((step, i) => (
          <PipelineStep key={step.key} step={step} isLast={i === steps.length - 1} />
        ))}
      </div>
    </section>
  );
}