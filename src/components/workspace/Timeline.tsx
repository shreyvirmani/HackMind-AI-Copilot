interface Props {
  timeline: {
    phase: string;
    tasks: string[];
  }[];
}

export default function Timeline({ timeline }: Props) {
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
        📅 Development Timeline
      </h2>

      <div className="space-y-6">

        {timeline.map((phase, index) => (

          <div
            key={index}
            className="
              rounded-2xl
              border
              border-white/10
              bg-zinc-900/40
              p-6
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  bg-gradient-to-br
                  from-cyan-500
                  to-blue-600
                  text-lg
                  font-bold
                  text-white
                "
              >
                {index + 1}
              </div>

              <h3 className="text-xl font-semibold text-white">
                {phase.phase}
              </h3>

            </div>

            <div className="mt-5 ml-16 space-y-3">

              {phase.tasks.map((task, i) => (

                <div
                  key={i}
                  className="
                    rounded-xl
                    border
                    border-white/5
                    bg-black/20
                    p-4
                    text-zinc-300
                  "
                >
                  ✅ {task}
                </div>

              ))}

            </div>

          </div>

        ))}

      </div>
    </section>
  );
}
