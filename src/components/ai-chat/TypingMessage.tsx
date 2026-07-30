"use client";

import { useEffect, useState } from "react";

interface TypingMessageProps {
  text: string;
  speed?: number;
  onComplete?: () => void;
}

export default function TypingMessage({
  text,
  speed = 12,
  onComplete,
}: TypingMessageProps) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;

    setDisplayed("");

    const timer = setInterval(() => {
      index++;

      setDisplayed(text.slice(0, index));

      if (index >= text.length) {
        clearInterval(timer);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text]);

  return (
    <div className="whitespace-pre-wrap">
      {displayed}
      <span className="animate-pulse text-cyan-400">▌</span>
    </div>
  );
}
