"use client";

import Link from "next/link";
import { Check, X, Sparkles, Gem } from "lucide-react";

import Reveal from "@/components/landing/Reveal";

// Mirrors the plan data on /pricing (src/app/pricing/page.tsx). Kept in
// sync manually since the live page needs auth/subscription state that
// shouldn't be fetched from the public landing page.
const BASIC_FEATURES: { label: string; included: boolean }[] = [
  { label: "Create an account", included: true },
  { label: "3 project generations / week", included: true },
  { label: "View & save generated projects", included: true },
  { label: "PDF export", included: false },
  { label: "Idea Generator & AI suggestions", included: false },
];

const PRO_FEATURES: string[] = [
  "15 generations / week",
  "Idea Generator & Architecture Agent",
  "PDF export & LLM Prompt Generator",
  "Full project editing & AI suggestions",
];

const MAX_FEATURES: string[] = [
  "Unlimited generations",
  "Everything in Pro",
  "All premium capabilities",
];

export default function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-28 sm:py-32">
      <Reveal className="text-center">
        <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
          Pricing
        </p>
        <h2 className="mt-5 text-3xl font-black text-white sm:text-5xl">
          Simple, honest pricing
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
          Try HackMind AI free. Upgrade whenever you&rsquo;re ready to build
          without limits.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        <Reveal direction="right">
          <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <h3 className="text-lg font-semibold text-zinc-300">Basic</h3>
            <p className="mt-2 text-4xl font-bold text-white">
              &#8377;0
              <span className="text-base font-normal text-zinc-500"> / forever</span>
            </p>
            <p className="mt-4 text-sm text-zinc-500">
              Enough to see what HackMind AI can build for you.
            </p>
            <ul className="mt-8 space-y-4">
              {BASIC_FEATURES.map((f) => (
                <li key={f.label} className="flex items-start gap-3 text-sm">
                  {f.included ? (
                    <Check size={18} className="mt-0.5 shrink-0 text-emerald-400" />
                  ) : (
                    <X size={18} className="mt-0.5 shrink-0 text-zinc-600" />
                  )}
                  <span className={f.included ? "text-zinc-200" : "text-zinc-600"}>
                    {f.label}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/signup"
              className="mt-8 block w-full rounded-xl border border-white/10 py-3 text-center font-semibold text-white transition hover:bg-white/10"
            >
              Start Free
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative h-full overflow-hidden rounded-3xl border border-cyan-500/40 bg-gradient-to-br from-blue-600/10 via-indigo-600/10 to-cyan-500/10 p-8 backdrop-blur-xl">
            <div className="absolute right-6 top-6 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300">
              Recommended
            </div>
            <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
              Pro <Sparkles size={16} className="text-cyan-400" />
            </h3>
            <p className="mt-2 text-4xl font-bold text-white">
              &#8377;99
              <span className="text-base font-normal text-zinc-400"> / month</span>
            </p>
            <p className="mt-4 text-sm text-zinc-400">
              15 generations/week and every premium capability.
            </p>
            <ul className="mt-8 space-y-4">
              {PRO_FEATURES.map((label) => (
                <li key={label} className="flex items-start gap-3 text-sm">
                  <Check size={18} className="mt-0.5 shrink-0 text-cyan-400" />
                  <span className="text-zinc-100">{label}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/pricing"
              className="mt-8 block w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-center font-semibold text-white transition hover:scale-[1.02]"
            >
              Upgrade to Pro
            </Link>
            <p className="mt-3 text-center text-xs text-zinc-500">
              Secure checkout via Razorpay. Cancel anytime.
            </p>
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.16}>
          <div className="h-full overflow-hidden rounded-3xl border border-violet-500/40 bg-gradient-to-br from-fuchsia-600/10 via-violet-600/10 to-purple-600/10 p-8 backdrop-blur-xl">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
              Max <Gem size={16} className="text-violet-300" />
            </h3>
            <p className="mt-2 text-4xl font-bold text-white">
              &#8377;299
              <span className="text-base font-normal text-zinc-400"> / month</span>
            </p>
            <p className="mt-4 text-sm text-zinc-400">
              No limits, ever. Built for teams who ship constantly.
            </p>
            <ul className="mt-8 space-y-4">
              {MAX_FEATURES.map((label) => (
                <li key={label} className="flex items-start gap-3 text-sm">
                  <Check size={18} className="mt-0.5 shrink-0 text-violet-300" />
                  <span className="text-zinc-100">{label}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/pricing"
              className="mt-8 block w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-600 py-3 text-center font-semibold text-white transition hover:scale-[1.02]"
            >
              Upgrade to Max
            </Link>
            <p className="mt-3 text-center text-xs text-zinc-500">
              Secure checkout via Razorpay. Cancel anytime.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
