import { Navigation } from "@/components/layout/Navigation";
import { games } from "@/data/games";

export function GameNavigation() {
  return (
    <Navigation
      label="ゲーム一覧"
      items={games.map(({ slug, title }) => ({ label: title, href: `/games/${slug}/` }))}
    />
  );
}
