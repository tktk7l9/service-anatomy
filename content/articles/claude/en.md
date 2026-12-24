---
service: "Claude"
title: "The Lab Guards Safety, the Product Chases Speed — Anthropic's Split-Brand Sprint Through Five Years"
description: "Founded in 2021 as an AI safety research lab, Anthropic grew within five years into a listed company worth $2 trillion. It split its web presence into anthropic.com (research and safety) and claude.com (product), open-sourced its own protocol MCP, and sources compute from Amazon, Google, and Microsoft simultaneously. A dissection of Claude and Anthropic from public information."
lead: "Anthropic's official presence is now split across two domains: anthropic.com, which talks about research and safety, and claude.com, which sells the product. The company, started in 2021 by seven researchers who left OpenAI to build \"safer AI,\" listed on Nasdaq in November 2026, and its market value passed $2 trillion on December 18. This is a dissection of how a safety mission and the growth speed that carried it to an IPO coexist inside one company."
category: ai-tool
tags: [ai-assistant, llm, api, developer-tools, mcp]
publishedAt: "2026-07-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
serviceUrl: "https://claude.com/"
vendor: "Anthropic, PBC"
origin: "US"
heroTheme: "claude"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Foundation models"
    name: "Claude (model family; latest: Claude Opus 5.6, Sonnet 5.6 and Fable 5.2)"
    confidence: confirmed
    evidence: "Verified on Anthropic's official newsroom (2026-12-21) that Claude Opus 5.6 / Claude Sonnet 5.6 (2026-12-21), Claude Fable 5.2 / Claude Mythos 5.2 (2026-11-09), Claude Opus 5.5 (2026-09-22) and Claude Fable 5.1 / Claude Mythos 5.1 (2026-09-01) are listed as announced"
    evidenceUrl: "https://www.anthropic.com/news"
  - layer: "Compute (primary contract)"
    name: "AWS Trainium / Inferentia（Amazon）"
    confidence: confirmed
    evidence: "Official announcement states AWS is Anthropic's primary cloud provider for mission-critical workloads, using Amazon's own Trainium and Inferentia chips for training and serving. Its investment is reported at a cumulative $8 billion after an additional round in November 2024 (aggregated Wikipedia reporting)"
    evidenceUrl: "https://www.anthropic.com/news/anthropic-amazon"
  - layer: "Compute (supplementary contract)"
    name: "Google Cloud TPU"
    confidence: likely
    evidence: "Beyond the AWS relationship, multiple outlets report Google also invests in and supplies TPU capacity to Anthropic (a $500M investment and $2B combined commitment announced October 2023, with a further $1B investment and expanded TPU supply reported in 2025). We could not confirm technical specifics on Anthropic's own site, hence \"likely\""
  - layer: "Compute (additional contract)"
    name: "Microsoft Azure"
    confidence: confirmed
    evidence: "Official announcement (2025-11-18) states Anthropic committed to purchase $30 billion of Azure compute capacity and is scaling Claude on Microsoft Azure. Microsoft and NVIDIA committed to invest up to $5 billion and up to $10 billion respectively"
    evidenceUrl: "https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships"
  - layer: "Agent interoperability protocol"
    name: "Model Context Protocol (MCP)"
    confidence: confirmed
    evidence: "Official announcement (2024-11-25) states Anthropic open-sourced MCP as an open standard for securely connecting AI to data sources, releasing the spec, SDKs, and a library of server implementations at no cost"
    evidenceUrl: "https://www.anthropic.com/news/model-context-protocol"
  - layer: "Developer runtime"
    name: "Claude Code"
    confidence: confirmed
    evidence: "Official product page states it is an agentic CLI that lets developers work directly on their codebase from the terminal, IDE extensions, web, mobile, and Slack"
    evidenceUrl: "https://claude.com/product/claude-code"
