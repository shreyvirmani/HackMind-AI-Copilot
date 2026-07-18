"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import AgentCard from "./AgentCard";

type Status = "waiting" | "running" | "completed";

export default function GenerationStatus() {

  const router = useRouter();

  const [workflow, setWorkflow] = useState<any>(null);

  const [planner, setPlanner] =
    useState<Status>("running");

  const [research, setResearch] =
    useState<Status>("waiting");

  const [judge, setJudge] =
    useState<Status>("waiting");

  const [pitch, setPitch] =
    useState<Status>("waiting");


  useEffect(() => {

    // Load generated workflow result
    const storedWorkflow =
      sessionStorage.getItem(
        "hackmind-workflow"
      );


    if (storedWorkflow) {
      setWorkflow(
        JSON.parse(storedWorkflow)
      );
    }



    const timers = [

      setTimeout(() => {

        setPlanner("completed");
        setResearch("running");

      }, 2500),



      setTimeout(() => {

        setResearch("completed");
        setJudge("running");

      }, 5000),



      setTimeout(() => {

        setJudge("completed");
        setPitch("running");

      }, 7500),



      setTimeout(() => {

        setPitch("completed");


        setTimeout(() => {

          if (workflow?.project_id) {
            router.push(`/projects/${workflow.project_id}`);
          } else {
            router.push("/dashboard");
          }

        },1500);


      },10000)

    ];



    return () =>
      timers.forEach(clearTimeout);


  }, [router]);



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
          Our AI agents are collaborating to generate your complete project workspace.
        </p>



        {
          workflow && (

            <p
              className="
              mt-3
              text-cyan-400
              text-sm
              "
            >
              AI workflow completed. Preparing your workspace...
            </p>

          )
        }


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