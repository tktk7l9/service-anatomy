---
service: "Notion"
title: "The 'Everything Is a Block' Bet — The Single Data Model That Carried Notion to 100 Million Users"
description: "Docs, databases, wikis — Notion represents them all with one primitive: the block. We dissect the Postgres sharding behind 200 billion blocks, the S3 + Hudi + Kafka data lake, the freemium-to-Fortune-500 business, and the AI chat leak through a vendor disclosed in November 2026, from the official engineering blog and security advisory."
lead: "A page, a bullet point, a database row — inside Notion they are all the same thing: a block. This one design decision produced the product's flexibility and its engineering pain in equal measure. How did it scale to 100 million users and 200 billion blocks? We dissect it through the primary sources: Notion's own engineering blog."
category: productivity
tags: [note-taking, collaboration, block-editor, postgres, saas]
publishedAt: "2026-07-17"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.notion.com/"
vendor: "Notion Labs"
origin: "US"
heroTheme: "notion"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 5.0 }
revisions:
  - date: "2026-07-17"
    scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
    note: "The score at initial publication, based on Forbes' April 2024 reporting of a $10B valuation and the September 2024 official announcement of 100 million users."
techStack:
  - layer: "Data model"
    name: "Block model (every element in a single block tree)"
    confidence: confirmed
    evidence: "Official engineering blog states that everything — text, images, database rows — is stored in Postgres as blocks"
    evidenceUrl: "https://www.notion.com/blog/sharding-postgres-at-notion"
  - layer: "Database"
    name: "PostgreSQL (application-level sharding)"
    confidence: confirmed
    evidence: "Two official posts (2021 sharding, 2023 re-shard): application-level sharding keyed on workspace ID, expanded from 32 to 96 physical instances with zero downtime"
    evidenceUrl: "https://www.notion.com/blog/the-great-re-shard"
  - layer: "Change data capture"
    name: "Kafka + Debezium CDC"
    confidence: confirmed
    evidence: "The official data lake article (2024-07) names this as the incremental ingestion path from Postgres"
    evidenceUrl: "https://www.notion.com/blog/building-and-scaling-notions-data-lake"
  - layer: "Data lake"
    name: "Amazon S3 + Apache Hudi + Apache Spark"
    confidence: confirmed
    evidence: "The official data lake article (2024-07): Hudi handles upserts for the update-heavy workload, Spark does large-scale transformations"
    evidenceUrl: "https://www.notion.com/blog/building-and-scaling-notions-data-lake"
  - layer: "Analytics warehouse"
    name: "Snowflake"
    confidence: confirmed
    evidence: "Named in the official data lake article as the downstream warehouse for analytics and reporting"
    evidenceUrl: "https://www.notion.com/blog/building-and-scaling-notions-data-lake"
  - layer: "Marketing site delivery"
    name: "Next.js / Vercel / Cloudflare"
    confidence: likely
    evidence: "Our HTTP header observation (x-powered-by: Next.js / x-vercel-id / cf-ray, 2026-07-17; a re-observation on 2026-10-19 found the same three). This is the marketing site (notion.com), separate from the app itself"
