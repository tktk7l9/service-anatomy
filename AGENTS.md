<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->
# service-anatomy development conventions (for AI/Claude)

An analysis blog that dissects popular services (Japanese and international, across genres). One article = one service, covering
(1) service overview (2) UX analysis (3) tech stack (4) business model. Fully bilingual ja/en,
tech editorial (magazine-style) design.

## Architectural backbone

- **CSP: static baseline in next.config.ts, per-request nonce in the Worker** (source of truth:
  `src/lib/csp.ts`; Worker side: `worker.ts` + `src/lib/csp-nonce.ts`). The static header has
  `script-src 'self' 'unsafe-inline'`. `wrangler.jsonc` `main` is `worker.ts`, which runs
  OpenNext's routing layer (next bullet) and, for every `text/html` response, replaces that `'unsafe-inline'` with
  a fresh `'nonce-…'` and stamps the nonce on each inline `<script>` via HTMLRewriter (streaming).
  The header is replaced, never appended: exactly one CSP per response (two CSPs are both
  enforced). Hashes were not an option: Next's inline RSC payload differs on every one of the
  ~2,400 pages, and `public/_headers` allows only 100 rules. Since 2026-10-06 this restores
  Observatory A+. **Never point `main` back at `.open-next/worker.js`** (silently restores
  `'unsafe-inline'`). **Never add `'strict-dynamic'`**: it would make `'self'` and the
  `static.cloudflareinsights.com` host source be ignored, so a beacon Cloudflare injects at the
  zone level (no nonce) would be blocked (`src/lib/csp.test.ts` / `csp-nonce.test.ts` block it).
  `next dev` / `next start` (CI Lighthouse) do not run the Worker and keep the static header.
  History: the per-request nonce used to come from `src/proxy.ts`; Next 16's proxy runs only on
  the Node runtime and OpenNext does not support Node middleware, so it was dropped on
  2026-09-12 (Observatory fell to B) until the Worker wrapper brought it back.
  For the `img-src` of the official link card at the end of articles, `next.config.ts` reads
  `content/og-image-hosts.json` and passes it to `contentSecurityPolicy({ extraImgSrc })`.
  Pages can be static. Calling `headers()` forces dynamic rendering, so do not call it
  on pages that should be cached.
  Only inline JavaScript gets the nonce: `<script src>`, an SVG `<script href>` and data blocks
  such as ld+json (outside script-src, never executed) are left unstamped.
  **Trust boundary:** HTMLRewriter cannot tell Next's inline scripts from injected ones, so any
  inline `<script>` that reaches the server-rendered HTML gets the nonce. The nonce is safe only
  while the server never emits untrusted HTML. `src/lib/trust-boundary.test.tsx` enforces it:
  `dangerouslySetInnerHTML` is allowed only in the files on its allowlist (JSON-LD with every `<`
  escaped, the trusted-Markdown body), each with a reason and a hostile-input test. A new sink
  goes on that list with both, or it fails CI.
