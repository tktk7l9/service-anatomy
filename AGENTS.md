# service-anatomy development conventions (for AI/Claude)

An analysis blog that dissects popular services (Japanese and international, across genres). One article = one service, covering
(1) service overview (2) UX analysis (3) tech stack (4) business model. Fully bilingual ja/en,
tech editorial (magazine-style) design.

## Architectural backbone

- **Astro 7, fully static.** `npm run build` prerenders every page (some 3,300) into `dist/`, which ships as Workers
  static assets. Moved from Next.js 16 + OpenNext in December 2026: the pages had no use for a server or for React in the
  browser, and Next sent both the runtime and a copy of each page's data. Nothing runs at request time except
  `worker.ts`, so read `content/` only at build time.
- **Where things go.** `src/pages/` holds routing only: `getStaticPaths` (through `localizedPaths()`), the layout and one
  view. The page bodies are React components in `src/views/` and `src/components/`, rendered to HTML at build time and
  never hydrated: no state, no effects, no event handlers (`onClick` renders nothing). Do not add a `client:*`
  directive, which would ship React (~60 KB compressed) again.
- **Browser code is plain TypeScript in `src/scripts/`** (mobile menu, list filter, analytics beacon), started once from
  `src/layouts/base.astro`. It finds its markup by class, id or `data-*`. Every page must work without it.
- **`<head>` comes from `buildPageHead()`** (`src/engine/seo/page-head.ts`): each view exports a `*Meta` with its path,
  title and description; canonical, hreflang, Open Graph and Twitter tags follow from that.
  Technology, tag and category pages build theirs from the services they list (`listingDescription()`): with the
  site's own description, 1,430 pages per language looked the same in search results.
- **`scripts/check-dist.mjs` is the last step of `npm run build`** and fails it on: inline script or style (the CSP blocks
  them), an external image whose origin the page's CSP does not list, a broken internal link, a page missing from the
  sitemap, a wrong canonical or `lang`, more or less than one `<main>` / `<h1>`, a missing skip link, or an RSS feed
  that does not list every article (production once served empty feeds).
- **The Worker** (`worker.ts`, logic in `src/lib/site-worker.ts`) runs before the static assets for everything except
  `/_astro/*` (`run_worker_first` in `wrangler.jsonc`). It redirects the old hosts and trailing slashes (308), answers
  405 to anything but GET/HEAD, sets the security headers and the CSP, and keeps the share-image URLs from before the
  move (`…/opengraph-image` without `.png`) alive. `public/_headers` covers only `/_astro/*` (immutable cache), because
  it never applies to a response of the Worker.
- **CSP** (`src/lib/csp.ts`): no `'unsafe-inline'`, no nonce, no hash. Pages contain no inline script or style, so an
  injected one is blocked everywhere. **Never add `'strict-dynamic'`**: it makes `'self'` and host sources be ignored,
  which stops every script. `img-src` lists only the external origins of the page it is sent with: `src/pages/image-origins.json.ts`
  derives them from the link cards and impression pixels, and `worker.ts` bundles the result from `dist/`.
  **Trust boundary:** React and Astro escape everything except `dangerouslySetInnerHTML` and `set:html`.
  `src/lib/trust-boundary.test.tsx` allows the first only in the files on its allowlist (JSON-LD with every `<` escaped, the
  trusted-Markdown bodies), each with a reason and a hostile-input test, and the second nowhere.
- **`overrides` in `package.json`** moves the parser packages under `svgo` (a dependency of Astro this site does not use) to
  releases without known advisories. Drop it once `npm ls css-what` shows 8.1 or later without it.
- **i18n uses a `[locale]` segment + `Localized<T> = Record<"ja"|"en", T>`**.
  No locale detection. Missing translations are caught as type errors — do not escape with `Partial`.
