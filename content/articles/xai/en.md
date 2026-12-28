---
service: "xAI"
title: "From xAI to SpaceXSI — The Company Behind Grok Turned an Operating Profit by Renting Compute to Rivals"
description: "xAI, the developer of Grok, absorbed X in March 2025, was absorbed by SpaceX in February 2026, and renamed itself SpaceXAI in July and SpaceXSI in October. In SpaceX's third-quarter 2026 results, the Super Intelligence segment, which includes Grok and X, reported revenue of $7.56 billion and swung from an operating loss a year earlier to an operating profit of $431 million, driven mainly by contracts that rent compute to companies such as Anthropic. This anatomy covers Grok 4.7 API pricing, The X Subscription starting at $8, the Rust backend and the Cursor acquisition, based on the official docs and SEC filings."
lead: "xAI, the company that built Grok, took in its founder's other company X in March 2025, became a SpaceX subsidiary in February 2026 and changed its sign twice before the year was out. What SpaceX's IPO prospectus revealed is a company that, besides selling its models, had started earning from the compute that trains them. Less than half a year later, those rental contracts lifted the segment to an operating profit. The best-known tenant is Anthropic, its rival in AI assistants."
category: ai-tool
tags: [ai-assistant, llm, api, data-center, coding-agent]
publishedAt: "2026-10-01"
updatedAt: "2026-12-28"
lastVerified: "2026-12-22"
serviceUrl: "https://x.ai"
vendor: "Space Exploration Technologies Corp. (SpaceXSI, formerly SpaceXAI / xAI)"
origin: "US"
heroTheme: "xai"
scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 3.5 }
revisions:
  - date: "2026-10-01"
    scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 3.0 }
    note: "Scores at the time of the first anatomy, based on the results up to January-March 2026 in the Form S-1 (an operating loss of $2,469 million in the AI segment)."
