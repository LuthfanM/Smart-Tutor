"use client";

import { useState } from "react";
import { MathView } from "@/components/commons/MathView";

export function QuestionPanel(props: { topic: string; difficulty: string }) {
  const [value, setValue] = useState("");
  const [submittedAnswer, setSubmittedAnswer] = useState<string | null>(null);

  function onSubmit() {
    if (!value.trim()) return;
    setSubmittedAnswer(value.trim());
  }

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      {/* Header */}
      <div className="px-6 pt-6">
        <div className="text-sm text-slate-500">
          {props.topic} • {props.difficulty}
        </div>
        <h1 className="mt-1 text-xl font-semibold text-slate-900">Exam Mode</h1>
      </div>

      <div className="mt-4 flex-1 min-h-0 overflow-y-auto px-6 pb-6">
        <MathView />
      </div>

      <div className="flex items-center gap-3 px-6">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-medium text-slate-400">Your Answer</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <div className="px-6 py-5">
        <label className="mb-2 block text-sm font-medium text-slate-700">
          Enter your answer
        </label>

        <div className="flex gap-2">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-slate-400"
            placeholder="Type your answer…"
          />
          <button
            type="button"
            onClick={onSubmit}
            className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800 active:scale-[0.98]"
          >
            Answer
          </button>
        </div>
        
        {submittedAnswer && (
          <div className="mt-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
            <div className="text-xs font-medium text-slate-500">
              Submitted answer
            </div>
            <div className="mt-1 text-sm text-slate-900">{submittedAnswer}</div>
          </div>
        )}
      </div>
    </div>
  );
}
