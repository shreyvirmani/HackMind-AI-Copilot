"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BackButton({ fallback = "/dashboard" }: { fallback?: string }) {
  const router = useRouter();

  function handleBack() {
    if (window.history.length > 1) router.back();
    else router.push(fallback);
  }

  return (
    <button type="button" onClick={handleBack} aria-label="Go back" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/10 hover:text-white">
      <ArrowLeft size={16} />
      Back
    </button>
  );
}