sources:
  - label: "Notion engineering blog: Herding elephants — lessons from sharding Postgres (2021)"
    url: "https://www.notion.com/blog/sharding-postgres-at-notion"
    accessedAt: "2026-10-19"
  - label: "Notion engineering blog: The Great Re-shard — to 96 instances with zero downtime (2023)"
    url: "https://www.notion.com/blog/the-great-re-shard"
    accessedAt: "2026-10-19"
  - label: "Notion engineering blog: building and scaling Notion's data lake (2024-07)"
    url: "https://www.notion.com/blog/building-and-scaling-notions-data-lake"
    accessedAt: "2026-10-19"
  - label: "Notion blog: 100 million of you (2024-09)"
    url: "https://www.notion.com/blog/100-million-of-you"
    accessedAt: "2026-10-19"
  - label: "Forbes: $10B productivity startup Notion (2024-04 — valuation and company trajectory)"
    url: "https://www.forbes.com/sites/kenrickcai/2024/04/11/10-billion-productivity-startup-notion-wants-to-build-your-ai-everything-app/"
    accessedAt: "2026-10-19"
  - label: "Notion official blog: GIC, Sequoia, and Index purchase Notion shares ($11B valuation, 2026-01)"
    url: "https://www.notion.com/blog/gic-sequoia-index-purchase-notion-shares"
    accessedAt: "2026-10-19"
  - label: "Forbes: Notion kicks off employee share sale at $11B valuation as AI accelerates its growth (2025-12)"
    url: "https://www.forbes.com/sites/annatong/2025/12/15/notion-kicks-off-employee-share-sale-at-11-billion-valuation-as-ai-accelerates-its-growth/"
    accessedAt: "2026-10-19"
  - label: "Notion official blog: Introducing Notion AI for Work — AI bundled into the Business and Enterprise plans (2025-05-13)"
    url: "https://www.notion.com/blog/notion-ai-for-work"
    accessedAt: "2026-10-19"
  - label: "Notion Help Center: What is Notion AI? FAQs (available on Business and Enterprise; Free and Plus get complimentary trial responses)"
    url: "https://www.notion.com/help/notion-ai-faqs"
    accessedAt: "2026-10-19"
  - label: "Notion official: Pricing (plan lineup, AI availability, Custom Agents usage pricing)"
    url: "https://www.notion.com/pricing"
    accessedAt: "2026-12-23"
  - label: "CNBC: Notion rides AI boom to $500 million in annual revenue (2025-09 — the October 2021 Series C at a $10B valuation)"
    url: "https://www.cnbc.com/2025/09/18/notion-launches-ai-agent-as-it-crosses-500-million-in-annual-revenue.html"
    accessedAt: "2026-10-19"
  - label: "Notion blog: Notion AI, more for less (2026-10-19)"
    url: "https://www.notion.com/blog/notion-ai-more-for-less"
    accessedAt: "2026-12-21"
  - label: "Notion help: Standard, Select & Notion credits: eligible features"
    url: "https://www.notion.com/help/standard-select-and-notion-credits-eligible-features"
    accessedAt: "2026-12-21"
  - label: "Notion: Fireworks AI incident (security advisory, updated 2026-11-12)"
    url: "https://www.notion.com/security/advisories/security-incident-involving-a-third-party-ai-vendor"
    accessedAt: "2026-12-22"
  - label: "BleepingComputer: Notion says Fireworks breach exposed customer AI chat transcripts (2026-11-11)"
    url: "https://www.bleepingcomputer.com/news/security/notion-says-fireworks-breach-exposed-customer-ai-chat-transcripts/"
    accessedAt: "2026-12-22"
  - label: "Cybersecurity.com (Japan): Notion vendor breach leaks AI chats, reaching about 20 listed Japanese companies (December 2026, in Japanese)"
    url: "https://cybersecurity-jp.com/news/120741"
    accessedAt: "2026-12-22"
  - label: "Notion Help Center: Notion AI security & privacy practices"
    url: "https://www.notion.com/help/notion-ai-security-practices"
    accessedAt: "2026-12-22"
  - label: "Matthias Frank: Notion Free plan block limit for one-person workspaces and a file storage limit on every plan (December 2026)"
    url: "https://matthiasfrank.de/en/notion-updates/notion-free-plan-block-limit-for-one-person-workspaces-and-a-file-storage-limit-on-every-plan/"
    accessedAt: "2026-12-22"
  - label: "Fast Company: Notion’s AI pivot is alienating the users who made it popular (2026-12-07)"
    url: "https://fastcompany.com/91654035/notions-ai-pivot-is-alienating-the-users-who-made-it-popular"
    accessedAt: "2026-12-22"
  - label: "9to5Mac: Notion shutting down its AI-powered email client (2026-06-25)"
    url: "https://9to5mac.com/2026/06/25/notion-shutting-down-its-ai-powered-email-client-including-mac-and-ios-apps/"
    accessedAt: "2026-12-23"
  - label: "Notion Help: upgrade or downgrade your plan"
    url: "https://www.notion.com/help/upgrade-or-downgrade-your-plan"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "All plans"
      use: off
  note: "By default neither Notion nor its AI providers train on customer data. Providers keep content for up to 30 days on Free, Plus and Business, and for most models not at all on Enterprise."
  sourceUrls:
    - "https://www.notion.com/help/notion-ai-security-practices"
incidents:
  - date: "2026-11-11"
    kind: "leaked"
    via: "Fireworks AI, which ran some AI models"
    summary: "Conversations with Notion AI were taken from where they had been kept for an analytics feature for admins. Under 1% of workspaces were affected, and pages themselves were not. In Japan, company after company then disclosed leaks through what employees had typed."
    advice: "Affected users have been contacted. If you had put keys into AI chats, create new ones."
    sourceUrls:
      - "https://www.notion.com/security/advisories/security-incident-involving-a-third-party-ai-vendor"
      - "https://www.bleepingcomputer.com/news/security/notion-says-fireworks-breach-exposed-customer-ai-chat-transcripts/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Plus", yearly: 120 }
    - { name: "Business", yearly: 240 }
  note: "Per person. Paying by the month costs up to about 20% more. Full use of the AI starts with Business."
  sourceUrls:
    - "https://www.notion.com/pricing"
