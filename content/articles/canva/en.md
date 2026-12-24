---
service: "Canva"
title: "Rejected by 100 VCs, Profitable for Eight Years, Then Tripped by the Cost of AI — How Canva Rebuilt an AI It Can Afford to Give Away"
description: "Canva, the design tool, dissected. A company that stayed profitable after more than 100 VC rejections and reached a $42 billion valuation in August 2025 struggled with the cost of the AI it released in April 2026 and restructured 1,271 roles, 22% of its workforce, in November. How it cut that cost by up to 95% with Cora in December, and the AWS EKS and Bedrock infrastructure processing 100 billion events a week, from official announcements and press reports."
lead: "Founder Melanie Perkins was turned down by more than 100 venture capitalists and grew Canva on profits rather than outside money. In 2026 that discipline was tested. The AI released in April was used so much that its cost ballooned; the rollout was halted in August, and in November the company began a restructuring affecting 1,271 people, 22% of its workforce. How can a company whose users are four-fifths free give AI away? We follow it to Cora, the rebuilt version released in December, and dissect how Canva grows and where that runs into limits."
category: consumer-app
tags: [design-tool, bootstrapped, saas, aws, ai]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
serviceUrl: "https://www.canva.com/"
vendor: "Canva Pty Ltd"
origin: "AU"
heroTheme: "canva"
scores: { product: 4.5, ux: 4.5, tech: 4.0, business: 4.0 }
techStack:
  - layer: "Cloud platform"
    name: "AWS"
    confidence: confirmed
    evidence: "The official AWS case study states Canva runs its global design platform on AWS; Canva's official engineering blog also states 'Canva is an AWS shop'"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/innovators/canva/"
  - layer: "Container orchestration"
    name: "Amazon EKS (Kubernetes)"
    confidence: confirmed
    evidence: "Canva's official engineering blog states 'Canva is an AWS shop and therefore uses Elastic Kubernetes Service (EKS) to run K8s clusters'"
    evidenceUrl: "https://www.canva.dev/blog/engineering/supporting-gpu-accelerated-machine-learning-with-kubernetes-and-nix/"
  - layer: "GPU ML infrastructure"
    name: "Nix (reproducible container builds) + EKS (GPU nodes)"
    confidence: confirmed
    evidence: "The same blog post states container base images are built with Nix's dockerTools.buildImage, running ML features like background removal on EKS GPU-enabled AMIs (2022-07)"
    evidenceUrl: "https://www.canva.dev/blog/engineering/supporting-gpu-accelerated-machine-learning-with-kubernetes-and-nix/"
  - layer: "Generative AI"
    name: "Amazon Bedrock"
    confidence: confirmed
    evidence: "The official AWS case study states generative AI features like Magic Write and chat assistants run on Amazon Bedrock"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/innovators/canva/"
  - layer: "Generative AI (in-house models)"
    name: "Canva Craft / Canva Brush (in-house models behind Cora)"
    confidence: confirmed
    evidence: "Canva's newsroom (2026-12-08) states that Cora is a single agent combining frontier reasoning models with Canva Research's own models, Craft and Brush"
    evidenceUrl: "https://www.canva.com/newsroom/news/cora-ai-creative-partner/"
  - layer: "Storage"
    name: "Amazon S3 (+ S3 Glacier Instant Retrieval)"
    confidence: confirmed
    evidence: "The official AWS case study states over 230 petabytes are stored in S3, with 130 petabytes migrated to S3 Glacier Instant Retrieval, saving over $3 million annually"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/innovators/canva/"
  - layer: "CDN"
    name: "Fastly"
    confidence: likely
    evidence: "Our HTTP header observation (x-served-by: cache-*, a signature Fastly header format, via: varnish, 2026-07-20; unchanged when re-observed on 2026-09-28); no official documentation found"
