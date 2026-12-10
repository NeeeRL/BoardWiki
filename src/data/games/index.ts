import type { Game } from "@/types/game";

// TODO: ゲーム担当者が概要と利用可能なサムネイルを追加する。
export const games: Game[] = [
  {
    slug: "othello",
    title: "オセロ",
    summary: "",
    repositoryUrl: "https://github.com/GameHelix/othello",
  },
  {
    slug: "majiang",
    title: "麻雀",
    summary: "",
    repositoryUrl: "https://github.com/kobalab/Majiang",
  },
  {
    slug: "papergames",
    title: "PaperGames",
    summary: "",
    repositoryUrl: "https://github.com/YourChaosChris/PaperGames",
  },
];