cancellation:
  plan: "Paid plans"
  ends: period-end
  refund: conditional
  note: "Paid features work to the end of the billing period. You get a refund if you go back within three days of signing up for a monthly plan, or 30 days for a yearly one. On the Free plan, a workspace has 512 MB for files."
  sourceUrls:
    - "https://www.notion.com/help/upgrade-or-downgrade-your-plan"
---

Notes, wikis, task boards, databases — features that normally become separate apps. Notion bet on expressing all of them with a single abstraction: the block. The bet paid off as product flexibility, but it charged engineering a heavy price — every user's every piece of content converges into one colossal table. Here we dissect the flagship of the cloud-side approach, the exact opposite of the local-file bet made by [Obsidian](/en/articles/obsidian).

## What the service is

Notion is a collaboration tool that bills itself as the all-in-one workspace. Inside a page you can embed prose, databases, and kanban boards alike, covering everything from personal notes to corporate knowledge bases with the same instrument.

:::fact
Per the official blog, Notion reached 100 million users in 2024. Forbes (April 2024) reported it as a company valued at $10 billion. The data scale is documented first-hand too — the official engineering blog discloses that block rows in Postgres grew from more than 20 billion in early 2021 to over 200 billion by 2024, hundreds of terabytes even compressed.
:::

:::fact
Notion also folds up products it has branched into. According to 9to5Mac (June 25, 2026), Notion Mail, the email app launched in April 2025, was set to shut down on September 22, 2026. Drafts and scheduled messages that were not exported were to be deleted that day, while the emails themselves stay in Gmail. The reason Notion gave is that "more than half of Notion Mail users manage emails without ever opening their inbox," so it is putting its effort into agents that handle the inbox rather than the inbox itself.
:::

:::fact
On whether what you write is used to train AI, the official help page (checked December 22, 2026) says that "by default, neither Notion nor our AI providers use your Customer Data to train any models," and that contracts with the providers forbid it too. What differs is how long the AI provider keeps the content: it is deleted within 30 days on Free, Plus and Business, while on Enterprise most models keep nothing after responding.
:::

:::pull
In product language, "you can build anything" translates in engineering language to "you cannot predict what is coming." Notion's infrastructure history is the record of that translation.
:::

::scorecard

## UX analysis

The Notion experience oscillates between the omnipotence of a blank page and the paralysis of one.

- **Blocks transfer learning.** Turn a bullet into a toggle, text into a to-do — master one interaction grammar and it applies everywhere. That's the decisive difference from suites where each feature has its own UI to relearn.
- **Database views break the spreadsheet curse.** Viewing the same data as a table, kanban, calendar, or gallery is a direct answer to the culture of abusing Excel as a pseudo-database.
- **But freedom returns as onboarding cost.** Starting from a blank page is demanding; the template gallery and community serve as training wheels. In organizations, adoption often hinges on the presence of a resident "Notion artisan."
- **Offline and raw speed remain long-standing weaknesses.** A cloud-first design structurally cannot match the immediacy and availability of a local-first tool like [Obsidian](/en/articles/obsidian). This is the flip side of the data model bet.

## Tech stack

::techstack

:::fact
Per the official engineering blog, all Notion content is stored in PostgreSQL as blocks. In 2021 the company moved to application-level sharding keyed on workspace ID across 32 physical instances (480 logical shards), and in 2023 re-sharded to 96 physical instances with zero downtime. Analytics moved to an in-house data lake in 2024 — ingesting from Postgres via Kafka + Debezium CDC, handling upserts with Apache Hudi on S3, transforming with Spark, and serving analytics downstream in Snowflake. The stated motivations: the operational burden of 480 Fivetran connectors and Notion's peculiar workload where 90% of upserts are updates.
:::

:::guess
Headers show the marketing site (notion.com) is served by Next.js + Vercel + Cloudflare, while the app itself (notion.so) sits behind Cloudflare and reveals nothing about its internals; the official blog also stays away from application-layer languages and frameworks. The single block abstraction likely pays a dividend in the AI era — uniform structure makes content tractable for search, summarization, and agent manipulation, and the speed of Notion AI's rollout is plausibly a return on that data model.
:::

## The AI chat leak disclosed in November 2026

:::fact
According to Notion's security advisory (updated November 12, 2026), Fireworks AI, an outside vendor that ran some of the models behind Notion AI, suffered unauthorized access, and Notion AI chat transcripts stored there were taken. They came from the data behind Insights, a feature that shows administrators how AI is used. Fewer than 1% of workspaces were affected, and most transcripts carried no label for their author or workspace. Notion says its own systems were not breached and no other features were affected. It heard from Fireworks AI on November 2, cut the connection the next day and had deleted its data there by November 4. The final scope became clear on November 8, and affected customers were contacted on November 9. Notion then disabled Insights, revoked the Notion API keys found in the transcripts and reported other vendors' keys to the companies that issued them.
:::

