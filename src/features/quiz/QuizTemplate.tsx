import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import type { Quiz } from "@/types/quiz";

export function QuizTemplate({ quiz }: { quiz: Quiz }) {
  return (
    <Container className="simple-page">
      <h1>{quiz.title}</h1>
      <section>
        <h2>問題</h2>
        {/* TODO: 担当者が問題表示、回答と採点の仕組みを実装する。 */}
        <p>クイズ問題の掲載予定</p>
      </section>
      <Button href="/games/">ゲーム一覧に戻る</Button>
    </Container>
  );
}
