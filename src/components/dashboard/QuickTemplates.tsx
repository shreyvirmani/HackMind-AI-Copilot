"use client";

import {
  Rocket,
  Lightbulb,
  Code2,
  Database,
  FileText,
  ShieldCheck,
} from "lucide-react";


interface QuickTemplatesProps {
  onSelectTemplate: (prompt: string) => void;
}



const templates = [

  {
    title: "AI Startup",
    description:
      "Generate a complete AI startup concept with market research, roadmap and pitch strategy.",
    icon: Rocket,
    tag: "Startup",
    prompt:
      "Build an AI startup that solves a real-world problem with a scalable business model, technical roadmap and market strategy.",
  },


  {
    title: "Hackathon Winner",
    description:
      "Create a competitive hackathon idea with innovation, feasibility and impact analysis.",
    icon: Lightbulb,
    tag: "Hackathon",
    prompt:
      "Generate a winning hackathon project idea with innovation, implementation roadmap, technical architecture and impact analysis.",
  },


  {
    title: "AI SaaS",
    description:
      "Design a scalable AI SaaS product with architecture, features and deployment planning.",
    icon: Code2,
    tag: "SaaS",
    prompt:
      "Build an AI SaaS application including authentication, dashboard, scalable backend architecture and AI features.",
  },


  {
    title: "Mobile App",
    description:
      "Create an AI-powered mobile application with technical architecture and API planning.",
    icon: Database,
    tag: "Mobile",
    prompt:
      "Create an AI-powered mobile application with frontend, backend architecture, APIs and deployment strategy.",
  },


  {
    title: "Marketplace",
    description:
      "Build an AI-enhanced marketplace with intelligent features and scalable workflows.",
    icon: ShieldCheck,
    tag: "Marketplace",
    prompt:
      "Build an AI marketplace platform connecting buyers and sellers with intelligent recommendations.",
  },


  {
    title: "Custom Idea",
    description:
      "Start with your own idea and let HackMind Copilot transform it into a complete project plan.",
    icon: FileText,
    tag: "Custom",
    prompt:
      "",
  },

];





export default function QuickTemplates({
  onSelectTemplate,
}: QuickTemplatesProps) {



  function handleTemplateClick(
    template: (typeof templates)[number]
  ) {

    onSelectTemplate(template.prompt);


    setTimeout(() => {

      const composer =
        document.getElementById(
          "prompt-composer"
        );


      if (composer) {

        composer.scrollIntoView({

          behavior: "smooth",

          block: "start",

        });

      }


    }, 100);

  }





  return (

    <section className="space-y-5">


      {/* Header */}

      <div
        className="
          flex
          items-center
          justify-between
        "
      >

        <div>

          <h2
            className="
              text-xl
              font-semibold
              text-white
            "
          >

            Start Faster

          </h2>


          <p
            className="
              text-sm
              text-zinc-500
            "
          >

            Choose a project direction and let HackMind Copilot
            generate the roadmap, research, architecture and execution plan.

          </p>


        </div>


      </div>







      {/* Cards */}

      <div
        className="
          grid
          gap-5
          sm:grid-cols-2
          xl:grid-cols-3
        "
      >

        {
          templates.map((template)=>{

            const Icon = template.icon;


            return (

              <button

                key={template.title}

                onClick={() =>
                  handleTemplateClick(template)
                }

                className="
                  group
                  text-left
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  p-5
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-blue-500/40
                  hover:bg-white/[0.06]
                  hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]
                "

              >


                <div
                  className="
                    flex
                    items-start
                    justify-between
                  "
                >

                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-blue-500/20
                      to-purple-500/20
                      transition-transform
                      group-hover:scale-110
                    "
                  >

                    <Icon
                      size={24}
                      className="text-blue-400"
                    />

                  </div>




                  <span
                    className="
                      rounded-full
                      bg-white/5
                      px-3
                      py-1
                      text-xs
                      text-zinc-400
                    "
                  >

                    {template.tag}

                  </span>


                </div>





                <h3
                  className="
                    mt-5
                    font-semibold
                    text-white
                    transition
                    group-hover:text-blue-400
                  "
                >

                  {template.title}

                </h3>





                <p
                  className="
                    mt-2
                    text-sm
                    leading-relaxed
                    text-zinc-500
                  "
                >

                  {template.description}

                </p>






                <div
                  className="
                    mt-5
                    flex
                    items-center
                    text-sm
                    font-medium
                    text-blue-400
                    opacity-0
                    transition-all
                    duration-300
                    group-hover:translate-x-1
                    group-hover:opacity-100
                  "
                >

                  Use Template →

                </div>



              </button>

            );

          })

        }


      </div>


    </section>

  );

}