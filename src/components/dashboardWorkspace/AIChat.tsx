"use client";

import { useState } from "react";
import { Send, Bot, User } from "lucide-react";

export default function AIChat() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm your HackMind AI Copilot. Ask me anything about this project.",
    },
  ]);

  async function sendMessage() {
    if (!message.trim()) return;

    const userMessage = {
      role: "user",
      text: message,
    };

    setMessages((prev) => [...prev, userMessage]);

    const prompt = message;

    setMessage("");

    // Temporary fake response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "AI Chat backend will be connected next. This is the UI preview.",
        },
      ]);
    }, 700);
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-[#0d1117] p-8">

      <div className="mb-6 flex items-center gap-3">

        <Bot className="text-cyan-400" />

        <h2 className="text-2xl font-bold text-white">
          AI Copilot
        </h2>

      </div>

      <div className="mb-6 h-[400px] space-y-4 overflow-y-auto rounded-2xl bg-black/20 p-5">

        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex gap-3 ${
              m.role === "assistant"
                ? ""
                : "justify-end"
            }`}
          >
            {m.role === "assistant" && (
              <Bot
                size={20}
                className="mt-1 text-cyan-400"
              />
            )}

            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                m.role === "assistant"
                  ? "bg-cyan-500/10 text-zinc-200"
                  : "bg-blue-600 text-white"
              }`}
            >
              {m.text}
            </div>

            {m.role === "user" && (
              <User
                size={20}
                className="mt-1 text-white"
              />
            )}
          </div>
        ))}

      </div>

      <div className="flex gap-4">

        <input
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") sendMessage();
          }}
          placeholder="Ask HackMind AI..."
          className="flex-1 rounded-xl border border-white/10 bg-black/30 px-5 py-4 text-white outline-none"
        />

        <button
          onClick={sendMessage}
          className="rounded-xl bg-cyan-500 px-6 text-white"
        >
          <Send size={18} />
        </button>

      </div>

    </section>
  );
}