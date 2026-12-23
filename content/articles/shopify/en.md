---
service: "Shopify"
title: "Rejuvenating 'Aged' Technology Yourself — How Rails-Founded Shopify Carries $378B a Year"
description: "Shopify, the e-commerce platform giant, dissected: its two-decade bet on Ruby on Rails since 2004, building its own JIT compiler (YJIT) to push past Rails' performance ceiling, and the operational discipline behind handling 10.5 trillion database queries over the 2024 BFCM weekend — from the official engineering blog and earnings releases."
lead: "'Rails doesn't scale' has been conventional wisdom for years. Shopify has spent two decades disproving it head-on — not by leaving Rails, but by reaching into Rails and Ruby itself to rejuvenate them. We dissect the technical strategy that keeps $378 billion a year in merchandise volume flowing through the same framework the company was founded on."
category: saas
tags: [e-commerce, ruby-on-rails, saas, google-cloud, open-source]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.shopify.com/"
affiliate:
  url: "https://shopify.pxf.io/YVmxNP"
  program: "Shopify Affiliate Program"
vendor: "Shopify Inc."
origin: "CA"
heroTheme: "shopify"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "Web framework"
    name: "Ruby on Rails"
    confidence: confirmed
    evidence: "Official engineering blog: Shopify and Rails have grown up together since the 2004 founding, and CEO Tobi Lütke was an early Rails Core member"
    evidenceUrl: "https://shopify.engineering/shopify-open-source-philosophy"
  - layer: "Ruby runtime"
    name: "YJIT (self-built JIT compiler)"
    confidence: confirmed
    evidence: "Official engineering blog: Shopify built YJIT, a JIT compiler built into the Ruby interpreter"
    evidenceUrl: "https://shopify.engineering/shopify-open-source-philosophy"
  - layer: "Ruby runtime (next generation, experimental)"
    name: "ZJIT"
    confidence: confirmed
    evidence: "Shopify's official Rails at Scale blog (2025-12-24) states ZJIT, a new JIT compiler built by the same Shopify team behind YJIT, ships in Ruby 4.0 (not enabled by default; the team advises holding off on production use)"
    evidenceUrl: "https://railsatscale.com/2025-12-24-launch-zjit/"
  - layer: "Alternative Ruby implementation research"
    name: "TruffleRuby (joint research with Oracle)"
    confidence: confirmed
    evidence: "Official engineering blog (2022-07): Shopify collaborates with Oracle on TruffleRuby, a high-performance alternative Ruby implementation"
    evidenceUrl: "https://shopify.engineering/shopify-open-source-philosophy"
  - layer: "Cloud platform"
    name: "Google Cloud (multi-region)"
    confidence: confirmed
    evidence: "Official engineering blog (2025-11 BFCM readiness post) states a multi-region strategy on Google Cloud, with load tests run across multiple regions"
    evidenceUrl: "https://shopify.engineering/bfcm-readiness-2025"
  - layer: "CDN"
    name: "Cloudflare"
    confidence: likely
    evidence: "Our HTTP header observation (server: cloudflare, cf-ray; 2026-09-28). This covers the marketing site (shopify.com), separate from the app itself; no official documentation found"
