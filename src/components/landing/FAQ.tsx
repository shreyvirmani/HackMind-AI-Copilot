"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is HackMind AI Copilot?",
    answer:
      "HackMind AI Copilot is a multi-agent AI platform that helps you transform an idea into a complete hackathon or startup project using specialized AI agents.",
  },
  {
    question: "Who is it built for?",
    answer:
      "Students, hackathon participants, startup founders, developers and anyone looking to build high-quality projects faster.",
  },
  {
    question: "How many AI agents does it use?",
    answer:
      "HackMind currently uses Planner, Research, Judge and Pitch agents that collaborate automatically to produce complete project outputs.",
  },
  {
    question: "Is HackMind free?",
    answer:
      "Yes! HackMind AI Copilot offers a free Basic plan that lets you generate up to 3 AI-powered startup projects every week. If you need more, HackMind Pro is available for just ₹99/month and includes unlimited project generation, AI-powered suggestions, and premium PDF exports. Start for free and upgrade anytime as your ideas grow.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-5xl px-6 py-32">
      <div className="text-center">
        <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
          FAQ
        </p>

        <h2 className="mt-5 text-5xl font-black">Frequently Asked Questions</h2>
      </div>

      <div className="mt-16 space-y-5">
        {faqs.map((faq, index) => (
          <div
            key={faq.question}
            className="rounded-3xl border border-white/10 bg-white/[0.03]"
          >
            <button
              onClick={() => setOpen(open === index ? null : index)}
              className="flex w-full items-center justify-between p-7"
            >
              <span className="text-left text-lg font-semibold">
                {faq.question}
              </span>

              <ChevronDown
                className={`transition ${open === index ? "rotate-180" : ""}`}
              />
            </button>

            {open === index && (
              <div className="px-7 pb-7 text-zinc-400 leading-8">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
