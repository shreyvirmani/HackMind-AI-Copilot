"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
}

export default function ChatInput({
  onSend,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  function handleSend() {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  }

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="p-4">

      <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-[#151922] p-3">

        <textarea
          rows={1}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask HackMind AI anything..."
          className="
            max-h-40
            min-h-[24px]
            flex-1
            resize-none
            overflow-y-auto
            bg-transparent
            text-white
            placeholder:text-zinc-500
            outline-none
          "
        />

        <button
          onClick={handleSend}
          disabled={!message.trim()}
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            text-white
            transition
            hover:scale-105
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >
          <ArrowUp size={18} />
        </button>

      </div>

    </div>
  );
}