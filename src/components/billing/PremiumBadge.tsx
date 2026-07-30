"use client";

import { Crown } from "lucide-react";
import { useSubscription } from "@/hooks/useSubscription";

export default function PremiumBadge() {
  const { subscription } = useSubscription();

  if (!subscription?.is_pro) {
    return (
        <div
            className="
                hidden
                sm:flex
                items-center
                rounded-full
                border
                border-blue-500/30
                bg-gradient-to-r
                from-blue-500/10
                via-purple-500/10
                to-cyan-400/10
                px-3
                py-2
                backdrop-blur-xl
                animate-pulse
                shadow-[0_0_25px_rgba(59,130,246,0.35)]
            "
            >
            <span
                className="
                text-sm
                font-medium
                text-blue-200
                "
            >
                Basic
            </span>
        </div>
    );
  }

  return (
    <div
      className="
        hidden sm:flex items-center gap-1.5 rounded-full
        border border-amber-400/30
        bg-gradient-to-r
        from-amber-400/10
        via-yellow-400/10
        to-amber-400/10
        px-3.5 py-2
      "
    >
      <Crown size={14} className="text-amber-400" />

      <span className="text-sm font-semibold tracking-wide text-amber-300">
        PRO
      </span>
    </div>
  );
}