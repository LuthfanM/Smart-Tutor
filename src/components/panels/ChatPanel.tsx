"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { mockAi } from "@/lib/mock";
import { ChatBubble } from "@/components/views/ChatBubble";
import { TypingDots } from "@/components/views/TypingDots";
import { uid } from "@/utils/func";
import { MessageType } from "@/types/general";

export function ChatPanel() {
  const [messages, setMessages] = useState<MessageType[]>([
    {
      id: uid(),
      role: "ai",
      text: "Hi! I’m Jojo. Ask me for a hint or the steps.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  const canSend = useMemo(
    () => input.trim().length > 0 && !typing,
    [input, typing]
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function pushUser(text: string) {
    setMessages((prev) => [...prev, { id: uid(), role: "user", text }]);
  }

  function pushAi(text: string) {
    setMessages((prev) => [...prev, { id: uid(), role: "ai", text }]);
  }

  function simulateAiResponse(kind: "hint" | "steps" | "custom") {
    setTyping(true);

    window.setTimeout(() => {
      if (kind === "hint") pushAi(mockAi.hint);
      else if (kind === "steps") pushAi(mockAi.steps);
      else pushAi(mockAi.hint);
      setTyping(false);
    }, 1500);
  }

  function onHint() {
    if (typing) return;
    pushUser("Give me a hint");
    simulateAiResponse("hint");
  }

  function onSteps() {
    if (typing) return;
    pushUser("Reveal the steps");
    simulateAiResponse("steps");
  }

  function onSend() {
    const text = input.trim();
    if (!text || typing) return;
    setInput("");
    pushUser(text);
    simulateAiResponse("custom");
  }

  return (
    <div className="flex h-full min-h-0 flex-col rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <div className="border-b border-slate-200 px-4 py-3">
        <div className="hidden md:block text-sm font-semibold text-slate-900">
          Ask Jojo
        </div>
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={onHint}
            disabled={typing}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Give me a hint
          </button>
          <button
            type="button"
            onClick={onSteps}
            disabled={typing}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Reveal the steps
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4">
        <div className="space-y-3">
          {messages.map((m) => (
            <ChatBubble key={m.id} role={m.role} content={m.text} />
          ))}

          {typing && <ChatBubble role="ai" content={<TypingDots />} />}

          <div ref={bottomRef} />
        </div>
      </div>

      <div className="border-t border-slate-200 p-3">
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question…"
            rows={1}
            className="max-h-28 flex-1 resize-none rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-slate-400"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                onSend();
              }
            }}
          />
          <button
            type="button"
            onClick={onSend}
            disabled={!canSend}
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
          >
            Send
          </button>
        </div>

        <div className="mt-2 text-xs text-slate-500">
          Tip: Press Enter to send, Shift+Enter for a new line.
        </div>
      </div>
    </div>
  );
}
