"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Lock } from "lucide-react";

import { authFetch } from "@/lib/authFetch";
import { useApiErrorHandler } from "@/hooks/useApiErrorHandler";
import { useSubscription } from "@/hooks/useSubscription";

import Header from "@/components/dashboardWorkspace/Header";
import WorkspaceNav from "@/components/dashboardWorkspace/WorkspaceNav";
import Overview from "@/components/dashboardWorkspace/Overview";
import Judge from "@/components/dashboardWorkspace/Judge";
import Timeline from "@/components/dashboardWorkspace/Timeline";
import Research from "@/components/dashboardWorkspace/Research";
import PitchDeck from "@/components/dashboardWorkspace/PitchDeck";
import Architecture from "@/components/dashboardWorkspace/Architecture";
import FloatingChat from "@/components/ai-chat/FloatingChat";
import BackButton from "@/components/layout/BackButton";
import UpgradeModal from "@/components/billing/UpgradeModal";

export default function ProjectPage() {
  const params = useParams();
  const { handleApiError } = useApiErrorHandler();
  const { subscription } = useSubscription();

  const projectId = Array.isArray(params.id) ? params.id[0] : params.id;

  const [project, setProject] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [pdfLoading, setPdfLoading] = useState(false);
  const [promptLoading, setPromptLoading] = useState(false);
  const [bootstrapPrompt, setBootstrapPrompt] = useState("");
  const [upgradeModal, setUpgradeModal] = useState<
    null | "pdf" | "prompt"
  >(null);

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

  async function downloadReport() {
    if (!projectId) return;

    // Client-side check just avoids the round-trip for a user we
    // already know is locked out -- the backend enforces this
    // independently on /projects/{id}/pdf regardless.
    if (subscription && !subscription.can_export_pdf) {
      setUpgradeModal("pdf");
      return;
    }

    try {
      setPdfLoading(true);

      const response = await authFetch(`/projects/${projectId}/pdf`);

      if (!response.ok) {
        if (response.status === 402) {
          setUpgradeModal("pdf");
          return;
        }

        let message = "Failed to generate PDF report";
        try {
          const data = await response.json();
          const detail = data.detail ?? data.message;
          if (typeof detail === "string") {
            message = detail;
          } else if (detail) {
            message = JSON.stringify(detail);
          }
        } catch {
          message = response.statusText || message;
        }
        throw new Error(message);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${project.project_title || "HackMind_Report"}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      handleApiError(err, "Failed to generate report");
    } finally {
      setPdfLoading(false);
    }
  }

  async function generateBootstrapPrompt() {
    if (!projectId) return;

    if (subscription && !subscription.can_generate_llm_prompt) {
      setUpgradeModal("prompt");
      return;
    }

    try {
      setPromptLoading(true);
      const response = await authFetch(`/projects/${projectId}/bootstrap-prompt`);

      if (response.status === 402) {
        setUpgradeModal("prompt");
        return;
      }

      if (!response.ok) throw new Error("Failed to generate starter prompt");
      setBootstrapPrompt(await response.text());
    } catch (err) {
      handleApiError(err, "Failed to generate starter prompt");
    } finally {
      setPromptLoading(false);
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
        <BackButton fallback="/dashboard" />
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
              <span className="relative z-10 flex items-center justify-center gap-2">
                {subscription && !subscription.can_export_pdf && (
                  <Lock size={14} />
                )}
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

        <section id="architecture">
          <Architecture architecture={project.architecture ?? {}} />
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

        <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div><h2 className="text-xl font-semibold text-white">Starter Prompt</h2><p className="mt-1 text-sm text-zinc-400">Generate a complete implementation prompt from this project.</p></div>
            <button type="button" onClick={generateBootstrapPrompt} disabled={promptLoading} className="flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2 font-medium text-black disabled:opacity-60">{subscription && !subscription.can_generate_llm_prompt && <Lock size={14} />}{promptLoading ? "Generating..." : "Generate Starter Prompt"}</button>
          </div>
          {bootstrapPrompt && <div className="mt-5 space-y-3"><textarea readOnly value={bootstrapPrompt} rows={14} className="w-full resize-y rounded-xl border border-white/10 bg-black/30 p-4 text-sm text-zinc-200" /><button type="button" onClick={() => navigator.clipboard.writeText(bootstrapPrompt)} className="rounded-xl border border-white/10 px-4 py-2 text-sm text-white hover:bg-white/10">Copy</button></div>}
        </section>
      </div>

      <FloatingChat
        projectId={Number(projectId)}

        onProjectUpdate={loadProject}
      />

      <UpgradeModal
        open={upgradeModal !== null}
        onClose={() => setUpgradeModal(null)}
        featureName={
          upgradeModal === "pdf" ? "PDF Export" : "LLM Prompt Generator"
        }
        requiredPlan="pro"
      />
    </main>
  );
}
