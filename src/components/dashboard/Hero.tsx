"use client";

import {
  Sparkles,
  ArrowRight,
  BrainCircuit,
  Zap,
} from "lucide-react";

import { useRouter } from "next/navigation";


export default function Hero() {

  const router = useRouter();



  function scrollToBuilder() {

    const builder =
      document.getElementById(
        "prompt-composer"
      );


    if (builder) {

      builder.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

    }

  }





  return (

    <section
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-8
        lg:p-12
      "
    >


      <div
        className="
          absolute
          right-0
          top-0
          h-72
          w-72
          rounded-full
          bg-blue-500/20
          blur-[100px]
        "
      />




      <div
        className="
          relative
          max-w-4xl
        "
      >



        <div
          className="
            mb-6
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            border-cyan-400/20
            bg-cyan-400/10
            px-4
            py-2
            text-sm
            text-cyan-300
          "
        >

          <Sparkles size={16}/>

          HackMind AI Copilot v1.0

        </div>





        <h1
          className="
            text-4xl
            font-bold
            leading-tight
            tracking-tight
            text-white
            lg:text-6xl
          "
        >

          Turn ideas into
          <br />

          <span
            className="
              bg-gradient-to-r
              from-cyan-400
              via-blue-500
              to-purple-500
              bg-clip-text
              text-transparent
            "
          >

            winning projects with AI.

          </span>


        </h1>





        <p
          className="
            mt-6
            max-w-2xl
            text-lg
            leading-relaxed
            text-zinc-400
          "
        >

          Your AI hackathon teammate that helps you
          brainstorm ideas, research solutions,
          design architecture, evaluate concepts,
          and create submission-ready projects faster.

        </p>






        {/* Actions */}

        <div
          className="
            mt-8
            flex
            flex-wrap
            gap-4
          "
        >



          <button
            onClick={scrollToBuilder}
            className="
              group
              flex
              items-center
              gap-2
              rounded-2xl
              bg-gradient-to-r
              from-blue-500
              to-purple-600
              px-6
              py-3
              font-semibold
              text-white
              shadow-lg
              shadow-blue-500/20
              transition
              hover:scale-105
            "
          >

            Start Building


            <ArrowRight
              size={18}
              className="
                transition
                group-hover:translate-x-1
              "
            />


          </button>







          <button
            onClick={() => router.push("/copilot")}
            className="
              flex
              items-center
              gap-2
              rounded-2xl
              border
              border-white/10
              bg-white/[0.04]
              px-6
              py-3
              font-medium
              text-white
              transition
              hover:bg-white/10
            "
          >

            <BrainCircuit size={18}/>

            Explore Agents

          </button>



        </div>







        {/* Stats */}

        <div
          className="
            mt-10
            grid
            grid-cols-1
            gap-4
            sm:grid-cols-3
          "
        >


          {[

            {
              icon: BrainCircuit,
              title:"4 AI Agents",
              desc:"Plan, research, judge & pitch",
            },

            {
              icon: Zap,
              title:"Idea to Execution",
              desc:"From concept to roadmap",
            },

            {
              icon: Sparkles,
              title:"Gemini Powered",
              desc:"Advanced AI workflows",
            },

          ].map((item)=>{


            const Icon=item.icon;


            return (

              <div
                key={item.title}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/20
                  p-4
                "
              >

                <Icon
                  size={22}
                  className="text-cyan-400"
                />


                <h3
                  className="
                    mt-3
                    font-semibold
                    text-white
                  "
                >

                  {item.title}

                </h3>


                <p
                  className="
                    text-sm
                    text-zinc-500
                  "
                >

                  {item.desc}

                </p>


              </div>

            );


          })}


        </div>



      </div>


    </section>

  );

}