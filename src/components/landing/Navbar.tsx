"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "@/components/common/Logo";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? "border-white/10 bg-black/60 backdrop-blur-2xl shadow-lg shadow-black/20"
          : "border-white/0 bg-black/10 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Logo size="md" href="/" />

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
            href="#pricing"
            className="text-zinc-400 transition hover:text-white"
          >
            Pricing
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

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/login"
            className="rounded-xl border border-white/10 px-5 py-2.5 text-sm transition hover:bg-white/10"
          >
            Login
          </Link>

          <Link
            href="/signup"
            className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:scale-105"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-[#0d1117] lg:hidden">
          <div className="flex flex-col p-6">
            <a
              href="#features"
              className="py-3"
              onClick={() => setOpen(false)}
            >
              Features
            </a>

            <a
              href="#workflow"
              className="py-3"
              onClick={() => setOpen(false)}
            >
              Workflow
            </a>

            <a
              href="#agents"
              className="py-3"
              onClick={() => setOpen(false)}
            >
              AI Agents
            </a>

            <a
              href="#pricing"
              className="py-3"
              onClick={() => setOpen(false)}
            >
              Pricing
            </a>

            <a
              href="#dashboard"
              className="py-3"
              onClick={() => setOpen(false)}
            >
              Dashboard
            </a>

            <a
              href="#faq"
              className="py-3"
              onClick={() => setOpen(false)}
            >
              FAQ
            </a>

            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="mt-5 rounded-xl border border-white/10 p-3 text-center transition hover:bg-white/10"
            >
              Login
            </Link>

            <Link
              href="/signup"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 p-3 text-center font-semibold text-white"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}