import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/dashboard"
      className="flex items-center gap-3 group"
    >
      <div
        className="
        flex h-10 w-10 items-center justify-center
        rounded-xl
        bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600
        shadow-lg shadow-blue-500/20
        transition-transform
        group-hover:scale-105
        "
      >
        <span className="text-xl font-black text-white">
          H
        </span>
      </div>

      <div className="flex flex-col">
        <h1 className="text-lg font-bold tracking-tight text-white">
          HackMind AI
        </h1>

        <span className="text-xs text-zinc-400">
          AI Hackathon Copilot
        </span>
      </div>
    </Link>
  );
}