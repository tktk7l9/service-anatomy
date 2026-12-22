---
title: "Notes Held for You, Notes You Hold — The Single Choice That Split Notion and Obsidian"
description: "Notion stores everything as blocks in its own Postgres; Obsidian keeps everything as Markdown files on your device. Two note-taking apps that chose exact opposites, dissected head to head using both articles' structured data. They share exactly one technology — and it sits outside the product."
lead: "Notion built a 100-million-user SaaS by holding your notes; Obsidian built a world-class product with a team of fewer than 10 by refusing to hold them. Cross-referencing both articles' techStack turns up exactly one shared technology — and it isn't anything that powers a note. It's the CDN serving both companies' websites."
slugA: "notion"
slugB: "obsidian"
publishedAt: "2026-07-21"
updatedAt: "2026-12-22"
lastVerified: "2026-12-21"
sources:
  - label: "Notion official blog: Herding elephants — storing every element as a block in Postgres (2021)"
    url: "https://www.notion.com/blog/sharding-postgres-at-notion"
    accessedAt: "2026-07-21"
  - label: "Notion official blog: The Great Re-shard — scaling to 96 instances with zero downtime (2023)"
    url: "https://www.notion.com/blog/the-great-re-shard"
    accessedAt: "2026-07-21"
  - label: "Notion official blog: 100 million of you — reaching 100 million users (2024-09)"
    url: "https://www.notion.com/blog/100-million-of-you"
    accessedAt: "2026-07-21"
  - label: "Notion official blog: GIC, Sequoia, and Index purchase employee shares ($11B valuation, 2026-01)"
    url: "https://www.notion.com/blog/gic-sequoia-index-purchase-notion-shares"
    accessedAt: "2026-09-28"
  - label: "Obsidian About (team size, philosophy, funding policy)"
    url: "https://obsidian.md/about"
    accessedAt: "2026-12-21"
  - label: "Obsidian Pricing (Sync's E2E encryption, pricing structure)"
    url: "https://obsidian.md/pricing"
    accessedAt: "2026-12-21"
  - label: "Notion: Fireworks AI incident (security advisory, updated 2026-11-12)"
    url: "https://www.notion.com/security/advisories/security-incident-involving-a-third-party-ai-vendor"
    accessedAt: "2026-12-22"
  - label: "Elastic Security Labs: Phantom in the vault (2026-04-14)"
    url: "https://www.elastic.co/security-labs/phantom-in-the-vault"
    accessedAt: "2026-12-22"
  - label: "Matthias Frank: Notion Free plan block limit for one-person workspaces and a file storage limit on every plan (December 2026)"
    url: "https://matthiasfrank.de/en/notion-updates/notion-free-plan-block-limit-for-one-person-workspaces-and-a-file-storage-limit-on-every-plan/"
    accessedAt: "2026-12-22"
---

[Notion](/en/articles/notion) and [Obsidian](/en/articles/obsidian) both deal in notes. Same category — productivity — and both articles carry the note-taking tag. Yet cross-referencing both articles' techStack mechanically turns up exactly one shared technology: Cloudflare. And it isn't anything that powers a note — it was observed at the layer that serves both companies' websites. Two products handling the same thing pass each other almost completely in their technology.

