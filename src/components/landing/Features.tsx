import {
  BrainCircuit,
  Search,
  Scale,
  Presentation,
  MessageSquare,
  BarChart3,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Planner",
    description:
      "Transforms your raw idea into a structured roadmap with milestones, architecture and recommended technologies.",
  },
  {
    icon: Search,
    title: "Research Agent",
    description:
      "Performs market analysis, competitor research and identifies trends relevant to your project.",
  },
  {
    icon: Scale,
    title: "AI Judge",
    description:
      "Evaluates feasibility, innovation, scalability and provides actionable improvements.",
  },
  {
    icon: Presentation,
    title: "Pitch Generator",
    description:
      "Creates investor-ready pitch decks with problem statements, solution, business model and roadmap.",
  },
  {
    icon: MessageSquare,
    title: "AI Copilot Chat",
    description:
      "Continue improving your project after generation with contextual AI conversations.",
  },
  {
    icon: BarChart3,
    title: "Project Analytics",
    description:
      "Track project quality, AI scores and overall progress from one unified dashboard.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-6 py-32"
    >
      <div className="text-center">

        <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
          Features
        </p>

        <h2 className="mt-5 text-5xl font-black text-white">
          Everything You Need
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          HackMind AI combines multiple specialized AI agents into one
          seamless workflow that helps you build better hackathon,
          startup and AI projects.
        </p>

      </div>

      <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {features.map((feature) => {

          const Icon = feature.icon;

          return (

            <div
              key={feature.title}
              className="
                group
                rounded-3xl
                border
                border-white/10
                bg-white/[0.03]
                p-8
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-cyan-400/40
                hover:bg-white/[0.05]
              "
            >

              <div className="
                  mb-6
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                  from-cyan-500
                  to-blue-600
                  transition
                  group-hover:scale-110
              ">

                <Icon className="text-white" size={28} />

              </div>

              <h3 className="text-2xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="mt-4 leading-7 text-zinc-400">
                {feature.description}
              </p>

            </div>

          );

        })}

      </div>
    </section>
  );
}