techStack:
  - layer: "Foundation model"
    name: "Grok 4.7 (500k context, reasoning effort low / medium / high / xhigh)"
    confidence: confirmed
    evidence: "The Models page of the official docs lists grok-4.7 with a 500k-token context window at $2 input and $6 output per million tokens (prompts under 200k tokens). The Grok 4.7 overview page states that reasoning effort can be set to low, medium, high (default) or xhigh and that the knowledge cutoff is May 2026 (checked 2026-12-22)"
    evidenceUrl: "https://docs.grok.com/developers/models"
  - layer: "Compute"
    name: "COLOSSUS / COLOSSUS II (1.7 GW nameplate; NVIDIA H100, GB200, GB300)"
    confidence: confirmed
    evidence: "SpaceX's third-quarter 2026 results state a nameplate compute of 1.7 gigawatts as of September 30, 2026. According to the Form S-1 (2026-05-20), COLOSSUS brought about 100,000 H100s (about 130 MW) online in 122 days, COLOSSUS II brought about 110,000 GB200s (about 210 MW) online in 91 days, and a further 110,000 GB300s (220 MW) in 64 days"
    evidenceUrl: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm"
  - layer: "API"
    name: "Responses API / Chat Completions (OpenAI SDK compatible)"
    confidence: confirmed
    evidence: "The Grok 4.7 overview page in the official docs shows code that points the OpenAI SDK's baseURL at https://api.grok.com/v1 and lists both the Responses API and Chat Completions. The docs index (llms.txt) also lists a gRPC API reference"
    evidenceUrl: "https://docs.grok.com/developers/grok-4-7"
  - layer: "Data residency"
    name: "US regional endpoint (us.api.grok.com)"
    confidence: confirmed
    evidence: "The official docs state that the default api.grok.com does not guarantee the processing region, and that us.api.grok.com/v1 should be used when processing must happen in the United States. It serves two models, grok-4.7 and grok-4.6, and token usage costs 10% more"
    evidenceUrl: "https://docs.grok.com/developers/advanced-api-usage/regions"
  - layer: "Coding agent"
    name: "Grok Build (desktop app / TUI / headless CLI / Agent Client Protocol)"
    confidence: confirmed
    evidence: "The official docs describe three ways to use the terminal version: an interactive TUI, headless runs from scripts (grok -p), and embedding in other apps through the Agent Client Protocol. The desktop app (formerly Cursor) is presented as a separate product"
    evidenceUrl: "https://docs.grok.com/build/overview"
  - layer: "Backend language"
    name: "Rust"
    confidence: confirmed
    evidence: "The official announcement of the first Grok (2023-11-03) explains the choice of Rust for reliable infrastructure. An official job posting we checked on 2026-12-22 (Backend Engineer - API, since taken down) also said that \"most of our backend infrastructure is written in Rust\""
    evidenceUrl: "https://spacexsi.com/news/grok"
  - layer: "Training and inference stack"
    name: "Custom stack on Kubernetes / Rust / JAX"
    confidence: confirmed
    evidence: "The official announcement of the first Grok (2023-11-03) states that its training and inference stack was custom-built on Kubernetes, Rust and JAX. The company has not described its later setup, but official job postings we checked on 2026-12-22 still asked for JAX, Rust and Kubernetes"
    evidenceUrl: "https://spacexsi.com/news/grok"
  - layer: "Web frontend"
    name: "Next.js"
    confidence: likely
    evidence: "Our own observation (2026-10-01). The HTML of grok.com loads files under /_next/static/, and the response headers of docs.x.ai include x-nextjs-cache and x-nextjs-prerender. We found no official statement"
  - layer: "Edge/CDN"
    name: "Cloudflare"
    confidence: likely
    evidence: "Our own observation (2026-10-01). The response headers of x.ai, grok.com, docs.x.ai and api.x.ai all show server: cloudflare. x.ai returns a 403 (challenge) to non-browser requests. We found no official statement"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Plus", monthly: 1280, yearly: 12800, inApp: { monthly: 1580 } }
    - { name: "Premium", monthly: 5280, yearly: 52800 }
    - { name: "Super", monthly: 17800, yearly: 178000, inApp: { monthly: 19800 } }
    - { name: "Ultra", monthly: 34800, yearly: 348000, inApp: { monthly: 40800 } }
  note: "The paid plans of X, Grok and Cursor are one contract, The X Subscription. Premium combines what SuperGrok, Cursor Pro and X Premium+ used to offer."
  sourceUrls:
    - "https://grok.com/pricing"
    - "https://forest.watch.impress.co.jp/docs/news/2147453.html"
    - "https://www.gamebusiness.jp/article/2026/10/14/28307.html"
