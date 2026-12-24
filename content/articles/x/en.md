---
service: "X"
title: "The Company That Open-Sources Its Algorithm Got Swallowed by an AI Company, Then a Rocket Company — X's Transparency and Its Newly Visible Finances"
description: "X, the successor to Twitter, holds an unusual transparency by open-sourcing two things — its recommendation algorithm and Community Notes. It merged with xAI in 2025 and, in February 2026, became a SpaceX subsidiary along with xAI. We dissect the numbers SpaceX's IPO disclosed for the first time, and the Manhattan/Finagle technical legacy through to Grok integration."
lead: "Publish your entire recommendation algorithm on GitHub — no other social network does that. The same company disclosed no financials after going private in 2022, until its parent SpaceX went public and ad revenue and paid-subscriber counts started appearing in SEC filings. We dissect X, where what is visible and what is not are trading places, around two pivot points — the xAI merger and the move under SpaceX."
category: media
tags: [social-media, ai, open-source, moderation, x-corp]
publishedAt: "2026-07-20"
updatedAt: "2026-12-24"
lastVerified: "2026-12-22"
serviceUrl: "https://x.com/"
vendor: "X Corp. (Space Exploration Technologies Corp.)"
origin: "US"
heroTheme: "x"
scores: { product: 3.5, ux: 3.5, tech: 4.0, business: 3.0 }
techStack:
  - layer: "Distributed database"
    name: "Manhattan"
    confidence: confirmed
    evidence: "Official engineering blog describes it as an in-house real-time multi-tenant distributed database built to serve millions of queries per second at low latency (published April 2, 2014; as of 2026-10-02 the live page returns a bot-check screen, so the text was confirmed in the Wayback Machine capture of 2026-06-03)"
    evidenceUrl: "https://blog.x.com/engineering/en_us/a/2014/manhattan-our-real-time-multi-tenant-distributed-database-for-twitter-scale"
  - layer: "Service-to-service RPC"
    name: "Finagle"
    confidence: confirmed
    evidence: "Published in the official GitHub repository (twitter/finagle) as a fault-tolerant, protocol-agnostic RPC system; an update on August 13, 2026 was confirmed"
    evidenceUrl: "https://github.com/twitter/finagle"
  - layer: "Recommendation algorithm"
    name: "X For You Feed Algorithm (open source)"
    confidence: confirmed
    evidence: "The official GitHub repository (xai-org/x-algorithm) publishes the core code of the For You feed — created January 2026, mostly Rust, Apache-2.0, 33k+ stars, with an update confirmed on 2026-10-01. The older twitter/the-algorithm repository (published March 2023, 73k+ stars) has had no updates since September 2025 (all as of 2026-10-02)"
    evidenceUrl: "https://github.com/xai-org/x-algorithm"
  - layer: "Moderation"
    name: "Community Notes (scoring algorithm open source)"
    confidence: confirmed
    evidence: "The official GitHub repository (twitter/communitynotes) publishes note-scoring/ranking code and data, actively maintained (a commit confirmed as recently as 2026-10-01)"
    evidenceUrl: "https://github.com/twitter/communitynotes"
  - layer: "AI integration"
    name: "Grok (xAI)"
    confidence: confirmed
    evidence: "SpaceX's Form S-1 (2026-05-20) describes native integration of Grok's models into X and says the Basic, Premium and Premium+ tiers include priority Grok interactions. The developer documentation of SpaceXSI (formerly xAI, docs.grok.com) shows Grok 4.7 as the latest text model (2026-12-22)"
    evidenceUrl: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm"
  - layer: "Edge / CDN"
    name: "Cloudflare + Envoy"
    confidence: likely
    evidence: "Our HTTP header observation (server: cloudflare envoy, 2026-10-02); no official documentation found"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Plus", monthly: 8 }
    - { name: "Premium", monthly: 30 }
    - { name: "Super", monthly: 100 }
    - { name: "Ultra", monthly: 200 }
  note: "The paid plans of X, Grok and Cursor are one contract, The X Subscription. Premium Basic, which was $4 a month, is no longer sold to new subscribers."
  sourceUrls:
    - "https://grok.com/pricing"
    - "https://forest.watch.impress.co.jp/docs/news/2147453.html"
