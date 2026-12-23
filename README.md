# Service Anatomy

人気サービスを解剖する分析マガジン。国内外・ジャンルを問わず、1記事で1つのサービスを取り上げ、
**サービス解説 / UX分析 / 技術構成の推定 / ビジネスモデル** の4面から公開情報ベースで分析する。
ja/en 完全バイリンガル。

> 非公式の分析メディアです。掲載サービスの運営各社とは無関係で、内容は公開情報に基づく
> 執筆時点の分析・推測を含みます。商標は各社に帰属します。

## スクリーンショット

<!-- TODO: 公開時にスクショを追加 -->

## 技術構成

- **Astro 7**（TypeScript・全ページ静的生成）。画面の部品は React で書き、ビルド時に HTML へ変換する（ブラウザに React は送らない）
- **配信**: Cloudflare Workers の静的アセット + 小さな Worker（`worker.ts`: リダイレクト・セキュリティヘッダー・CSP）
- **コンテンツ**: `content/articles/<slug>/{ja.md, en.md}` — gray-matter frontmatter +
  unified（remark-parse / remark-gfm / remark-directive / remark-rehype / rehype-slug / rehype-stringify）
- **記事内コンポーネント**: `::scorecard` / `::techstack` ディレクティブ → HTML コメントマーカー →
  純関数分割（split.ts）→ React interleave 描画
- **i18n**: `[locale]` セグメント + `Localized<T>` 型（翻訳漏れは型エラー）
- **SEO**: sitemap（hreflang alternates）/ BlogPosting JSON-LD / 記事別 OG 画像（ビルド時に生成） / RSS 2.0
- **デザイン**: プレーン CSS + CSS 変数トークン。Web フォントは Inter Tight（欧文・自己ホスト・約28KB）のみ。
  日本語と本文はシステムフォント

## 開発コマンド

```bash
npm run dev        # 開発サーバー
npm run build      # 本番ビルド（dist/ を作り、最後に scripts/check-dist.mjs で検査）
npm start          # ビルド結果を Worker 経由で表示（本番と同じヘッダー）
npm run typecheck  # astro check
npm test           # vitest
npm run coverage   # カバレッジ（engine/i18n 100% ゲート）
```

## 品質指標

- `src/engine/**` / `src/i18n/**` カバレッジ 100%（CI ゲート）
- CI: gitleaks / npm audit / typecheck / coverage / build / Lighthouse リグレッションガード
- 目標: Lighthouse mobile 98+ / desktop 100（2026-12-23 の本番の実測: mobile 99/100/100/100、転送量はホーム 51KB・記事 56KB）
- Mozilla Observatory: **A+（score 130・12/12）** — 2026-12-23 に serviceanatomy.com で実測
  - 経緯: 2026-09-14 B（75）→ ビーコンを HTML から外して B+（80）→ 2026-10-06 A+（125）→ 2026-12-23 Astro への移行で A+（130）
  - `content-security-policy`: HTML にインラインのスクリプトとスタイルが無いので、`'unsafe-inline'` も
    nonce も使わない（`src/lib/csp.ts`）。Astro への移行前は Worker が nonce を付けていた。`'strict-dynamic'` は付けない
  - `subresource-integrity`: ビーコンはページの読み込み後に追加するので HTML に外部スクリプトが無い。
    **SRI は足さない** — `beacon.min.js` はバージョンの付かない URL を Cloudflare が差し替える運用なので、
    `integrity` を固定すると次の更新でビーコンだけ黙って止まる
