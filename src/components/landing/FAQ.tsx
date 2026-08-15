"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What is HackMind AI Copilot?",
    answer:
      "HackMind AI Copilot is an AI copilot that turns a startup or project idea into an implementation-ready blueprint. It combines planning, research, technical architecture, critical evaluation and pitch generation into one workflow, then produces a HackMind AI branded report and an engineering starter prompt.",
  },
  {
    question: "Who is it built for?",
    answer:
      "Students, hackathon participants, startup founders, developers and anyone looking to build high-quality projects faster.",
  },
  {
    question: "How many AI agents does it use, and what do they do?",
    answer:
      "HackMind runs five specialized agents: Planner (roadmap & features), Research (market & competitor analysis), Architecture (system design, database, API and deployment), Judge (feasibility & risk evaluation), and Pitch Deck (investor-ready pitch). They collaborate automatically to produce one complete project report.",
  },
  {
    question: "What does HackMind actually generate?",
    answer:
      "For every idea, HackMind generates a full roadmap, market research, a technical architecture, a judge evaluation with a score, and a pitch deck \u2014 compiled into a single HackMind AI branded PDF, plus a starter prompt you can hand to a coding LLM.",
  },
  {
    question: "What is the HackMind AI PDF?",
    answer:
      "It's a branded project intelligence report that includes everything generated across the workflow \u2014 roadmap, research, system architecture, judge feedback and pitch deck \u2014 in one document you can download and share.",
  },
  {
    question: "What is the Starter Prompt, and how do I use it?",
    answer:
      "The Starter Prompt is an engineering brief generated from your project report. Use it together with the HackMind PDF: hand both to a coding LLM \u2014 such as Claude Code, Cursor, Windsurf, Codex, Gemini or ChatGPT \u2014 to begin implementing the project. HackMind prepares the blueprint; your coding LLM writes the code.",
  },
  {
    question: "Is HackMind free?",
    answer:
      "Yes. The Free plan lets you generate up to 3 AI-powered projects every week, view and save your projects. HackMind Pro is ₹99/month and adds unlimited generations, branded PDF export and Apply AI Suggestions for editing your project with AI.",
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
