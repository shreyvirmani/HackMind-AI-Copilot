import {
  Bot,
  Sparkles,
  MessageSquare,
  Brain,
  Copy,
} from "lucide-react";

const prompts = [
  {
    title: "Startup Generator",
    prompt:
      "Build an AI startup solving climate change with complete roadmap, research, business model and pitch deck.",
  },
  {
    title: "Hackathon Project",
    prompt:
      "Generate a hackathon-winning AI project with implementation roadmap and judging criteria.",
  },
  {
    title: "Market Research",
    prompt:
      "Research competitors, market size, target users and monetization strategy for my startup.",
  },
  {
    title: "Pitch Deck",
    prompt:
      "Create an investor-ready pitch deck with TAM, business model, traction and go-to-market strategy.",
  },
];

export default function PromptEngineeringPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10">

      <div>
        <span className="rounded-full bg-purple-500/10 px-4 py-2 text-sm text-purple-400">
          AI Guide
        </span>

        <h1 className="mt-5 text-5xl font-bold text-white">
          Prompt Engineering
        </h1>

        <p className="mt-4 max-w-3xl text-lg text-zinc-400">
          Learn how to write prompts that unlock the full power of HackMind AI.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <MessageSquare className="mb-4 text-blue-400" size={34} />

          <h2 className="text-xl font-semibold text-white">
            Be Specific
          </h2>

          <p className="mt-3 text-zinc-400 leading-7">
            Explain exactly what you're building instead of asking generic
            questions.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <Brain className="mb-4 text-cyan-400" size={34} />

          <h2 className="text-xl font-semibold text-white">
            Add Context
          </h2>

          <p className="mt-3 text-zinc-400 leading-7">
            Mention your users, goals, technology stack and constraints.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-[#0d1117] p-6">
          <Sparkles className="mb-4 text-purple-400" size={34} />

          <h2 className="text-xl font-semibold text-white">
            Ask for Outputs
          </h2>

          <p className="mt-3 text-zinc-400 leading-7">
            Request roadmaps, research, business plans, pitch decks or MVPs.
          </p>
        </div>

      </div>

      <div className="space-y-6">

        <h2 className="text-3xl font-bold text-white">
          Example Prompts
        </h2>

        {prompts.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-white/10 bg-[#0d1117] p-6"
          >
            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">
                <Bot className="text-purple-400" size={24} />
                <h3 className="text-xl font-semibold text-white">
                  {item.title}
                </h3>
              </div>

              <Copy
                size={18}
                className="text-zinc-500"
              />

            </div>

            <div className="mt-5 rounded-2xl bg-black/30 p-5">
              <p className="font-mono text-sm leading-7 text-zinc-300">
                {item.prompt}
              </p>
            </div>
          </div>
        ))}

      </div>

    </div>
  );
}