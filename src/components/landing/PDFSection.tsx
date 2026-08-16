"use client";

import { motion } from "framer-motion";
import { FileText, Lock } from "lucide-react";

import Reveal from "@/components/landing/Reveal";

const CONTENTS = [
  "Project overview",
  "Research summary",
  "System architecture",
  "Build roadmap",
  "Judge evaluation",
  "Pitch deck highlights",
];

export default function PDFSection() {
  return (
    <section className="bg-[#0b0f17] py-28 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal direction="right">
          <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Premium Report
          </p>
          <h2 className="mt-5 text-3xl font-black text-white sm:text-5xl">
            Generate a complete premium project report.
          </h2>
          <p className="mt-6 text-lg leading-8 text-zinc-400">
            Every section of your project &mdash; research, architecture,
            roadmap, evaluation and pitch &mdash; compiled into one branded,
            shareable PDF.
          </p>
          <div className="mt-8 flex items-center gap-2 rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
            <Lock size={16} />
            PDF export is included with HackMind Pro.
          </div>
        </Reveal>

        <Reveal direction="left">
          <motion.div
            initial={{ rotateY: 10, rotateX: 4 }}
            whileInView={{ rotateY: 0, rotateX: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            className="relative mx-auto max-w-sm rounded-3xl border border-white/10 bg-gradient-to-br from-[#111827] to-[#0d1117] p-8 shadow-2xl shadow-cyan-500/10"
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600">
                <FileText className="text-white" size={20} />
              </div>
              <div>
                <p className="font-semibold text-white">HackMind AI Report</p>
                <p className="text-xs text-zinc-500">Project blueprint.pdf</p>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {CONTENTS.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg bg-white/[0.03] px-4 py-3 text-sm text-zinc-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
