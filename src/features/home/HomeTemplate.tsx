import { Navigation } from "@/components/layout/Navigation";
import { WikiLayout } from "@/components/layout/WikiLayout";
import { Button } from "@/components/ui/Button";
import { GameList } from "@/features/games/GameList";
import { GameNavigation } from "@/features/games/GameNavigation";

export function HomeTemplate() {
  return (
    <WikiLayout
      navigation={<GameNavigation />}
      sidebar={
        <section>
          <h2 className="panel-heading">ゲームを探す</h2>
          <div className="content-placeholder" aria-hidden="true" />
          <Button href="/games/">詳細を見る</Button>
        </section>
      }
    >
      {/* TODO: トップのメイン画像と掲載ゲームを担当者が決める。 */}
      <div className="content-placeholder" aria-hidden="true" />
      <h1>BoardWiki</h1>
      <Navigation
        label="目次"
        items={[
          { label: "人気ゲーム", href: "#popular" },
          { label: "ライセンス", href: "/licenses/" },
        ]}
      />
      <section id="popular" className="game-panel">
        <h2>人気ゲーム</h2>
        <GameList />
      </section>
    </WikiLayout>
  );
}