sources:
  - label: "Grok official: Pricing (X Subscription plans and prices; the footer names SpaceX Super Intelligence LLC)"
    url: "https://grok.com/pricing"
    accessedAt: "2026-12-22"
  - label: "GameBusiness.jp: yen prices of the new plans and switching from the old ones (2026-10-14, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/10/14/28307.html"
    accessedAt: "2026-12-28"
  - label: "SpaceXSI official: Cursor is now Grok Build (2026-11-30)"
    url: "https://grok.com/news/cursor-is-now-grok-build"
    accessedAt: "2026-12-22"
  - label: "SEC: SpaceX third-quarter 2026 results (Form 8-K, filed 2026-10-20; revenue, operating income and capital expenditures of the Super Intelligence segment, 1.7 GW of compute, the Cursor acquisition)"
    url: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm"
    accessedAt: "2026-12-22"
  - label: "SEC: SpaceX Form 10-Q (quarter ended September 30, 2026; share of revenue by customer, backlog, description of the segment)"
    url: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm"
    accessedAt: "2026-12-22"
  - label: "Tesla North: The SpaceX compute agreements in Anthropic's IPO prospectus (2026-10-26)"
    url: "https://teslanorth.com/2026/10/26/anthropic-s1-spacex-120b-compute/"
    accessedAt: "2026-12-22"
  - label: "Fox Business: Elon Musk rebrands SpaceXAI following Trump directive (2026-10-04)"
    url: "https://www.foxbusiness.com/technology/elon-musk-rebrands-spacexai-following-trump-directive"
    accessedAt: "2026-12-22"
  - label: "Mado no Mori (in Japanese): The X Subscription announced (2026-10-13; plans, prices and what happens to existing subscribers)"
    url: "https://forest.watch.impress.co.jp/docs/news/2147453.html"
    accessedAt: "2026-12-22"
  - label: "SEC: Space Exploration Technologies Corp. Form S-1 (filed 2026-05-20; history of the xAI and X combinations, AI segment results, COLOSSUS, the Anthropic agreement, paid subscribers)"
    url: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm"
    accessedAt: "2026-10-01"
  - label: "SpaceXSI official docs: Models (model list and API pricing)"
    url: "https://docs.grok.com/developers/models"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official docs: Pricing (long prompts, tool calls, Batch, Priority, Grok 4.7 Fast, US endpoint)"
    url: "https://docs.grok.com/developers/pricing"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official docs: Grok 4.7 (overview and where it runs)"
    url: "https://docs.grok.com/developers/grok-4-7"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official docs: Release Notes (updates from June to December 2026)"
    url: "https://docs.grok.com/developers/release-notes"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official docs: Regional Endpoints (scope of the US endpoint)"
    url: "https://docs.grok.com/developers/advanced-api-usage/regions"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official docs: Security FAQ (no training on API data, 30-day retention)"
    url: "https://docs.grok.com/developers/faq/security"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official docs: FAQ - Grok Website / Apps (weekly usage pool, extra credits, relationship with X Premium)"
    url: "https://docs.grok.com/grok/faq"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official docs: Grok Bot (overview)"
    url: "https://docs.grok.com/grok-bot/overview"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official docs: Grok Build (overview of the terminal version)"
    url: "https://docs.grok.com/build/overview"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official (then SpaceXAI): Introducing Grok 4.7 (x.ai cannot be fetched directly, so checked via the Internet Archive capture of 2026-09-29)"
    url: "https://web.archive.org/web/20260929101703/https://x.ai/news/grok-4-7"
    accessedAt: "2026-10-02"
  - label: "Apple App Store (US): Grok (seller X Corp., in-app purchase prices)"
    url: "https://apps.apple.com/us/app/grok/id6670324846"
    accessedAt: "2026-12-22"
  - label: "SpaceXSI official (then xAI): Announcing Grok (2023-11-03, the training and inference stack)"
    url: "https://spacexsi.com/news/grok"
    accessedAt: "2026-12-24"
  - label: "Yahoo Finance: Anthropic to rent all AI capacity at SpaceX's Colossus data center (2026-05-06)"
    url: "https://finance.yahoo.com/news/anthropic-to-rent-all-ai-capacity-at-spacexs-colossus-data-center-180327774.html"
    accessedAt: "2026-10-01"
  - label: "The Verge: xAI is becoming SpaceXAI (2026-05-06)"
    url: "https://www.theverge.com/ai-artificial-intelligence/925469/xai-is-becoming-spacexai"
    accessedAt: "2026-10-01"
  - label: "CNBC: Google to pay SpaceX $920 million a month for compute capacity at xAI data centers (2026-06-05)"
    url: "https://www.cnbc.com/2026/06/05/google-to-pay-spacex-920-million-a-month-for-xai-compute-capacity.html"
    accessedAt: "2026-10-01"
  - label: "CNBC: SpaceX says it can buy Cursor later this year for $60 billion (2026-04-21)"
    url: "https://www.cnbc.com/2026/04/21/spacex-says-it-can-buy-cursor-later-this-year-for-60-billion-or-pay-10-billion-for-our-work-together.html"
    accessedAt: "2026-10-01"
  - label: "Business Insider: XAI makes its rebrand to SpaceXAI complete with a new logo (2026-07-06)"
    url: "https://www.businessinsider.com/xai-rebrand-spacexai-new-logo-x-handle-spacex-2026-7"
    accessedAt: "2026-10-01"
  - label: "Cursor official blog: Cursor is now a part of SpaceX (2026-08-14)"
    url: "https://cursor.com/blog/joining-spacex"
    accessedAt: "2026-10-01"
  - label: "Bloomberg Law: SpaceX Completes $60 Billion Acquisition of AI Startup Cursor (2026-08-14)"
    url: "https://news.bloomberglaw.com/mergers-and-acquisitions/spacex-completes-its-60-billion-cursor-acquisition"
    accessedAt: "2026-10-01"
  - label: "European Commission: investigation into Grok and the recommender systems of X under the Digital Services Act (2026-01-26)"
    url: "https://digital-strategy.ec.europa.eu/en/news/commission-investigates-grok-and-xs-recommender-systems-under-digital-services-act"
    accessedAt: "2026-12-22"
  - label: "Ofcom: update on the investigation into X and Grok (2026-10-14)"
    url: "https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-update-monitoring-xs-response-to-hate-and-terror-content-and-grok-investigation-latest"
    accessedAt: "2026-12-22"
  - label: "New Mexico Department of Justice: lawsuit against xAI and others (2026-12-01)"
    url: "https://nmdoj.gov/press-release/new-mexico-department-of-justice-sues-elon-musk-xai-over-groks-creation-of-child-sexual-abuse-material-and-nonconsensual-explicit-images/"
    accessedAt: "2026-12-22"
  - label: "Business & Human Rights Centre: lawsuits over Grok centralized in a federal court in Arkansas (2026-12-18)"
    url: "https://www.business-humanrights.org/en/latest-news/usa-spacexai-faces-consolidated-arkansas-lawsuits-over-grok-chatbots-alleged-sexually-explicit-deepfakes-of-children-and-adults/"
    accessedAt: "2026-12-22"
  - label: "Gage Academy: AI vendor data ledger, Grok consumer app (checked 2026-09-15)"
    url: "https://www.gage.academy/tools/ai-vendor-data-ledger/records/AVD-2026-0016-grok-consumer-app"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "Grok (signed-in individuals)"
      use: on
    - name: "API"
      use: off
  note: "Turn off \"Improve the model\" under \"Data Controls.\" Private Chat conversations are not used. Grok inside X follows the settings of X."
  sourceUrls:
    - "https://www.gage.academy/tools/ai-vendor-data-ledger/records/AVD-2026-0016-grok-consumer-app"
    - "https://docs.grok.com/developers/faq/security"
