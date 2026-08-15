"use client";

import { useState } from "react";
import { ArrowRight, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import BackButton from "@/components/layout/BackButton";
import { generateIdeas } from "@/services/ideas";

export default function IdeasPage() {
  const [context, setContext] = useState("");
  const [ideas, setIdeas] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  async function handleGenerate() { setLoading(true); try { setIdeas(await generateIdeas(context)); } catch (error: any) { toast.error(error?.message || "Could not generate ideas"); } finally { setLoading(false); } }
  function selectIdea(idea: any) { sessionStorage.setItem("hackmind-selected-idea", idea.solution ? `${idea.title}: ${idea.solution}` : idea.description); window.location.href = "/dashboard"; }
  return <div className="space-y-8"><BackButton /><div><p className="text-sm uppercase tracking-widest text-cyan-400">HackMind AI</p><h1 className="mt-2 text-4xl font-bold text-white">Idea Generator</h1><p className="mt-2 max-w-2xl text-zinc-400">Generate five buildable ideas, compare them, then send your choice directly to the project builder.</p></div><div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"><textarea value={context} onChange={(event) => setContext(event.target.value)} rows={5} placeholder="Example: AI + college students + productivity..." className="w-full resize-none rounded-2xl border border-white/10 bg-black/30 p-5 text-white outline-none focus:border-cyan-500/40" /><button onClick={handleGenerate} disabled={loading} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white disabled:opacity-60">{loading ? <Loader2 className="animate-spin" size={18} /> : <Sparkles size={18} />}{loading ? "Generating..." : "Generate 5 Ideas"}</button></div>{ideas.length > 0 && <div className="grid gap-5 lg:grid-cols-2">{ideas.map((idea, index) => <button key={index} onClick={() => selectIdea(idea)} className="group rounded-3xl border border-white/10 bg-[#0d1117] p-6 text-left transition hover:-translate-y-1 hover:border-cyan-400/40"><div className="flex items-start justify-between gap-4"><span className="rounded-lg bg-cyan-400/10 px-2 py-1 text-xs text-cyan-300">IDEA {index + 1}</span><ArrowRight size={18} className="text-zinc-600 transition group-hover:text-cyan-400" /></div><h2 className="mt-4 text-xl font-bold text-white">{idea.title}</h2><p className="mt-2 text-sm text-cyan-300">{idea.description}</p><p className="mt-4 text-sm leading-6 text-zinc-400">{idea.solution}</p><div className="mt-5 flex flex-wrap gap-2">{(idea.mvp_features ?? []).map((feature: string) => <span key={feature} className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">{feature}</span>)}</div><p className="mt-5 text-xs font-medium text-cyan-400">Click to use this idea →</p></button>)}</div>}</div>;
}
