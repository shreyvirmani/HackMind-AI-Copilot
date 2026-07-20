"use client";

import { useState } from "react";
import { Bot, Sparkles, X } from "lucide-react";
import ChatWindow from "./ChatWindow";

export default function FloatingChat() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating Button */}

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="
            fixed
            bottom-6
            right-6
            z-[999]
            group
            flex
            items-center
            gap-3
            rounded-full
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            px-6
            py-4
            text-white
            shadow-[0_15px_50px_rgba(6,182,212,0.45)]
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-cyan-500/40
          "
        >
          <Sparkles
            size={18}
            className="group-hover:rotate-12 transition"
          />

          <span className="font-semibold">
            Ask HackMind AI
          </span>
        </button>
      )}

      {/* Chat Window */}

      <div
        className={`
          fixed
          bottom-6
          right-6
          z-[999]
          flex
          w-[430px]
          max-w-[calc(100vw-24px)]
          flex-col
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-[#0b0f17]/95
          backdrop-blur-2xl
          shadow-[0_25px_80px_rgba(0,0,0,0.6)]
          transition-all
          duration-300

          ${
            open
              ? "pointer-events-auto translate-y-0 opacity-100 h-[80vh] max-h-[760px]"
              : "pointer-events-none translate-y-10 opacity-0 h-0"
          }
        `}
      >
        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">

          <div className="flex items-center gap-4">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/20">

              <Bot
                className="text-cyan-400"
                size={22}
              />

            </div>

            <div>

              <h2 className="font-bold text-white">
                HackMind AI
              </h2>

              <div className="mt-1 flex items-center gap-2">

                <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />

                <p className="text-xs text-zinc-400">
                  AI Copilot Online
                </p>

              </div>

            </div>

          </div>

          <button
            onClick={() => setOpen(false)}
            className="
              rounded-xl
              p-2
              text-zinc-400
              transition
              hover:bg-white/10
              hover:text-white
            "
          >
            <X size={18} />
          </button>

        </div>

        <ChatWindow />

      </div>
    </>
  );
}