---

AI companies usually sell models. They build a capable model and recover the cost through monthly app subscriptions and metered API usage. xAI walked the same road, but the IPO prospectus published in 2026 shows a second product: the compute in the data centres it built to train those models. This article is not about [X](/en/articles/x) the social network. It is about the AI company that makes Grok.

One note on method. x.ai itself returns a Cloudflare challenge (403) to non-browser requests, so this article is based on the official docs (docs.grok.com), SEC filings, official job postings, App Store listings and press reports. We did not operate any paid feature; everything about paid plans is read from published descriptions. Because the company changed its name repeatedly in a short time, the headline and text use xAI, the name it is best known by, and the name of the day only when the date matters.

## Service overview

xAI develops the conversational AI Grok and the Grok models underneath it. The product line now covers Grok chat (grok.com, the iOS and Android apps, and the integration in X), Grok Imagine for images and video, Grok Voice, the coding agent Grok Build, Grok Bot, which carries out work on a cloud computer, and an API for developers. [Cursor](/en/articles/cursor), acquired in August 2026, was merged into Grok Build on November 30.

:::fact
According to the Form S-1 SpaceX filed with the SEC (2026-05-20), xAI was founded in 2023 and launched Grok-1 in November of that year. On March 28, 2025 it took in X Holdings Corp., the parent of X (the S-1 calls this the "X Merger"), and on February 2, 2026 xAI's parent X.AI Holdings Corp. was acquired by SpaceX (the "xAI Merger"). Both were accounted for as transactions between entities under common control, and SpaceX's financial statements were retrospectively recast to include xAI and X. The S-1 defines today's xAI as "X.AI Holdings LLC" and splits the business into three segments: Space, Connectivity and AI. Grok and X both sit in the AI segment, which has been called the "Super Intelligence (SI)" segment since the third-quarter 2026 results.
:::