- **The production Worker has no Next server.** `worker.ts` imports only OpenNext's routing layer
  (`.open-next/middleware/handler.mjs`: redirects, headers, cache interception), and
  `src/lib/prerendered-worker.ts` answers what used to fall through to the Next server: the
  prerendered 404 page, 405 for anything but GET/HEAD, 503 when a known page's cache entry cannot
  be read. The server was 85% of the script (13.9 MB → 2.1 MB; 2.2 MB → 0.1 MB compressed, against
  the free plan's 3 MB limit) and every new isolate had to load it before its first response.
  So anything that needs a server at request time (a dynamic route, `dynamicParams` left on, ISR,
  Server Actions, `next/image`) works in `next dev` / `next start` and fails in production:
  `scripts/check-static-routes.mjs`, the last step of `npm run build`, fails the build for the
  first four. `build.command` in `wrangler.jsonc` copies the prerendered pages into the assets
  before every upload; without it the preview builds (plain wrangler) have no pages. After upgrading `@opennextjs/cloudflare`, check that `.open-next/worker.js` still
  imports the same two files as `worker.ts` and that `npm run preview` serves an article and a 404.
- **Every route is SSG** (`generateStaticParams` + `dynamicParams = false`). 861 pages are
  generated at build time. Read the Markdown in `content/` **only at build time** —
  reading it at runtime depends on how `process.cwd()` resolves in the Worker runtime.
  **Route handlers must set `force-static` explicitly.** Since Next 15, GET route handlers are
  dynamic by default, so just removing `force-dynamic` leaves them as `ƒ` (this applies to `rss.xml` and
  `api/anatomy.json`). If even one `ƒ` shows up in the build table, fix it.
  A route handler under `[locale]` also needs its own `generateStaticParams`: it does not inherit the
  layout's. Without it the table shows `○ /[locale]/rss.xml` with no `/ja` / `/en` paths, the feed is
  rendered in the Worker on first request (content/ unreadable there) and ships with zero items —
  production served empty RSS feeds until 2026-10-11.
- **Never remove `incrementalCache` from `open-next.config.ts`**
  (`staticAssetsIncrementalCache`). Without it the prerendered output cannot be read from anywhere, and
  combined with `dynamicParams = false` **every article, tag, tech and category page returns 404**.
  Worse, `/ja`, `/en`, `rss.xml` and `sitemap.xml` are plain static routes and keep returning 200,
  so **the site looks alive**. After deploying, always verify by picking real URLs from `sitemap.xml`
  and hitting the dynamic segments. A 200 from the top page guarantees nothing.
- **i18n uses a `[locale]` segment + `Localized<T> = Record<"ja"|"en", T>`**.
  No locale detection in middleware. Missing translations are caught as type errors — do not escape with `Partial`.
- **Articles live in `content/articles/<slug>/{ja.md, en.md}`**. The directory name is the authoritative slug (not in frontmatter).
  Frontmatter is validated by `src/engine/articles/schema.ts` (a hand-written validator). Always write dates as quoted
  strings (schema.ts rejects gray-matter's automatic YAML Date conversion as invalid).
- **Body Markdown is converted to HTML server-side by `src/engine/markdown/render.ts`** (unified + remark-directive).
  MDX is forbidden. remark-rehype ignores raw HTML by default (safe) — keep this property.
  `::scorecard` / `::techstack` are swapped for React components via HTML comment markers
  (`split.ts` splits them as a pure function).
- Because content is read with fs at runtime, next.config.ts's `outputFileTracingIncludes` bundles content/.
  After deploying, always check that article pages actually work (no 500s).
- **Structured data for all articles is published at `/api/anatomy.json`** (`src/engine/articles/export.ts`, CORS fully open).
  If you change the frontmatter schema, update export too.

## Testing policy

- `src/engine/**` and `src/i18n/**` are at **100% coverage** (the thresholds in vitest.config.ts are the gate, enforced in CI).
- Content consistency is checked across the board by `content.test.ts` (both ja/en files exist, language-neutral fields are equal,
  sources≥1, scores in range, confirmed requires evidenceUrl, at least 4 h2s, `::techstack` present).
  Keep the design where tests automatically include newly added articles.
- React components are the presentation layer and outside coverage (write smoke tests).

## Article writing rules (legal and quality ground rules)

- **Observed facts go in `:::fact`** with a required source (sources / evidenceUrl). **Guesses are marked explicitly with `:::guess`**
  and must not use assertive wording (use phrasing like 「〜とみられる」「〜と推測される」 — "appears to", "is presumed to").
- The confidence of tech stack entries (techStack) has three levels: confirmed (primary source exists) / likely (strong circumstantial evidence) /
  speculative (guess). confirmed requires evidenceUrl (enforced by tests).
- Avoid negative assertions about companies or individuals (defamation risk). Base critique on facts and offer alternative interpretations.
- Do not use screenshots or logo images (copyright, trademark). Visuals are self-made generative SVG art only.
  **The only exception = the official link card at the end of articles**: show the serviceUrl's OGP as a "link preview to the official site"
  (within the same practice as link cards on social media). Images are not copied to our server but shown directly from each company's
  server, and `img-src` allows only the origins in `content/og-image-hosts.json`.
  Fetch with `npm run og-cards` (scripts/fetch-og-cards.mjs) → commit the output. Re-run it when adding articles.
  Do not use OGP images for anything other than link previews, such as thumbnails or heroes.
- Freshness: `lastVerified` (ISO date) is required. Always verify with web search and real observation (curl -sI etc.) when writing
  (do not trust the LLM's training knowledge). `npm run freshness` lists articles, then comparisons, whose lastVerified is over 90 days old —
  run it in the weekly review, and re-verify overdue articles and comparisons and update lastVerified, or make them candidates for periodic re-anatomy (定点観測).
- Time-limited claims: when the body states something with an end date or a short life (a campaign price until a date, a
  monthly rate such as a service maintenance adjustment fee, a feature announced for "around October"), register it in the
  frontmatter of both ja.md and en.md (articles and comparisons) as `expires: [{ date: "YYYY-MM-DD", claim: "..." }]`.
  `date` is the last day the claim is known to hold (a campaign's end date; the last day of the month for a monthly rate);
  `claim` says what to re-check, in the file's language. ja and en must list the same dates in the same order (parity checks
  it). After that day, `npm run freshness` marks the claim with ⚠ and the content tests list it as a todo item (they do not
  fail). Re-check it, then rewrite or remove the statement, and update or remove the entry.
- AI training: when the body says whether user content is used to train AI, state it in the frontmatter of both files too,
  as `aiTraining: { plans: [{ name, use }], note, sourceUrls }` (`src/engine/articles/ai-training.ts`). `use` is `on`
  (included, can be turned off), `always` (included, no opt-out described), `unstated`, `off` (not included unless
  allowed) or `none`. List the plan an individual starts on first: it decides the group on `/[locale]/ai-training`.
  `sourceUrls` must be in `sources`. That page, the box on article and comparison pages and `/api/anatomy.json` are all
  built from this field, so a change of terms is edited in the article only. Never guess: use `unstated`.
- Broken links: `npm run check-links` sends real requests to serviceUrl / sources[].url / techStack[].evidenceUrl / OGP image URLs
  (content/og-cards.json) to check whether they are alive. Run it in the weekly review (about 1 minute).
  Each URL is tried with HEAD first, then once more with a browser-like GET (some servers reject HEAD or
  requests without Sec-Fetch-* headers); a 429/503 is retried once honouring Retry-After. Results are grouped:
  **Dead (404/410/DNS/TLS)** — fix these by replacing or removing the URL, or for OGP images by re-running
  `npm run og-cards`. **Other errors** — 5xx/timeouts, check manually. **Rate limited** — run again later.
  **Blocked by bot protection** (Cloudflare challenge, "Attention Required", 401/403/406/419/999) — cannot be
  checked from a script, open them in a browser only when something looks off. **Skipped** — `sec.gov` requires a
  personal contact in the User-Agent, which this project never sends, so it is never contacted.
  `-- --ci` exits 1 only on dead or other errors.
- Write ja first and sync en in the same commit (never leave a change in only one language).

## Development commands

- `npm run dev` / `npm run build` / `npm start`
- `npm run typecheck` / `npm test` / `npm run coverage` (100% gate)
- `npm run og-cards` (refetch link cards) / `npm run freshness` (lastVerified freshness list and expired time-limited claims) / `npm run check-links` (external link liveness check)

## Commit granularity

- 1 commit = 1 self-contained change (one article, one component, etc.). Commit with tests green.

## Before publishing

- Starts private. Publish only via publish-check (gitleaks 0 / `node scripts/audit-gate.mjs` passes, i.e. no advisory outside
  `audit-allowlist.json` / no PII).
  Observatory history: A+ → B (75, 10/12) on 2026-09-14 after the nonce was dropped →
  B+ (80) once the beacon left the HTML → **A+ again on 2026-10-06** with the Worker nonce
  (see the CSP bullet above; the measured score is in README). The beacon is why
  `subresource-integrity` once failed. **Never add SRI to the beacon**:
  Cloudflare swaps the content behind the unversioned `beacon.min.js` URL, so
  pinning `integrity` silently stops just the beacon on the next update.
  Since 2026-10-06 the beacon is appended after hydration (`src/components/analytics.tsx`)
  instead of a `<script src>` in the HTML, which keeps it out of the first paint and out of
  the markup Observatory's SRI test reads. Do not move it back into the layout.
- **Performance (Lighthouse mobile).** The listing pages inline one `HeroArt` SVG per article, so
  its markup size goes straight into the page's HTML size (on 2026-10-06 `/ja` was
  1.1MB raw; rounding coordinates and merging lines into paths cut it to 0.68MB and perf 87→95).
  Keep the art compact (components.test.tsx checks it). `public/_headers` gives `/_next/static/*`
  an immutable cache: Workers Assets serve those files before the Worker, so next.config headers
  never reach them.
  **Internal links use `IntentLink`** (`src/components/intent-link.tsx`), never `next/link` (ESLint
  rejects it): it prefetches on hover, touch or focus. Prefetching every link on screen sent 224
  requests from a scrolled `/ja/articles` and 344 from `/ja/tech`, each one running the Worker.
  **The RSC payload repeats whatever server components render**, so keep it small: `HeroArt` and
  `TechIndexList` are client components only so that the payload carries their short props instead
  of their markup, client components get the few labels they need and never the whole `dict`, and
  `buildItemList` entries carry only position and url (what Google asks of a summary page).
  Inter Tight is self-hosted (`src/app/fonts/`, latin plus macron vowels, weights 400-700; built by
  acro-finder's `scripts/build-fonts.py`). A character outside it falls back to the system font.
  `/` renders the default-locale home itself (`src/app/page.tsx`, canonical `/ja`) instead of
  redirecting: the redirect cost ~0.8s of simulated time and kept `/` (the URL the portal measures)
  below 90. Do not turn it back into `redirect()`.
- CI runs `node scripts/audit-gate.mjs` instead of a bare `npm audit`. It fails on any advisory not listed in
  `audit-allowlist.json`. An entry needs a reason and an `expires` date (keep it about a month out), and
  `devOnly: true` stops matching once the package becomes reachable from production dependencies. The gate also
  fails when an allowlisted advisory gets a fix, so the entry is removed by updating rather than forgotten.
- Keep the "unofficial, analysis based on public information" disclaimer in the footer and on about at all times (**never remove it**).
- **Advertising disclosure (Japan stealth-marketing rule, 2023-10-01).** Every affiliate
  disclosure surface keys off `hasAffiliate()` / `affiliateOf()` in
  `src/engine/articles/disclosure.ts`: the notice above the article body (`AffiliateNotice`),
  the PR card after it (`AffiliateCard`), and the "PR" label on listing cards (`ArticleCard`).
  Do not add a new affiliate surface with its own condition.
  Comparison pages take the links of their two articles through `affiliateSlots()` in the same
  file: the same notice above the body, and after it one `AffiliateCard` per affiliated side
  under the service name (`ComparisonAffiliates`).
  **Use the ASP's ad code as provided** (A8.net and Moshimo Affiliate forbid modifying it).
  Their code is a link plus a 1x1 impression image, so copy both: the `<a href>` goes to
  `affiliate.url` and the `<img src>` to the optional `affiliate.impressionUrl` (https only;
  rewrite Moshimo's protocol-relative `//i.moshimo.com/...` to `https://`; ja/en must match,
  parity.ts checks it). Networks without a pixel (e.g. Shopify via Impact) leave it unset.
  **The ad text is part of the code**: A8.net forbids rewording a text ad or using only its link
  part. For every ASP link, copy the material's text verbatim into `affiliate.label` (one line,
  max 120 chars, identical in ja/en — parity.ts checks it; keep brackets like 【】, do not
  translate or shorten). `AffiliateCard` then shows exactly that string as the link text, with
  `lang="ja"` on the English page; the "opens in a new tab" cue (↗) sits outside the `<a>`.
  **If you do not know the material's text, ask the owner — never invent a label.** Without
  `label` the card falls back to the site's own CTA from the dictionary (fine for non-ASP
  programs such as Shopify via Impact).
  **Some programs forbid making their links open a new browser window** (Google Workspace's
  referral terms 8(b) and affiliate terms 5(b)). For those, set `affiliate.sameWindow: true`
  (identical in ja/en — parity.ts checks it): the card then opens the link in the same tab, without
  `target="_blank"` or `noopener`, and drops the ↗ "opens in a new tab" cue. The default stays a new tab.
  `AffiliateCard` renders the pixel after the link and gives the link
  `rel="sponsored nofollow noopener"` + `referrerPolicy="no-referrer-when-downgrade"` —
  **no `noreferrer`**, because the networks' code sends the Referer. Other external links keep
  `noopener noreferrer`. The pixel's origin reaches the CSP `img-src` automatically:
  `next.config.ts` derives it from the articles via `src/lib/impression-origins.ts`
  (exact origins, never a wildcard). The pixel is third-party tracking that loads only on
  articles with `impressionUrl`; the policy page says so — keep that text true. The policy page is
  `/[locale]/disclosure` (linked from the footer, about, and the notice); bump its
  `POLICY_UPDATED_AT` when the policy text changes. Keep the notice above the body, at
  body-like size and in regular ink — the CAA operational standards treat end-only,
  small, or faint labels as unclear.
