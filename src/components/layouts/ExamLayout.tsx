"use client";

import { useMemo, useState } from "react";

type ExamLayoutProps = {
  question: React.ReactNode;
  chat: React.ReactNode;
};

export function ExamLayout({ question, chat }: ExamLayoutProps) {
  const [chatOpen, setChatOpen] = useState(false);

  const overlayClass = useMemo(() => {
    return chatOpen
      ? "translate-y-0 opacity-100"
      : "translate-y-full opacity-100";
  }, [chatOpen]);

  return (
    <div className="h-full w-full overflow-hidden bg-slate-50">
      <div className="mx-auto hidden h-full gap-6 px-6 py-8 lg:grid lg:grid-cols-5">
        <section className="col-span-3 h-full min-h-0">{question}</section>
        <aside className="col-span-2 h-full min-h-0">{chat}</aside>
      </div>

      <div className="mx-auto flex h-full max-w-3xl flex-col px-4 py-8 lg:hidden">
        <section className="flex-1 min-h-0">{question}</section>

        <button
          type="button"
          onClick={() => setChatOpen(true)}
          className="fixed bottom-6 right-6 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-lg active:scale-[0.99]"
          aria-label="Ask Jojo"
        >
          Ask Jojo
        </button>

        {chatOpen && (
          <div className="fixed inset-0 z-50">
            <button
              type="button"
              className="absolute inset-0 bg-black/40"
              onClick={() => setChatOpen(false)}
              aria-label="Close chat backdrop"
            />

            <div
              className={[
                "absolute bottom-0 left-0 right-0",
                "h-[82dvh] rounded-t-2xl bg-white shadow-2xl ring-1 ring-slate-200",
                "transition-transform duration-200",
                overlayClass,
              ].join(" ")}
              role="dialog"
              aria-modal="true"
            >
              <div className="flex items-center justify-between px-4 py-3">
                <div className="text-sm font-semibold text-slate-900">
                  Ask Jojo
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
                >
                  Close
                </button>
              </div>
              <div className="flex flex-col h-[calc(82dvh-52px)] overflow-hidden">
                {chat}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
