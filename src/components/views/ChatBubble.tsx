import { Role } from "@/types/general";
import type { ReactNode } from "react";

type ChatBubbleProps = {
  role: Role;
  content: ReactNode;
};

export function ChatBubble({ role, content }: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <div className={isUser ? "flex justify-end" : "flex justify-start"}>
      <div
        className={[
          "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6",
          isUser
            ? "bg-slate-900 text-white"
            : "bg-slate-100 text-slate-900 ring-1 ring-slate-200",
        ].join(" ")}
      >
        {content}
      </div>
    </div>
  );
}
