# LUDENTZ サイト (ludentz.net)

React 18 + Vite 6。SSRプレレンダリングで全ルートを静的HTML化し、Vercelが `main` を自動デプロイする。

## ビルド

- `npm run build` — vite build → SSRバンドル → `scripts/prerender.mjs`（ページ本体・ページ固有`<head>`・sitemap.xml を生成）
- `npm run og` — `scripts/og-images.mjs` でOG画像を生成（要ビルド済み `dist/server/`。Chromiumパスは環境変数 `OG_CHROMIUM`、既定 `/opt/pw-browsers/chromium`）

## ページ追加・改題時のルール（必須）

1. `src/routes.jsx` にルートを追加する。必ず以下を揃える：
   - `path` / `component` / `file`
   - `seo: { title, description }` — ページ固有にする。canonicalを既定（`SITE_URL + path`）から変える場合のみ `seo.canonical` を指定
   - `og: { kicker, lines }` — OG画像カードの表示テキスト。`lines` は表示用の短い見出し（SEO titleより短くてよい）
2. **`npm run build && npm run og` を実行し、生成された `public/assets/og/*.png` をコミットする。** OG画像は生成物をコミットする運用（Vercelビルドではブラウザが使えないため、ビルド時生成はしない）
3. `npm run build` をもう一度実行し、`dist/<page>/index.html` の title / canonical / description / og:image がページ固有になっていることを確認する
4. sitemap.xml はprerenderが `routes` から自動生成するので手作業不要

タイトルや `og.lines` を変更したときも `npm run og` の再実行とPNGの再コミットが必要。

## note実践ログ連携

- 実践ログ（トップKnowledge内＋/service/ad-operations-ax）はnoteのRSS由来の最新6件を表示する。対象は2アカウント: `marketing_ax`（表示ラベル: 大平）と `yyy_018`（小林・共同創業者）。アカウント追加時は `scripts/fetch-note-feed.mjs` の `FEEDS` と `src/components/PracticeLog.jsx` の `ACCOUNTS` を揃えて更新する
- `npm run build` の先頭で `scripts/fetch-note-feed.mjs` が全RSSを取得し `src/data/note-feed.json` を更新（片方失敗はそのアカウント分だけ既存維持、全失敗はスナップショット維持でビルドは通る。ローカルはネットワーク制限で失敗するのが正常）
- 自動反映: GitHub Actions（`.github/workflows/refresh-note-feed.yml`、6時間ごと）がRSSを取得し、記事に変化があれば `note-feed.json` をmainにpush → Vercelが自動デプロイ。手動で即時反映したいときはActionsの workflow_dispatch 実行か、mainへの空コミットでよい
- Vercel Cron（`/api/refresh-note`、毎日 21:00 UTC）は補助経路として残置。環境変数 `NOTE_DEPLOY_HOOK_URL` 未設定なら何もしない

## リード獲得代行LP（/service/lead-generation）

- ページ本体は `src/pages/LeadGenerationPage.jsx`、スタイルは `src/styles/lead-generation.css`（クラスはすべて `lg-` で始まる。`src/main.jsx` で読み込み）。原稿とデザインは小林作成のHTMLを移植したものなので、文言を変えるときは小林に確認する
- フォームは2つとも `/api/send` に送る。`source` は `src/config/leadGeneration.js` の定数で区別する（申し込み＝`lead_generation`、紹介依存度チェック後の簡易版仮説＝`lead_generation_check`）。必須項目が他のフォームと違うので、項目を変えるときは `api/send.js` の検証も合わせて直す
- `?v=a|b|c|d` でファーストビューの見出しが切り替わる（営業メールから送るリンク用）。GA4イベントは `cta_click` / `form_start` / `check_complete` / `generate_lead` で、すべて `variant` 付き

## じもとAX LP（/jimoto-ax）

- 地方の中小企業向けの別ブランドLP。LUDENTZのヘッダー・フッターを付けない独立デザインで、下の「デザイン」の規則（既存トークンの再利用、写真のモノクロ処理）は適用しない
- ページ本体は `src/pages/JimotoAxPage.jsx`、スタイルは `src/styles/jimoto-ax.css`（クラスはすべて `jx-` で始まる）。素材は `public/assets/jimoto-ax/`
- フォームは `/api/send` に `source: 'jimoto_ax'` で送る。送信後は `src/config/jimotoAx.js` の予約ページURLへ誘導する

## デザイン

- 新しいスタイルを発明せず、`src/styles/index.css` の既存トークン（`--paper` / `--ink-*` / `--font-ja-mincho` / `--font-mono` / `--border-subtle` 等）とコンポーネントを再利用する
- 写真はサイト標準のモノクロ処理 `filter: grayscale(100%) contrast(1.08)` を適用する
- 注意: `public/assets/person-k.png` は大平、`person-o.png` は小林（ファイル名と人物が逆）

## 運用

- 開発はfeatureブランチ → プレビュー確認 → ユーザー承認後に `main` へマージ（`main` へのpushが本番反映）
- `/service/*` はインデックス許可済み。noindexを再導入しないこと（vercel.jsonのヘッダーだけでなく、`src/main.jsx` 等でのクライアント側メタタグ注入も禁止。GooglebotはJSレンダリング後のDOMを見るため、JS注入のnoindexもインデックス除外の原因になる——2026年7月に実際に発生）
