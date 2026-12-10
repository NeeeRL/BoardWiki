import Image from "next/image";
import { Navigation } from "@/components/layout/Navigation";
import { WikiLayout } from "@/components/layout/WikiLayout";
import { Button } from "@/components/ui/Button";
import type { Game } from "@/types/game";
import { GameNavigation } from "./GameNavigation";

export function GameDetailTemplate({ game }: { game: Game }) {
  return (
    <WikiLayout navigation={<GameNavigation />}>
      <div className="content-placeholder relative">
        {game.image && <Image src={game.image.src} alt={game.image.alt} fill className="object-cover" />}
      </div>
      <h1>{game.title}</h1>
      <Button href={`/play/${game.slug}/`}>プレイ画面を開く</Button>
      <Navigation
        label="目次"
        items={[
          { label: "ゲーム紹介", href: "#overview" },
          { label: "遊び方", href: "#rules" },
          { label: "歴史", href: "#history" },
        ]}
      />
      <section id="overview">
        <h2>ゲーム紹介</h2>
        {/* TODO: 紹介文とプレイ人数を追加する。 */}
        <p>{game.summary || "紹介文の掲載予定"}</p>
      </section>
      <section id="rules">
        <h2>遊び方</h2>
        {/* TODO: ルール解説を追加する。 */}
        <p>ルール解説の掲載予定</p>
      </section>
      <section id="history">
        <h2>歴史</h2>
        {/* TODO: ゲームの歴史を追加する。 */}
        <p>歴史の掲載予定</p>
      </section>
    </WikiLayout>
  );
}
