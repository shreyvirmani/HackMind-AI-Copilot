"use client";

import { useEffect, useRef, useState } from "react";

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

export function useWorkflowSocket() {
  const [state, setState] = useState<WorkflowState>(DEFAULT_STATE);

  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const workflowId = sessionStorage.getItem("hackmind-workflow-id");

    if (!workflowId) {
      return;
    }

    const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

    const wsUrl = API_URL.replace(/^http/, "ws") + `/ws/workflow/${workflowId}`;

    const socket = new WebSocket(wsUrl);

    socketRef.current = socket;

    let pingInterval: NodeJS.Timeout;

    socket.onopen = () => {
      pingInterval = setInterval(() => {
        if (socket.readyState === WebSocket.OPEN) {
          socket.send("ping");
        }
      }, 10000);
    };

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);

      switch (message.type) {
        case "planner_started":
          setState((prev) => ({
            ...prev,
            planner: "running",
          }));

          break;

        case "planner_completed":
          setState((prev) => ({
            ...prev,
            planner: "completed",
          }));

          break;

        case "research_started":
          setState((prev) => ({
            ...prev,
            research: "running",
          }));

          break;

        case "research_completed":
          setState((prev) => ({
            ...prev,
            research: "completed",
          }));

          break;

        case "architecture_started":
          setState((prev) => ({
            ...prev,
            architecture: "running",
          }));

          break;

        case "architecture_completed":
          setState((prev) => ({
            ...prev,
            architecture: "completed",
          }));

          break;

        case "judge_started":
          setState((prev) => ({
            ...prev,
            judge: "running",
          }));

          break;

        case "judge_completed":
          setState((prev) => ({
            ...prev,
            judge: "completed",
          }));

          break;

        case "pitch_started":
          setState((prev) => ({
            ...prev,
            pitch: "running",
          }));

          break;

        case "pitch_completed":
          setState((prev) => ({
            ...prev,
            pitch: "completed",
          }));

          break;

        case "workflow_completed":
          setState((prev) => ({
            ...prev,
            finished: true,
            projectId: message.project_id,
          }));

          break;

        case "workflow_failed":
          setState((prev) => ({
            ...prev,
            failed: true,
            error: message.error,
          }));

          break;

        default:
          break;
      }
    };

    socket.onerror = () => {
      // Silent fail.
      // Connection issues are handled by socket close.
    };

    socket.onclose = () => {
      if (pingInterval) {
        clearInterval(pingInterval);
      }
    };

    return () => {
      if (pingInterval) {
        clearInterval(pingInterval);
      }

      socket.close();
    };
  }, []);

  return state;
}
