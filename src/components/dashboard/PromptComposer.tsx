"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Sparkles,
  ArrowUp,
  Loader2,
} from "lucide-react";

import { buildProject } from "@/services/workflow";
import { toast } from "sonner";
import { useAuth } from "@/providers/AuthProvider";

interface PromptComposerProps {
  templatePrompt: string;
}

export default function PromptComposer({
  templatePrompt,
}: PromptComposerProps) {
  const router = useRouter();
  const { user } = useAuth();

  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);

  // Auto-fill when a template is selected
  useEffect(() => {
    if (templatePrompt) {
      setIdea(templatePrompt);
    }
  }, [templatePrompt]);

  async function handleBuildProject() {
    if (!idea.trim()) {
      toast.error("Please enter a project idea.");
      return;
    }

    try {
      setLoading(true);

      if (!user) {
        toast.error("Please login first.");
        return;
      }

      const result = await buildProject(
        idea,
        user.id
      );

      console.log("Workflow Result:", result);

      sessionStorage.setItem(
        "hackmind-workflow",
        JSON.stringify(result)
      );

      sessionStorage.setItem(
        "hackmind-idea",
        idea
      );

      sessionStorage.setItem(
        "hackmind-project-id",
        String(result.project_id)
      );

      toast.success(
        "Project generated successfully!"
      );

      router.push("/generation");
    } catch (error) {
      console.error(
        "Project generation failed:",
        error
      );

      toast.error(
        "Failed to generate project."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="prompt-composer"
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        backdrop-blur-xl
        p-8
      "
    >
      <div className="mb-6 flex items-center gap-3">

        <div
          className="
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-2xl
            bg-gradient-to-br
            from-cyan-400
            to-blue-600
          "
        >
          <Sparkles
            className="text-white"
            size={22}
          />
        </div>

        <div>

          <h2 className="text-xl font-semibold text-white">
            Build Your Next Project
          </h2>

          <p className="text-sm text-zinc-500">
            Describe your startup,
            hackathon or AI idea.
          </p>

        </div>

      </div>

      <textarea
        value={idea}
        onChange={(e) =>
          setIdea(e.target.value)
        }
        rows={6}
        placeholder="Example: Build an AI platform that helps students find hackathon teammates..."
        className="
          w-full
          resize-none
          rounded-2xl
          border
          border-white/10
          bg-black/30
          p-5
          text-white
          placeholder:text-zinc-600
          outline-none
          transition
          focus:border-cyan-500/40
          focus:ring-2
          focus:ring-cyan-500/20
        "
      />

      <div className="mt-6 flex justify-end">

        <button
          onClick={handleBuildProject}
          disabled={loading}
          className="
            flex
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
            transition-all
            hover:scale-105
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >
          {loading ? (
            <>
              <Loader2
                className="animate-spin"
                size={18}
              />
              Building...
            </>
          ) : (
            <>
              🚀 Build My Project
              <ArrowUp size={18} />
            </>
          )}
        </button>

      </div>
    </section>
  );
}