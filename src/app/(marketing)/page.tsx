import Link from "next/link";

import Logo from "@/components/common/Logo";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#07090f]">
      <header className="flex items-center justify-between px-8 py-6">
        <Logo size="md" href="/" />

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-zinc-400 transition hover:text-white"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="
              rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600
              px-5 py-2.5 text-sm font-semibold text-white
              transition hover:scale-[1.02]
            "
          >
            Get Started
          </Link>
        </div>
      </header>

      <div className="flex flex-1 items-center justify-center px-6 text-center">
        <div>
          <Logo size="lg" href="/" markOnly />

          <h1 className="mt-8 text-6xl font-bold text-white">
            HackMind AI Copilot
          </h1>

          <p className="mt-6 text-xl text-zinc-400">
            Your AI Copilot for Winning Hackathons.
          </p>

          <Link
            href="/signup"
            className="
              mt-10 inline-block rounded-xl bg-gradient-to-r
              from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold
              text-white transition hover:scale-[1.02]
            "
          >
            Get Started Free
          </Link>
        </div>
      </div>
    </main>
  );
}