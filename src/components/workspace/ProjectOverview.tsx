interface Props {
  roadmap: any;
}

export default function ProjectOverview({ roadmap }: Props) {
  return (
    <section
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-8
      "
    >
      <h2 className="text-3xl font-bold text-white mb-8">
        🧠 Project Overview
      </h2>

      <div className="grid gap-6 lg:grid-cols-2">

        <div className="rounded-2xl bg-zinc-900/50 p-6 border border-white/10">
          <h3 className="text-xl font-semibold text-cyan-400 mb-3">
            Problem Statement
          </h3>

          <p className="text-zinc-300 leading-7">
            {roadmap.problem_statement}
          </p>
        </div>

        <div className="rounded-2xl bg-zinc-900/50 p-6 border border-white/10">
          <h3 className="text-xl font-semibold text-emerald-400 mb-3">
            Solution
          </h3>

          <p className="text-zinc-300 leading-7">
            {roadmap.solution}
          </p>
        </div>

      </div>

      <div className="mt-8 rounded-2xl bg-zinc-900/50 p-6 border border-white/10">
        <h3 className="text-xl font-semibold text-purple-400 mb-4">
          Key Features
        </h3>

        <div className="grid gap-3 md:grid-cols-2">
          {roadmap.key_features.map((feature: string, index: number) => (
            <div
              key={index}
              className="
                rounded-xl
                border
                border-white/10
                bg-black/20
                p-4
              "
            >
              ✅ {feature}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}