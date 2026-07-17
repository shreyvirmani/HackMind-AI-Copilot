interface Props {
  pitch: any;
}

export default function PitchDeck({ pitch }: Props) {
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
      <div className="mb-8">

        <h2 className="text-3xl font-bold text-white">
          🎤 AI Generated Pitch Deck
        </h2>

        <p className="mt-2 text-zinc-400">
          Presentation slides automatically created by HackMind AI.
        </p>

      </div>

      <div className="space-y-8">

        {pitch.slides.map((slide: any, index: number) => (

          <div
            key={index}
            className="
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-gradient-to-br
              from-zinc-900
              via-zinc-950
              to-black
            "
          >

            <div
              className="
                border-b
                border-white/10
                px-8
                py-5
                flex
                items-center
                justify-between
              "
            >

              <h3 className="text-2xl font-bold text-white">
                {slide.title}
              </h3>

              <span
                className="
                  rounded-full
                  bg-cyan-500/20
                  px-4
                  py-1
                  text-sm
                  font-semibold
                  text-cyan-400
                "
              >
                Slide {index + 1}
              </span>

            </div>

            <div className="space-y-4 p-8">

              {slide.content.map((point: string, i: number) => (

                <div
                  key={i}
                  className="
                    rounded-xl
                    border
                    border-white/10
                    bg-zinc-900/40
                    p-4
                    text-zinc-300
                  "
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