:::fact
The name changed twice. The Verge (2026-05-06) reported that the company first called itself "SpaceXAI" in the announcement of its partnership with Anthropic, and quoted Elon Musk as saying that "xAI will be dissolved as a separate company, so it will just be SpaceXAI, the AI products from SpaceX."

According to Business Insider (2026-07-06), the handle of the xAI account on X changed to SpaceXAI and a new logo was unveiled. The same article reports that SpaceX went public in June 2026, raising $75 billion at a valuation of around $1.77 trillion. Then Fox Business (2026-10-04) reported that Musk said SpaceXAI would become "SpaceXSI", after a US executive order said "Super Intelligence" reflects the technology's capabilities better than "AI".

In what we could check on 2026-12-22, the official docs write the company name as "SpaceXSI", and the footer of grok.com's pricing page reads "SpaceX Super Intelligence LLC". The docs and API domains have moved from x.ai to grok.com, and on 2026-12-24 the addresses of articles on x.ai redirected to spacexsi.com. The xAI name remains in the App Store copyright line (xAI Inc.) and in the address of the job board.
:::

:::fact
What you tell Grok is handled differently in the app and in the API. According to a ledger of vendors' official documents kept by Gage Academy (checked September 15, 2026), conversations of signed-in Grok users may be used for training from the start. You can switch that off with "Improve the model" under "Data Controls" in the settings, and Private Chat conversations are not used and are deleted within 30 days. For the API, the official docs say the company "never trains on your API inputs or outputs without your explicit permission," and that it keeps them for 30 days to look into misuse. Grok inside X is covered by the terms and settings of [X](/en/articles/x).
:::

:::pull
The company that absorbed X was then absorbed by SpaceX. The sign changed twice in a year, but what sits at the centre of the product did not: Grok, and the compute that trains it.
:::

::scorecard

The reasons behind the scores, up front. Product (4.0) reflects a single model family covering chat, image and video, voice, coding, agents and an API. UX (3.5) credits the weekly usage pool that spans products and a price list that merges Grok, X and coding, and deducts for support being split by where you bought the plan and for the fact that we did not operate the paid features. Tech (4.5) reflects compute built up to 1.7 gigawatts in a short time and documentation prepared in machine-readable form. Business (3.5) is up from 3.0 in the first anatomy because compute rental turned the segment to an operating profit. It goes no higher because one tenant accounts for a large share and capital expenditures are more than twice the revenue.

## UX analysis

Grok's UX is being rebuilt so that users do not have to count how much of which product they have used.

- **Usage is merged into one weekly pool**. According to the official FAQ, since June 2026 paid plans have dropped the separate daily limits for each product in favour of one weekly pool that can be spent across products. The FAQ explains that this removes the case where you run out of image generation while chat allowance is left over.
- **Running out is not a hard stop**. The same FAQ says paid features pause until the next reset when the weekly pool is used up, but chat and voice keep working within the free tier. Users can also buy Extra Usage Credits from $5, turn on Auto Top Up, or move to a higher plan. Credits expire one year after purchase.
- **Three entrances, three support desks**. Grok can be used from grok.com, the mobile apps and X. In exchange, where you cancel or ask for a refund depends on where you bought. The FAQ says refunds for web and Google Play purchases are handled by SpaceXSI, App Store purchases by Apple, and X Premium by X (not SpaceXSI).
- **Four subscriptions became one**. The X Subscription, announced on October 12, 2026, replaced the separate price lists of Grok, Cursor (now Grok Build), Grok Bot and X Premium. According to Mado no Mori (2026-10-13), the $30 Premium plan combines the benefits of SuperGrok, Cursor Pro and X Premium+, which cost $90 a month when bought separately. The old plans are closed to new customers, while existing subscribers keep their price and features.
- **More places to connect**. The official docs list connectors for Google Drive, Gmail and Google Calendar, Outlook, SharePoint, OneDrive, Microsoft Teams and Salesforce, plus a way to connect your own MCP server.
- **Grok Bot assumes handing over work, not chatting**. According to the official docs, a Bot with a name and a job keeps working on a cloud computer with a browser, a filesystem and a terminal, and comes back to the user only when approval is needed. In The X Subscription it is included from Premium upwards.

