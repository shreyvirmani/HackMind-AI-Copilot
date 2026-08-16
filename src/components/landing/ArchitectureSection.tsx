"use client";

import { motion } from "framer-motion";
import { Monitor, Server, Cpu, Database, Globe } from "lucide-react";

import Reveal from "@/components/landing/Reveal";

const LAYERS = [
  { icon: Monitor, title: "Frontend", desc: "Next.js, React, TypeScript UI layer" },
  { icon: Server, title: "Backend", desc: "FastAPI service and API routes" },
  { icon: Cpu, title: "AI Layer", desc: "Multi-agent orchestration and LLM providers", highlight: true },
  { icon: Database, title: "Database", desc: "PostgreSQL, auth and project storage" },
  { icon: Globe, title: "External APIs", desc: "Payments, auth providers, integrations" },
];

export default function ArchitectureSection() {
  return (
    <section className="relative mx-auto max-w-5xl px-6 py-28 sm:py-32">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-black text-white sm:text-5xl">
          From idea to architecture.
        </h2>
        <p className="mt-6 text-lg leading-8 text-zinc-400">
          HackMind doesn&rsquo;t just tell you what to build. It helps design
          how to build it.
        </p>
      </Reveal>

      <div className="relative mt-20 flex flex-col items-center">
        {LAYERS.map((layer, i) => {
          const Icon = layer.icon;
          return (
            <div key={layer.title} className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className={`flex w-full max-w-md items-center gap-5 rounded-2xl border p-6 backdrop-blur-xl ${
                  layer.highlight
                    ? "border-cyan-400/40 bg-cyan-500/[0.08] shadow-[0_0_40px_-10px_rgba(56,189,248,0.5)]"
                    : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                    layer.highlight
                      ? "bg-gradient-to-br from-cyan-500 to-blue-600"
                      : "bg-white/5"
                  }`}
                >
                  <Icon className={layer.highlight ? "text-white" : "text-zinc-400"} size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-white">{layer.title}</h3>
                  <p className="text-sm text-zinc-400">{layer.desc}</p>
                </div>
              </motion.div>

              {i < LAYERS.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.12 + 0.15, duration: 0.4 }}
                  style={{ transformOrigin: "top" }}
                  className="h-10 w-px bg-gradient-to-b from-cyan-400/50 to-cyan-400/10"
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
