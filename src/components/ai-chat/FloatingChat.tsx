"use client";

import { useState } from "react";

import {
  Bot,
  Sparkles,
  ChevronDown,
} from "lucide-react";

import ChatWindow from "./ChatWindow";


interface FloatingChatProps {
  projectId: number;
  onProjectUpdate?: () => void;
}


export default function FloatingChat({

  projectId,

  onProjectUpdate,

}: FloatingChatProps) {


  const [open, setOpen] = useState(false);



  return (
    <>


      {!open && (

        <button
          onClick={() => setOpen(true)}
          className="
            fixed
            bottom-7
            right-7
            z-[999]
            flex
            items-center
            gap-4
            rounded-full
            border
            border-cyan-400/20
            bg-[#0b1220]/90
            px-6
            py-4
            backdrop-blur-2xl
            shadow-[0_18px_60px_rgba(6,182,212,0.35)]
            transition-all
            duration-300
            hover:scale-105
            hover:border-cyan-400/40
          "
        >

          <div
            className="
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-full
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              shadow-lg
            "
          >

            <Bot
              size={24}
              className="text-white"
            />

          </div>


          <div className="text-left">

            <p className="font-semibold text-white">
              HackMind AI
            </p>

            <p className="text-xs text-cyan-300">
              Ask your AI Co-Founder
            </p>

          </div>


          <Sparkles
            size={18}
            className="animate-pulse text-cyan-300"
          />


        </button>

      )}






      <div

        className={`

          fixed
          bottom-6
          right-6
          z-[999]

          flex
          w-[480px]
          max-w-[calc(100vw-20px)]

          flex-col

          overflow-hidden

          rounded-3xl

          border
          border-cyan-500/20

          bg-[#0b1220]/95

          backdrop-blur-3xl

          shadow-[0_30px_90px_rgba(0,0,0,0.65)]

          transition-all
          duration-300


          ${
            open

              ? "pointer-events-auto opacity-100 scale-100 translate-y-0 h-[82vh] max-h-[760px]"

              : "pointer-events-none opacity-0 scale-95 translate-y-10 h-0"
          }

        `}

      >




        <div
          className="
            flex
            items-center
            justify-between
            border-b
            border-cyan-500/20
            bg-[#111827]/90
            px-6
            py-5
          "
        >


          <div className="flex items-center gap-4">


            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
              "
            >

              <Bot
                size={24}
                className="text-white"
              />

            </div>



            <div>

              <h2 className="text-lg font-bold text-white">
                HackMind AI Copilot
              </h2>


              <p className="text-xs text-zinc-400">
                Your AI Startup Co-Founder
              </p>


              <div className="mt-2 flex items-center gap-2">

                <div className="h-2 w-2 animate-pulse rounded-full bg-green-400"/>

                <span className="text-xs text-green-300">
                  Online
                </span>

              </div>


            </div>


          </div>





          <button

            onClick={() => setOpen(false)}

            className="
              rounded-xl
              p-2.5
              text-zinc-400
              hover:bg-white/10
              hover:text-white
            "

          >

            <ChevronDown size={22}/>

          </button>



        </div>





        <div className="flex-1 overflow-hidden">


          <ChatWindow

            projectId={projectId}

            onProjectUpdate={onProjectUpdate}

          />


        </div>



      </div>


    </>
  );

}