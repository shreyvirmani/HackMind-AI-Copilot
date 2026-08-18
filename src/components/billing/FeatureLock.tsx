"use client";

import { useState, type ReactNode } from "react";
import { Lock } from "lucide-react";

import UpgradeModal from "@/components/billing/UpgradeModal";

interface FeatureLockProps {
  /** Whether the current user already has access -- render `children`
   * as-is when true, a locked placeholder when false. */
  unlocked: boolean;
  featureName: string;
  requiredPlan?: "pro" | "max";
  children: ReactNode;
  /** Optional custom locked-state content. Defaults to a generic
   * "locked" card sized to fill its container. */
  lockedFallback?: ReactNode;
  className?: string;
}

/**
 * Client-side gating is a UX convenience only -- every one of these
 * features is independently enforced by the backend (require_pro /
 * require_max), so this component being skipped, hidden, or bypassed
 * via devtools can't actually unlock anything.
 */
export default function FeatureLock({
  unlocked,
  featureName,
  requiredPlan = "pro",
  children,
  lockedFallback,
  className,
}: FeatureLockProps) {
  const [modalOpen, setModalOpen] = useState(false);

  if (unlocked) {
    return <>{children}</>;
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setModalOpen(true)}
        className={
          className ??
          "flex w-full items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4 text-left transition hover:border-cyan-400/30 hover:bg-white/[0.04]"
        }
      >
        {lockedFallback ?? (
          <>
            <span className="text-sm font-medium text-zinc-300">
              {featureName}
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1 text-xs font-semibold text-cyan-300">
              <Lock size={12} />
              {requiredPlan === "max" ? "Max" : "Pro"}
            </span>
          </>
        )}
      </button>

      <UpgradeModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        featureName={featureName}
        requiredPlan={requiredPlan}
      />
    </>
  );
}
