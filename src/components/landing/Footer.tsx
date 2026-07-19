import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">

      {/* CTA Section */}

      <div className="mx-auto max-w-7xl px-6 py-28">

        <div className="rounded-[40px] border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 via-blue-500/10 to-purple-500/10 p-16 text-center">

          <Sparkles
            className="mx-auto mb-8 text-cyan-400"
            size={48}
          />

          <h2 className="text-5xl font-black text-white">
            Ready to Build Faster?
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-zinc-400">
            Join HackMind AI Copilot and let multiple AI agents help you
            transform your next hackathon or startup idea into a complete,
            production-ready project in minutes.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-5">

            <Link
              href="/signup"
              className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white transition duration-300 hover:scale-105"
            >
              Start Building
            </Link>

            <Link
              href="/login"
              className="rounded-2xl border border-white/10 px-8 py-4 text-white transition duration-300 hover:bg-white/10"
            >
              Login
            </Link>

          </div>

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-10 md:flex-row">

          {/* Left */}

          <div>

            <h3 className="text-2xl font-bold text-white">
              HackMind AI Copilot
            </h3>

            <p className="mt-2 text-zinc-500">
              Multi-Agent AI Platform for Builders
            </p>

            <p className="mt-4 text-sm text-zinc-600">
              © 2026 HackMind AI. All rights reserved.
            </p>

          </div>

          {/* Right */}

          <div className="flex items-center gap-8">

            <a
              href="https://github.com/shreyvirmani"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 transition hover:text-cyan-400"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/shrey-virmani-1a352a325/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 transition hover:text-cyan-400"
            >
              LinkedIn
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}