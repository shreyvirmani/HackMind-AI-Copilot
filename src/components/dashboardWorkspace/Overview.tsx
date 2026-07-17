interface Props {
  roadmap: any;
}

export default function Overview({ roadmap }: Props) {
  if (!roadmap) {
    return (
      <section className="rounded-3xl border border-white/10 bg-[#0d1117] p-8">
        <p className="text-zinc-400">Loading project...</p>
      </section>
    );
  }

  const features = roadmap.key_features ?? [];
  const timeline = roadmap.development_timeline ?? [];
  const techStack = roadmap.tech_stack ?? {};

  return (
    <section className="rounded-3xl border border-white/10 bg-[#0d1117] p-8">

      <div className="mb-8 flex items-center justify-between">

        <div>
          <p className="text-sm uppercase tracking-widest text-cyan-400">
            Project Overview
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white">
            Startup Blueprint
          </h2>
        </div>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 px-5 py-3">
          <span className="text-cyan-300 font-medium">
            {timeline.length} Phases
          </span>
        </div>

      </div>

      <div className="mb-8">
        <h3 className="mb-3 text-lg font-semibold text-white">
          Problem
        </h3>

        <p className="leading-7 text-zinc-400">
          {roadmap.problem_statement}
        </p>
      </div>

      <div className="mb-8">
        <h3 className="mb-3 text-lg font-semibold text-white">
          Solution
        </h3>

        <p className="leading-7 text-zinc-400">
          {roadmap.solution}
        </p>
      </div>

      <div className="mb-8">

        <h3 className="mb-4 text-lg font-semibold text-white">
          Key Features
        </h3>

        <div className="flex flex-wrap gap-3">

          {features.map((feature: string, index: number) => (
            <span
              key={index}
              className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300"
            >
              {feature}
            </span>
          ))}

        </div>

      </div>

      <div>

        <h3 className="mb-5 text-lg font-semibold text-white">
          Tech Stack
        </h3>

        <div className="grid gap-5 md:grid-cols-2">

          {Object.entries(techStack).map(([category, tech]: any) => (

            <div
              key={category}
              className="rounded-2xl border border-white/10 bg-black/20 p-5"
            >

              <h4 className="mb-4 font-semibold capitalize text-white">
                {category}
              </h4>

              <div className="flex flex-wrap gap-2">

                {(tech ?? []).map((item: string, i: number) => (
                  <span
                    key={i}
                    className="rounded-lg bg-zinc-800 px-3 py-1 text-sm text-zinc-300"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}