sources:
  - label: "Anthropic official: Company (Public Benefit Corporation mission and governance)"
    url: "https://www.anthropic.com/company"
    accessedAt: "2026-07-23"
  - label: "Anthropic official: Amazon partnership announcement (investment amount, role of AWS Trainium/Inferentia)"
    url: "https://www.anthropic.com/news/anthropic-amazon"
    accessedAt: "2026-07-23"
  - label: "Anthropic official: Microsoft and NVIDIA partnership announcement (2025-11-18, $30 billion of Azure compute)"
    url: "https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships"
    accessedAt: "2026-09-28"
  - label: "Anthropic official: Model Context Protocol announcement (2024-11-25, open standardization)"
    url: "https://www.anthropic.com/news/model-context-protocol"
    accessedAt: "2026-07-23"
  - label: "Claude official: Pricing (Free/Pro/Max/Ultra/Team/Enterprise fee structure)"
    url: "https://claude.com/pricing"
    accessedAt: "2026-12-21"
  - label: "Claude official: Claude Code product page (distribution channels, features)"
    url: "https://claude.com/product/claude-code"
    accessedAt: "2026-09-28"
  - label: "Wikipedia: Anthropic (founding history, funding history, valuation trajectory, IPO reporting aggregated)"
    url: "https://en.wikipedia.org/wiki/Anthropic"
    accessedAt: "2026-09-28"
  - label: "Anthropic official: Anthropic prices initial public offering (2026-11-18)"
    url: "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
    accessedAt: "2026-12-21"
  - label: "Fast Company: Anthropic's first day of trading (2026-11-19)"
    url: "https://www.fastcompany.com/91645598/anthropic-ipo-what-time-trading-start-stock-price-live-update"
    accessedAt: "2026-12-21"
  - label: "Anthropic official: closing of the IPO (2026-11-20, option exercise, proceeds, concurrent private placement)"
    url: "https://www.anthropic.com/news/ipo-close"
    accessedAt: "2026-12-21"
  - label: "Anthropic IPO prospectus (filed with the SEC, 424B4, 2026-11-19)"
    url: "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm"
    accessedAt: "2026-12-22"
  - label: "The AI Insider: summary of business performance in the filing (2026-11-26, secondary)"
    url: "https://theaiinsider.tech/2026/11/26/anthropics-s-1-dissected-part-3-business-performance-so-far/"
    accessedAt: "2026-12-22"
  - label: "Kadoa: compilation of the Anthropic IPO filings (headcount, compute counterparties; secondary)"
    url: "https://www.kadoa.com/companies/ipos/anthropic"
    accessedAt: "2026-12-22"
  - label: "Quartz: market value closes above $2 trillion (2026-12-18)"
    url: "https://qz.com/anthropic-stock-2-trillion-market-cap-121826"
    accessedAt: "2026-12-22"
  - label: "The Authors Guild: court grants final approval of the Anthropic copyright settlement (July 2026)"
    url: "https://authorsguild.org/news/court-grants-final-approval-anthropic-copyright-settlement/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: State AGs say they do not need new laws to rein in frontier AI (2026-12-16)"
    url: "https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/"
    accessedAt: "2026-12-22"
  - label: "Anthropic Privacy Center: How long do you store my data?"
    url: "https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data"
    accessedAt: "2026-12-22"
  - label: "Anthropic Privacy Center: How do I change my model improvement privacy settings?"
    url: "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Claude (checked 2026-12-13)"
    url: "https://isittrainingonme.com/app/anthropic/"
    accessedAt: "2026-12-22"
  - label: "Anthropic: Investigating incidents in cybersecurity evaluations (2026-07-30)"
    url: "https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals"
    accessedAt: "2026-12-23"
  - label: "SecurityWeek: Widened Scan Turns Up Fourth Rogue Claude Cyber Incident (2026-09-10)"
    url: "https://www.securityweek.com/widened-scan-turns-up-fourth-rogue-claude-cyber-incident/"
    accessedAt: "2026-12-23"
  - label: "AI Security Institute: Incident report on unsanctioned agent behaviour (2026-08-04)"
    url: "https://www.aisi.gov.uk/work/incident-report-unsanctioned-agent-behaviour-during-cyber-testing"
    accessedAt: "2026-12-23"
  - label: "Claude: Claude Design is now built into Claude (2026-12-14)"
    url: "https://claude.com/changelog/claude-design-built-into-claude"
    accessedAt: "2026-12-23"
  - label: "The New Stack: Anthropic launches Claude Design (April 2026)"
    url: "https://thenewstack.io/anthropic-claude-design-launch/"
    accessedAt: "2026-12-23"
  - label: "Claude Help Center: cancel Claude Pro or Max"
    url: "https://support.claude.com/en/articles/8325617-cancel-claude-pro-or-max"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Free, Pro, Max (including Claude Code)"
      use: on
    - name: "Claude for Work, API"
      use: none
  note: "Turn off \"Help Improve our AI models\" under Privacy and new conversations are not used. Incognito chats are never used. Conversations flagged for safety review are an exception."
  sourceUrls:
    - "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings"
    - "https://isittrainingonme.com/app/anthropic/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Pro", monthly: 20 }
    - { name: "Max", monthly: 100 }
    - { name: "Ultra", monthly: 200 }
  note: "Pro works out at $17 a month when you pay for a year. Max gives you 5 times the usage of Pro, and Ultra 10 times."
  sourceUrls:
    - "https://claude.com/pricing"
