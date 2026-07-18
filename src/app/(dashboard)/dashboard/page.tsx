"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import Hero from "@/components/dashboard/Hero";
import PromptComposer from "@/components/dashboard/PromptComposer";
import QuickTemplates from "@/components/dashboard/QuickTemplates";
import RecentProjects from "@/components/dashboardWorkspace/RecentProjects";

import { useAuth } from "@/providers/AuthProvider";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-zinc-400">
          Loading...
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-10">
      <Hero />

      <PromptComposer />

      <QuickTemplates />

      <RecentProjects />
    </div>
  );
}