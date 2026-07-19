"use client";

import Link from "next/link";
import { Menu, X, Sparkles } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/30 backdrop-blur-2xl">

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

        {/* Logo */}

        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 shadow-lg shadow-cyan-500/20">

            <Sparkles className="text-white" size={22} />

          </div>

          <div>

            <h1 className="text-xl font-bold">
              HackMind AI
            </h1>

            <p className="text-xs text-zinc-400">
              AI Copilot
            </p>

          </div>

        </Link>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-10 lg:flex">

          <a
            href="#features"
            className="text-zinc-400 transition hover:text-white"
          >
            Features
          </a>

          <a
            href="#workflow"
            className="text-zinc-400 transition hover:text-white"
          >
            Workflow
          </a>

          <a
            href="#agents"
            className="text-zinc-400 transition hover:text-white"
          >
            AI Agents
          </a>

          <a
            href="#dashboard"
            className="text-zinc-400 transition hover:text-white"
          >
            Dashboard
          </a>

          <a
            href="#faq"
            className="text-zinc-400 transition hover:text-white"
          >
            FAQ
          </a>

        </nav>

        {/* CTA */}

        <div className="hidden items-center gap-4 lg:flex">

          <Link
            href="/login"
            className="rounded-xl border border-white/10 px-5 py-2.5 text-sm transition hover:bg-white/10"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold shadow-lg shadow-cyan-500/20 transition hover:scale-105"
          >
            Get Started
          </Link>

        </div>

        {/* Mobile */}

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden"
        >
          {open ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>

      </div>

      {open && (

        <div className="border-t border-white/10 bg-[#0d1117] lg:hidden">

          <div className="flex flex-col p-6">

            <a href="#features" className="py-3">
              Features
            </a>

            <a href="#workflow" className="py-3">
              Workflow
            </a>

            <a href="#agents" className="py-3">
              AI Agents
            </a>

            <a href="#dashboard" className="py-3">
              Dashboard
            </a>

            <a href="#faq" className="py-3">
              FAQ
            </a>

            <Link
              href="/login"
              className="mt-5 rounded-xl border border-white/10 p-3 text-center"
            >
              Login
            </Link>

            <Link
              href="/signup"
              className="mt-3 rounded-xl bg-cyan-500 p-3 text-center font-semibold"
            >
              Get Started
            </Link>

          </div>

        </div>

      )}

    </header>
  );
}