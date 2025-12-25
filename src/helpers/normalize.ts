import { Question, QuestionInput } from "@/types/general";

export function normalizeQuestion(input: QuestionInput): Question | null {
  if (!input) return null;
  return Array.isArray(input) ? input[0] ?? null : input;
}