<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# BoardWiki 開発ルール

## 目的と作業範囲

学校のチーム開発で、ボードゲームの紹介・遊び方・歴史・クイズを扱う情報サイトを制作する。
Codex の担当は初期設定、共通 UI、ページとデータのテンプレート、検証環境までとする。
ゲーム紹介文・ルール・クイズ・採点・OSS ゲームの取得や組み込み・改造・Bot は人間が担当する。
人間の担当箇所は `TODO` で明示し、作業前に既存の変更を確認する。

## 技術スタックと配置

Next.js App Router、React、TypeScript、Tailwind CSS、pnpm を使用する。
Docker の Debian 系 Node.js イメージでビルドし、Nginx で静的配信する。CI には GitHub Actions を使用する。

| ディレクトリ | 責務 |
| --- | --- |
| `src/app/` | ルーティング、共通レイアウト、メタデータ、グローバル CSS |
| `src/components/layout/` | サイト共通のヘッダー、フッター、ナビゲーション、ページ枠 |
| `src/components/ui/` | ボタンやカードなど、props を受け取る共通 UI |
| `src/features/` | ホーム、ゲーム、クイズごとのページ構成 |
| `src/data/` | リポジトリ内で管理するゲーム・クイズデータ |
| `src/types/`・`src/lib/` | 共通の型・純粋な共通処理 |
| `games/`・`public/play/` | 採用ゲームの情報・静的配信物 |
| `licenses/` | 採用バージョンのライセンスとクレジットの原本 |
| `docker/`・`.github/workflows/` | Nginx 設定・CI |
| `docs/` | 仕様とデザイン資料 |

## 実装とチーム開発

- 実装前に `docs/` と既存コードを確認する。矛盾や実装結果に影響する不明点はチームに確認する。
- コンポーネントとそのファイルは PascalCase、変数と関数は camelCase、URL の slug は小文字英数字とハイフンを使う。App Router の規約ファイル名は `page.tsx` などの規約に従う。
- 共通 UI は props でデータを受け取り、ゲーム固有のデータ取得やページ構成は `src/features/` またはページ側に置く。
- Server Components を既定とする。状態、イベント処理、ブラウザ API が必要な小さなコンポーネントだけに `"use client"` を付ける。
- `output: "export"` で `out/` を出力する。動的セグメントは `generateStaticParams()` でビルド時に列挙する。リクエスト時のサーバー処理、認証、DB、Server Actions を前提としない。
- OSS 採用前に対象のタグやコミットのライセンス、著作権表示、素材の条件、静的配信可否を確認する。作業手順は [README](README.md) に従う。
- 変更は必要な範囲に絞り、依存追加には理由を書く。全文の書き換えや担当外の機能追加はチームに確認する。
- ブランチとコミットは `{status}/{英語のハイフン区切り}`。種別は Commitizen の `feat`、`fix`、`docs` などを使う。
