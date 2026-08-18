"use client";

import Link from "next/link";
import { Sparkles, Gem } from "lucide-react";

import { useSubscription } from "@/hooks/useSubscription";

function formatResetCountdown(resetsAt: string | null): string {
  if (!resetsAt) return "";

  const diffMs = new Date(resetsAt).getTime() - Date.now();
  if (diffMs <= 0) return "Resets shortly";

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

  if (days >= 1) return `Resets in ${days}d ${hours}h`;
  return `Resets in ${hours}h`;
}

export default function PlanWidget() {
  const { subscription, loading } = useSubscription();

  if (loading || !subscription) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
        <div className="h-4 w-24 animate-pulse rounded bg-white/10" />
      </div>
    );
  }

  if (subscription.is_max) {
    return (
      <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-br from-fuchsia-500/10 to-violet-500/10 p-4">
        <div className="flex items-center gap-2">
          <Gem size={14} className="text-violet-300" />
          <span className="text-sm font-semibold text-white">Max Plan</span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-zinc-400">
          Unlimited generations. Every premium capability unlocked.
        </p>
      </div>
    );
  }

  if (subscription.is_pro) {
    return (
      <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-cyan-400" />
            <span className="text-sm font-semibold text-white">Pro Plan</span>
          </div>
          <span className="text-xs text-zinc-400">
            {subscription.generations_used ?? 0} /{" "}
            {subscription.generations_limit ?? 15} this week
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-zinc-400">
          15 generations/week, PDF export & AI suggestions unlocked.
        </p>

        <Link
          href="/pricing"
          className="
            mt-3 block rounded-lg border border-violet-400/30 bg-violet-500/10
            px-3 py-2 text-center text-xs font-semibold text-violet-200
            transition-transform hover:scale-[1.02]
          "
        >
          Upgrade to Max
        </Link>
      </div>
    );
  }

  const used = subscription.generations_used ?? 0;
  const limit = subscription.generations_limit ?? 3;
  const remaining = Math.max(0, limit - used);

  return (
    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-white">Free Plan</span>
        <span className="text-xs text-zinc-400">
          {remaining} / {limit} this week
        </span>
      </div>

      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
          style={{
            width: `${limit ? Math.min(100, (used / limit) * 100) : 0}%`,
          }}
        />
      </div>

      {subscription.resets_at && (
        <p className="mt-1.5 text-[11px] text-zinc-500">
          {formatResetCountdown(subscription.resets_at)}
        </p>
      )}

      <Link
        href="/pricing"
        className="
          mt-3 block rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600
          px-3 py-2 text-center text-xs font-semibold text-white
          transition-transform hover:scale-[1.02]
        "
      >
        Upgrade Plan
      </Link>
    </div>
  );
}
