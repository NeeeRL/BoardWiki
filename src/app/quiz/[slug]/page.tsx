import { notFound } from "next/navigation";
import { quizzes } from "@/data/quizzes";
import { QuizTemplate } from "@/features/quiz/QuizTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return quizzes.map(({ slug }) => ({ slug }));
}

export default async function QuizPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const quiz = quizzes.find((entry) => entry.slug === slug);

  if (!quiz) notFound();

  return <QuizTemplate quiz={quiz} />;
}
