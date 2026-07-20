"use client";

import { useEffect, useRef, useState } from "react";

import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestions = [
  "Improve my roadmap",
  "Increase judge score",
  "Suggest monetization",
  "Generate hackathon tips",
];

export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "👋 Welcome back! I already understand your current project. Ask me anything about your roadmap, research, judging score or pitch deck.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    if (!text.trim()) return;

    const updated = [
      ...messages,
      {
        role: "user" as const,
        content: text,
      },
    ];

    setMessages(updated);

    setLoading(true);

    // Backend connection comes next
    setTimeout(() => {
      setMessages([
        ...updated,
        {
          role: "assistant",
          content:
            "🚀 Gemini integration comes next. This floating AI is now fully functional and ready to be connected to your backend.",
        },
      ]);

      setLoading(false);
    }, 1200);
  }

  return (
    <div className="flex h-full flex-col">

      {/* Messages */}

      <div className="flex-1 overflow-y-auto px-6 py-5">

        <div className="space-y-6">

          {messages.map((message, index) => (
            <ChatMessage
              key={index}
              role={message.role}
              content={message.content}
            />
          ))}

          {messages.length === 1 && (
            <div>

              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
                Suggested Prompts
              </p>

              <div className="flex flex-wrap gap-3">

                {suggestions.map((item) => (
                  <button
                    key={item}
                    onClick={() => sendMessage(item)}
                    className="
                      rounded-full
                      border
                      border-cyan-500/20
                      bg-cyan-500/10
                      px-4
                      py-2
                      text-sm
                      text-cyan-300
                      transition
                      hover:bg-cyan-500/20
                    "
                  >
                    {item}
                  </button>
                ))}

              </div>

            </div>
          )}

          {loading && (
            <div className="flex items-center gap-2">

              <div className="h-2 w-2 animate-bounce rounded-full bg-cyan-400" />

              <div
                className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
                style={{ animationDelay: "150ms" }}
              />

              <div
                className="h-2 w-2 animate-bounce rounded-full bg-cyan-400"
                style={{ animationDelay: "300ms" }}
              />

              <span className="ml-2 text-sm text-zinc-400">
                HackMind AI is thinking...
              </span>

            </div>
          )}

          <div ref={bottomRef} />

        </div>

      </div>

      {/* Sticky Input */}

      <div className="border-t border-white/10 bg-[#0b0f17]">

        <ChatInput onSend={sendMessage} />

      </div>

    </div>
  );
}