sources:
  - label: "Canva official engineering blog: GPU-accelerated ML with Kubernetes and Nix (2022-07)"
    url: "https://www.canva.dev/blog/engineering/supporting-gpu-accelerated-machine-learning-with-kubernetes-and-nix/"
    accessedAt: "2026-09-28"
  - label: "Official AWS case study: Canva on AWS (Bedrock/S3/Kinesis — 100B events/week)"
    url: "https://aws.amazon.com/solutions/case-studies/innovators/canva/"
    accessedAt: "2026-09-28"
  - label: "Bloomberg: Canva Begins Share Sale at $42 Billion Valuation (2025-08 — the eight-straight-years profitability figure)"
    url: "https://www.bloomberg.com/news/articles/2025-08-20/canva-begins-share-sale-at-42-billion-valuation-in-road-to-ipo"
    accessedAt: "2026-07-20"
  - label: "Canva official newsroom: A transformative year for Canva: 2025 in review (260M monthly users, $3.5B revenue, 95% of the Fortune 500)"
    url: "https://www.canva.com/newsroom/news/canva-2025-wrap/"
    accessedAt: "2026-09-28"
  - label: "The Next Web: Canva's backers cut $7.1bn from its valuation (2026-08-14 — press report citing the AFR)"
    url: "https://thenextweb.com/news/canva-valuation-cut-ai-costs-blackbird-airtree"
    accessedAt: "2026-09-28"
  - label: "Startup Daily: Canva wipes $11 billion from its valuation (2026-08-17 — press report)"
    url: "https://www.startupdaily.net/advice/business-strategy/canva-wipes-10-billion-from-its-valuation-putting-ipo-plans-in-doubt/"
    accessedAt: "2026-09-28"
  - label: "Canva newsroom: Meet Cora: your imagination has a new assistant (2026-12-08)"
    url: "https://www.canva.com/newsroom/news/cora-ai-creative-partner/"
    accessedAt: "2026-12-22"
  - label: "Fast Company: Canva is relaunching its AI ambitions with a new agent named Cora (2026-12-08)"
    url: "https://www.fastcompany.com/91652729/canva-ai-ambitions-new-agent-cora"
    accessedAt: "2026-12-22"
  - label: "Reuters (via AOL): Australia's Canva unveils 'anti-slop' AI model, eyes return to growth and IPO (2026-12-08)"
    url: "https://www.aol.com/articles/australias-canva-unveils-anti-slop-180104000.html"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Canva lays off over 1,200 people amid slowing growth (2026-11-04)"
    url: "https://techcrunch.com/2026/11/04/canva-lays-off-over-1200-people-amid-slowing-growth/"
    accessedAt: "2026-12-22"
  - label: "Cyber Daily: Canva confirms third-party data incident (2026-10-19)"
    url: "https://www.cyberdaily.au/security/14317-exclusive-aussie-software-giant-canva-confirms-third-party-data-incident"
    accessedAt: "2026-12-22"
  - label: "innovaTopia: extortion group claims 200 million rows from Canva; contract documents leaked via an outside tool in September (2026-10-17, in Japanese)"
    url: "https://innovatopia.jp/cyber-security/cyber-security-news/118944/"
    accessedAt: "2026-12-22"
  - label: "Canva Trust Center: Privacy (what content is used to improve AI)"
    url: "https://www.canva.com/trust/privacy/"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Canva (checked 2026-12-13)"
    url: "https://isittrainingonme.com/app/canva/"
    accessedAt: "2026-12-22"
  - label: "Canva: plans and pricing (Japanese page)"
    url: "https://www.canva.com/ja_jp/pricing/"
    accessedAt: "2026-12-23"
  - label: "Uravation: cancelling Canva and refunds, checked against its help pages (in Japanese)"
    url: "https://uravation.com/media/canva-cancel-refund-guide-2026/"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Personal (Free, Pro)"
      use: on
    - name: "Business, teams, Enterprise, students"
      use: none
  note: "Turn it off under privacy in the account settings."
  sourceUrls:
    - "https://www.canva.com/trust/privacy/"
    - "https://isittrainingonme.com/app/canva/"
incidents:
  - date: "2026-09-16"
    kind: "leaked"
    via: "Canny, a tool for collecting feature requests"
    summary: "Some records of business customers were viewed, including contact names, work contact details, order forms, contracts and invoices. Canva says its own products and systems were not breached."
    sourceUrls:
      - "https://www.cyberdaily.au/security/14317-exclusive-aussie-software-giant-canva-confirms-third-party-data-incident"
      - "https://innovatopia.jp/cyber-security/cyber-security-news/118944/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Canva Pro", monthly: 1180 }
  note: "Paying for a year is 16% cheaper."
  sourceUrls:
    - "https://www.canva.com/ja_jp/pricing/"