:::fact
grok.com's pricing page (checked 2026-12-22) lists The X Subscription as Free ($0 a month), Plus ($8), Premium ($30), Super ($100) and Ultra ($200). With Plus as 1, the usage allowance is 4x on Premium, 15x on Super and 50x on Ultra. From Plus, chat, Grok Build and API access share one pool and the account gets X's checkmark. Premium adds Grok Bot, image and video generation and cloud agents. Third-party models used in Grok Build are billed separately. The App Store (US) listing for Grok (checked 2026-12-22), on the other hand, still shows the old plan names, SuperGrok Lite $10.00, SuperGrok $30.00, SuperGrok Plus $100.00 and SuperGrok Heavy $300.00, next to extra usage credits ($5 to $100). The listing does not show the billing period. The seller is X Corp.
:::

:::guess
Merging usage into one pool probably matters more as the number of products grows. With separate limits on chat, images, video, voice, coding and agents, a user would have to keep six different balances in mind. A single pool that deducts by compute weight lets the company add a product without adding a row to the price list. On the other hand, the FAQ itself says video generation and long coding tasks consume far more, so a different kind of opacity appears to remain: it is hard to estimate in advance how much of the pool a given action will use.
:::

## Tech stack

::techstack

:::fact
According to the official docs (checked 2026-12-22), the main API model is grok-4.7, with a 500k-token context window priced per million tokens at $2 input, $0.50 cached input and $6 output, unchanged since our check in October. When a prompt reaches 200k tokens, every token in that request is billed at double the rate ($4 input, $12 output). The lower-priced grok-4.3 costs $1.25 input and $2.50 output and doubles under the same condition. Server-side tools are billed separately: web search and code execution cost $5 per 1,000 calls, while X search is billed per item fetched rather than per call, at $5 per 1,000 posts and $10 per 1,000 profiles. The Batch API discount (20%), which existed only for grok-4.3 and the grok-4.20 family in October, now also covers grok-4.7, 4.6 and 4.5. Priority Processing costs twice the standard rate.
:::

:::fact
According to the release notes, Grok 4.5 shipped in July 2026, Grok 4.6 and Grok Bot in August, Grok 4.7 in September and the voice model Grok Voice 3.0 in October. No newer text model has been listed since October (as of December 22). The fast variant, Grok 4.7 Fast, is the same model served on faster infrastructure at twice the price (1.5x for long-context requests). It is available only in Grok Build and is not offered on the public API. The docs say Grok 4.7 can also be used through the OpenRouter, Vercel and Cloudflare model gateways besides the API. The Security FAQ says API requests and responses are stored for 30 days for abuse investigation and are not used for training without explicit permission.
:::

:::fact
On compute, the Form S-1 (2026-05-20) says the following. The flagship data centre COLOSSUS is in Memphis, Tennessee, and COLOSSUS II spans Memphis and Southaven, Mississippi. At the time of filing they provided approximately 1.0 gigawatt of compute power together. The first cluster at COLOSSUS (about 100,000 H100s, about 130 MW) came online in 122 days by repurposing the shell of an existing factory. The first cluster at COLOSSUS II (about 110,000 GB200s, about 210 MW) took 91 days, and the next one (110,000 GB300s, 220 MW) took 64 days. Power is described as a combination of behind-the-meter generation and battery storage. The expansion has continued: according to the third-quarter results, nameplate compute rose from 1.4 gigawatts on June 30, 2026 to 1.7 gigawatts on September 30, against 0.6 gigawatts a year earlier.
:::

