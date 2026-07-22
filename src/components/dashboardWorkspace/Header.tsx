interface HeaderProps {
  title: string;
  score: number;
}

export default function Header({
  title,
  score,
}: HeaderProps) {
  return (
    <section
      className="
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-gradient-to-br
        from-[#111827]
        via-[#0f172a]
        to-[#09090b]
        p-8
      "
    >
      {/* Title */}

      <div>

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2">

          <div className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />

          <span className="text-sm font-medium text-cyan-300">
            HackMind AI Workspace
          </span>

        </div>

        <h1
          className="
            max-w-5xl
            text-4xl
            font-bold
            leading-tight
            text-white
            lg:text-6xl
          "
        >
          {title}
        </h1>

        <p className="mt-5 max-w-4xl text-lg leading-8 text-zinc-400">
          Your project has been planned, researched,
          evaluated and transformed into a complete
          startup roadmap by multiple AI agents.
        </p>

      </div>

      {/* Score Card */}

      <div
        className="
          mt-10
          overflow-hidden
          rounded-3xl
          border
          border-emerald-500/20
          bg-gradient-to-r
          from-emerald-500/10
          to-cyan-500/10
          p-8
        "
      >

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <p className="text-sm uppercase tracking-[0.3em] text-zinc-400">
              AI Judge Score
            </p>

            <h2 className="mt-4 text-7xl font-black text-emerald-400">
              {score}
            </h2>

            <p className="mt-2 text-zinc-400">
              Overall Startup Readiness
            </p>

          </div>

          <div className="w-full max-w-xl">

            <div className="mb-4 flex items-center justify-between text-sm">

              <span className="text-zinc-400">
                Startup Quality
              </span>

              <span className="font-semibold text-emerald-400">
                {score}/100
              </span>

            </div>

            <div className="h-4 overflow-hidden rounded-full bg-zinc-800">

              <div
                className="
                  h-full
                  rounded-full
                  bg-gradient-to-r
                  from-emerald-400
                  via-cyan-400
                  to-blue-500
                  transition-all
                  duration-1000
                "
                style={{
                  width: `${score}%`,
                }}
              />

            </div>

            <p className="mt-5 text-sm text-zinc-400">
              🚀 Your startup is ready for the next stage.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}