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
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

        {/* Left */}

        <div>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2">

            <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />

            <span className="text-sm font-medium text-cyan-300">
              HackMind AI Workspace
            </span>

          </div>

          <h1
            className="
              max-w-4xl
              text-4xl
              font-bold
              leading-tight
              text-white
              lg:text-6xl
            "
          >
            {title}
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-400">
            Your project has been planned, researched,
            evaluated and transformed into a complete
            startup roadmap by multiple AI agents.
          </p>

        </div>

        {/* Right */}

        <div
          className="
            flex
            w-full
            max-w-xs
            flex-col
            rounded-3xl
            border
            border-emerald-500/20
            bg-emerald-500/10
            p-8
            lg:w-72
          "
        >
          <span className="text-sm uppercase tracking-widest text-zinc-400">
            AI Score
          </span>

          <h2 className="mt-4 text-7xl font-black text-emerald-400">
            {score}
          </h2>

          <span className="text-zinc-500">
            out of 100
          </span>

          <div className="mt-8 h-3 overflow-hidden rounded-full bg-zinc-800">

            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500"
              style={{
                width: `${score}%`,
              }}
            />

          </div>

          <p className="mt-5 text-sm text-zinc-400">
            Ready for development 🚀
          </p>

        </div>

      </div>
    </section>
  );
}