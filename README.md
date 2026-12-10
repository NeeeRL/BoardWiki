# BoardWiki

BoardWiki は、情報工学基礎実習でボードゲームの紹介・遊び方・歴史・クイズを制作するチーム開発プロジェクトです。このリポジトリには、静的配信の設定と、メンバーが埋めるページ・データのテンプレートがあります。[仕様書](docs/specification.md)

## !! 開発ルール !!

1. コンポーネントは原則1ファイル1コンポーネントとする。
1. ページ固有のUI(コンポーネント)は [src/features/](src/features/) に置く。
1. 複数機能から使うUIだけ [src/components/](src/components/) に置く。
1. app/page.tsx などのページファイルはなるべくコンポーネントを使い、ファイルの長さをできるだけ短くする
1. main への直接Pushを避け、Pull Requestで統合する。(そもそもできない)


## 必要なソフトウェア

- Git と動作確認用の Chrome
- ローカル開発の場合は Node.js 26 と pnpm 10.33.4
- コンテナで開発・配信する場合は Docker Deamon, Docker Compose V2 が稼働するものが必須です

## pnpm で開発する

リポジトリのルートで実行します。pnpm が未導入の場合は `npm install --global pnpm@10.33.4` で準備できます。

```sh
pnpm install
pnpm dev
```

[開発サイト](http://localhost:3000) を開きます。ファイルを保存すると変更が反映されます。依存関係を変更したときは `package.json` と `pnpm-lock.yaml` を同じ PR に含めます。

```sh
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

`pnpm build` は `out/` に静的ファイルを生成します。Tailwind CSS は公式の `@tailwindcss/postcss` プラグインを PostCSS から読み込み、ビルド時に CSS を生成します。

## Docker Compose で起動する

本番と同じ静的配信を再現します。ビルドは Debian 系 Node.js のステージで実行し、配信用のイメージは Nginx と静的ファイルで構成します。

```sh
docker compose up --build
```

[静的配信サイト](http://localhost/) を開きます。ポートは `BOARDWIKI_PORT` で変更できます。

ホットリロード付きの開発環境は別サービスで起動します。依存関係はコンテナイメージ内に梱包し、ホストのソースを読み込みながら Next.js の生成物を名前付きボリュームに置きます。

```sh
docker compose --profile dev up --build dev
```

[コンテナ開発サイト](http://localhost:3000) を開きます。ポートは `BOARDWIKI_DEV_PORT` で変更できます。pnpm の開発サーバーと同時に使う場合はポートを分けてください。停止は `docker compose --profile dev down` です。

## ディレクトリ構成

| パス | 内容 |
| --- | --- |
| `src/app/` | ページ、ルートレイアウト、404、CSS の共通値 |
| `src/components/layout/`・`src/components/ui/` | 共通レイアウトと汎用 UI |
| `src/features/{home,games,quiz}/` | ページ固有のテンプレート |
| `src/data/{games,quizzes}/`・`src/types/` | ローカルのサンプルデータと型 |
| `src/lib/` | 共通処理用の予約ディレクトリ |
| `games/`・`public/play/`・`licenses/` | ゲームごとの記録、静的配信物、ライセンス原本 |
| `docker/`・`.github/workflows/` | Nginx 設定と CI |
| `docs/` | 仕様書と書き出しデザイン |

Next.js・TypeScript・ESLint・pnpm の設定と `public/` はルートにまとめ、ローカル・CI・Docker で同じパスを使います。アプリコードは `src/` に置きます。Nginx 設定は `docker/` に集約しました。

デザインは `docs/design/Top.png`、`Header.png`、記事レイアウトの `Section 1.png`、プレイ画面の `Game.png` を参照しています。専用のモバイル図と数値の指定が届くまでは、同じ要素を縦に並べ、推定値を `src/app/globals.css` に集約します。

## ページ・コンポーネント・ゲーム情報を追加する

1. 新しいページは `src/app/パス/page.tsx` に置きます。ページ固有の構成は必要に応じて `src/features/` に置きます。
1. 共通レイアウトは `src/components/layout/`、ボタンやカードなどは `src/components/ui/` に置きます。タイトルやリンクなどは props で渡します。
1. ゲーム情報は `src/data/games/index.ts` に一意な slug、タイトル、概要、出典 URL を追加します。サムネイルを使う場合は、利用条件を確認した画像を `public/` に置き、画像のパスと代替テキストを設定します。トップ・一覧・詳細はこのデータを参照します。
1. クイズは `src/data/quizzes/index.ts` にゲームと同じ slug で登録します。問題の正解位置には 0 始まりの配列添字を使います。問題表示と採点はクイズ担当が実装します。
1. `pnpm build` のあと静的配信を起動し、`/`、`/games/`、`/games/othello/`、`/play/othello/`、`/quiz/othello/`、`/licenses/` へ直接アクセスします。未知の URL では 404 ページと HTTP 404 が返ります。

`/games/[slug]/`、`/play/[slug]/`、`/quiz/[slug]/` は `generateStaticParams()` で登録済み slug を列挙します。データやルートを追加したら再ビルドします。

## OSS ゲームを組み込む手順

1. [ゲームごとの README](games/) を参照し、候補のタグまたはコミットを決めます。仕様に沿って MIT ライセンスの版を選び、対象版の `LICENSE`、著作権表示、`NOTICE`、画像や音声と同梱依存の配布条件を確認します。
1. upstream の URL、タグまたはコミット、確認したライセンスとビルド手順を `games/<slug>/README.md` に記録します。ライセンスが曖昧な場合は採用を保留し、チームに確認します。
1. upstream の手順に沿ってビルドし、対象モードが Node.js や API の常駐なしで動作することを確認します。静的ファイルは `public/play/<slug>/game/` に配置します。Next.js が `/play/<slug>/` の `index.html` を生成するため、OSS 側の `index.html` はその配下の `/play/<slug>/game/` で配信します。
1. ライセンス原文・著作権表示は `licenses/<slug>/` に保管します。配布物にも必要な表示を含め、`/licenses/` から確認できるようにします。
1. 静的配信上でゲームと各アセットを確認し、`src/app/play/[slug]/page.tsx` の表示枠に組み込みます。ゲーム詳細の「プレイ画面を開く」から表示と操作を確認します。

PaperGames の現行版は PolyForm Noncommercial 1.0.0 で、upstream は v253 以前を MIT と記載しています。採用候補の版を固定し、同梱素材の条件を個別に確認してください。[PaperGames のライセンス記載](https://github.com/YourChaosChris/PaperGames#license)

## CI と Git 運用

GitHub Actions は Pull Request と `main` への push で、ロックファイル固定の依存インストール、ESLint、TypeScript 型チェック、Next.js の静的ビルド、Docker イメージのビルドを実行します。

作業前に `main` の変更を取り込み、`feat/game-details` や `docs/add-game-history` のような作業ブランチを作ります。コミットも `feat/add-game-details` のように `{status}/{英語の短い説明}` とし、単語はハイフンで区切ります。PR に作業範囲と検証結果を書き、チームレビューと CI 成功後にマージします。[開発ルール](AGENTS.md)

CDについては見送ることとする
