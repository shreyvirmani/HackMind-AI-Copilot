"use client";

import { Crown, Sparkles } from "lucide-react";

import { useSubscription } from "@/hooks/useSubscription";


export default function SubscriptionCard() {

  const {
    subscription,
    loading,
  } = useSubscription();



  const isPro =
    subscription?.is_pro ?? false;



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

            {
              isPro && (
                <Crown
                  size={20}
                  className="text-amber-400"
                />
              )
            }


            <h2
              className="
                text-xl
                font-bold
                text-white
              "
            >
              {
                isPro
                  ? "PRO Plan"
                  : "Free Plan"
              }
            </h2>


          </div>





          <p
            className="
              text-sm
              text-zinc-400
            "
          >

            {
              isPro
                ? "Your AI workspace is unlocked."
                : "Upgrade to unlock advanced AI capabilities."
            }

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
              isPro
                ? "bg-amber-400/10 text-amber-300 border border-amber-400/30"
                : "bg-blue-400/10 text-blue-300 border border-blue-400/30"
            }
          `}
        >

          {
            isPro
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
            "Premium Reports",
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