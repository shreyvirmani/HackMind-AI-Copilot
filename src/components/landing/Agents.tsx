import { BrainCircuit, Search, Layers, Scale, Presentation } from "lucide-react";

const agents = [
  {
    icon: BrainCircuit,
    title: "Planner Agent",
    color: "from-cyan-500 to-blue-600",
    items: [
      "Project Roadmap",
      "Tech Stack Selection",
      "Timeline Planning",
      "Feature Breakdown",
    ],
  },
  {
    icon: Search,
    title: "Research Agent",
    color: "from-blue-500 to-indigo-600",
    items: [
      "Market Research",
      "Competitor Analysis",
      "Latest AI Trends",
      "Validation",
    ],
  },
  {
    icon: Layers,
    title: "Architecture Agent",
    color: "from-fuchsia-500 to-purple-600",
    items: [
      "System Design",
      "Database Schema",
      "API Design",
      "Deployment Plan",
    ],
  },
  {
    icon: Scale,
    title: "Judge Agent",
    color: "from-purple-500 to-pink-600",
    items: [
      "Innovation Score",
      "Feasibility Review",
      "Risk Detection",
      "Improvement Tips",
    ],
  },
  {
    icon: Presentation,
    title: "Pitch Agent",
    color: "from-emerald-500 to-cyan-500",
    items: ["Pitch Deck", "Revenue Model", "Go-To-Market", "Investor Story"],
  },
];

export default function Agents() {
  return (
    <section id="agents" className="mx-auto max-w-7xl px-6 py-32">
      <div className="text-center">
        <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
          AI Agent Pipeline
        </p>

        <h2 className="mt-5 text-5xl font-black text-white">
          Meet Your AI Team
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
          Instead of relying on one general-purpose AI, HackMind coordinates
          five specialized agents that plan, research, architect, evaluate,
          and pitch your project end-to-end &mdash; then hand off a
          HackMind AI branded report and a starter prompt your coding LLM
          can build from.
        </p>
      </div>

      <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-5">
        {agents.map((agent) => {
          const Icon = agent.icon;

          return (
            <div
              key={agent.title}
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
                hover:border-cyan-400/30
              "
            >
              <div
                className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${agent.color}`}
              >
                <Icon className="text-white" size={28} />
              </div>

              <h3 className="text-2xl font-bold text-white">{agent.title}</h3>

              <ul className="mt-6 space-y-3">
                {agent.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-zinc-400"
                  >
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />

                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
