"use client";

import RecentProjects from "@/components/dashboardWorkspace/RecentProjects";
import BackButton from "@/components/layout/BackButton";

export default function MyProjectsPage() {
  return <div className="space-y-8"><BackButton /><div><p className="text-sm uppercase tracking-widest text-cyan-400">Your Workspace</p><h1 className="mt-2 text-4xl font-bold text-white">My Projects</h1><p className="mt-2 text-zinc-400">All projects generated with HackMind AI, with the same project management experience.</p></div><RecentProjects /></div>;
}