sources:
  - label: "SEC: SpaceX Form S-1 (filed 2026-05-20; acquisition of xAI and X, MAU, paid subscribers, revenue breakdown, X's borrowings)"
    url: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm"
    accessedAt: "2026-10-02"
  - label: "SpaceX Investor Relations: Form 10-Q (quarter ended June 2026; IPO completion, advertising revenue, repayment of X's term loans)"
    url: "https://s21.q4cdn.com/184289198/files/doc_financials/2026/q2/dc41a8f3-2234-40ec-95e3-3867336ae181.pdf"
    accessedAt: "2026-11-03"
  - label: "Elon Musk (official X post): announcing xAI's acquisition of X, valuing it at $80B + $33B (2025-03-28)"
    url: "https://x.com/elonmusk/status/1905731750275510312?lang=en"
    accessedAt: "2026-10-02"
  - label: "Official GitHub: X For You Feed Algorithm (xai-org/x-algorithm)"
    url: "https://github.com/xai-org/x-algorithm"
    accessedAt: "2026-10-02"
  - label: "Official GitHub: The X Recommendation Algorithm (older repository)"
    url: "https://github.com/twitter/the-algorithm"
    accessedAt: "2026-10-02"
  - label: "Official GitHub: Community Notes (scoring code, actively maintained)"
    url: "https://github.com/twitter/communitynotes"
    accessedAt: "2026-10-02"
  - label: "Official GitHub: Finagle"
    url: "https://github.com/twitter/finagle"
    accessedAt: "2026-10-02"
  - label: "X official engineering blog: Manhattan (2014)"
    url: "https://blog.x.com/engineering/en_us/a/2014/manhattan-our-real-time-multi-tenant-distributed-database-for-twitter-scale"
    accessedAt: "2026-10-02"
  - label: "App Store (US): X in-app purchases (Premium Basic $4 / Premium $11 / Premium Plus $50)"
    url: "https://apps.apple.com/us/app/x/id333903271"
    accessedAt: "2026-10-02"
  - label: "App Store (Japan): X in-app purchases (Premium Basic ¥450 / Premium ¥1,270 / Premium Plus ¥8,000)"
    url: "https://apps.apple.com/jp/app/x/id333903271"
    accessedAt: "2026-10-02"
  - label: "SpaceXSI developer documentation (docs.grok.com): Grok models and pricing"
    url: "https://docs.grok.com/developers/models"
    accessedAt: "2026-12-22"
  - label: "WebProNews: Premium+ raised to $40/month following Grok 3 launch (2025-02)"
    url: "https://www.webpronews.com/x-raises-premium-subscription-to-40-per-month-on-the-strength-of-grok-3/"
    accessedAt: "2026-10-02"
  - label: "Stock Titan: SpaceX Q3 2026 earnings (summary of results reported 2026-10-20)"
    url: "https://www.stocktitan.net/articles/spacex-q3-2026-earnings-ai-revenue-passes-starlink"
    accessedAt: "2026-12-21"
  - label: "Grok: Pricing (plans and prices of The X Subscription)"
    url: "https://grok.com/pricing"
    accessedAt: "2026-12-22"
  - label: "Mado no Mori (in Japanese): The X Subscription announced (2026-10-13; plans, prices and existing subscribers)"
    url: "https://forest.watch.impress.co.jp/docs/news/2147453.html"
    accessedAt: "2026-12-22"
  - label: "Tech Policy Press: the EU decision behind the €120 million fine on X (2026)"
    url: "https://www.techpolicy.press/eu-decision-behind-120m-fine-on-musks-x-released-by-us-lawmakers/"
    accessedAt: "2026-12-22"
  - label: "Ofcom: update on X and illegal content, and the Grok investigation (2026-10-14)"
    url: "https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-update-monitoring-xs-response-to-hate-and-terror-content-and-grok-investigation-latest"
    accessedAt: "2026-12-22"
  - label: "X Help Center: About Grok (training use and the setting)"
    url: "https://help.x.com/en/using-x/about-grok"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: X (checked 2026-12-13)"
    url: "https://isittrainingonme.com/app/x/"
    accessedAt: "2026-12-22"
  - label: "MacRumors: X Training Grok AI On Tweets Without Notifying Users (2024-07-26)"
    url: "https://www.macrumors.com/2024/07/26/x-grok-ai-tweets-auto-opt-in/"
    accessedAt: "2026-12-22"
  - label: "TechSpot: X Money now open to all US users (December 2026)"
    url: "https://techspot.com/news/115018-elon-musk-x-money-now-open-all-us.html"
    accessedAt: "2026-12-23"
  - label: "TechCrunch: estimates of daily users (Similarweb, 2026-08-11)"
    url: "https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/"
    accessedAt: "2026-12-24"
  - label: "Ministry of Internal Affairs and Communications: FY2025 survey of media use (published 2026-06-26, PDF, in Japanese)"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Public posts and chats with Grok"
      use: on
  note: "Turn it off in the Grok section under \"Data sharing and personalization\" in \"Privacy & Safety.\" Protected accounts keep their posts out. The privacy policy describes no way to decline training of X's own AI."
  sourceUrls:
    - "https://help.x.com/en/using-x/about-grok"
    - "https://isittrainingonme.com/app/x/"
