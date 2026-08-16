"use client";

import { motion } from "framer-motion";

import Reveal from "@/components/landing/Reveal";

const SLIDES = [
  { title: "Problem", color: "from-cyan-500/20 to-blue-600/10" },
  { title: "Solution", color: "from-blue-500/20 to-indigo-600/10" },
  { title: "Market", color: "from-indigo-500/20 to-violet-600/10" },
  { title: "Architecture", color: "from-violet-500/20 to-fuchsia-600/10" },
  { title: "Business Model", color: "from-fuchsia-500/20 to-pink-600/10" },
  { title: "Impact", color: "from-pink-500/20 to-rose-600/10" },
  { title: "Roadmap", color: "from-rose-500/20 to-cyan-600/10" },
];

export default function PitchDeckSection() {
  const mid = (SLIDES.length - 1) / 2;

  return (
    <section className="relative overflow-hidden py-28 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black leading-tight text-white sm:text-5xl">
            Don&rsquo;t just build it.
            <br />
            Know how to pitch it.
          </h2>
          <p className="mt-6 text-lg leading-8 text-zinc-400">
            The Pitch Deck Generator turns your project into a structured,
            investor-style deck &mdash; ready to present.
          </p>
        </Reveal>

        <div className="relative mt-20 flex h-[260px] items-center justify-center overflow-hidden sm:h-[320px] sm:overflow-visible">
          {SLIDES.map((slide, i) => {
            const offset = i - mid;
            const spread = 40;
            return (
              <motion.div
                key={slide.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  x: offset * spread,
                  rotate: offset * 6,
                }}
                whileHover={{ y: -20, zIndex: 20, transition: { duration: 0.25 } }}
                viewport={{ once: true, margin: "-120px" }}
                transition={{ duration: 0.7, delay: Math.abs(offset) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                style={{ zIndex: 10 - Math.abs(offset) }}
                className={`absolute flex h-[220px] w-[160px] flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br ${slide.color} p-5 backdrop-blur-xl sm:h-[260px] sm:w-[190px]`}
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  Slide {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg font-bold text-white">
                  {slide.title}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
