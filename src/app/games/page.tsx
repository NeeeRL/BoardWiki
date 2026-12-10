import { Container } from "@/components/layout/Container";
import { GameList } from "@/features/games/GameList";

export const metadata = { title: "ゲーム一覧" };

export default function GamesPage() {
  return (
    <Container className="simple-page">
      <h1>ゲーム一覧</h1>
      <section className="game-panel">
        <h2>掲載ゲーム</h2>
        <GameList />
      </section>
    </Container>
  );
}