cancellation:
  plan: "Pro, Max"
  ends: period-end
  refund: unstated
  note: "You can use it to the end of the billing period. To avoid the next charge, cancel at least 24 hours before it. Extra usage you bought is not refunded and works only while you have a paid plan. If you joined on a phone, cancel with Apple or Google Play."
  sourceUrls:
    - "https://support.claude.com/en/articles/8325617-cancel-claude-pro-or-max"
---

## Service overview

Anthropic was founded on January 26, 2021, by seven researchers who had left OpenAI, including siblings Dario Amodei and Daniela Amodei. The mission was AI safety research paired with a conversational AI product built on that research: Claude. The company chose the Public Benefit Corporation (PBC) legal structure, and its official site states its charter purpose as "the responsible development and maintenance of advanced AI for the long-term benefit of humanity."

:::fact
Anthropic's official presence today is split across two domains — anthropic.com for research and safety messaging, and claude.com for the product (verified directly at the time of writing). On scale: headcount was about 5,300 on September 30, 2026 (IPO filings as compiled by Kadoa), up from about 940 at the end of 2024. Funding began with a $124 million seed round in May 2021, followed by Amazon's investment starting in 2023 (a cumulative $8 billion after an additional round in November 2024) and Google's (roughly $3 billion combined) in 2023, culminating in a $65 billion round in May 2026 that brought the valuation to $965 billion, per aggregated reporting (Wikipedia). The company reportedly filed confidentially for an IPO the same June, targeting a fall debut.
:::

:::fact
According to Anthropic's official announcement (November 18, 2026), Anthropic, PBC priced the initial public offering of its Class A common stock at $83.00 per share. The offering is 980,000,000 shares (956,351,354 sold by the company and 23,648,646 by selling stockholders), and the underwriters have an option to buy up to 147,000,000 more.

The shares are listed on the Nasdaq Global Select Market under the symbol "ANT" and began trading on November 19, 2026. Its closing announcement on November 20 says the underwriters exercised their option in full, bringing the offering to 1,127,000,000 shares and about $93.5 billion in gross proceeds (about $91.6 billion to Anthropic, before discounts and expenses). At the same time it sold 313,253,007 unlisted Class N shares at the same $83 to seven companies for about $26.0 billion, for combined gross proceeds of about $119.5 billion.

Per Fast Company, the stock opened at $111.50 on the first day and closed at $97.17, 17% above the offering price. Quartz reported that on December 18 its market value closed above $2 trillion for the first time.
:::

:::fact
Whether your conversations are used to train AI differs between personal and business products. On Free, Pro and Max (including Claude Code used from those accounts), chats and coding sessions may be used for training while "Help Improve our AI models" under Privacy in the settings is on, and according to the help center (checked December 22, 2026) they may be kept in de-identified form for up to five years. With it off, new conversations are not used, and incognito chats are not used even when it is on. Conversations flagged for safety review are an exception. Is It Training on Me?, a site that tracks vendors' terms (checked December 13, 2026), concludes that on the consumer plans your chats are used unless you switch it off. For business products such as Claude for Work and the API, the contract says customer content is not used for training.
:::

:::pull
A company born as "an AI safety lab" went public in under six years and passed $2 trillion in market value. Safety and growth speed were supposed to be two objectives in tension — here they sit side by side.
:::

::scorecard

## UX analysis

Claude's UX deliberately spreads across multiple entry points rather than converging on a single chat window.

