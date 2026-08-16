"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import Reveal from "@/components/landing/Reveal";

export default function DashboardPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      ref={sectionRef}
      id="dashboard"
      className="relative overflow-hidden bg-[#0b0f17] py-28"
    >
      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[160px]" />

        <div className="absolute right-0 bottom-0 h-[300px] w-[300px] rounded-full bg-blue-600/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* LEFT */}

          <Reveal direction="right">
            <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Dashboard
            </p>

            <h2 className="mt-5 text-5xl font-extrabold leading-tight text-white">
              Everything You Need.
              <br />
              One Beautiful Workspace.
            </h2>

            <p className="mt-8 text-lg leading-8 text-zinc-400">
              Manage projects, review AI outputs, chat with your AI Copilot,
              export documents and iterate on ideas—all from one modern
              dashboard designed for builders.
            </p>

            <div className="mt-10 space-y-5">
              {[
                "AI-generated roadmap",
                "Market research reports",
                "System architecture design",
                "Judge evaluation",
                "Pitch deck generation",
                "Branded PDF & starter prompt",
              ].map((item) => (
                <div key={item} className="flex items-center gap-4">
                  <CheckCircle2 size={20} className="text-green-400" />

                  <span className="text-zinc-300">{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/dashboard"
              className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-semibold text-white transition duration-300 hover:scale-105"
            >
              Explore Dashboard
              <ArrowRight size={18} />
            </Link>
          </Reveal>

          {/* RIGHT */}

          <Reveal direction="left">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: parallaxY }}
            >
              <Link href="/dashboard" className="group relative block">
                <div className="absolute -inset-4 rounded-[40px] bg-cyan-500/20 blur-3xl transition group-hover:bg-cyan-500/30" />

                <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-[#111827] shadow-2xl shadow-cyan-500/20">
                  <Image
                    src="/images/dashboard-preview.png"
                    alt="HackMind Dashboard"
                    width={1400}
                    height={900}
                    priority
                    className="w-full transition duration-500 group-hover:scale-[1.02]"
                  />

                  <div className="absolute left-6 top-6 rounded-full bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                    ● Live Dashboard
                  </div>

                  <div className="absolute right-6 bottom-6 rounded-2xl border border-white/10 bg-black/70 px-5 py-4 backdrop-blur">
                    <p className="text-xs uppercase tracking-widest text-cyan-300">
                      Multi-Agent AI
                    </p>

                    <p className="mt-1 font-semibold text-white">
                      Planner • Research • Architecture • Judge • Pitch
                    </p>
                  </div>
                </div>
              </Link>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
