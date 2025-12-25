type Question = {
  id: string;
  topic: string;
  difficulty: string;
  raw_text: string;
  answer_type: string;
};

type QuestionInput = Question | Question[] | null | undefined;

type Role = "user" | "ai";

type MessageType = {
  id: string;
  role: Role;
  text: string;
};

export type { MessageType, Role, Question, QuestionInput };
