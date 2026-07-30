"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { authFetch } from "@/lib/authFetch";
import { downloadReport as downloadReportPdf } from "@/services/report";
import { useApiErrorHandler } from "@/hooks/useApiErrorHandler";

import Header from "@/components/dashboardWorkspace/Header";
import WorkspaceNav from "@/components/dashboardWorkspace/WorkspaceNav";
import Overview from "@/components/dashboardWorkspace/Overview";
import Judge from "@/components/dashboardWorkspace/Judge";
import Timeline from "@/components/dashboardWorkspace/Timeline";
import Research from "@/components/dashboardWorkspace/Research";
import PitchDeck from "@/components/dashboardWorkspace/PitchDeck";
import FloatingChat from "@/components/ai-chat/FloatingChat";

export default function ProjectPage() {
  const params = useParams();

  const projectId = Array.isArray(params.id) ? params.id[0] : params.id;

  const [project, setProject] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [pdfLoading, setPdfLoading] = useState(false);

  async function loadProject() {
    if (!projectId) return;

    try {
      setLoading(true);

      const response = await authFetch(`/projects/${projectId}`);

      if (!response.ok) {
        throw new Error("Failed to load project");
      }

      const data = await response.json();

      console.log("Updated Project:", data);

      setProject(data);
    } catch (err: any) {
      console.error(err);

      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const { handleApiError } = useApiErrorHandler();

  async function downloadReport() {
    if (!projectId) return;

    try {
      setPdfLoading(true);

      await downloadReportPdf(Number(projectId), project?.project_title);
    } catch (err: any) {
      handleApiError(err, "Failed to generate report");
    } finally {
      setPdfLoading(false);
    }
  }

  useEffect(() => {
    loadProject();
  }, [projectId]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#07090f]">
        <h1 className="text-2xl font-semibold text-white">
          Loading Project...
        </h1>
      </main>
    );
  }

  if (error || !project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#07090f]">
        <div className="rounded-3xl border border-red-500/30 bg-[#0d1117] p-8">
          <h2 className="text-3xl font-bold text-red-400">
            Failed to Load Project
          </h2>

          <p className="mt-3 text-zinc-400">{error || "Project not found"}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#07090f] px-6 py-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="space-y-6">
          <Header
            title={
              project.project_title ??
              project.roadmap?.project_title ??
              "HackMind AI Project"
            }

            score={project.overall_score ?? project.judge?.overall_score ?? 0}
          />

          <div className="flex justify-center">
            <button
              onClick={downloadReport}

              disabled={pdfLoading}

              className="
        group
        relative
        overflow-hidden
        rounded-full
        border
        border-blue-400/50
        bg-gradient-to-r
        from-blue-600
        via-indigo-600
        to-cyan-500
        px-10
        py-4
        font-semibold
        text-white
        shadow-[0_0_25px_rgba(37,99,235,0.45)]
        transition-all
        duration-300
        hover:scale-105
        hover:shadow-[0_0_45px_rgba(37,99,235,0.8)]
        disabled:cursor-not-allowed
        disabled:opacity-50
      "
            >
              <span className="relative z-10">
                {pdfLoading
                  ? "Generating Report..."
                  : "Export Startup Intelligence Report"}
              </span>

              <span
                className="
          absolute
          inset-0
          translate-x-[-100%]
          bg-gradient-to-r
          from-transparent
          via-white/30
          to-transparent
          transition-transform
          duration-700
          group-hover:translate-x-[100%]
        "
              />
            </button>
          </div>
        </div>

        <WorkspaceNav />

        {/* Overview */}

        <section id="overview">
          <Overview roadmap={project.roadmap ?? {}} />
        </section>

        {/* Research */}

        <section id="research">
          <Research research={project.research ?? {}} />
        </section>

        {/* Timeline */}

        <section id="timeline">
          <Timeline timeline={project.roadmap?.development_timeline ?? []} />
        </section>

        {/* Judge */}

        <section id="judge">
          <Judge judge={project.judge ?? {}} />
        </section>

        {/* Pitch Deck */}

        <section id="pitch">
          <PitchDeck pitch={project.pitch_deck ?? {}} />
        </section>
      </div>

      <FloatingChat
        projectId={Number(projectId)}

        onProjectUpdate={loadProject}
      />
    </main>
  );
}
