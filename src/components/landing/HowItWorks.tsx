import {
  Lightbulb,
  BrainCircuit,
  Layers,
  Scale,
  FileText,
  Terminal,
} from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    title: "Share Your Idea",
    text: "Describe your startup, hackathon or AI project in plain English.",
  },
  {
    icon: BrainCircuit,
    title: "AI Agents Collaborate",
    text: "Planner, Research, Architecture, Judge and Pitch agents work together automatically.",
  },
  {
    icon: Layers,
    title: "Get a Technical Blueprint",
    text: "Receive a roadmap, market research, and a full system architecture \u2014 database, APIs, stack and deployment.",
  },
  {
    icon: Scale,
    title: "Critical Evaluation",
    text: "A Judge agent scores feasibility and risk, then an investor-ready pitch deck is generated.",
  },
  {
    icon: FileText,
    title: "Complete Project Report",
    text: "Everything is compiled into one HackMind AI branded PDF you can export and share.",
  },
  {
    icon: Terminal,
    title: "Generate a Starter Prompt",
    text: "Get an engineering prompt built from your report, ready to hand to Claude Code, Cursor, Windsurf or any coding LLM.",
  },
];

export default function HowItWorks() {
  return (
    <section id="workflow" className="bg-[#0b0f17] py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Workflow
          </p>

          <h2 className="mt-5 text-5xl font-black text-white">
            How HackMind Works
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            A specialized AI agent pipeline turns a single idea into an
            implementation-ready project &mdash; report, architecture and
            starter prompt included.
          </p>
        </div>

        <div className="mt-24 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.title} className="relative">
                <div
                  className="
                    relative
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    p-8
                "
                >
                  <div
                    className="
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
                  "
                  >
                    <Icon className="text-white" size={30} />
                  </div>

                  <div
                    className="
                      mb-4
                      inline-flex
                      rounded-full
                      bg-cyan-500/10
                      px-3
                      py-1
                      text-sm
                      text-cyan-300
                  "
                  >
                    Step {index + 1}
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-7 text-zinc-400">{step.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
