"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import Hero from "@/components/dashboard/Hero";
import PromptComposer from "@/components/dashboard/PromptComposer";
import QuickTemplates from "@/components/dashboard/QuickTemplates";
import RecentProjects from "@/components/dashboardWorkspace/RecentProjects";

import { useAuth } from "@/providers/AuthProvider";


export default function DashboardPage() {

  const { user, loading } = useAuth();

  const router = useRouter();

  const [templatePrompt, setTemplatePrompt] = useState("");




  useEffect(() => {

    if (!loading && !user) {
      router.replace("/login");
    }

  }, [
    loading,
    user,
    router
  ]);






  if (loading) {

    return (

      <div
        className="
          flex
          min-h-[70vh]
          items-center
          justify-center
        "
      >

        <div
          className="
            flex
            flex-col
            items-center
            gap-4
          "
        >

          <div
            className="
              h-10
              w-10
              animate-spin
              rounded-full
              border-4
              border-white/10
              border-t-cyan-400
            "
          />


          <p
            className="
              text-sm
              text-zinc-400
            "
          >
            Loading HackMind workspace...
          </p>


        </div>

      </div>

    );

  }






  if (!user) return null;






  const userName =
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email?.split("@")[0] ||
    "Builder";






  return (

    <div
      className="
        relative
        space-y-10
        overflow-hidden
      "
    >





      {/* Background Glow */}

      <div
        className="
          pointer-events-none
          absolute
          -top-48
          left-1/2
          h-[500px]
          w-[500px]
          -translate-x-1/2
          rounded-full
          bg-cyan-500/10
          blur-[120px]
        "
      />






      {/* Welcome */}

      <div>

        <p
          className="
            text-sm
            text-cyan-400
          "
        >
          Welcome back, {userName} 👋
        </p>


        <h2
          className="
            mt-2
            text-2xl
            font-semibold
            text-white
          "
        >
          Ready to build your next project?
        </h2>


        <p
          className="
            mt-2
            max-w-2xl
            text-sm
            text-zinc-400
          "
        >
          Turn your ideas into complete projects with
          AI-powered planning, research and execution.
        </p>


      </div>









      {/* Hero */}

      <section>

        <Hero />

      </section>









      {/* AI Project Builder */}

      <section
        className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-6
          backdrop-blur-xl
        "
      >


        <div
          className="
            pointer-events-none
            absolute
            -top-24
            left-1/3
            h-48
            w-48
            rounded-full
            bg-cyan-400/10
            blur-3xl
          "
        />



        <div
          className="
            relative
            mb-6
          "
        >



          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-400/10
              px-3
              py-1
              text-xs
              font-medium
              text-cyan-300
              shadow-[0_0_20px_rgba(34,211,238,0.15)]
            "
          >

            ✨ AI Project Builder

          </div>





          <h2
            className="
              mt-4
              bg-gradient-to-r
              from-cyan-400
              via-blue-400
              to-purple-400
              bg-clip-text
              text-2xl
              font-bold
              text-transparent
            "
          >

            Build your next project with AI

          </h2>





          <p
            className="
              mt-2
              max-w-2xl
              text-sm
              text-zinc-400
            "
          >

            Describe your idea and HackMind Copilot will
            generate research, architecture, evaluation
            and execution roadmap.

          </p>


        </div>





        <PromptComposer
          templatePrompt={templatePrompt}
        />



      </section>









      {/* Quick Templates */}

      <section
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-6
          backdrop-blur-xl
        "
      >

        <QuickTemplates
          onSelectTemplate={setTemplatePrompt}
        />


      </section>









      {/* Recent Projects */}

      <section
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-6
          backdrop-blur-xl
        "
      >


        <div
          className="
            mb-6
          "
        >

          <h2
            className="
              text-xl
              font-semibold
              text-white
            "
          >
            Recent Projects
          </h2>


          <p
            className="
              mt-1
              text-sm
              text-zinc-400
            "
          >
            Continue building and improving your AI-powered ideas.
          </p>


        </div>





        <RecentProjects />


      </section>



    </div>

  );

}