sources:
  - label: "Shopify official engineering blog: Shopify and Open Source (Rails, YJIT, TruffleRuby)"
    url: "https://shopify.engineering/shopify-open-source-philosophy"
    accessedAt: "2026-09-28"
  - label: "Shopify official engineering blog: How we prepare Shopify for BFCM (2025-11 — measured traffic figures)"
    url: "https://shopify.engineering/bfcm-readiness-2025"
    accessedAt: "2026-09-28"
  - label: "Shopify IR: Q4 and full-year 2025 results press release with financial statements (2026-02-11)"
    url: "https://s27.q4cdn.com/572064924/files/doc_financials/2025/q4/Shopify_Investor_Press_Release_Q4-25_FINAL.pdf"
    accessedAt: "2026-11-03"
  - label: "Shopify IR: Q3 2026 results press release (2026-11-03)"
    url: "https://shopifyinvestors.gcs-web.com/static-files/74ea8718-1da4-43f3-9962-7187b25a79cc"
    accessedAt: "2026-12-21"
  - label: "Shopify news: merchants power $18.1 billion in BFCM 2026 sales (2026-12-01)"
    url: "https://shopify.com/news/bfcm-data-2026"
    accessedAt: "2026-12-21"
  - label: "Shopify official: transfer of U.S. listing from the NYSE to Nasdaq; no change to TSX listing (2025-03-18)"
    url: "https://www.shopify.com/news/shopify-to-transfer-u-s-stock-exchange-listing-to-nasdaq-no-change-to-tsx-listing"
    accessedAt: "2026-10-02"
  - label: "Rails at Scale (Shopify official blog): ZJIT is now available in Ruby 4.0 (2025-12-24)"
    url: "https://railsatscale.com/2025-12-24-launch-zjit/"
    accessedAt: "2026-10-02"
  - label: "Ruby on Rails Foundation: on Shopify"
    url: "https://rubyonrails.org/foundation/shopify"
    accessedAt: "2026-07-20"
  - label: "Merchant Fraud Journal: Hijacked Shopify Apps Redirected Shoppers to Fake Checkouts"
    url: "https://www.merchantfraudjournal.com/hijacked-shopify-apps-redirected-shoppers-to-fake-checkouts/"
    accessedAt: "2026-12-22"
  - label: "Roman Zipp: Statements from Companies involved in Shopify Checkout Hijack (collected vendor statements)"
    url: "https://romanzipp.com/blog/statements-from-companies-involved-in-shopify-checkout-hijack"
    accessedAt: "2026-12-22"
  - label: "ShopVision: Triple Whale Data Breach (November 2026)"
    url: "https://www.shopvision.ai/blog/triple-whale-data-breach-november-2026-what-happened-and-what-data-was-exposed"
    accessedAt: "2026-12-22"
  - label: "Shopify: AI commerce at scale, Universal Commerce Protocol (2026-01-11)"
    url: "https://www.shopify.com/news/ai-commerce-at-scale"
    accessedAt: "2026-12-23"
  - label: "Shopify: Agentic commerce momentum (2026-03-24)"
    url: "https://shopify.com/news/agentic-commerce-momentum"
    accessedAt: "2026-12-23"
  - label: "PPC Land: Shopify Q3, AI-referred orders rise 3.3x (November 2026)"
    url: "https://ppc.land/shopify-revenue-gains-32-to-3-7bn-as-ai-referred-orders-rise-3-3x/"
    accessedAt: "2026-12-23"
  - label: "Wise: Shopify plans and fees in Japan (as of 2026-04-08, in Japanese)"
    url: "https://wise.com/jp/blog/shopify-fees"
    accessedAt: "2026-12-23"
  - label: "The Logic: Shopify’s Cyber Monday outage (2025-12-03)"
    url: "https://thelogic.co/news/shopify-cyber-monday-outage-merchants/"
    accessedAt: "2026-12-23"
  - label: "Triple Whale: an update on the security incident (2026-12-03)"
    url: "https://www.triplewhale.com/blog/security-incident-update"
    accessedAt: "2026-12-23"
incidents:
  - date: "2026-11-20"
    kind: "leaked"
    via: "Triple Whale, another company's analytics app"
    summary: "At about a third of the shops using this app, buyers' names, email addresses, phone numbers, addresses and purchase amounts were accessed. Staff email addresses of up to 74,000 merchants may be included too. Passwords and full card details were not. Shopify itself was not breached."
    advice: "If you run a shop, review the apps you have installed and the permissions they hold."
    sourceUrls:
      - "https://www.triplewhale.com/blog/security-incident-update"
      - "https://www.shopvision.ai/blog/triple-whale-data-breach-november-2026-what-happened-and-what-data-was-exposed"
---

"Rails doesn't scale" has been industry conventional wisdom for over two decades — and one company has spent that entire time disproving it head-on. Rather than migrating off Rails, Shopify reached into Ruby itself to rejuvenate it, carrying the framework all the way to a scale that now processes $378 billion a year in merchandise volume.

## What the service is

Shopify is an e-commerce platform integrating online store building, payments, and inventory management. Founded in Ottawa, Canada in 2004, it is now listed on Nasdaq in the US and on the Toronto Stock Exchange (TSX).

:::fact
Per its Q4 and full-year 2025 results release (with financial statements), platform gross merchandise volume (GMV) reached $378.4 billion in 2025, up 29% year over year, with total revenue of $11.6 billion, up 30%. Merchant Solutions revenue (payment processing fees, lending, referrals, advertising, and more) grew 35%, from $6.5 billion to $8.8 billion. Per the official engineering blog, Shopify has run on Ruby on Rails since its 2004 founding, and CEO Tobi Lütke was one of Rails' early Core team members.
:::

