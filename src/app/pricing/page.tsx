"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Check, X, Sparkles, Gem, Loader2 } from "lucide-react";

import { useAuth } from "@/providers/AuthProvider";
import { useSubscription } from "@/hooks/useSubscription";
import { useRazorpayCheckout } from "@/hooks/useRazorpayCheckout";
import BackButton from "@/components/layout/BackButton";

const BASIC_FEATURES: { label: string; included: boolean }[] = [
  { label: "Create an account", included: true },
  { label: "3 project generations / week", included: true },
  { label: "View generated projects", included: true },
  { label: "Save your projects", included: true },
  { label: "Planner, Research, Judge & Pitch Deck agents", included: true },
  { label: "Idea Generator", included: false },
  { label: "Architecture Agent", included: false },
  { label: "PDF export", included: false },
  { label: "LLM Prompt Generator", included: false },
  { label: "AI suggestions & project editing", included: false },
];

const PRO_FEATURES: string[] = [
  "15 project generations / week",
  "Idea Generator",
  "Architecture Agent",
  "Premium PDF export",
  "LLM Prompt Generator",
  "Apply AI Suggestions",
  "Full project editing",
  "All core agents",
];

const MAX_FEATURES: string[] = [
  "Unlimited project generations",
  "Everything in Pro",
  "All premium capabilities",
  "Priority on future features",
];

type PlanId = "free" | "pro" | "max";

export default function PricingPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { subscription, loading: subLoading, refresh } = useSubscription();

  const { startCheckout, loading: checkoutLoading } = useRazorpayCheckout(
    () => {
      refresh();
      router.push("/dashboard");
    },
  );

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login?next=/pricing");
    }
  }, [authLoading, user, router]);

  const currentPlan: PlanId = (subscription?.plan as PlanId) ?? "free";

  if (authLoading || subLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
      </main>
    );
  }

  function proButtonLabel() {
    if (checkoutLoading) return "Opening checkout...";
    if (currentPlan === "pro") return "Current Plan";
    if (currentPlan === "max") return "Included in Max";
    return "Upgrade to Pro";
  }

  function maxButtonLabel() {
    if (checkoutLoading) return "Opening checkout...";
    if (currentPlan === "max") return "Current Plan";
    if (currentPlan === "pro") return "Upgrade to Max";
    return "Upgrade to Max";
  }

  const proButtonDisabled =
    checkoutLoading || currentPlan === "pro" || currentPlan === "max";
  const maxButtonDisabled = checkoutLoading || currentPlan === "max";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-6 py-16 text-white">
      <div className="relative z-10 mx-auto max-w-6xl">
        <BackButton />
      </div>
      <div
        className="
          pointer-events-none absolute -top-48 left-1/2 h-[500px] w-[500px]
          -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]
        "
      />

      <div className="relative mx-auto mt-8 max-w-6xl">
        <div className="text-center">
          <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
            Pricing
          </span>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            Simple, honest pricing
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            Try HackMind AI free. Upgrade whenever you&apos;re ready to build
            without limits.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {/* Basic plan */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-zinc-300">Basic</h2>
            <p className="mt-2 text-4xl font-bold">
              &#8377;0
              <span className="text-base font-normal text-zinc-500">
                {" "}
                / forever
              </span>
            </p>

            <p className="mt-4 text-sm text-zinc-500">
              Enough to see what HackMind AI can build for you.
            </p>

            <ul className="mt-8 space-y-4">
              {BASIC_FEATURES.map((f) => (
                <li key={f.label} className="flex items-start gap-3 text-sm">
                  {f.included ? (
                    <Check
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-400"
                    />
                  ) : (
                    <X size={18} className="mt-0.5 shrink-0 text-zinc-600" />
                  )}
                  <span
                    className={f.included ? "text-zinc-200" : "text-zinc-600 line-through"}
                  >
                    {f.label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-400">
              {currentPlan === "free"
                ? `${subscription?.generations_used ?? 0} / ${
                    subscription?.generations_limit ?? 3
                  } generations used this week`
                : "You're above Basic \u2014 no Basic-plan limits apply."}
            </div>

            <button
              disabled
              className="mt-4 w-full cursor-not-allowed rounded-xl border border-white/10 px-6 py-3 text-center font-semibold text-zinc-500"
            >
              {currentPlan === "free" ? "Current Plan" : "Basic"}
            </button>
          </div>

          {/* Pro plan */}
          <div
            className="
              relative overflow-hidden rounded-3xl border border-cyan-500/40
              bg-gradient-to-br from-blue-600/10 via-indigo-600/10 to-cyan-500/10
              p-8 backdrop-blur-xl
            "
          >
            <div className="absolute right-6 top-6 rounded-full bg-cyan-500/15 px-3 py-1 text-xs font-semibold text-cyan-300">
              Recommended
            </div>

            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              Pro <Sparkles size={16} className="text-cyan-400" />
            </h2>

            <p className="mt-2 text-4xl font-bold">
              &#8377;99
              <span className="text-base font-normal text-zinc-400">
                {" "}
                / month
              </span>
            </p>

            <p className="mt-4 text-sm text-zinc-400">
              15 generations/week and every premium capability.
            </p>

            <ul className="mt-8 space-y-4">
              {PRO_FEATURES.map((label) => (
                <li key={label} className="flex items-start gap-3 text-sm">
                  <Check size={18} className="mt-0.5 shrink-0 text-cyan-400" />
                  <span className="text-zinc-100">{label}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => startCheckout("pro", 1)}
              disabled={proButtonDisabled}
              className="
                mt-8 flex w-full items-center justify-center gap-2 rounded-xl
                bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3
                font-semibold text-white transition-all hover:scale-[1.02]
                disabled:cursor-not-allowed disabled:opacity-60
              "
            >
              {checkoutLoading && (
                <Loader2 size={18} className="animate-spin" />
              )}
              {proButtonLabel()}
            </button>

            <p className="mt-3 text-center text-xs text-zinc-500">
              Secure checkout via Razorpay. Cancel anytime.
            </p>
          </div>

          {/* Max plan */}
          <div
            className="
              relative overflow-hidden rounded-3xl border border-violet-500/40
              bg-gradient-to-br from-fuchsia-600/10 via-violet-600/10 to-purple-600/10
              p-8 backdrop-blur-xl
            "
          >
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              Max <Gem size={16} className="text-violet-300" />
            </h2>

            <p className="mt-2 text-4xl font-bold">
              &#8377;299
              <span className="text-base font-normal text-zinc-400">
                {" "}
                / month
              </span>
            </p>

            <p className="mt-4 text-sm text-zinc-400">
              No limits, ever. Built for teams who ship constantly.
            </p>

            <ul className="mt-8 space-y-4">
              {MAX_FEATURES.map((label) => (
                <li key={label} className="flex items-start gap-3 text-sm">
                  <Check
                    size={18}
                    className="mt-0.5 shrink-0 text-violet-300"
                  />
                  <span className="text-zinc-100">{label}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => startCheckout("max", 1)}
              disabled={maxButtonDisabled}
              className="
                mt-8 flex w-full items-center justify-center gap-2 rounded-xl
                bg-gradient-to-r from-fuchsia-500 to-violet-600 px-6 py-3
                font-semibold text-white transition-all hover:scale-[1.02]
                disabled:cursor-not-allowed disabled:opacity-60
              "
            >
              {checkoutLoading && (
                <Loader2 size={18} className="animate-spin" />
              )}
              {maxButtonLabel()}
            </button>

            <p className="mt-3 text-center text-xs text-zinc-500">
              Secure checkout via Razorpay. Cancel anytime.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
