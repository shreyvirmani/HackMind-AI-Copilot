"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Lightbulb,
  Search,
  Layers,
  Map,
  Scale,
  Presentation,
} from "lucide-react";

import HackMindCore from "@/components/landing/HackMindCore";

const CORE_NODES = [
  { label: "Idea", icon: Lightbulb },
  { label: "Research", icon: Search },
  { label: "Architecture", icon: Layers },
  { label: "Roadmap", icon: Map },
  { label: "Judge", icon: Scale },
  { label: "Pitch", icon: Presentation },
];

export default function Hero3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const coreRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const coreScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const coreOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.35]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-32 pb-20 lg:pt-40"
    >
      {/* Atmospheric background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-160px] h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[180px]" />
        <div className="absolute -left-24 bottom-0 h-[320px] w-[320px] rounded-full bg-violet-600/20 blur-[150px]" />
        <div className="absolute -right-20 top-52 h-[280px] w-[280px] rounded-full bg-blue-600/20 blur-[150px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: contentY }}
          className="mx-auto max-w-4xl text-center"
        >
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300">
            <Sparkles size={16} />
            Multi-Agent AI Platform
          </div>

          <h1 className="text-4xl font-extrabold uppercase leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Turn your idea into a
            <span className="mt-2 block bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
              hackathon-ready project
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
            HackMind AI Copilot researches, plans, evaluates and helps you
            build winning hackathon projects &mdash; from a single idea to a
            complete, implementation-ready blueprint.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-lg font-semibold text-white transition duration-300 hover:scale-105"
            >
              Start Building
              <ArrowRight size={20} />
            </Link>

            <a
              href="#agents"
              className="rounded-2xl border border-white/10 px-8 py-4 text-lg text-white backdrop-blur-xl transition hover:bg-white/10"
            >
              Explore HackMind
            </a>
          </div>
        </motion.div>

        {/* 3D AI core */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : { rotateY: coreRotate, scale: coreScale, opacity: coreOpacity }
          }
          className="relative mt-8 flex justify-center sm:mt-4"
        >
          <HackMindCore nodes={CORE_NODES} size={380} />
        </motion.div>

        {/* Stats */}
        <div className="mx-auto mt-4 grid max-w-3xl grid-cols-2 gap-8 text-center sm:grid-cols-4">
          <Stat number="6" label="AI Agents" />
          <Stat number="90%" label="Faster Planning" />
          <Stat number="1" label="Branded Report" />
          <Stat number="1-Click" label="Starter Prompt" />
        </div>
      </div>
    </section>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <h3 className="text-2xl font-bold text-cyan-400 sm:text-3xl">
        {number}
      </h3>
      <p className="mt-2 text-xs text-zinc-500 sm:text-sm">{label}</p>
    </div>
  );
}
