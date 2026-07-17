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
        bg-[#0d1117]
        p-8
      "
    >
      {/* Header */}

      <div className="mb-8">

        <p className="text-sm uppercase tracking-widest text-emerald-400">
          AI Evaluation
        </p>

        <h2 className="mt-2 text-3xl font-bold text-white">
          Judge Report
        </h2>

      </div>

      {/* Overall Score */}

      <div className="mb-10 flex justify-center">

        <div
          className="
            flex
            h-44
            w-44
            flex-col
            items-center
            justify-center
            rounded-full
            border-8
            border-emerald-500
            bg-emerald-500/10
          "
        >
          <span className="text-5xl font-black text-emerald-400">
            {judge.overall_score}
          </span>

          <span className="mt-1 text-sm text-zinc-400">
            /100
          </span>
        </div>

      </div>

      {/* Scores */}

      <div className="space-y-5">

        {judge.scores.map((item: any, index: number) => (

          <div key={index}>

            <div className="mb-2 flex justify-between">

              <span className="text-white">
                {item.category}
              </span>

              <span className="font-semibold text-cyan-400">
                {item.score}/10
              </span>

            </div>

            <div className="h-3 rounded-full bg-zinc-800">

              <div
                className="h-3 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600"
                style={{
                  width: `${item.score * 10}%`,
                }}
              />

            </div>

          </div>

        ))}

      </div>

      {/* Summary */}

      <div
        className="
          mt-10
          rounded-2xl
          border
          border-white/10
          bg-black/20
          p-5
        "
      >

        <h3 className="mb-3 font-semibold text-white">
          AI Verdict
        </h3>

        <p className="leading-7 text-zinc-400">
          {judge.overall_feedback}
        </p>

      </div>

      {/* Strengths */}

      <div className="mt-8">

        <h3 className="mb-4 font-semibold text-emerald-400">
          Strengths
        </h3>

        <div className="space-y-3">

          {judge.strengths.map(
            (item: string, index: number) => (

              <div
                key={index}
                className="
                  rounded-xl
                  border
                  border-emerald-500/20
                  bg-emerald-500/10
                  p-3
                  text-sm
                  text-zinc-300
                "
              >
                ✅ {item}
              </div>

            )
          )}

        </div>

      </div>

      {/* Improvements */}

      <div className="mt-8">

        <h3 className="mb-4 font-semibold text-yellow-400">
          Improvements
        </h3>

        <div className="space-y-3">

          {judge.improvements.map(
            (item: string, index: number) => (

              <div
                key={index}
                className="
                  rounded-xl
                  border
                  border-yellow-500/20
                  bg-yellow-500/10
                  p-3
                  text-sm
                  text-zinc-300
                "
              >
                💡 {item}
              </div>

            )
          )}

        </div>

      </div>

    </section>
  );
}