---

For years, the standing complaint about social networks has been "show me the algorithm." Exactly one company answered that directly: X published its entire recommendation algorithm and its fact-checking scoring code on GitHub. The same company disclosed no financials after going private in 2022 — until its parent SpaceX went public in 2026 and ad revenue and paid-subscriber counts became readable in SEC filings. We dissect X — where transparency and opacity twist together — around two pivot points, the 2025 xAI merger and the 2026 move under SpaceX. It's a different answer to the same question — who owns a platform — from the opposite path taken by [Bluesky](/en/articles/bluesky).

## What the service is

X is the microblogging social network formerly known as Twitter, renamed in 2023. Elon Musk took it private in October 2022, merged it with his AI company xAI in March 2025, and in February 2026 it became a wholly owned SpaceX subsidiary along with xAI.

:::fact
Per Musk's own X post (March 28, 2025), xAI acquired X in an all-stock transaction valuing xAI at $80 billion and X at $33 billion (a $45 billion enterprise value less $12 billion in debt). SpaceX's Form S-1 (filed May 20, 2026) states that SpaceX acquired X.AI Holdings Corp. effective February 2, 2026, and describes X Corp. as an indirect subsidiary. SpaceX completed its initial public offering in June 2026 and listed on Nasdaq as "SPCX" (Form 10-Q). According to the S-1, Grok and X combined had approximately 550 million monthly active users as of March 31, 2026, and X Premium and Premium+ had approximately 4.4 million paid subscribers. As of October 2, 2026, the App Store listed in-app purchases of $4/month for Premium Basic, $11/month for Premium and $50/month for Premium Plus in the US, and ¥450, ¥1,270 and ¥8,000 in Japan. Ten days later a new set of plans replaced that price list.

For Japan, a government survey gives a measure. In December 2025 the Ministry of Internal Affairs and Communications asked 1,800 people aged 13 to 79, and 44.7% used X. Use was highest in their 20s (73.4%), followed by the 30s (67.7%), the 40s (57.0%) and teenagers (56.4%).

Worldwide, Meta's [Threads](/en/articles/threads) has overtaken it in people who use it on a phone every day. Similarweb estimates 123.7 million a day for X and 147 million for Threads in July 2026 (TechCrunch, web use not included).
:::

:::fact
On October 12, 2026, The X Subscription was announced, merging the X Premium, SuperGrok and Cursor subscriptions into one. According to grok.com's pricing page (checked December 22, 2026), Free is $0 a month, Plus $8, Premium $30, Super $100 and Ultra $200. According to Mado no Mori (October 13, 2026), Plus includes the verification checkmark and fewer ads, and Premium includes the benefits of the former X Premium+. X Premium, SuperGrok and Cursor are closed to new subscribers, while existing ones keep their price and features. The company plans to move them to the new plans eventually but has set no date.
:::

:::fact
Public posts are also used to train AI. According to the help center (checked December 22, 2026), X may share public posts and the engagement with them, public Spaces, profiles and your exchanges with Grok with xAI to train and fine-tune Grok and other models. You can turn this off in the Grok section under "Data sharing and personalization" in "Privacy & Safety," and a protected account keeps its posts out. Even with it off, feedback sent with the rating buttons may be used. MacRumors reported on July 26, 2024 that the setting had been added switched on, without telling users. Is It Training on Me? (checked December 13, 2026) points out that the privacy policy also allows X's own AI training, and describes no way to decline that.
:::

:::pull
The algorithm is readable on GitHub and the revenue in SEC filings. Only X's own profit and loss appears in neither.
:::

::scorecard

## UX analysis

X's UX has two faces: a laboratory for transparency, and a product whose pricing and feature lineup keep being rearranged.

- **Community Notes is a best-in-class implementation.** Displaying a note only when users from different perspectives agree demonstrates a third path between centralized fact-checking and a free-for-all — and because the scoring algorithm itself is public, it's independently verifiable.
- **The open-sourced recommendation algorithm has moved to a new repository.** "The Algorithm," published in March 2023, gathered over 70,000 stars and then went quiet in September 2025. In January 2026 the "X For You Feed Algorithm" appeared under xAI's organization, and in August 2026 it added scoring weights and visibility-filtering code. Its README has a "What's not in this repo?" section, so the publisher itself states where the disclosure ends.
- **X's paid plan has become Grok's paid plan.** At the time of the prospectus, the Basic, Premium and Premium+ tiers offered expanded features, ad-reduced experiences and priority Grok interactions. Since October the checkmark and fewer ads sit on the same price list as the AI usage allowance. For people who barely use the AI, an entry point like the $4 Basic tier is gone, and the cheapest paid plan is $8 a month.
- **Grok integration spreads from outside the timeline in.** The company says it intends to embed Grok further into discovery, analysis of posts, user support and personalization, and reports that approximately 117 million monthly users used Grok's AI features as of March 31, 2026. The line between a social feed and an AI assistant keeps blurring.

