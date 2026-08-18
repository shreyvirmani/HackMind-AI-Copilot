"use client";

import { Crown, Gem, Sparkles } from "lucide-react";

import { useSubscription } from "@/hooks/useSubscription";


export default function SubscriptionCard() {

  const {
    subscription,
    loading,
  } = useSubscription();


  const plan = subscription?.plan ?? "free";
  const isPro = plan === "pro";
  const isMax = plan === "max";


  if (loading) {

    return (
      <div
        className="
          h-64
          animate-pulse
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
        "
      />
    );

  }


  const planLabel =
    isMax ? "MAX Plan" : isPro ? "PRO Plan" : "Free Plan";

  const planTagline =
    isMax
      ? "Unlimited generations. Everything unlocked."
      : isPro
        ? "Your AI workspace is unlocked."
        : "Upgrade to unlock advanced AI capabilities.";

  const usageLine =
    isMax
      ? "Unlimited generations"
      : `${subscription?.generations_used ?? 0} / ${
          subscription?.generations_limit ?? (isPro ? 15 : 3)
        } generations used this week`;


  return (

    <div
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-gradient-to-br
        from-blue-500/10
        via-purple-500/10
        to-cyan-500/10
        p-6
        backdrop-blur-xl
      "
    >


      {/* Glow */}

      <div
        className="
          pointer-events-none
          absolute
          -right-20
          -top-20
          h-60
          w-60
          rounded-full
          bg-blue-500/20
          blur-3xl
        "
      />



      <div
        className="
          relative
          flex
          items-start
          justify-between
        "
      >


        <div>

          <div
            className="
              mb-3
              flex
              items-center
              gap-2
            "
          >

            {isMax && <Gem size={20} className="text-violet-300" />}
            {isPro && !isMax && <Crown size={20} className="text-amber-400" />}


            <h2
              className="
                text-xl
                font-bold
                text-white
              "
            >
              {planLabel}
            </h2>


          </div>




          <p
            className="
              text-sm
              text-zinc-400
            "
          >

            {planTagline}

          </p>

          <p className="mt-2 text-xs text-zinc-500">
            {usageLine}
          </p>


        </div>




        <div
          className={`
            rounded-full
            px-3
            py-1
            text-xs
            font-semibold
            ${
              isMax
                ? "bg-violet-400/10 text-violet-200 border border-violet-400/30"
                : isPro
                  ? "bg-amber-400/10 text-amber-300 border border-amber-400/30"
                  : "bg-blue-400/10 text-blue-300 border border-blue-400/30"
            }
          `}
        >

          {
            isMax
              ? "MAX"
              : isPro
                ? "ACTIVE"
                : "BASIC"
          }

        </div>


      </div>




      {/* Benefits */}

      <div
        className="
          mt-6
          grid
          gap-3
          sm:grid-cols-2
        "
      >

        {
          [
            "AI Startup Planner",
            "Research Agent",
            "AI Judge Evaluation",
            isPro || isMax ? "Premium PDF Reports" : "Project Reports",
          ].map((item) => (

            <div
              key={item}
              className="
                flex
                items-center
                gap-2
                text-sm
                text-zinc-300
              "
            >

              <Sparkles
                size={15}
                className="text-cyan-400"
              />

              {item}

            </div>

          ))
        }


      </div>

    </div>

  );

}
