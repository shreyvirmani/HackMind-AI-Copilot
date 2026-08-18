"use client";

import { X, Lock, Loader2 } from "lucide-react";
import Link from "next/link";

import { useRazorpayCheckout } from "@/hooks/useRazorpayCheckout";
import { useSubscription } from "@/hooks/useSubscription";

interface UpgradeModalProps {
  open: boolean;
  onClose: () => void;
  /** e.g. "Idea Generator", "PDF Export" -- used in the copy. */
  featureName: string;
  /** Which plan unlocks this feature. Defaults to "pro" since every
   * current premium feature except unlimited generations is Pro+Max. */
  requiredPlan?: "pro" | "max";
}

const PLAN_COPY = {
  pro: {
    label: "Pro",
    price: "\u20b999/month",
    blurb:
      "Unlock Idea Generator, Architecture Agent, PDF Export, LLM Prompt Generator and AI Suggestions with Pro.",
  },
  max: {
    label: "Max",
    price: "\u20b9299/month",
    blurb: "Unlock unlimited project generations with Max.",
  },
};

export default function UpgradeModal({
  open,
  onClose,
  featureName,
  requiredPlan = "pro",
}: UpgradeModalProps) {
  const { refresh } = useSubscription();
  const { startCheckout, loading } = useRazorpayCheckout(() => {
    refresh();
    onClose();
  });

  if (!open) return null;

  const copy = PLAN_COPY[requiredPlan];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="upgrade-modal-title"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-white/10 bg-[#0d1117] p-8 shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 text-zinc-500 transition hover:text-white"
        >
          <X size={20} />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600">
          <Lock size={22} className="text-white" />
        </div>

        <h2
          id="upgrade-modal-title"
          className="mt-5 text-xl font-bold text-white"
        >
          Upgrade to {copy.label}
        </h2>

        <p className="mt-2 text-sm leading-6 text-zinc-400">
          {featureName ? `${featureName} is a ${copy.label} feature. ` : ""}
          {copy.blurb}
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <button
            onClick={() => startCheckout(requiredPlan, 1)}
            disabled={loading}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Opening checkout...
              </>
            ) : (
              `Upgrade to ${copy.label} \u2014 ${copy.price}`
            )}
          </button>

          <Link
            href="/pricing"
            onClick={onClose}
            className="rounded-xl border border-white/10 px-6 py-3 text-center font-medium text-zinc-300 transition hover:bg-white/5"
          >
            View Plans
          </Link>
        </div>
      </div>
    </div>
  );
}
