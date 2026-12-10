import { GameCard } from "@/components/ui/GameCard";
import { games } from "@/data/games";

export function GameList() {
  return (
    <ul className="game-list">
      {games.map(({ slug, title, summary, image }) => (
        <li key={slug}>
          <GameCard title={title} summary={summary} image={image} href={`/games/${slug}/`} />
        </li>
      ))}
    </ul>
  );
}