:::fact
Per its Q3 2026 results release on November 3, 2026, GMV for July–September 2026 was $119.1 billion (up 29% year over year), total revenue $3.74 billion (up 32%), operating income $568 million (up 66%), and free cash flow $816 million, a 22% margin (18% a year earlier). It expects fourth-quarter revenue to grow at a "low-thirties percentage rate."
:::

:::fact
Per Shopify's official announcement (March 18, 2025), the company voluntarily transferred its US listing from the NYSE to Nasdaq, beginning to trade on Nasdaq on March 31, 2025. Its Toronto Stock Exchange listing is unchanged, and the ticker is "SHOP" on both.
:::

Correction (September 28, 2026). The first version said Shopify "is now listed on the NYSE," which was incorrect. Shopify moved its US listing to Nasdaq on March 31, 2025; it is currently listed on Nasdaq and the Toronto Stock Exchange.

:::pull
Most companies flee technical debt by migrating to a new framework. Shopify chose not to flee — it invested in the debt itself and rejuvenated it.
:::

::scorecard

## UX analysis

Shopify's UX is designed around the merchant — a non-engineer decision-maker — as the protagonist.

- **Theme and app ecosystems lower the barrier to entry.** Thousands of themes and apps extend functionality without writing code, letting solo entrepreneurs and large enterprises operate from the same admin panel.
- **Technical investment concentrates on checkout optimization.** Payment abandonment maps directly to e-commerce revenue, so Shopify treats the checkout experience itself as core competitive advantage.
- **BFCM (Black Friday/Cyber Monday) — an annual stress test — builds UX trust.** Per the official blog, 2024's BFCM processed 57.3 petabytes of data and 10.5 trillion database queries, peaking at 284 million requests per minute at the edge, with 12 terabytes per minute flowing on Black Friday alone. For BFCM 2026, Shopify's official announcement (December 1, 2026) put merchant sales at $18.1 billion (up 24% year over year); over the weekend it handled 117 petabytes of data, 20.8 trillion database queries and 3.5 trillion database writes, and 3.6 trillion edge requests, with the edge peaking at 13.1 million requests per second. Absorbing that scale without buckling is itself the biggest reassurance for merchants.
- **Admin complexity is a trade-off with scale.** As features accumulate, smaller merchants sometimes find the interface over-equipped for their needs — balancing simplicity with extensibility remains an ongoing challenge.

:::fact
It has also gone down at the worst moment. On Cyber Monday 2025 (December 1), some merchants could not log in to the admin or the mobile app for hours, and could not add inventory, change prices or process orders. The point-of-sale system stopped briefly as well. According to The Logic (December 3), Shopify pointed to "a system degradation" that temporarily took down backend services for some merchants.
:::

Correction (September 28, 2026). The first version's article description said Shopify handles "trillions of database queries in a single Black Friday," which was incorrect. The official blog's 10.5 trillion queries covers the entire 2024 BFCM period; the figure it gives for Black Friday alone is 12 terabytes of data per minute.

## Tech stack

::techstack

:::fact
Per the official engineering blog, Shopify has run on Ruby on Rails since founding, and with a CEO who was himself a Rails Core member, the company keeps investing in Ruby/Rails performance research with a stated "100-year company" horizon. The centerpiece is YJIT, a self-built JIT compiler embedded in the Ruby interpreter to raise execution speed; the same 2022 post also says Shopify collaborates with Oracle on TruffleRuby, a faster alternative Ruby implementation. Ruby 4.0, released in December 2025, ships ZJIT, a new JIT compiler built by the same Shopify team behind YJIT (experimental and not enabled by default; the official blog advises holding off on production use). Infrastructure runs multi-region on Google Cloud, and a November 2025 official post describes nine months of preparation starting in March, with chaos engineering ("Game Days") and staged load testing ahead of BFCM.
:::

:::guess
Not switching frameworks reads as a rational call to preserve two decades of accumulated domain knowledge and codebase, but it's likely also a long-term strategic investment in the Rails/Ruby community as a whole. Funding YJIT and TruffleRuby doesn't just solve Shopify's own performance problems — it raises the Rails/Ruby ecosystem's overall reputation for handling scale, which in turn likely makes it easier to hire Rails talent. Pushing your own technology choice toward becoming the industry standard is a plausible way to thin your own fixed costs over the long run.
:::

Correction (September 28, 2026). The first version said preparation for BFCM took "eight months" starting in March, which was incorrect. The official blog describes the preparation period as "nine months."

## Setting up shop inside a conversation with AI

