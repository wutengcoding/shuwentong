export type QuestionType = "single" | "multi" | "likert" | "open";

export type SurveyQuestion = {
  id: string;
  title: string;
  type: QuestionType;
  options?: string[];
  intent: string;
};

export type AIAnswer = {
  questionId: string;
  summary: string;
  highlights: string[];
  confidence: number;
};

export type Insight = {
  title: string;
  detail: string;
  impact: string;
};

export type WorkflowStatus = "idle" | "loading" | "success" | "error";