- **Articles live in `content/articles/<slug>/{ja.md, en.md}`**. The directory name is the authoritative slug (not in frontmatter).
  Frontmatter is validated by `src/engine/articles/schema.ts` (a hand-written validator). Always write dates as quoted
  strings (schema.ts rejects gray-matter's automatic YAML Date conversion as invalid).
- **Body Markdown is converted to HTML server-side by `src/engine/markdown/render.ts`** (unified + remark-directive).
  MDX is forbidden. remark-rehype ignores raw HTML by default (safe) — keep this property.
  `::scorecard` / `::techstack` are swapped for React components via HTML comment markers
  (`split.ts` splits them as a pure function).
- **Structured data for all articles is published at `/api/anatomy.json`** (`src/engine/articles/export.ts`, CORS fully open).
  If you change the frontmatter schema, update export too.

## Testing policy

- `src/engine/**` and `src/i18n/**` are at **100% coverage** (the thresholds in vitest.config.ts are the gate, enforced in CI).
- Content consistency is checked across the board by `content.test.ts` (both ja/en files exist, language-neutral fields are equal,
  sources≥1, scores in range, confirmed requires evidenceUrl, at least 4 h2s, `::techstack` present).
  Keep the design where tests automatically include newly added articles.
- React components are the presentation layer and outside coverage (write smoke tests: render the view or component).
  Scripts in `src/scripts/` are tested on the markup of their component. Layouts and routing are covered by `scripts/check-dist.mjs`.

## Article writing rules (legal and quality ground rules)

- **Observed facts go in `:::fact`** with a required source (sources / evidenceUrl). **Guesses are marked explicitly with `:::guess`**
  and must not use assertive wording (use phrasing like 「〜とみられる」「〜と推測される」 — "appears to", "is presumed to").
- The confidence of tech stack entries (techStack) has three levels: confirmed (primary source exists) / likely (strong circumstantial evidence) /
  speculative (guess). confirmed requires evidenceUrl (enforced by tests).
- Avoid negative assertions about companies or individuals (defamation risk). Base critique on facts and offer alternative interpretations.
- Do not use screenshots or logo images (copyright, trademark). Visuals are self-made generative SVG art only.
  **The only exception = the official link card at the end of articles**: show the serviceUrl's OGP as a "link preview to the official site"
  (within the same practice as link cards on social media). Images are not copied to our server but shown directly from each company's
  server, and `img-src` allows only the origin of that page's own image.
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
- Cancelling: for a paid plan that people buy for themselves, state what happens after they cancel in the frontmatter of
  both files, as `cancellation: { plan, ends, refund, note, sourceUrls }` (`src/engine/articles/cancellation.ts`). `ends` is
  `at-once`, `varies` (depends on where the user signed up or on the contract) or `period-end`; `refund` is `none`,
  `conditional` or `unstated`. `plan` names what the answer covers, and `note` says until when to cancel, where, and what is
  kept or lost. Take it from the service's help pages where they can be read, and leave the field out when `ends` cannot be
  confirmed. `/[locale]/cancel`, the box on article and comparison pages and `/api/anatomy.json` are built from it, so the
  body does not have to repeat it.
- Prices: for a service that people pay for themselves, state what it costs one person or family in the frontmatter of both
  files, as `pricing: { currency, free, plans: [{ name, monthly, yearly, inApp, people }], note, sourceUrls }`
  (`src/engine/articles/pricing.ts`). `currency` is `JPY`, `USD` or `EUR`; use yen when a price for Japan can be confirmed.
  Amounts are plain numbers as charged: `monthly` when paying by the month, `yearly` for the whole year (not the monthly
  equivalent the site advertises); at least one is needed. `inApp: { monthly, yearly }` is the price inside the phone app when it
  differs, and `people` how many one payment covers. List the plans a person would choose from, cheapest first, and leave
  business plans, first-year discounts and prices that could not be confirmed to the note or out. `/[locale]/prices` (with its table
  of plans that cost more inside the app), the box on article and comparison pages and `/api/anatomy.json` are built from it. When a
  price in the body changes, change this field too.
- Leaks and break-ins: when the body describes one that was announced in 2025 or later and touched users, state it in the
  frontmatter of both files too, as `incidents: [{ date, kind, via, summary, advice, sourceUrls }]`
  (`src/engine/articles/incidents.ts`). `date` is the day the operator announced it. `kind` is `leaked` (the operator or a
  breach tracker says data left), `possible` (it may have left, or others could see it), `intrusion` (a break-in with no
  confirmed leak of user data) or `takeover` (accounts entered or misused). `via` names the outside company or tool it came
  through; `advice` is what a user can do. Both are optional, and present in both languages or in neither. State numbers as the
  source does and never raise `possible` to `leaked` yourself. `/[locale]/incidents`, the box on the article page and
  `/api/anatomy.json` are built from it. Vulnerabilities that were fixed without known harm to users are not incidents.
- Coming changes: when the body states an announced change that will touch users (a price, terms, something that ends or
  starts) with a day or a month, state it in the frontmatter of both files too, as
  `upcoming: [{ date, kind, title, summary, advice, sourceUrls }]` (`src/engine/articles/upcoming.ts`). `date` is
  "YYYY-MM-DD", or "YYYY-MM" while only the month is known. `kind` is `price`, `terms`, `ending` or `feature`. `title` is
  short enough for a calendar entry; `advice` is what a user can do before the day (optional, in both languages or in
  neither). Sales campaigns and company events (results, mergers, lawsuits) do not belong here. `/[locale]/upcoming`, its
  calendar file, the box on the article page and `/api/anatomy.json` are built from it. A passed entry disappears from the
  pages by itself; `npm run freshness` lists it, so that the body can say what happened and the entry can be removed.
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
- Sources that vanish: job postings, TDnet filings (deleted after about a month; the schema rejects them, so link the
  company's own investor page), and share images with a hash in the file name (leave `image` out of
  `content/og-cards.json` for those). For a tech stack, prefer the company's engineering blog or talk slides to a job posting.
  A fact that only a closed posting supported stays as `likely`, without `evidenceUrl`, with the date it was checked.
- `.github/workflows/content-report.yml` runs both checks on the 2nd of every month (and by hand, with "Run workflow") and
  writes dead links, overdue articles and passed dates to one Issue. No Issue means there was nothing to do; the full output is
  in the run's summary.
- Paragraph length: one paragraph holds at most 480 characters in ja and 1,000 in en (`src/engine/content/paragraphs.ts`,
  checked by the content tests); longer ones read as a wall of text on a phone. Split at a sentence where the topic
  changes: a `:::fact` or `:::guess` block may hold several paragraphs.
- Write ja first and sync en in the same commit (never leave a change in only one language).

## Development commands

- `npm run dev` / `npm run build` / `npm start` (serves the last build through the Worker, with the real headers and CSP)
- `npm run typecheck` / `npm test` / `npm run coverage` (100% gate)
- `npm run og-cards` (refetch link cards) / `npm run freshness` (lastVerified freshness list and expired time-limited claims) / `npm run check-links` (external link liveness check)

## Commit granularity

- 1 commit = 1 self-contained change (one article, one component, etc.). Commit with tests green.

## Before publishing

- Starts private. Publish only via publish-check (gitleaks 0 / `node scripts/audit-gate.mjs` passes, i.e. no advisory outside
  `audit-allowlist.json` / no PII).
  Observatory history: A+ → B (75, 10/12) on 2026-09-14 after the nonce was dropped →
  B+ (80) once the beacon left the HTML → **A+ again on 2026-10-06** with a nonce set by the Worker;
  since the move to Astro the pages need none (see the CSP bullet above; the measured score is in README). The beacon is why
  `subresource-integrity` once failed. **Never add SRI to the beacon**:
  Cloudflare swaps the content behind the unversioned `beacon.min.js` URL, so
  pinning `integrity` silently stops just the beacon on the next update.
  Since 2026-10-06 the beacon is appended once the page has loaded (`src/scripts/analytics.ts`)
  instead of a `<script src>` in the HTML, which keeps it out of the first paint and out of
  the markup Observatory's SRI test reads. Do not move it back into the layout.
- **Performance (Lighthouse mobile).** The listing pages inline one `HeroArt` SVG per article, so
  its markup size goes straight into the page's HTML size (on 2026-10-06 `/ja` was
  1.1MB raw; rounding coordinates and merging lines into paths cut it to 0.68MB and perf 87→95).
  Keep the art compact (components.test.tsx checks it). `buildItemList` entries carry only
  position and url (what Google asks of a summary page).
  **Internal links are plain `<a>`**: Astro prefetches them on hover, touch or focus (`prefetch` in
  `astro.config.ts`). Do not switch to prefetching links on screen: that sent 224
  requests from a scrolled `/ja/articles` and 344 from `/ja/tech`, each one running the Worker.
  Inter Tight is self-hosted (`src/assets/fonts/`, latin plus macron vowels, weights 400-700; built by
  acro-finder's `scripts/build-fonts.py`). A character outside it falls back to the system font.
  `/` renders the default-locale home itself (`src/pages/index.astro`, canonical `/ja`) instead of
  redirecting: the redirect cost ~0.8s of simulated time and kept `/` (the URL the portal measures)
  below 90. Do not turn it back into a redirect.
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
  `src/engine/articles/image-origins.ts` derives it from the articles
  (exact origins, never a wildcard). The pixel is third-party tracking that loads only on
  articles with `impressionUrl`; the policy page says so — keep that text true. The policy page is
  `/[locale]/disclosure` (linked from the footer, about, and the notice); bump its
  `POLICY_UPDATED_AT` when the policy text changes. Keep the notice above the body, at
  body-like size and in regular ink — the CAA operational standards treat end-only,
  small, or faint labels as unclear.