cancellation:
  plan: "Pro"
  ends: period-end
  refund: conditional
  note: "Paid features work to the end of the billing period. Your designs still open on the free plan, but Pro elements in them carry a watermark. Storage drops from 100 GB to 5 GB. Refunds are not normally given, and each request is judged on its own."
  sourceUrls:
    - "https://uravation.com/media/canva-cancel-refund-guide-2026/"
---

A student founder rejected by more than 100 venture capitalists grew a company to a $42 billion valuation while keeping outside-capital dependence to a minimum. Up to that point, Canva was a model of contrarian, financially disciplined growth. In 2026 that discipline met a new opponent: the cost of AI.

## What the service is

Canva is a browser-based design tool built around the premise that you don't need to be a professional designer to create presentations, social posts, and videos. Founded in Australia in 2013 by Melanie Perkins and Cliff Obrecht.

:::fact
Per Bloomberg (August 2025), Canva reached a $42 billion valuation in an August 2025 employee share sale (up from $37 billion in July of the same year), and is reportedly profitable for eight consecutive years. Paid subscribers were also reported at over 29 million. Per Canva's official newsroom review of 2025, 260 million people use Canva every month, revenue reached $3.5 billion in 2025, and 95% of the Fortune 500 use the product. Before founding Canva, Perkins was rejected by more than 100 investors.
:::

:::fact
Whether your designs are used to improve AI depends on the kind of account. According to Canva's Trust Center (checked December 22, 2026), content in personal accounts is used in line with your privacy settings, which you can change at any time. Content from Business, team and Enterprise accounts is not used, and neither is students' content in Canva Education. Is It Training on Me?, a site that tracks vendors' terms (checked December 13, 2026), concludes that on Free and Pro your content is used unless you switch it off. The switch is under privacy in the account settings.
:::

:::pull
When four-fifths of your users are free, the more popular the AI, the bigger the bill. Canva spent 2026 rebuilding an AI that was used too much into one it could afford to hand out.
:::

::scorecard

## UX analysis

Canva's UX delivers on its "democratize design" mission not through features but through which constraints it removes.

- **Never show a blank canvas.** Starting from templates lets anyone without design knowledge reach a passable-looking result. It's a deliberate rejection of the "freedom to start from nothing" that professional tools assume.
- **A drag-and-drop interaction model that never surfaces jargon.** Interactions that never require understanding layers or vector paths opened up a user base — marketers, teachers, small business owners — distinct from professional tools like Figma.
- **Team features bridge individual use into enterprise adoption.** Starting from free individual use, sharing, commenting, and brand-kit features create a natural path into organizational adoption.
- **AI widens the pool of "people who don't design" even further.** With Cora, released in December 2026, a single agent takes on a whole project, and what comes out is not a flat image but a Canva design whose text and shapes can still be edited — less a design tool at that point than a design proxy.
- **It starts people from a template a human made, not from nothing.** Cora encourages users to begin with human-made work, and pays its creator from a fund of $200 million. "Never show a blank canvas," the original design, now applies to AI as well.
- **The cost is hard to gauge.** Cora has three tiers, Standard, Premium and Ultra, and the higher tiers use up the allowance faster. The official announcement does not say how large each allowance is.

## Tech stack

::techstack

:::fact
Per Canva's official engineering blog (July 2022), Canva runs Kubernetes clusters on AWS via Amazon EKS, using EKS's GPU-enabled AMIs for GPU machine learning features like background removal, with container base images built using Nix's build tooling. Per the official AWS case study, generative AI features (Magic Write, chat assistants) run on Amazon Bedrock, processing 100 billion events and 400 terabytes of data per week, with over 230 petabytes stored in Amazon S3. It also reports migrating 130 petabytes to S3 Glacier Instant Retrieval, saving over $3 million annually in storage costs.
:::

:::fact
How the AI is built changed in 2026. According to Fast Company (2026-12-08), "Canva AI 2.0," released in April, consisted of more than a dozen specialist agents and mostly relied on frontier models from OpenAI, Anthropic and Google. Cora, released on December 8, is a single agent that combines frontier reasoning models with Craft and Brush, models made by Canva Research. Co-founder Cameron Adams said it is 95% cheaper than the AI the company was running in April, and that the earlier design relied on "lots of hacks and bridges" to make the AI understand Canva's tools. The 95% is the company's own figure, not one verified by a third party.
:::

