
// The 404 page, one file for every unknown path, so it is bilingual.
export function NotFoundView() {
  return (
    <main className="container not-found">
      <h1>404 — ページが見つかりません / Page not found</h1>
      <p>
        <a href="/ja">記事一覧へ戻る</a> · <a href="/en">Back to articles</a>
      </p>
    </main>
  );
}
