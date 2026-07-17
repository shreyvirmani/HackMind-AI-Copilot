interface Props {
  timeline: {
    phase: string;
    tasks: string[];
  }[];
}

export default function Timeline({ timeline }: Props) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[#0d1117] p-8">

      <div className="mb-8 flex items-center justify-between">

        <div>

          <p className="text-sm uppercase tracking-widest text-purple-400">
            Development Roadmap
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white">
            Build Timeline
          </h2>

        </div>

        <div className="rounded-2xl bg-purple-500/10 border border-purple-500/20 px-5 py-3">

          <span className="text-purple-300 font-medium">
            {timeline.length} Phases
          </span>

        </div>

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        {timeline.map((phase, index) => (

          <div
            key={index}
            className="
              rounded-2xl
              border
              border-white/10
              bg-black/20
              p-6
            "
          >

            <div className="mb-5 flex items-center gap-4">

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-purple-500
                  to-cyan-500
                  text-lg
                  font-bold
                  text-white
                "
              >
                {index + 1}
              </div>

              <div>

                <h3 className="font-semibold text-white">
                  {phase.phase}
                </h3>

                <p className="text-sm text-zinc-500">
                  {phase.tasks.length} Tasks
                </p>

              </div>

            </div>

            <div className="space-y-3">

              {phase.tasks.map((task, i) => (

                <div
                  key={i}
                  className="
                    rounded-xl
                    bg-zinc-900
                    border
                    border-white/5
                    px-4
                    py-3
                    text-sm
                    text-zinc-300
                  "
                >
                  ✓ {task}
                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}