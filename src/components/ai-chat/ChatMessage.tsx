"use client";

import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export default function ChatMessage({
  role,
  content,
}: ChatMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={`flex items-start gap-3 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      {!isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-500/20">
          <Bot size={18} className="text-cyan-400" />
        </div>
      )}

      <div
        className={`max-w-[80%] rounded-2xl px-5 py-3 text-sm leading-7 ${
          isUser
            ? "rounded-br-md bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
            : "rounded-bl-md border border-white/10 bg-white/5 text-zinc-200"
        }`}
      >
        {content}
      </div>

      {isUser && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
          <User size={18} className="text-white" />
        </div>
      )}
    </div>
  );
}