## Tech stack

::techstack

:::fact
Manhattan (an in-house multi-tenant distributed database) was documented in detail on the official engineering blog in the Twitter era (2014), and Finagle (the service-to-service RPC layer) is maintained in an official repository updated as recently as August 2026. The recommendation algorithm was published to GitHub as "The Algorithm" in March 2023, and since January 2026 publication has continued in a separate repository, "x-algorithm" (mostly Rust, Apache-2.0). According to its README, posts are ranked with a transformer model. Community Notes' scoring code is also maintained on an official repository (updates to both confirmed on October 1, 2026). Premium+ went from $40/month in February 2025 (as reported at the time) to $50/month on the App Store as of October 2, 2026, and its benefits have since been folded into the new $30 Premium plan.
:::

:::guess
Our observation found Cloudflare and Envoy headers, suggesting the edge layer has moved partly toward cloud/standardized infrastructure from Twitter's original self-hosted stack. That "The Algorithm" went quiet in September 2025 and a new repository appeared under xAI's organization four months later likely reflects the recommendation system itself being rebuilt on xAI's technical foundation. Community Notes has been maintained throughout, suggesting moderation transparency has been kept across the changes in corporate structure.
:::

## Regulation from Europe and the UK

:::fact
In December 2025, the European Commission fined X €120 million under the Digital Services Act. According to Tech Policy Press, there were three grounds: the presentation of the blue checkmark misleads users, researchers are not given enough access to data, and the repository of ads is inadequate. On January 26, 2026, an investigation also began into image generation by Grok inside X (see the [xAI article](/en/articles/xai)). According to an update by the UK's Ofcom (October 14), X committed in May to reviewing reported terror and hate posts suspected of being illegal within an average of 24 hours, and its first quarterly report kept to that. Ofcom says it still has concerns about how effectively such posts are taken down.
:::

:::guess
It matters that the paid checkmark was among the grounds for the first fine. The decision to turn a mark of identity into something for sale added a source of income, and in exchange appears to have handed regulators the question of what the mark guarantees.
:::

## Business model

X's revenue is being restructured around three pillars: advertising, subscriptions, and the bundle with Grok. In SpaceX's financial statements, all three sit inside the "AI" segment (called "Super Intelligence" since the third quarter of 2026).

:::fact
According to SpaceX's Form S-1, X Corp. entered into a $6.705 billion term loan, a $500 million revolving facility and two $3 billion bridge facilities in 2022, for roughly $13.2 billion of acquisition-era borrowing capacity. The Form 10-Q for the quarter ended June 2026 states that X's term loans were repaid with a SpaceX bridge loan. Advertising revenue was $2.323 billion in 2023, $1.728 billion in 2024 and $1.844 billion in 2025, and $367 million in the April–June 2026 quarter (versus $426 million a year earlier); the company attributes the decline to its transition to a new advertising platform.

For the third quarter (July–September), reported on October 20, 2026, advertising revenue in the Super Intelligence segment was $538 million, about 47% more than the previous quarter (per a results summary by Stock Titan); the segment as a whole had revenue of $7.56 billion and operating income of $431 million. X and Grok subscription revenue grew by $365 million in 2025 from the prior year. X's standalone profit and loss is not reported separately.
:::

:::fact
X has also taken on holding and sending money. According to TechSpot, X Money, a payments and savings service, is now open to every user aged 18 or over in the 50 US states and Washington, D.C.; at first it was limited to paying subscribers. Balances earn 4% a year, or 6% on the first $150,000 for subscribers. Deposits are held at Cross River Bank and insured up to $250,000, and a Visa debit card is included. It is not available in Japan.
:::

:::guess
Advertising revenue has not returned to its 2023 level, and subscriptions and Grok appear to be filling the gap. The prospectus describes X as a "foundational distribution and data engine for the AI ecosystem," which suggests X's role is shifting from an advertising business in its own right toward a channel for acquiring Grok users and a source of training data. Putting the checkmark on an AI price list, as the October plan merger did, can be read as a move in the same direction. With X's standalone results undisclosed, there are limited means for outsiders to verify how that shift has changed X's own economics.
:::

Transparency and opacity. X still offers a rare window into its platform's algorithm. Finances that were once invisible have become partly visible through its parent's listing — but as one line inside a giant that bundles space, connectivity and AI. How much X earns and spends as a social network still can't be fully read from outside.
