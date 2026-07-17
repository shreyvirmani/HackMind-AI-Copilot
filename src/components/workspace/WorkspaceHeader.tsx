interface WorkspaceHeaderProps {
  title: string;
  score: number;
}

export default function WorkspaceHeader({
  title,
  score,
}: WorkspaceHeaderProps) {
  return (
    <section
      className="
        rounded-3xl
        border
        border-white/10
        bg-gradient-to-br
        from-cyan-500/10
        via-blue-500/5
        to-purple-500/10
        p-8
        backdrop-blur-xl
      "
    >
      <div className="flex items-center justify-between">

        <div>

          <p className="text-cyan-400 font-medium">
            🚀 Generated Successfully
          </p>

          <h1
            className="
              mt-2
              text-5xl
              font-bold
              text-white
            "
          >
            {title}
          </h1>

          <p className="mt-3 text-zinc-400 max-w-2xl">
            Your AI-powered project workspace is ready.
            Explore roadmap, research, judge analysis
            and pitch deck below.
          </p>

        </div>

        <div
          className="
            rounded-3xl
            border
            border-emerald-500/30
            bg-emerald-500/10
            p-6
            text-center
            min-w-[170px]
          "
        >

          <p className="text-sm text-zinc-400">
            Overall Score
          </p>

          <h2
            className="
              mt-2
              text-5xl
              font-bold
              text-emerald-400
            "
          >
            {score}
          </h2>

          <p className="text-zinc-500">
            /100
          </p>

        </div>

      </div>
    </section>
  );
}