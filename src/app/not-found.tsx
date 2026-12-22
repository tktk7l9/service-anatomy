import { IntentLink } from "@/components/intent-link";

// Root-level 404 (bilingual because it can render before the locale is resolved).
export default function NotFound() {
  return (
    <main className="container not-found">
      <h1>404 — ページが見つかりません / Page not found</h1>
      <p>
        <IntentLink href="/ja">記事一覧へ戻る</IntentLink> · <IntentLink href="/en">Back to articles</IntentLink>
      </p>
    </main>
  );
}