:::fact
Notion stores everything — text, images, database rows — as blocks in its own Postgres. Sharding started at 32 instances in 2021, expanded to 96 instances with zero downtime in 2023, and the company officially announced 100 million users in September 2024. Obsidian does the opposite: notes live as local Markdown files on your device, and the official site states that your data is stored locally and inaccessible to the company. The official About page lists seven team members (as of September 28, 2026), with an officially stated policy of taking no outside investors. The one technology the two techStacks share — Cloudflare — comes from website-delivery observations on both sides (Notion's is rated likely, based on our own HTTP header observation of its marketing site; a re-observation on September 28, 2026 found the cf-ray header on both sites), not from either product itself.
:::

:::pull
The only technology the two articles share isn't anything that powers a note — it's the CDN serving each company's storefront. Two companies in the same market are running what amounts to two different industries.
:::

## The technology holding creates, and the technology not-holding creates

Scan Notion's tech list and most of it stems from one thing: holding other people's data. Application-level Postgres sharding, Kafka + Debezium CDC, an S3 + Hudi + Spark data lake, Snowflake for analytics — all machinery for holding an enormous number of blocks, continuously. The official blog's record of pulling off two rounds of resharding with zero downtime is an honest accounting of what the choice to hold actually costs.

Obsidian's tech list has almost no server side. Electron, CodeMirror, the community plugin API — all of it is the app itself, because the data starts out in the user's hands. Sync exists as a paid service, but only in a form the company cannot read, protected by end-to-end encryption. Even the paid features refuse to break the promise of not holding.

:::guess
A team of fewer than 10 appears to be a consequence of this design. If you don't hold the data, the server-side complexity that grows with scale never materializes — and neither does much reason to grow the organization. Notion, conversely, can build value that cuts across data — full-text search, collaboration, AI — precisely because it holds it. The choice of where data lives seems to have simultaneously determined what kind of value each company can offer and what shape each organization takes.
:::

Correction (September 28, 2026). The first version described Obsidian's team as "about 10" people. The official About page lists seven team members as of September 28, 2026 (two co-founders, the CEO, three in engineering, and one in customer success), and the team-size wording in this article has been revised to match. The matching result — Cloudflare as the only technology the two techStacks share — was unchanged when we re-observed both sites on the same day. When we checked again on December 21, 2026, the About page still listed the same seven people (plus the office cat), and both the statement that Obsidian is 100% supported by its users rather than investors and the description of Sync's end-to-end encryption (AES-256) were unchanged.

## The incidents of 2026 followed the data's address too

:::fact
According to Notion's security advisory (updated November 12, 2026), Fireworks AI, an outside vendor that ran some of the models behind Notion AI, suffered unauthorized access, and Notion AI chat transcripts stored there were taken. Fewer than 1% of workspaces were affected, and Notion says its own systems were not breached. On the other side, Elastic Security Labs described on April 14, 2026 a method that invites a target into a shared Obsidian vault and runs commands planted in a community plugin. It does not exploit a flaw in Obsidian, and it works only when the target turns on syncing of plugins.
:::

:::guess
The incident on the holding side happened at a vendor one step beyond the company that users had entrusted, and there was little users could have done to prevent it. The attack on the not-holding side went after the user's own machine, and the last push was the user's own click. Rather than one being safer than the other, what one relies on when something goes wrong, the company's response or one's own caution, appears to swap with where the data lives.
:::

## Business models follow the data's address

Notion is a textbook SaaS expanding from freemium into the enterprise, and in January 2026 it officially announced an employee share sale at an $11 billion valuation. It walks the classic road: buy growth with VC capital, build enterprise contracts on the data you hold.

Obsidian gives the core app away and sells exactly two things — Sync and Publish, both remedies for the inconveniences of being local. No outside investors. No published user counts or ARR.

Notion's free plan gained limits in November 2026: a workspace created by one person on or after November 23 gets 5,000 blocks and 512 MB of files in total. Obsidian's app keeps notes on the user's own device, so there is no storage for the company to ration in the first place. The side that stores your data keeps paying for the storage, so it has to draw a line around what is free.

:::guess
This contrast reads as a difference in how each company designs switching costs. Because Notion holds the data, leaving means migration work — which underpins enterprise pricing and contract retention. Obsidian's data is just Markdown files; abandon the app tomorrow and you lose nothing. Its stated philosophy of "file over app" doubles as a declaration that it deliberately forfeits switching costs. A business that sells trust instead of lock-in sits uneasily with promises of growth to investors — the zero-investor funding policy looks like both a principle and a necessity of this business model.
:::

The Notion vs. Obsidian matchup can't be captured by a feature comparison table. What divides the two companies isn't features but a single decision — who holds the notes — from which nearly everything else follows: the engineering, the size of the organization, the shape of the pricing. That the shared technology amounted to one entry at the website-delivery layer shows that under the same word, "notes," sit two different industries: one that holds, and one that refuses to.
