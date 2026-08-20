"use client";

import { useEffect, useRef, useState } from "react";

import { authFetch } from "@/lib/authFetch";

export type AgentStatus = "waiting" | "running" | "completed";

interface WorkflowState {
  planner: AgentStatus;
  research: AgentStatus;
  architecture: AgentStatus;
  judge: AgentStatus;
  pitch: AgentStatus;

  finished: boolean;
  failed: boolean;

  projectId?: string;
  error?: string;
}

const DEFAULT_STATE: WorkflowState = {
  planner: "waiting",
  research: "waiting",
  architecture: "waiting",
  judge: "waiting",
  pitch: "waiting",

  finished: false,
  failed: false,
};

/**
 * Drives AI-generation progress by repeatedly calling
 * POST /workflow/{id}/advance -- each call runs exactly one stage
 * (planner, research, architecture, judge, or pitch) and returns the
 * updated state, so the UI updates stage-by-stage exactly as it did
 * with the old WebSocket push.
 *
 * This replaces a WebSocket connection to /ws/workflow/{id}. That
 * relied on the backend keeping the entire multi-minute pipeline
 * running in memory in a single background task, which only works
 * on a long-lived server (Railway) -- Vercel's serverless functions
 * don't support persistent WebSocket connections or guarantee a
 * background task keeps running after the response is sent. Each
 * /advance call here is short (one LLM stage), safely inside any
 * platform's function duration limit, and the backend persists
 * every stage's result to the database immediately, so nothing is
 * lost even between separate calls.
 *
 * Public contract (exported name + returned shape) is unchanged, so
 * GenerationStatus.tsx needs no changes at all.
 */
export function useWorkflowSocket() {
  const [state, setState] = useState<WorkflowState>(DEFAULT_STATE);

  const cancelledRef = useRef(false);

  useEffect(() => {
    const workflowId = sessionStorage.getItem("hackmind-workflow-id");

    if (!workflowId) {
      return;
    }

    cancelledRef.current = false;

    async function advanceLoop() {
      while (!cancelledRef.current) {
        let response: Response;

        try {
          response = await authFetch(`/workflow/${workflowId}/advance`, {
            method: "POST",
          });
        } catch {
          // Network hiccup -- brief pause, then retry rather than
          // failing the whole generation over one dropped request.
          await sleep(2000);
          continue;
        }

        if (response.status === 404) {
          setState((prev) => ({
            ...prev,
            failed: true,
            error: "This workflow could not be found.",
          }));
          return;
        }

        if (!response.ok) {
          await sleep(2000);
          continue;
        }

        const data = await response.json();

        if (cancelledRef.current) return;

        setState((prev) => ({
          ...prev,
          planner: toStatus(data.planner),
          research: toStatus(data.research),
          architecture: toStatus(data.architecture),
          judge: toStatus(data.judge),
          pitch: toStatus(data.pitch),
        }));

        if (data.error) {
          setState((prev) => ({
            ...prev,
            failed: true,
            error: data.error,
          }));
          return;
        }

        if (data.finished) {
          setState((prev) => ({
            ...prev,
            finished: true,
            projectId: data.project_id,
          }));
          return;
        }

        // Small pause between stages -- keeps the UI's "running"
        // pulse visible for a moment rather than flashing through
        // instantly, and avoids hammering the API back-to-back.
        await sleep(600);
      }
    }

    advanceLoop();

    return () => {
      cancelledRef.current = true;
    };
  }, []);

  return state;
}

function toStatus(value: string): AgentStatus {
  if (value === "completed") return "completed";
  if (value === "running") return "running";
  return "waiting";
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