:::fact
Benchmarks need to be read with the publisher in mind. The company's announcement, under its name at the time (Introducing Grok 4.7), says Grok 4.7 uses a new, larger base model than Grok 4.6 and was trained with a longer reinforcement learning run weighted toward tasks that take many hours. The same announcement says Grok 4.7 is at the frontier in price-performance on CursorBench 4.0 and showed the highest safety on HackerBench v0.3, which it describes as its own benchmark. CursorBench comes from Cursor, now part of the same group, and HackerBench is in-house; we have not found independent reproductions.
:::

:::guess
The training and inference stack of the first Grok was custom-built on Kubernetes, Rust and JAX (official announcement, November 2023). Job postings we checked in December 2026 named the same three, and the API posting said that most of the backend is Rust. The foundations appear to have changed little in three years. Postings describe the experience being sought, however, and are not documentation of the current company-wide architecture. Making the API callable from the OpenAI SDK as-is appears to be a latecomer's choice to minimise switching effort. Serving every docs page as Markdown when .md is appended, and publishing llms.txt and an MCP server, is presumably a design aimed at being read by coding agents before human developers.
:::

## Investigations and lawsuits over image generation

:::fact
Grok's image generation has been under investigation by authorities in several countries since early 2026, because it could be used to make sexual images of real people without their consent. On January 26, the European Commission began examining, under the Digital Services Act, whether X assessed and reduced the risks before deploying Grok's functions in the EU. In an update on October 14, the UK's Ofcom said that the investigation into X it opened in January continues with a focus on how illegal content is handled. According to the same update, the company has blocked making or viewing images of real people in revealing clothing, and has restricted sexual images in the UK in the standalone Grok as well. Neither body has reached a conclusion on whether the rules were broken.
:::

:::fact
In the United States the matter is in court. On December 1, 2026, New Mexico's Department of Justice sued xAI and Elon Musk in a state court, alleging violations of the state's Unfair Practices Act, among other claims. According to the Business & Human Rights Centre, 12 lawsuits by people who say they were harmed were centralized on December 14 in the federal court for the Western District of Arkansas. They argue that safeguards were inadequate, and eight more could join. No court has ruled on the claims yet.
:::

:::guess
That Grok lives inside X appears to be both the source of how fast it spreads and a factor that widens its responsibility. Ofcom says it can examine Grok on X, but could not investigate image creation in the standalone Grok because of gaps in what the law covers. As long as image generation is one of the pillars of the business, where to draw the line on what cannot be made probably shapes the product as much as the performance of the model.
:::

## Business model

There are four revenue lines: advertising on X, X and Grok subscriptions, API access and data licensing, and, added in 2026, compute rental. At the time of the IPO prospectus the segment was losing money. That changed in the third quarter, when the rental contracts started in earnest.

:::fact
According to the Form S-1 (2026-05-20), the AI segment (which includes Grok and X) had 2025 revenue of $3,201 million, a loss from operations of $6,355 million and capital expenditures of $12,727 million. For January to March 2026 the figures were revenue of $818 million, a loss from operations of $2,469 million and capital expenditures of $7,723 million. At the end of March 2026 there were approximately 6.3 million paid subscribers: about 4.4 million on X Premium and Premium+, and about 1.9 million on SuperGrok, SuperGrok Heavy and SuperGrok Lite. The filing puts monthly active users across Grok and X at approximately 550 million.
:::

:::fact
According to SpaceX's results for the third quarter of 2026 (July to September; Form 8-K, 2026-10-20), the SI segment had revenue of $7,560 million, about three times the $2,561 million of the second quarter and about nine times the $813 million of a year earlier. Advertising accounted for $538 million and "SI solutions and infrastructure" for $7,022 million. Operating income was $431 million, against a loss of $1,722 million a year earlier, and that is after $1.2 billion of share-based compensation from the Cursor acquisition. The company says the growth was driven primarily by the activation of new cloud services agreements. Capital expenditures were $16,444 million, more than 80% of the $19,593 million for the whole company. Cursor, whose acquisition closed on August 14, contributed $608 million of revenue through September 30.
:::