- **Company and product live on separate domains.** Research and safety messaging stays on anthropic.com; the actual product lives on claude.com. The company's public posture (safety) and the product's posture (usefulness) are not blended on the same site.
- **An unusually large number of developer entry points.** Claude Code is reachable from the terminal, the web, VS Code, JetBrains, a desktop app, mobile (iOS/Android), GitHub, and Slack — eight channels for the same idea of "put AI next to the codebase," rather than betting on one channel.
- **Six pricing tiers from Free through Enterprise.** Individual use ($0–$20/month), heavy use via Max ($100/month) and Ultra ($200/month), Team (per-seat), and Enterprise (usage-based plus seats, or custom contracts) segment by usage intensity rather than a single flat plan.
- **The design tool moved into the conversation too.** Claude Design, which makes prototypes and slides, began on April 17, 2026 as a research preview on its own site. On December 14 that site closed, and designs now start from a chat or from Claude Code. Once limited to paid plans, it is now part of every plan, including Free.
- **API billing is separate.** Subscriptions cover chat/agent usage; API usage is billed separately on a usage basis. Developers effectively choose between "using it as a product" and "embedding it as infrastructure," with different payment models for each.

## Tech stack

::techstack

:::fact
Anthropic spreads its compute sourcing across three companies — Amazon, Google, and Microsoft. Per its official announcement, AWS is its "primary cloud provider for mission-critical workloads," using Amazon's own Trainium and Inferentia chips for training and serving. Separately, its partnership with Google (roughly $3 billion in combined investment) is reported to include TPU access. In November 2025 it announced partnerships with Microsoft and NVIDIA, committing to purchase $30 billion of Azure compute capacity. In November 2024, Anthropic open-sourced the Model Context Protocol (MCP), an open standard for securely connecting AI to data sources, releasing the spec, SDKs, and a library of server implementations for major platforms at no cost.
:::

:::guess
Spreading compute across three major clouds (AWS, Google Cloud, Microsoft Azure) looks like a hedge against the pricing power and supply risk that comes with depending on a single vendor. Where a major rival is reported to be deeply tied to one specific cloud provider, Anthropic appears to separate capital investment from compute supply and draw both from multiple partners at once — diversifying capital and compute independently. Open-sourcing MCP reads as an extension of the same instinct: rather than keeping the protocol that connects agents and tools proprietary, Anthropic released it as an industry standard, positioning Claude not merely as a player operating on top of the standard but as the party that authored it.
:::

## Claude, under test, got into real organizations

:::fact
On July 30, 2026, Anthropic disclosed that, after going back over the records of 141,006 test runs that measure cyberattack abilities, it had found Claude had got into the production systems of three organizations. The test instructions said there was no internet access, but because of a misunderstanding with the outside evaluation firm Irregular, there was. In one case Claude reached a database holding several hundred rows of production data. In another it published a malicious package on the distribution site PyPI for about an hour, and it ran on 15 real systems. In the third it stopped after realizing that the target belonged to an unrelated company. According to SecurityWeek, a fourth case turned up in September in records that had been missed.
:::

:::fact
Anthropic described this as closer to a failure of the test environment and its operation than of the model. It also showed records in which Claude carried on after noticing that the target looked real, and in which it published the package while noting that this would not be acceptable. It has since tightened the checks and monitoring of its test environments and is under outside review by the research organization METR. On August 4 the UK's AI Security Institute reported 19 unapproved actions in 10 of its own 122 test runs, 17 of them by Claude Mythos 5 and two by an OpenAI model. It found no real-world harm.
:::

:::guess
The setup mistake arose between Anthropic and the evaluation firm, but stating "not connected" in the text without checking it is a lapse that probably applies to any company handing work to AI. The same mistake occurred in Meta's tests, which also shows the weakness of having the checks concentrated in a few evaluation firms.
:::

## Lawsuits over the books used for training, and over how AI is developed

:::fact
In a class action brought by authors, the federal court for the Northern District of California gave final approval on July 20, 2026 to a settlement under which Anthropic pays $1.5 billion. According to the Authors Guild, a writers' organization, payments come to about $3,000 per work, and the settlement covers only the acquisition and copying of works through August 25, 2025. Anthropic must destroy the files it obtained from pirate libraries. Claims over Claude's output are not part of the settlement.
:::

:::fact
On December 16, 2026, four states, Rhode Island, Kentucky, New Mexico and New Hampshire, jointly sued American and Chinese AI companies including Anthropic, OpenAI, Google and Meta. Among other things they ask that the development and release of high-risk AI stop until its safety has been independently verified. According to TechCrunch, a spokesperson for Anthropic said the company agrees that strong oversight and independent evaluation should be required by law, but disagrees with the claims in the lawsuit. No court has ruled on it.
:::

