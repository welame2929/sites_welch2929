# 個人サイト（welame.netlify.app）

このリポジトリは、うぇるあめの個人プロジェクト `site` のコードである。
打鍵ラボ（`dakenlab`）も同じリポジトリにあり、実体は `src/pages/daken-lab.html` である。

活動全体の共通コンテキスト（プロフィール、プロジェクト一覧、決定事項）は、非公開リポジトリ welame2929/welame-hub にある。
読める環境なら、作業前に welame-hub の `AGENTS.md` と `projects/site.md` を読む。打鍵ラボを触るなら `projects/dakenlab.md` も読む。

## このリポジトリについて

### 構成

- Astro 7 の静的サイト。Tristen Tomczak 氏のテーマ Milky-Way（MIT）がもとになっている。
- 公開 URL は https://welame.netlify.app/ 。
- 日本語のサイト（`<html lang="ja">`）。ダークが既定で、`html` の `light` クラスで明暗を切り替える。配色は `global.css` の CSS 変数で持つ。
- `astro.config.mjs` で `compressHTML: true` を明示している。Astro 7 の既定（`'jsx'`）だと、
  改行をはさんだインライン要素の間の空白が消えてしまうため。
- `ClientRouter`（Astro 4 までの `ViewTransitions`）を使っている。ページ遷移はクライアント側で行われるので、ページ内で動く JS は `astro:page-load` も購読しないと遷移後に動かない。

### 主なディレクトリ

| 場所 | 中身 |
|---|---|
| `src/pages/` | ルーティング。ファイルのパスがそのまま URL になる |
| `src/pages/article/` | 記事。`_` で始まるファイルは公開されない |
| `src/layouts/Layout.astro` | 全ページ共通の HTML。`pageTitle` と任意の `description` を受け取る |
| `src/components/` | Header / Navigation / Footer / Card / ShareButton / ThemeIcon |
| `src/styles/global.css` | 全体のスタイル。CSS 変数と `.light` の上書きはここに置く |
| `public/` | 画像などの静的ファイル。サイトのルート直下として配信される |

### 起動・ビルド

```
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に出力
npm run preview  # ビルド結果を確認
```

Node 26 で動作を確認している。Astro 7 は Node 22.23.4 以上が必要で、奇数系（21 など）では動かない。

`.claude/launch.json` はリポジトリに入れてある。Claude Code のブラウザペインから
`milky-way-dev`（`npm run dev`、ポート 4321）を起動するための設定で、
ビルドにも公開サイトにも影響しない。機械ごとの設定は `.claude/settings.local.json` にあり、
こちらは `.gitignore` で除外している。

### デプロイ

Netlify。`netlify.toml` のとおり `npm ci && npm run build` が走り、`dist` が公開される。
`main` に push すれば自動でデプロイされる。手元でビルドした `dist` を手動で上げないこと。
絶対 URL（canonical、OGP、sitemap）は Netlify がビルド時に渡す環境変数 `URL` から取るため、ローカルビルドでは localhost になる。

### 記事の置き場所と命名

- 記事は `src/pages/article/<slug>.astro` に置く。URL は `/article/<slug>/` になる。
- 命名の決まり
  - 週記：`YYYYMM-N.astro`（例 `202410-1`）。複数週をまとめた回は `202411-2-3` のようにつなぐ。
  - 日記 remix：`YYYYMM.astro`（例 `202512`）。
  - 単発記事：内容を表すローマ字（例 `keikyoku`、`reading`、`2025books`）。
- ひな形は `src/pages/article/_00_template.astro`。これをコピーして使う。`_` 始まりなので公開されない。
- 本文は Astro の記法ではなく素の HTML で書いている（`<h2>` `<p>` `<br>` など）。
- 記事の末尾に `<ShareButton text={"<タイトル> - welame's page"} />` を置く。共有する URL は実行時に補われるので、ここに書く必要はない。
- 記事を足したら `src/pages/posts.astro` の一覧（Blog か Diary）にもリンクを足す。先頭の Pickup カードに出すかどうかは任意。

### 画像

`public/` 直下に平置きする。

- 記事中の画像：`<記事の slug>_<連番>.png` または `.jpg`（例 `202410-1_1.png`、`kizudarakenotede_5.png`）
- posts のカード用サムネイル：`<記事の slug>_thumbnail.png`。日記は共通の `diarythumbnail.png` を使う。

### 単体のツールページ

`src/pages/` 直下の `.html` は Astro のレイアウトを通さない独立したページで、CSS と JS をファイル内に全部持っている。

- `daken-lab.html` … 打鍵ラボ（`dakenlab`）
- `typing_tube.html` … Typing Tube ランダムセレクトツール
- `leaderboard.html` … スコアランキング
- `worpro.html` … 実用タイピング採点用ツール

これらを触るときは、先頭の DOCTYPE・`charset`・`title` を壊さないこと。

### メタ情報まわり

`Layout.astro` が description・OGP・canonical を出力する。ページ側で `description` を渡さない場合はページタイトルから自動で作られる。
`sitemap-index.xml` は `@astrojs/sitemap` が、`robots.txt` は `src/pages/robots.txt.ts` が生成する。
`@astrojs/sitemap` は 3.7.8。Astro を上げるときは一緒に上げる。

## 返答と記録

- 本人への返答は日本語・常体（である調）。
- 意味のある作業の区切りで、welame-hub の `reports/TEMPLATE.md` の形の報告を作る。
  welame-hub に書き込めない環境なら、報告を本人に渡す（本人が管理役のチャットに貼る）。
