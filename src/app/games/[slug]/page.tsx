import { notFound } from "next/navigation";
import { games } from "@/data/games";
import { GameDetailTemplate } from "@/features/games/GameDetailTemplate";

export const dynamicParams = false;

export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }));
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = games.find((entry) => entry.slug === slug);

  if (!game) notFound();

  return <GameDetailTemplate game={game} />;
}
