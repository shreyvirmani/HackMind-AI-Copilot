"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Check, X, Sparkles, Loader2 } from "lucide-react";

import { useAuth } from "@/providers/AuthProvider";
import { useSubscription } from "@/hooks/useSubscription";
import { useRazorpayCheckout } from "@/hooks/useRazorpayCheckout";
import BackButton from "@/components/layout/BackButton";

const FREE_FEATURES: { label: string; included: boolean }[] = [
  { label: "Create an account", included: true },
  { label: "3 project generations / week", included: true },
  { label: "View generated projects", included: true },
  { label: "Save your projects", included: true },
  { label: "PDF export", included: false },
  { label: "AI suggestions & project editing", included: false },
];

const PRO_FEATURES: string[] = [
  "Unlimited project generations",
  "Full 5-agent pipeline: Planner, Research, Architecture, Judge & Pitch Deck",
  "Full project editing",
  "AI suggestions",
  "Unlimited saved projects",
  "Premium PDF export",
  "Future updates included",
];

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

  const isPro = subscription?.is_pro;

  if (authLoading || subLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
        <Loader2 className="h-8 w-8 animate-spin text-cyan-400" />
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050505] px-6 py-16 text-white">
      <div className="relative z-10 mx-auto max-w-5xl"><BackButton /></div>
      <div
        className="
          pointer-events-none absolute -top-48 left-1/2 h-[500px] w-[500px]
          -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[140px]
        "
      />

      <div className="relative mx-auto mt-8 max-w-5xl">
        <div className="text-center">
          <span className="rounded-full bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
            Pricing
          </span>

          <h1 className="mt-6 text-4xl font-bold sm:text-5xl">
            Simple, honest pricing
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-zinc-400">
            Try HackMind AI free. Upgrade to Pro whenever you&apos;re ready to
            build without limits.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {/* Free plan */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <h2 className="text-lg font-semibold text-zinc-300">Free</h2>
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
              {FREE_FEATURES.map((f) => (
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
                    className={f.included ? "text-zinc-200" : "text-zinc-600"}
                  >
                    {f.label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-zinc-400">
              {subLoading
                ? "Loading your usage..."
                : isPro
                  ? "You're on Pro \u2014 no Free-plan limits apply."
                  : `${subscription?.generations_used ?? 0} / ${
                      subscription?.generations_limit ?? 3
                    } generations used this week`}
            </div>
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
              Everything HackMind AI can do, with no artificial limits.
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
              onClick={() => startCheckout(1)}
              disabled={isPro || checkoutLoading || subLoading}
              className="
                mt-8 flex w-full items-center justify-center gap-2 rounded-xl
                bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3
                font-semibold text-white transition-all hover:scale-[1.02]
                disabled:cursor-not-allowed disabled:opacity-60
              "
            >
              {checkoutLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Opening checkout...
                </>
              ) : isPro ? (
                "You're already Pro"
              ) : (
                "Upgrade to Pro"
              )}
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
