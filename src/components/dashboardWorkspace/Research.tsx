interface Props {
  research: any;
}

export default function Research({ research }: Props) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[#0d1117] p-8">

      <div className="mb-8">

        <p className="text-sm uppercase tracking-widest text-cyan-400">
          Research
        </p>

        <h2 className="mt-2 text-3xl font-bold text-white">
          Market Intelligence
        </h2>

      </div>

      {/* Competitors */}

      <div className="mb-10">

        <h3 className="mb-5 text-lg font-semibold text-white">
          Competitor Analysis
        </h3>

        <div className="space-y-5">

          {research.competitors.map((item: any, index: number) => (

            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-black/20 p-5"
            >

              <h4 className="font-semibold text-cyan-300">
                {item.name}
              </h4>

              <p className="mt-2 text-sm leading-7 text-zinc-400">
                {item.description}
              </p>

            </div>

          ))}

        </div>

      </div>

      {/* APIs */}

      <div>

        <h3 className="mb-5 text-lg font-semibold text-white">
          Recommended APIs
        </h3>

        <div className="space-y-5">

          {research.recommended_apis.map((api: any, index: number) => (

            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-black/20 p-5"
            >

              <h4 className="font-semibold text-emerald-400">
                {api.name}
              </h4>

              <p className="mt-2 text-sm leading-7 text-zinc-400">
                {api.purpose}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}