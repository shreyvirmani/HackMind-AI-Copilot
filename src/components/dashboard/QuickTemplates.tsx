import {
  Rocket,
  Lightbulb,
  Code2,
  Database,
  FileText,
  ShieldCheck,
} from "lucide-react";


const templates = [
  {
    title: "Hackathon Idea Generator",
    description:
      "Generate unique problem statements and winning ideas.",
    icon: Lightbulb,
    tag: "Ideas",
  },

  {
    title: "Full Stack AI App",
    description:
      "Create architecture, tech stack and development roadmap.",
    icon: Code2,
    tag: "Build",
  },

  {
    title: "AI Research Assistant",
    description:
      "Analyze papers, competitors and market trends.",
    icon: Database,
    tag: "Research",
  },

  {
    title: "Project Documentation",
    description:
      "Generate README, reports and presentations.",
    icon: FileText,
    tag: "Docs",
  },

  {
    title: "Startup Validation",
    description:
      "Analyze feasibility, users and business potential.",
    icon: ShieldCheck,
    tag: "Startup",
  },

  {
    title: "Launch Strategy",
    description:
      "Create deployment and product launch plans.",
    icon: Rocket,
    tag: "Launch",
  },
];


export default function QuickTemplates() {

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
            Quick Start Templates
          </h2>


          <p
            className="
              text-sm
              text-zinc-500
            "
          >
            Start building with AI workflows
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

        {templates.map((template)=>{

          const Icon=template.icon;


          return (

            <button
              key={template.title}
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
                hover:border-blue-500/30
                hover:bg-white/[0.06]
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
                  "
                >

                  <Icon
                    size={24}
                    className="
                      text-blue-400
                    "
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


            </button>

          );

        })}

      </div>


    </section>

  );
}