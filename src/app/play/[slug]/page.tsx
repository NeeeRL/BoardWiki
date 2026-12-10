import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { games } from "@/data/games";

export const metadata = { title: "プレイ画面" };
export const dynamicParams = false;

export function generateStaticParams() {
  return games.map(({ slug }) => ({ slug }));
}

export default async function PlayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = games.find((entry) => entry.slug === slug);

  if (!game) notFound();

  return (
    <Container className="simple-page">
      <div className="play-screen">
        <h1>{game.title}</h1>
        {/* TODO: 採用したゲームの静的配信物をこの表示枠に組み込む。 */}
        <p>ゲームは準備中です</p>
      </div>
      <section>
        <h2>遊び方</h2>
        <Link className="text-link" href={`/games/${game.slug}/#rules`}>
          ゲーム詳細で遊び方を見る
        </Link>
      </section>
      <section>
        <h2>ライセンス</h2>
        <Link className="text-link" href="/licenses/">ライセンス情報を見る</Link>
      </section>
    </Container>
  );
}