:::fact
According to BleepingComputer (2026-11-11), Notion says Fireworks AI had contractually committed to zero data retention for Notion's data. Cybersecurity.com in Japan, citing the Nikkei, reports that about 20 listed Japanese companies had announced a leak or a possible leak by December 10. Kirin Holdings, Seiko Epson and Mercari are among them; in Kirin's case the chats held names and contact details of 260 people, including employees and job applicants.
:::

:::guess
The strength of gathering a company's knowledge in one form, the block, and letting AI read it appears to come with a matching weakness: where the words spoken to that AI end up. What leaked was not the pages themselves but conversations left with an outside vendor for the sake of an analytics feature for administrators. For users, knowing which feature sends what to whom probably says more about how safe their data is than a contract clause promising that nothing is kept.
:::

## Business model

Notion's revenue is textbook freemium SaaS with a modern twist: bottom-up adoption.

:::fact
Individuals get a free plan; paid tiers step up through Plus, Business, and Enterprise. AI features were long sold as a paid add-on, but per the official blog (May 13, 2025), "Notion AI for Work" bundled them into the Business and Enterprise plans, with Business starting at $20 per user per month. The official help center likewise states that "Notion AI is available on Business and Enterprise Plans," while Free and Plus get only a limited number of complimentary responses.

According to the official blog (October 19, 2026), every Business and Enterprise seat now comes with 1,500 Standard credits a month, for work where Notion picks the model, and 500 Select credits, for work where the member picks the model and for their own Custom Agents; existing customers moved to this system on November 2. Custom Agents can now be tried with the monthly Select credits, without buying credits first.

Per the help center, when a seat's allowance runs out, features of that type pause until the next month unless the workspace owner lets members continue on Notion credits bought for the workspace, and everyday reads and writes through Notion MCP and the API use no credits. The pricing page (checked December 21, 2026) still lists Business at $20 per seat per month, billed yearly. The officially announced 100 million users form the mouth of this funnel.
:::

:::fact
【**Re-observed 2026-07-17**】Per Notion's official blog (January 2026), the company completed an employee tender offer of roughly $270 million — with GIC joining as a new investor alongside returning backers Sequoia Capital and Index Ventures — at an $11 billion valuation. It is the first new valuation since the October 2021 Series C ($275 million raised at $10 billion), which CNBC (September 2025) reports as the company's most recent outside fundraising. The same post states that "more than 50% of our ARR came from AI-enabled customers, and that percentage more than doubled over the last year." Forbes (December 2025) reported annual recurring revenue crossed $600 million by the end of 2025. Initial publication cited only Forbes' April 2024 valuation figure of $10B; this quantitative confirmation of AI-driven revenue share is new, so we raise the business axis from 4.5 to 5.0.
:::

:::fact
What an individual can do for free shrank in November 2026. According to a write-up by Matthias Frank, who tracks Notion's updates, a free workspace created by one person on or after November 23 can hold 5,000 blocks in total. Deleting blocks does not give them back, and after the limit and a three-day grace period, existing content can still be read and edited but no new blocks can be added. Workspaces created earlier and paid plans have no block limit. Total file storage is now set for every plan too: per the official pricing page (checked December 22, 2026), 512 MB on Free, from 256 GB on Plus, and from 512 GB on Business. Fast Company (December 7, 2026) reported that Notion has not promised to keep older free workspaces unlimited indefinitely.
:::

Correction (October 19, 2026). The first version dated the preceding $10 billion valuation to 2022. CNBC (September 2025) and Forbes (December 2025) both attribute it to the October 2021 Series C, and the text has been revised accordingly.

:::guess
The typical adoption path is bottom-up — an individual starts free, brings it to the team, knowledge accumulates until switching costs are prohibitive, and the company signs an enterprise contract. Data gravity itself is the lock-in device: the more content accrues, the harder it is to leave. Moving AI from a paid add-on into the upper tiers monetizes Notion's position of holding accumulated internal knowledge as inference context through plan upgrades — a play to shift from "workspace" to "the interface to institutional knowledge." A majority of ARR now coming from AI-enabled customers suggests that shift is already showing up in the numbers.
:::

The 2013-vintage decision to make everything a block still defines the same company in three ways at once: product flexibility, infrastructure difficulty, and fitness for the AI era. Notion is a standing lesson in how early data-model design decides the following decade.
