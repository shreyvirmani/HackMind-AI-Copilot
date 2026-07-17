interface Props {
  pitch: any;
}

export default function PitchDeck({ pitch }: Props) {
  return (
    <section className="rounded-3xl border border-white/10 bg-[#0d1117] p-8">

      <div className="mb-8">

        <p className="text-sm uppercase tracking-widest text-purple-400">
          Pitch Deck
        </p>

        <h2 className="mt-2 text-3xl font-bold text-white">
          AI Presentation
        </h2>

      </div>

      <div className="space-y-6">

        {pitch.slides.map((slide: any, index: number) => (

          <div
            key={index}
            className="rounded-2xl border border-white/10 bg-black/20 p-6"
          >

            <div className="mb-5 flex items-center justify-between">

              <h3 className="font-semibold text-white">
                {slide.title}
              </h3>

              <span className="rounded-full bg-purple-500/10 px-3 py-1 text-xs text-purple-300">
                Slide {index + 1}
              </span>

            </div>

            <div className="space-y-3">

              {slide.content.map((point: string, i: number) => (

                <div
                  key={i}
                  className="rounded-xl border border-white/5 bg-zinc-900 p-3 text-sm text-zinc-300"
                >
                  • {point}
                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}