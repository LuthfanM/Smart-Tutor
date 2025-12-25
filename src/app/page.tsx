import { ExamLayout } from "@/components/layouts/ExamLayout";
import { QuestionPanel } from "@/components/panels/QuestionPanel";
import { ChatPanel } from "@/components/panels/ChatPanel";
import { question } from "@/lib/mock";
import { normalizeQuestion } from "@/helpers/normalize";

const q = normalizeQuestion(question);

export default function Home() {
  if (!q) {
    return (
      <main className="h-dvh w-screen overflow-hidden">
        <div className="flex h-full items-center justify-center text-sm text-slate-600">
          Data not found
        </div>
      </main>
    );
  }

  return (
    <main className="h-dvh w-screen overflow-hidden">
      <ExamLayout
        question={<QuestionPanel topic={q.topic} difficulty={q.difficulty} />}
        chat={<ChatPanel />}
      />
    </main>
  );
}
