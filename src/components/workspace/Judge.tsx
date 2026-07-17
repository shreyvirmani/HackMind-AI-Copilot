interface Props {
  judge: any;
}

export default function Judge({ judge }: Props) {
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
      <div className="flex items-center justify-between mb-10">

        <div>

          <h2 className="text-3xl font-bold text-white">
            🏆 AI Judge Report
          </h2>

          <p className="mt-2 text-zinc-400">
            AI evaluation based on innovation, feasibility,
            scalability and presentation.
          </p>

        </div>

        <div
          className="
            rounded-3xl
            bg-gradient-to-br
            from-emerald-500/20
            to-cyan-500/20
            border
            border-emerald-500/20
            p-6
            text-center
            min-w-[180px]
          "
        >

          <p className="text-zinc-400">
            Overall Score
          </p>

          <h1 className="text-6xl font-bold text-emerald-400 mt-2">
            {judge.overall_score}
          </h1>

          <p className="text-zinc-500">
            /100
          </p>

        </div>

      </div>

      {/* Category Scores */}

      <div className="space-y-5">

        {judge.scores.map((score: any, index: number) => (

          <div
            key={index}
            className="
              rounded-2xl
              border
              border-white/10
              bg-zinc-900/40
              p-5
            "
          >

            <div className="flex justify-between mb-3">

              <span className="font-semibold text-white">
                {score.category}
              </span>

              <span className="font-bold text-cyan-400">
                {score.score}/10
              </span>

            </div>

            <div className="w-full rounded-full bg-zinc-800 h-3">

              <div
                className="h-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
                style={{
                  width: `${score.score * 10}%`,
                }}
              />

            </div>

            <p className="mt-4 text-zinc-400 leading-7">
              {score.feedback}
            </p>

          </div>

        ))}

      </div>

      {/* Feedback */}

      <div className="grid gap-6 lg:grid-cols-3 mt-10">

        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-6">

          <h3 className="text-xl font-semibold text-emerald-400 mb-4">
            ✅ Strengths
          </h3>

          <ul className="space-y-3">

            {judge.strengths.map((item: string, index: number) => (

              <li key={index} className="text-zinc-300">
                • {item}
              </li>

            ))}

          </ul>

        </div>

        <div className="rounded-2xl border border-yellow-500/20 bg-yellow-500/10 p-6">

          <h3 className="text-xl font-semibold text-yellow-400 mb-4">
            ⚠ Weaknesses
          </h3>

          <ul className="space-y-3">

            {judge.weaknesses.map((item: string, index: number) => (

              <li key={index} className="text-zinc-300">
                • {item}
              </li>

            ))}

          </ul>

        </div>

        <div className="rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6">

          <h3 className="text-xl font-semibold text-cyan-400 mb-4">
            💡 Improvements
          </h3>

          <ul className="space-y-3">

            {judge.improvements.map((item: string, index: number) => (

              <li key={index} className="text-zinc-300">
                • {item}
              </li>

            ))}

          </ul>

        </div>

      </div>

    </section>
  );
}