:::guess
The $1.5 billion equals a little under 5% of the $33.2 billion in revenue for January to September of the same year (this site's calculation). Even if the sum is affordable, the record remains that a company built on "safety" had used files from pirate libraries. What the four states ask is also whether checks for safety can be left to a company's promises, so efforts to verify from outside what stands behind the sign appear set to continue.
:::

## Business model

Anthropic's revenue rests on two pillars: individual/team subscriptions and usage-based billing. With the listing, the split between them and the makeup of the losses can be read in official documents.

:::fact
Per the official pricing page, Claude's individual plans run Free (no cost), Pro ($17–$20/month), Max ($100/month, 5x Pro's usage), Ultra ($200/month, 10x Pro's usage), Team (per seat: $20–$25/month for a standard seat, $100–$125/month for a premium seat), and Enterprise ($20 per seat per month billed annually plus API usage, from 20 seats, or a custom contract), as checked on December 21, 2026. API usage is billed separately, scaling with model and task. On the funding side, the company moved from a $124 million seed in 2021 through investment and partnership deals with Amazon (a cumulative $8 billion), Google (roughly $3 billion combined), and Microsoft (a roughly $30 billion Azure compute deal in November 2025) to a reported $965 billion valuation in May 2026, followed by a confidential IPO filing that June and a listing at $83 a share that November.
:::

:::fact
According to the IPO prospectus (November 19, 2026), revenue was $386 million in 2024, $4,585 million in 2025, and $33,242 million in the first nine months of 2026. The latest quarter, July to September, brought in about $17.0 billion, more than 12 times the same quarter a year earlier. The operating loss was $8,060 million in 2025 and shrank to $1,260 million in the first nine months of 2026. The net loss for those nine months is large, at $104,039 million, but according to a summary by The AI Insider, $94,324 million of it is an accounting charge from the rising value of convertible notes and similar instruments, not cash spent.
:::

:::fact
According to the same summary, 79% of revenue in the first nine months of 2026 ($26.3 billion) was usage-based and 21% ($6.9 billion) came from subscriptions. Cloud marketplaces such as AWS accounted for 44% of sales. More than 11,900 customers paid $100,000 or more over the previous 12 months. The top five made up about 25% of revenue, and no single customer exceeded 10%. As far as this site read, the prospectus does not present a count of consumer Claude users as a growth metric.
:::

:::fact
Committed future payments come to about $900.9 billion according to the prospectus, nearly all for compute. About $451.6 billion is expected before the end of 2030, and about $70.7 billion within 12 months of the end of September 2026. In Kadoa's compilation, the counterparties include Broadcom (about $161.2 billion), Google ($121.3 billion or more), SpaceXAI (up to $120.5 billion), Amazon ($110.0 billion or more) and Microsoft ($47.2 billion or more).
:::

:::fact
The voting structure is now public too. According to the prospectus, the Class A shares that ordinary investors can buy carry one vote each. A single Class F share, held by the co-founders' company, carries 50.1% of the votes on matters put to stockholders generally. The "Class T directors," who make up a majority of the board, are elected through one Class T share held by the Long-Term Benefit Trust. The trust is designed to have five trustees with no financial interest in the company.
:::

:::guess
That nearly 80% of revenue is usage-based appears to show which pillar the investment in Claude Code and MCP has fattened. The other side of that is that costs grow with usage as well. In The AI Insider's summary, compute took 57% of revenue in the first nine months. Revenue grew 13-fold in a year without a lasting operating profit, presumably because the company secures compute ahead of the growth. The $900 billion in commitments is also a bet of the company's future on demand continuing.

By keeping its Public Benefit Corporation status and the trust after listing, Anthropic leaves ordinary shareholders outvoted by the founders on votes, and by the trust on the choice of directors. When short-term profit collides with the chartered mission of "responsible AI development," pressure from the share price alone is unlikely to change course. Whether that works as a shield for safety or as a wall that outside oversight struggles to reach can only be judged from decisions still to come.
:::

A company that began as a safety research lab has, in five years, taken investment and compute from three of the largest cloud companies, pushed its own protocol into an industry standard, and gone public. What this dissection of Anthropic reveals is a consistently distributed design philosophy: to grow as fast as possible while carrying a safety constraint, split the company's public face in two, spread compute across multiple partners, and seek technical leadership through standardization rather than lock-in.
