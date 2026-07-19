import {
  Lightbulb,
  BrainCircuit,
  Sparkles,
  Rocket,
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
    text: "Planner, Research, Judge and Pitch agents work together automatically.",
  },
  {
    icon: Sparkles,
    title: "Generate Complete Project",
    text: "Receive roadmap, market research, evaluation and investor-ready pitch deck.",
  },
  {
    icon: Rocket,
    title: "Keep Building",
    text: "Refine your project with AI Chat, analytics and continuous improvements.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="workflow"
      className="bg-[#0b0f17] py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Workflow
          </p>

          <h2 className="mt-5 text-5xl font-black text-white">
            How HackMind Works
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
            Four intelligent AI agents collaborate to transform a simple
            idea into a complete, polished project.
          </p>

        </div>

        <div className="mt-24 grid gap-10 lg:grid-cols-4">

          {steps.map((step, index) => {

            const Icon = step.icon;

            return (

              <div
                key={step.title}
                className="relative"
              >

                {index !== steps.length - 1 && (
                  <div className="absolute left-24 top-10 hidden h-[2px] w-full bg-gradient-to-r from-cyan-500/50 to-transparent lg:block" />
                )}

                <div className="
                    relative
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    p-8
                ">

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
                  ">

                    <Icon className="text-white" size={30} />

                  </div>

                  <div className="
                      mb-4
                      inline-flex
                      rounded-full
                      bg-cyan-500/10
                      px-3
                      py-1
                      text-sm
                      text-cyan-300
                  ">

                    Step {index + 1}

                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-4 leading-7 text-zinc-400">
                    {step.text}
                  </p>

                </div>

              </div>

            );

          })}

        </div>

      </div>
    </section>
  );
}