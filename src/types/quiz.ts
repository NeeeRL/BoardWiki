export type QuizQuestion = {
  id: string;
  prompt: string;
  choices: string[];
  correctChoiceIndex: number;
};

export type Quiz = {
  slug: string;
  title: string;
  questions: QuizQuestion[];
};
