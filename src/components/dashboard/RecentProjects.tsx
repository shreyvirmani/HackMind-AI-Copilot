import {
  Clock3,
  Sparkles,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";


const projects = [
  {
    name: "Carbon Credit Marketplace",
    description:
      "Blockchain-based platform for carbon trading and sustainability.",
    status: "Completed",
    progress: 100,
    agents: "Architecture + Research",
    stack: [
      "React",
      "Node.js",
      "AI",
    ],
  },

  {
    name: "AI Resume Analyzer",
    description:
      "AI-powered resume analysis and ATS optimization platform.",
    status: "Active",
    progress: 75,
    agents: "NLP Agent + Builder Agent",
    stack: [
      "Python",
      "Gemini",
      "Streamlit",
    ],
  },

  {
    name: "RAG PDF Assistant",
    description:
      "Document intelligence assistant using retrieval augmented generation.",
    status: "Deployed",
    progress: 100,
    agents: "Research + AI Agent",
    stack: [
      "LangChain",
      "FAISS",
      "LLM",
    ],
  },
];


export default function RecentProjects() {


  return (

    <section className="space-y-5">


      {/* Header */}

      <div>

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
            text-sm
            text-zinc-500
          "
        >
          Your AI-powered development workspace
        </p>

      </div>




      {/* Project Cards */}

      <div
        className="
          grid
          gap-5
          lg:grid-cols-3
        "
      >

        {projects.map((project)=>{


          return (

            <div
              key={project.name}
              className="
                group
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-6
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-purple-500/30
              "
            >



              {/* Top */}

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
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-gradient-to-br
                    from-purple-500/20
                    to-blue-500/20
                  "
                >

                  <Sparkles
                    size={22}
                    className="
                      text-purple-400
                    "
                  />

                </div>



                <button
                  className="
                    rounded-xl
                    p-2
                    text-zinc-500
                    transition
                    hover:bg-white/10
                    hover:text-white
                  "
                >

                  <ArrowUpRight size={18}/>

                </button>


              </div>





              {/* Title */}

              <h3
                className="
                  mt-5
                  font-semibold
                  text-white
                "
              >
                {project.name}
              </h3>


              <p
                className="
                  mt-2
                  text-sm
                  leading-relaxed
                  text-zinc-500
                "
              >
                {project.description}
              </p>





              {/* Progress */}

              <div
                className="
                  mt-5
                "
              >

                <div
                  className="
                    mb-2
                    flex
                    justify-between
                    text-xs
                  "
                >

                  <span
                    className="
                      text-zinc-400
                    "
                  >
                    Progress
                  </span>


                  <span
                    className="
                      text-white
                    "
                  >
                    {project.progress}%
                  </span>


                </div>



                <div
                  className="
                    h-2
                    overflow-hidden
                    rounded-full
                    bg-white/10
                  "
                >

                  <div
                    style={{
                      width:`${project.progress}%`
                    }}
                    className="
                      h-full
                      rounded-full
                      bg-gradient-to-r
                      from-blue-500
                      to-purple-500
                    "
                  />

                </div>


              </div>






              {/* Agent */}

              <div
                className="
                  mt-5
                  flex
                  items-center
                  gap-2
                  text-xs
                  text-zinc-400
                "
              >

                <Sparkles size={14}/>

                {project.agents}

              </div>






              {/* Stack */}

              <div
                className="
                  mt-4
                  flex
                  flex-wrap
                  gap-2
                "
              >

                {project.stack.map((tech)=>(

                  <span
                    key={tech}
                    className="
                      rounded-lg
                      bg-white/5
                      px-2.5
                      py-1
                      text-xs
                      text-zinc-400
                    "
                  >

                    {tech}

                  </span>

                ))}

              </div>




              {/* Footer */}

              <div
                className="
                  mt-5
                  flex
                  items-center
                  gap-2
                  text-xs
                  text-zinc-500
                "
              >

                <Clock3 size={14}/>

                Updated recently


                <ExternalLink
                  size={14}
                  className="
                    ml-auto
                  "
                />


              </div>


            </div>

          );


        })}


      </div>


    </section>

  );
}