:::fact
Shopify moved early on the idea that shopping will start in conversations with AI. In an official announcement on January 11, 2026, it said it had developed the Universal Commerce Protocol (UCP) with Google, a shared standard that lets AI deal with a store and complete a purchase. On March 24 it let merchants manage selling through ChatGPT, Microsoft Copilot, AI Mode in Google Search and the Gemini app from the Shopify admin. Someone who picks a product in ChatGPT goes to the store's own checkout in a browser inside the app. The merchant remains the seller of record and keeps the customer's data. For orders through ChatGPT, Shopify says there are no transaction fees beyond standard processing rates.
:::

:::fact
It also opened the door to companies that do not run their store on Shopify. The Agentic plan puts their products in Shopify's catalog so they can be sold in AI conversations and in Shopify's own Shop app. At the time of the announcement, only select brands could sell in Gemini and AI Mode. According to PPC Land, orders that came from AI searches grew 3.3 times year over year in the third quarter, but Shopify called the base small and did not say what share of all orders they make up. It was also the first quarter in which shoppers were seen letting personal agents buy for them.
:::

:::guess
If the way into a store shifts from search and ads to AI, Shopify's share does not shrink as long as it holds the payments, the inventory and the customer data. Building a shared standard with Google was probably a way to make sure its merchants are on the shelf whichever AI wins. For merchants, there are more places to sell, but the AI companies decide which products get recommended first.
:::

## When the app ecosystem became the door to a fake checkout

:::fact
In October 2026, shoppers at Shopify stores were found to be sent to a fake payment page through apps installed in those stores. According to Merchant Fraud Journal and the vendor statements collected by Roman Zipp, the developer who discovered it, three apps are confirmed to have been compromised: Hulk Product Options (HulkApps), Selleasy (Logbase) and Swym Wishlist Plus. Injected scripts collected card and personal details on a lookalike page and then returned shoppers to the real checkout. Orders completed normally, and the script ran only once per visit, so merchants testing their own store could easily miss it. The number of stores affected has not been published.
:::

:::fact
Shopify took down the listings or features of the apps concerned. One outside count says 478 apps disappeared from the store between October 14 and 22, but Shopify has not confirmed that number or explained most of the removals. In November, the analytics tool Triple Whale announced unauthorized access to internal systems that it had detected on October 31. According to its statement of December 3, buyers' names, email addresses, phone numbers, postal addresses and purchase amounts were accessed at about a third of the stores that use it. Passwords and full card details were not included. The attacker may also have obtained staff email addresses for up to 74,000 merchants.
:::

:::guess
In neither case was Shopify itself broken into. To a shopper, though, it all happened inside the same store. The mechanism that lowered the barrier to entry, adding features from thousands of apps, is also a path that spreads the compromise of one app to many stores. For merchants, regularly reviewing how many apps are installed and what access each one has appears to be the realistic defense.
:::

## Business model

Shopify's revenue combines flat monthly subscriptions with usage-based fees tied to merchant transaction volume.

:::fact
In Japan, according to a summary by Wise (as of April 8, 2026), Basic costs ¥3,650 a month billed annually or ¥4,850 billed monthly, Grow ¥10,100 or ¥13,500, and Advanced ¥44,000 or ¥58,500; Plus, for large companies, starts at ¥368,000. The fee for domestic cards taken through Shopify Payments falls as the plan goes up, from 3.55% on Basic to 2.9% on Plus. Using another payment company instead adds a transaction fee of 0.2–2%.
:::

:::fact
Per its results release, of the $11.6 billion in total 2025 revenue, Merchant Solutions (payment processing fees, lending, referrals, advertising, and more) accounted for the majority at $8.8 billion, growing 35% year over year — outpacing the company's overall growth rate. GMV reached $378.4 billion, up 29%. In Q3 2026, Merchant Solutions revenue again outpaced the rest at $2.91 billion (up 35% year over year), against $836 million in Subscription Solutions revenue (up 20%).
:::

:::guess
Merchant Solutions growing faster than the company overall suggests Shopify's revenue center of gravity is shifting from "charging to open a store" toward "participating directly in the merchant's commerce itself" — payments, lending, advertising. A GMV-linked revenue model ties Shopify's own growth directly to merchant growth, aligning platform incentives. Even as broader e-commerce growth cools, diversifying revenue by going deeper into payments and financial services is evidence the company has moved well beyond being merely a "store-building tool."
:::

Rather than abandon Rails, retrain it. Rather than stay a store-building tool, shift the center of gravity toward financial infrastructure. Shopify's two decades add up to one consistent choice, in both engineering and business model: face the hard problem instead of running from it.
