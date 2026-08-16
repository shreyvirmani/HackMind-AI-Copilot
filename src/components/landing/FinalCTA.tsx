"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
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

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section className="relative overflow-hidden py-28 sm:py-36">
      <div className="absolute inset-0 -z-10 flex items-center justify-center opacity-60">
        <HackMindCore nodes={CORE_NODES} size={480} collapsed={inView} />
      </div>

      <div ref={ref} className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-black leading-tight text-white sm:text-5xl"
        >
          Your next hackathon project
          <br className="hidden sm:block" /> starts here.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-6 max-w-xl text-lg text-zinc-400"
        >
          Stop starting from a blank page.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-wrap justify-center gap-5"
        >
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
        </motion.div>
      </div>
    </section>
  );
}