:::fact
Compute rental appears in the S-1 as "compute services agreements with third parties". In May 2026 SpaceX entered into cloud services agreements with Anthropic, under which Anthropic pays $1.25 billion per month through May 2029 for access to compute capacity across COLOSSUS and COLOSSUS II (at a reduced fee during the ramp in May and June 2026). Either party can terminate on 90 days' notice.

Yahoo Finance (2026-05-06) reported that Anthropic will use all of the capacity at COLOSSUS 1, more than 300 MW through more than 220,000 NVIDIA GPUs. CNBC (2026-06-05), citing a SpaceX regulatory filing, reported that Google also agreed to rent about 110,000 NVIDIA GPUs at $920 million per month from October 2026 through June 2029. The S-1 also names Anthropic and Google as competitors in AI. The Anthropic contracts have grown since.

According to Tesla North (2026-10-26), the IPO prospectus Anthropic filed in October puts the agreements it signed with a SpaceX subsidiary between May and October 2026 at an aggregate of up to $120.5 billion over terms extending into 2029. All contracted capacity is expected to be delivered in December 2026, after which payments run at roughly $3.1 billion a month. The non-cancelable periods end in January and March 2027, and from then on either party can cancel with 90 days' notice. SpaceX's Form 10-Q says one customer of the SI segment, listed only as "Customer B", accounted for 34.5% of the whole company's third-quarter revenue.
:::

:::fact
In coding, the company added a product by acquisition. According to CNBC (2026-04-21), SpaceX announced in April 2026 that it had obtained the right to acquire Cursor for $60 billion or to pay $10 billion for the work the two were doing together. The S-1 describes the deal as a compute agreement combined with an acquisition option, and says it expects the data generated by coding workflows to enhance Grok's training and inference. According to the Cursor official blog and Bloomberg Law (both 2026-08-14), the acquisition closed on August 14, 2026. On November 30, 2026, Cursor was merged with SpaceXSI's coding products and renamed Grok Build. Our article on [Cursor](/en/articles/cursor) covers the product and pricing after the acquisition.
:::

:::guess
Put side by side, the size of the compute rental stands out. 34.5% of the company's $14,575 million in revenue is about $5 billion, or roughly two thirds of the SI segment's revenue. Judging by the amount and the timing of the contracts, "Customer B" appears to be Anthropic. In other words, the data centres built for a model company now seem to make the segment profitable as data centres. This income, however, rests on contracts that can be ended with 90 days' notice from the spring of 2027, and the tenants may be using the capacity as a bridge until their own compute is ready. A Google spokesperson telling CNBC the deal was made to secure "bridge capacity" is consistent with that reading.

Another reading is the structure the S-1 calls vertical integration. A company that owns the compute, the models and the surfaces that reach users (X, Grok, Cursor) can train its models on data from coding work and ship those models first in its own products. Offering the fast variant of Grok 4.7 only in Grok Build, and folding Grok, X and coding into The X Subscription, look like that integration made visible on a price list. Meanwhile, third-quarter capital expenditures were more than twice the segment's revenue, and the revenue breakdown in the results does not show separately how much paid use of Grok itself has grown. The company appears to be at a stage where the profit from rental buys time to develop its own models. This article stays with the structural analysis of the business and the technology; it does not cover individual disputes or regulatory questions concerning Grok's output or the data centres.
:::

Anthropic, which makes [Claude](/en/articles/claude), has become a tenant, and Google, which makes [Gemini](/en/articles/gemini), is also reported to have signed a contract for bridge capacity. Including OpenAI's [ChatGPT](/en/articles/chatgpt), the race among AI assistants has become as much about how quickly a company can secure power and GPUs as about how good its model is. What the anatomy of xAI shows is a company standing on the landlord's side of that race. The sign changed to SpaceXAI and then to SpaceXSI, but the question did not: whether the day will come when it can fill the compute it built with its own models.