:::guess
Choosing Nix — a relatively niche build tool — for container image construction looks like a deliberate technical commitment to reproducibility and lean image size for GPU-enabled builds; it carries a steeper learning curve than a typical Dockerfile-based build, but likely reduces "it used to work" incidents by pinning dependencies precisely. Processing 100 billion events a week suggests that behind the seemingly lightweight act of editing a design, real-time collaboration, version history, and AI features all flow through as events — much like Figma, a large-scale distributed system wearing the skin of a "design tool."
:::

## Customer records leaking through a feedback tool

:::fact
In the summer of 2026, Canny, an outside tool Canva used to collect product feedback, was accessed without authorization, and this gave access to some enterprise customer records in Canva's Salesforce account. According to innovaTopia, Canny told Canva on August 29 that it was investigating, and on September 16 Türkiye's data protection authority announced that 424 organizations in the country were affected. The records include staff names and business contact details as well as order forms, contracts and invoices. Canva told Cyber Daily (October 19) that its own platform and systems were not compromised, and that it removed Canny's access and informed customers where required. In October the group claiming the attack said it had taken more than 200 million rows, but no evidence has been shown to support that scale.
:::

:::guess
No designs leaked here, but the more business contracts a company signs, the more tools it connects for sales and feedback, and the wider the area to protect. Now that Canva sells to large companies, managing what it connects to appears to have become part of how far the product is trusted.
:::

## Business model

Canva's revenue is freemium subscription, anchored by a free tier.

:::fact
According to the official pricing page for Japan, Canva Pro, for one person, costs ¥1,180 a month and Canva Business, which teams can use, ¥1,880 per person a month; paying annually takes 16% off. Enterprise is quoted individually. The free plan already includes more than 1,000 design types, over 1.6 million templates, 5 GB of storage and a limited amount of AI use.
:::

:::fact
Per Canva's official newsroom, revenue reached $3.5 billion in 2025, and per Bloomberg's reporting (August 2025) the company had been profitable for eight consecutive years at that point. An employee share sale the same month valued it at $42 billion, and reporting on the hire of former Zoom CFO Kelly Steckelberg pointed to ongoing IPO preparation.
:::

:::fact
In 2026 the cost of AI weighed on growth. After Canva AI 2.0 was released in April, usage tripled almost overnight. According to Reuters (2026-12-08), about four-fifths of roughly 250 million monthly users are on free plans, and if each user spent $1 a month on AI, the cost would be about $250 million, mostly paid to outside model providers. Canva halted the rollout in August to rebuild it, and co-founder Cliff Obrecht said the episode set growth back by about six months. The company cut its 2026 revenue growth outlook from 30% to 20%. The Next Web (2026-08-14) reported that its backers Blackbird and Airtree lowered their estimate of its valuation from $42 billion to $34.9 billion (not an announcement by Canva itself).
:::

:::fact
According to TechCrunch (2026-11-04), Perkins wrote in a note to employees that "our growth has slowed for the first time in a decade" and announced a restructuring affecting 1,271 people, 22% of the workforce. Besides layoffs, those affected include people whose roles changed or who were asked to relocate to hubs (Fast Company). The company is merging its product, growth and platform teams and plans to use its own AI models to reduce costs and reliance on others. Cora, released on December 8, is rolling out worldwide on the Free, Pro and Business plans. Canva says it can now offer AI without raising prices or adding paywalls. On an IPO, Obrecht told Reuters that "to get liquidity to do an IPO, you need growth," and gave no date.
:::

:::guess
The wide free entry that made Canva strong also showed its weak side in the age of AI. Templates and assets, once made, cost almost nothing more to give to one more person. AI costs money every time it is used. For a company with more than 200 million free users buying other companies' models at close to list price, popularity turns straight into losses. Precisely because it had protected its profitability, Canva appears to have chosen to stop and rebuild rather than keep giving it away at a loss.

Two lessons seem to show in Cora's design. One is the split between its own models for everyday work and outside frontier models for the hard parts. The other is having people start from templates made by humans: when the starting point is fixed, the AI has less to work out from scratch. The "anti-slop" stance, told as a story about quality, can also be read as a story about cost. Still, both the 95% reduction and the return to growth remain the company's own account for now.
:::

Canva, which turned more than 100 rejections into fuel and kept stacking up profits, faced for the first time in 2026 the fear of growth stalling. What shows here is that the ideal of democratizing design became, in the age of AI, a question of cost: how much can each use be given away for? Canva's answer was the first major restructuring in its history, and models of its own.
