interface Props {
  research: any;
}

export default function Research({ research }: Props) {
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
        🔍 Market Research
      </h2>

      {/* Competitors */}

      <div className="mb-10">
        <h3 className="text-xl font-semibold text-cyan-400 mb-5">
          Competitor Analysis
        </h3>

        <div className="grid gap-6 lg:grid-cols-3">

          {research.competitors.map((item: any, index: number) => (

            <div
              key={index}
              className="
                rounded-2xl
                border
                border-white/10
                bg-zinc-900/50
                p-6
              "
            >
              <h4 className="text-lg font-bold text-white mb-3">
                {item.name}
              </h4>

              <p className="text-zinc-400 leading-7">
                {item.description}
              </p>
            </div>

          ))}

        </div>
      </div>

      {/* APIs */}

      <div>

        <h3 className="text-xl font-semibold text-emerald-400 mb-5">
          Recommended APIs
        </h3>

        <div className="grid gap-5 lg:grid-cols-2">

          {research.recommended_apis.map((api: any, index: number) => (

            <div
              key={index}
              className="
                rounded-2xl
                border
                border-white/10
                bg-zinc-900/50
                p-6
              "
            >
              <h4 className="text-lg font-bold text-white mb-3">
                {api.name}
              </h4>

              <p className="text-zinc-400">
                {api.purpose}
              </p>
            </div>

          ))}

        </div>

      </div>

    </section>
  );
}