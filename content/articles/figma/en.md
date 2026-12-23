---
service: "Figma"
title: "A Game Engine Inside a Browser — How Figma Turned a Collapsed $20B Deal Into a $1B War Chest"
description: "Figma, the browser-based design tool, dissected: its custom rendering engine (C++ compiled to WebAssembly), a proprietary real-time collaboration protocol that is neither OT nor CRDT, and the path from a collapsed Adobe acquisition to an independent IPO — from official blog posts."
lead: "The conventional wisdom was that browsers weren't built to run game engines. Figma broke that by compiling a C++ rendering engine to WebAssembly, enabling multiple people to edit the same canvas at once. When regulators blocked a $20 billion acquisition, the $1 billion breakup fee became the war chest for an independent IPO. We dissect the technical and business strength behind both moves."
category: productivity
tags: [design-tool, webassembly, collaboration, rust, ipo]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.figma.com/"
vendor: "Figma, Inc."
origin: "US"
heroTheme: "figma"
scores: { product: 4.5, ux: 4.5, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Rendering engine"
    name: "C++ (WebAssembly / Emscripten)"
    confidence: confirmed
    evidence: "Official blog: the renderer is written in C++ and compiled to WebAssembly via Emscripten for use in the main app. The switch to WebAssembly cut load time by 3x"
    evidenceUrl: "https://www.figma.com/blog/webassembly-cut-figmas-load-time-by-3x/"
  - layer: "Graphics API"
    name: "WebGPU"
    confidence: confirmed
    evidence: "Official blog states the C++ renderer's drawing backend has moved to WebGPU"
    evidenceUrl: "https://www.figma.com/blog/figma-rendering-powered-by-webgpu/"
  - layer: "Realtime sync server"
    name: "Rust (custom multiplayer protocol)"
    confidence: confirmed
    evidence: "Official blog: the server is written in Rust and uses a custom collaborative-editing system, adopting neither OT nor CRDTs"
    evidenceUrl: "https://www.figma.com/blog/how-figmas-multiplayer-technology-works/"
  - layer: "Persistence (write durability)"
    name: "DynamoDB (Write-Ahead Journal)"
    confidence: confirmed
    evidence: "Official blog (2022-10): a DynamoDB-backed journal processes over 2.2 billion changes per day, cutting worst-case data loss from 60 seconds to under 1 second"
    evidenceUrl: "https://www.figma.com/blog/making-multiplayer-more-reliable/"
  - layer: "Persistence (checkpoints)"
    name: "Amazon S3"
    confidence: confirmed
    evidence: "Official blog (2022-10): to create a checkpoint, the entire file is encoded into a binary format, compressed, and uploaded to S3"
    evidenceUrl: "https://www.figma.com/blog/making-multiplayer-more-reliable/"
  - layer: "Persistence (non-multiplayer data)"
    name: "PostgreSQL"
    confidence: confirmed
    evidence: "Official blog states comments, users, and teams data are managed in PostgreSQL"
    evidenceUrl: "https://www.figma.com/blog/how-figmas-multiplayer-technology-works/"
  - layer: "Cloud platform"
    name: "AWS + CloudFront"
    confidence: confirmed
    evidence: "Official infrastructure blog states operation on AWS; consistent with our own HTTP header observation (via: CloudFront, 2026-07-20; unchanged when re-observed on 2026-09-28)"
    evidenceUrl: "https://www.figma.com/blog/under-the-hood-of-figmas-infrastructure/"
sources:
  - label: "Business Wire (via Investing News Network): Figma announces third quarter 2026 financial results (2026-11-04)"
    url: "https://investingnews.com/figma-announces-third-quarter-2026-financial-results/"
    accessedAt: "2026-12-21"
  - label: "Figma official blog: How Figma's multiplayer technology works (why not OT/CRDT)"
    url: "https://www.figma.com/blog/how-figmas-multiplayer-technology-works/"
    accessedAt: "2026-07-20"
  - label: "Figma official blog: Making multiplayer more reliable (2022-10 — DynamoDB WAL)"
    url: "https://www.figma.com/blog/making-multiplayer-more-reliable/"
    accessedAt: "2026-09-28"
  - label: "Figma official blog: WebAssembly cut Figma's load time by 3x"
    url: "https://www.figma.com/blog/webassembly-cut-figmas-load-time-by-3x/"
    accessedAt: "2026-07-20"
  - label: "Figma blog: IPO pricing announcement (2025-07-30 — $33 per share, NYSE trading from July 31)"
    url: "https://www.figma.com/blog/ipo-pricing/"
    accessedAt: "2026-11-03"
  - label: "The Register: Figma files for IPO in wake of abandoned Adobe acquisition (2025-04)"
    url: "https://www.theregister.com/2025/04/16/adobe_figma_ipo/"
    accessedAt: "2026-07-20"
  - label: "BigGo Finance: Summary of the Figma Q3 2026 earnings call (2026-11-04)"
    url: "https://finance.biggo.com/news/US_FIG_2026-11-04"
    accessedAt: "2026-12-22"
  - label: "Figma Help Center: AI credits on the Education plan"
    url: "https://help.figma.com/hc/en-us/articles/37611757713431-AI-credits-on-the-Education-plan"
    accessedAt: "2026-12-22"
  - label: "Figma Forum: Why did my Figma Education AI credits drop from 3,000 to 500 in December? (2026-12)"
    url: "https://forum.figma.com/report-a-problem-6/why-did-my-figma-education-ai-credits-drop-from-3-000-to-500-in-december-60613"
    accessedAt: "2026-12-22"
  - label: "Figma Help Center: Control AI features and content training settings (checked 2026-12-22)"
    url: "https://help.figma.com/hc/en-us/articles/17725942479127"
    accessedAt: "2026-12-22"
  - label: "Bloomberg Law: Startup founder must arbitrate AI training claims against Figma (2026-05-11)"
    url: "https://news.bloomberglaw.com/litigation/startup-founder-must-arbitrate-ai-training-claims-against-figma"
    accessedAt: "2026-12-22"
  - label: "The New Stack: Anthropic launches Claude Design (April 2026)"
    url: "https://thenewstack.io/anthropic-claude-design-launch/"
    accessedAt: "2026-12-23"
  - label: "Figma: pricing (Japanese page)"
    url: "https://www.figma.com/ja-jp/pricing/"
    accessedAt: "2026-12-23"
  - label: "Figma Help Center: updates to pricing, seats and billing (from March 11, 2025)"
    url: "https://help.figma.com/hc/en-us/articles/27468498501527"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Starter, Professional"
      use: on
    - name: "Organization, Enterprise"
      use: none
  note: "A team admin can turn off \"content training.\" Only new content and edits from then on are excluded."
  sourceUrls:
    - "https://help.figma.com/hc/en-us/articles/17725942479127"
---

A browser is for displaying documents and forms — not for running a game engine. That was the conventional wisdom circa 2015. Figma broke it, embedding a C++ rendering engine compiled to WebAssembly inside the browser, enabling multiple people to edit the same canvas simultaneously. That technical bet became the foundation for turning a corporate crisis — a $20 billion acquisition falling apart — into an independent IPO victory.

## What the service is

Figma is a collaborative design tool that runs in the browser, built around the experience of an entire team — not just designers, but engineers and PMs — viewing and editing the same file at once.

:::fact
According to Figma's IPO announcement on its official blog (July 30, 2025), Figma priced its IPO at $33 per share and began trading on the New York Stock Exchange (ticker FIG) on July 31, 2025. Figma itself offered 12,472,657 newly issued shares, and existing stockholders offered another 24,464,423. The offering was expected to close on August 1. Prior to this, Adobe had announced in September 2022 its intent to acquire Figma for roughly $20 billion, but the two companies mutually agreed to terminate the deal in December 2023 after regulators in Europe and the UK gave no clear path to approval. Per reporting including The Register, Adobe paid Figma a $1 billion termination fee as part of that agreement.
:::

:::pull
Plenty of companies simply end when an acquisition falls apart. Few turn the breakup fee into the capital for an independent IPO. For Figma, the collapsed deal wasn't a defeat — it was the war chest for independence.
:::

::scorecard

## UX analysis

Figma's UX concentrates its technical investment on a single goal: never let you feel the browser's limits.

- **The invention of visible cursors.** Simply seeing other people's cursors and selections in real time turns concurrent editing from "avoiding collisions" into "building together." That felt quality is what elevated Figma from a design tool into collaboration infrastructure.
- **No freezing, even on heavy documents.** Thanks to the C++/WebAssembly rendering engine, browser tabs handle files with thousands of layers at near-native-app speed. The feeling of "runs in a browser, yet isn't sluggish" is itself a differentiator.
- **Comments and version history pull in non-designers.** Letting PM and engineering feedback accumulate directly inside the design file turned Figma from "a designer's tool" into "where the whole product team lives."
- **A low barrier to free entry drives organic spread.** Individual viewing and commenting sit within the free tier, so one designer's adoption tends to propagate across an entire organization.

## Tech stack

::techstack

:::fact
Per official blog posts, Figma's rendering engine was originally written in C++ and compiled to WebAssembly via Emscripten (a move that cut load times 3x), with the drawing backend more recently migrated to WebGPU. Real-time collaboration uses neither OT (Operational Transform) nor CRDTs (Conflict-free Replicated Data Types), but a custom, centralized protocol run on Rust servers. Persistence is split by purpose: general data like comments, users, and teams live in PostgreSQL, while multiplayer change history runs through a Write-Ahead Journal on DynamoDB, and whole-file checkpoints are compressed and stored in Amazon S3. A 2022 official post reports that journal processing over 2.2 billion changes per day, cutting worst-case data-loss exposure from 60 seconds to under 1 second. The platform runs on AWS, and our own header observation confirmed delivery via CloudFront.
:::

:::fact
Whether your designs are used to train AI depends, by default, on the plan. According to the help center (checked December 22, 2026), "content training" starts out on for Starter and Professional, where a team admin can turn it off. On Organization and Enterprise it is off and currently cannot be turned on. Turning it off only excludes new content and edits from then on. Figma says it aims to learn general design patterns rather than specific content, and that it removes identifying information. A proposed class action claimed that designs were used without consent under these defaults, but according to Bloomberg Law (May 11, 2026), a federal court in the Northern District of California sent the dispute to arbitration because the plaintiff had agreed to the terms of service. It was not a ruling on the merits.
:::

:::guess
Deliberately adopting neither of the two academically established approaches — OT nor CRDT — looks like a pragmatic, domain-aware call: Figma documents are trees of objects with hundreds of properties, a poor fit for OT (optimized for text editing), while the complexity CRDTs assume for decentralized consensus is unnecessary given a centralized server architecture. The early investment in C++/WASM likely paid off as first-mover advantage in the "heavy app on the web" category, and plausibly forms the foundation for newer products like Figma Slides as well.
:::

## Business model

Figma's revenue is seat-based SaaS, but its business history is defined by an M&A drama that overshadows the pricing model itself.

:::fact
The price depends on the type of seat and the size of the company. According to the official pricing page, a Full seat, which can design and edit, costs $16 a month on Professional, $55 on Organization (named "Business" on the Japanese page) and $90 on Enterprise. A Dev seat for developers costs $12, $25 and $35, and a Collab seat for tools such as FigJam $3, $5 and $5. View-only seats are free, and there is a free Starter plan. In yen, the Help Center lists the Professional Full seat, from March 11, 2025, at ¥2,400 a month billed annually or ¥3,000 billed monthly.
:::

:::fact
In September 2022, Adobe announced its intent to acquire Figma for roughly $20 billion (split roughly evenly between cash and stock), but with no clear path to European and UK regulatory approval, the deal was mutually terminated in December 2023. Per the termination agreement, Adobe paid Figma a $1 billion breakup fee. Figma subsequently listed on the New York Stock Exchange on July 31, 2025, at $33 per share. In Q3 2026 (announced November 4, 2026), its revenue was $391.4 million, up 43% year over year. GAAP operating loss was $119.2 million (a -30% operating margin), while non-GAAP operating income was $47.0 million (12%). Net dollar retention was 131%, and 1,717 customers had more than $100,000 in ARR. Full-year 2026 revenue guidance was raised to $1.497–$1.499 billion (about 42% growth).
:::

:::fact
A second axis, AI usage, has begun to sit on top of the price per seat. According to the help center, the Professional plan includes 3,000 AI credits a month for Full seats and 500 for other seats. According to BigGo Finance's summary of the third-quarter earnings call, weekly credit users at customers paying more than $10,000 a year grew by nearly 50% from early in the quarter to the end of October. Credit consumption by Figma Agent rose 2.5 times through its general release on October 6, and the MCP server, through which outside AI tools read and write designs, has about 1 million weekly actives and accounts for 5% of all consumption. Non-GAAP gross margin fell from 85% to 82%, which the company attributed to absorbing inference costs before that release. In December, users posted on the forum that credits on the Education plan had dropped from 3,000 to 500; support replied that Education allowances can vary by region.
:::

:::fact
In April 2026 an AI company set up shop next door. According to The New Stack, on April 17 Anthropic released Claude Design, which turns written instructions into screen prototypes and slides. That same week Mike Krieger, Anthropic's chief product officer, left Figma's board. After the release Figma's stock, already down almost 50% over the previous 12 months, fell about another 5%.
:::

Correction (November 3, 2026). The first version gave the listing date as August 1, 2025. That was wrong. According to Figma's announcement, trading began on July 31; August 1 was the expected closing date of the offering.

:::guess
The widely held interpretation is that regulators blocked the deal because Figma wasn't merely an acquisition target for Adobe — it was a potential competitive threat to Adobe's own future product lines, including Adobe XD. The $1 billion fee likely functioned as insurance against deal-collapse damage (talent flight, customer anxiety), and in effect became the economic push toward choosing independence. As generative AI opens a new axis of competition around design automation, whether Figma can navigate that shift while carrying the quarterly accountability of a public company is the real test ahead.
:::

A technical bet on embedding game-engine-grade software inside a browser, and a business decision to turn a regulator-blocked acquisition into the capital for independence. Figma's decade is a record of both engineering and management repeatedly choosing what lay outside conventional wisdom.
