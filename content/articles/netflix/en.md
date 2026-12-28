---
service: "Netflix"
title: "The Company That Gave Everything to the Cloud — Except Delivery, Which Runs on Its Own Boxes"
description: "Netflix spent seven years abandoning its data centers for AWS — yet for the CDN that moves video bytes, it ships home-built appliances to ISPs worldwide, free of charge. A dissection of the two-layer design visible in a single HTTP header, using official sources and investor filings."
lead: "Send a request to netflix.com and the via header lines up an AWS us-west-2 instance next to an nflxvideo.net box at a Tokyo internet exchange — in one line. The evangelist of cloud migration hands out its own hardware to over a thousand ISPs, but only for video delivery. This dissection is about why that apparent contradiction is rational."
category: media
tags: [streaming, video, aws, cdn, microservices]
publishedAt: "2026-07-21"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
expires:
  - date: "2027-01-31"
    claim: "Check whether LYP Premium with Netflix still starts at ¥890 a month, and whether ¥990, ¥1,790, ¥2,590 and ¥590 for an extra member still hold"
serviceUrl: "https://www.netflix.com/"
vendor: "Netflix, Inc."
origin: "US"
heroTheme: "netflix"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 5.0 }
techStack:
  - layer: "Cloud platform"
    name: "AWS"
    confidence: confirmed
    evidence: "AWS official case study states Netflix operates across four AWS Regions with thousands of auto-scaling groups, using Aurora, EKS, EMR, and more"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/netflix/"
  - layer: "AWS managed services"
    name: "Amazon Aurora / Amazon EKS / Amazon EMR"
    confidence: confirmed
    evidence: "AWS official case study states Netflix consolidated its relational databases on Amazon Aurora, migrated to Amazon EKS, and processes massive-scale data workloads on Amazon EMR (checked 2026-09-28)"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/netflix/"
  - layer: "Video delivery CDN"
    name: "Open Connect (in-house CDN appliances)"
    confidence: confirmed
    evidence: "Official Open Connect site states partnerships with over 1,000 ISPs, providing Netflix-designed appliances (OCAs) to qualifying ISPs at no charge (ISPs provide only rack space, power, and connectivity)"
    evidenceUrl: "https://openconnect.netflix.com/en/"
  - layer: "Chaos engineering"
    name: "Chaos Monkey (Simian Army)"
    confidence: confirmed
    evidence: "Official tech blog details the Simian Army (Chaos Monkey and kin), which deliberately injects failures into production — the origin of chaos engineering as a discipline"
    evidenceUrl: "https://netflixtechblog.com/the-netflix-simian-army-16e57fbab116"
  - layer: "Edge proxy"
    name: "Envoy"
    confidence: likely
    evidence: "Our own HTTP header observation (server: envoy, x-envoy-upstream-service-time; 2026-07-21, and the same on re-observation 2026-09-28). InfoQ's report (2023-09), citing a post on Netflix's official tech blog, describes the decision to centralize inter-service communication features in Envoy. We could not retrieve the official post itself, so this stays at likely"
  - layer: "Website delivery"
    name: "AWS + Open Connect"
    confidence: confirmed
    evidence: "Our own HTTP header observation: the via header lists a us-west-2 EC2 instance ID alongside an nflxvideo.net host at a Tokyo IX (2026-07-21; same layout on re-observation 2026-09-28). Control plane on AWS, delivery edge on Open Connect — both layers visible in one line"
    evidenceUrl: "https://www.netflix.com/"
sources:
  - label: "Netflix IR: Q3 2026 shareholder letter (2026-10-20)"
    url: "https://s22.q4cdn.com/959853165/files/doc_financials/2026/q3/FINAL-Q3-26-Shareholder-Letter.pdf"
    accessedAt: "2026-12-21"
  - label: "Netflix IR: Form 10-K (Netflix, Inc., fiscal year 2025, filed 2026-01-23)"
    url: "https://s22.q4cdn.com/959853165/files/doc_financials/2025/ar/99482238-46b2-4d0d-b292-40e6781bdf03.pdf"
    accessedAt: "2026-11-03"
  - label: "AWS official case study: Netflix on AWS (four Regions; Aurora / EKS / EMR)"
    url: "https://aws.amazon.com/solutions/case-studies/netflix/"
    accessedAt: "2026-09-28"
  - label: "Netflix official: Open Connect (the ISP-facing in-house CDN program)"
    url: "https://openconnect.netflix.com/en/"
    accessedAt: "2026-09-28"
  - label: "Netflix official tech blog: The Netflix Simian Army (the Chaos Monkey original, 2011)"
    url: "https://netflixtechblog.com/the-netflix-simian-army-16e57fbab116"
    accessedAt: "2026-07-21"
  - label: "Netflix IR: Q4 2025 shareholder letter (2026-01-20)"
    url: "https://s22.q4cdn.com/959853165/files/doc_financials/2025/q4/FINAL-Q4-25-Shareholder-Letter.pdf"
    accessedAt: "2026-11-03"
  - label: "Netflix IR: Q2 2026 shareholder letter (2026-07-16)"
    url: "https://s22.q4cdn.com/959853165/files/doc_financials/2026/q2/FINAL-Q2-26-Shareholder-Letter.pdf"
    accessedAt: "2026-11-03"
  - label: "InfoQ (news report): Netflix's zero-configuration service mesh (2023-09 — adoption of Envoy)"
    url: "https://www.infoq.com/news/2023/09/zero-config-service-mesh-netflix"
    accessedAt: "2026-09-28"
  - label: "MediaDogs: Netflix raises prices in Japan for the first time in about two years (2026-11-15, in Japanese)"
    url: "https://mediadogs.jp/2026/11/15/netflix-price-increase-2026/"
    accessedAt: "2026-12-22"
  - label: "ASCII: Netflix Raises Prices: Ad-Supported Plan Jumps to ¥990/Month (2026-11-16)"
    url: "https://ascii.jp/en/elem/000/004/451/4451909/"
    accessedAt: "2026-12-22"
  - label: "Engadget: Paramount agrees to buy Warner Bros. Discovery, pays Netflix $2.8 billion for breakup (2026-02-27)"
    url: "https://www.engadget.com/entertainment/paramount-agrees-to-buy-warner-bros-discovery-pays-netflix-28-billion-for-breakup-215936514.html"
    accessedAt: "2026-12-22"
  - label: "Netflix: 2026 World Baseball Classic most watched on Netflix Japan (2026-03-25, in Japanese)"
    url: "https://about.netflix.com/ja/news/2026-world-baseball-classic-most-watched-netflix-japan"
    accessedAt: "2026-12-23"
  - label: "Fortune: Reed Hastings to depart the Netflix board (2026-04-16)"
    url: "https://fortune.com/2026/04/16/netflix-reed-hastings-depart-board-warner-stock-results/"
    accessedAt: "2026-12-23"
  - label: "Netflix Help Center: plans and pricing (quality and screens, Japanese page)"
    url: "https://help.netflix.com/ja/node/24926"
    accessedAt: "2026-12-23"
  - label: "Netflix Help Center: sharing outside the household and extra members (Japanese page)"
    url: "https://help.netflix.com/ja/node/123277"
    accessedAt: "2026-12-23"
  - label: "Netflix Help Center: cancelling and pausing (Japanese page)"
    url: "https://help.netflix.com/ja/node/407"
    accessedAt: "2026-12-23"
  - label: "charagoo: the three plans in Japan and the price of extra members (December 2026, in Japanese)"
    url: "https://charagoo.jp/netflix-price/"
    accessedAt: "2026-12-23"
  - label: "Selectra: LYP Premium with Netflix, prices and cautions (updated 2026-12-07, in Japanese)"
    url: "https://selectra.jp/streaming/netflix/lyp-premium"
    accessedAt: "2026-12-23"
pricing:
  currency: JPY
  free: false
  plans:
    - { name: "Standard with ads", monthly: 990 }
    - { name: "Standard", monthly: 1790 }
    - { name: "Premium", monthly: 2590 }
  note: "Prices rose by ¥100 to ¥300 on November 14, 2026. Adding someone who does not live with you costs ¥590 a month each. The plan with ads was ¥890 through \"LYP Premium with Netflix\" from LY Corporation (as of December 7, 2026)."
  sourceUrls:
    - "https://mediadogs.jp/2026/11/15/netflix-price-increase-2026/"
    - "https://help.netflix.com/ja/node/24926"
    - "https://selectra.jp/streaming/netflix/lyp-premium"
cancellation:
  plan: "All three plans"
  ends: period-end
  refund: none
  note: "You can watch to the end of the billing period, however early you cancel. If you pay by card, you can pause a month at a time instead, up to three months."
  sourceUrls:
    - "https://help.netflix.com/ja/node/407"
    - "https://charagoo.jp/netflix-price/"
---

## Service overview

Netflix is a video streaming service operating in over 190 countries. It began in 1997 as DVD-by-mail rental, pivoted to streaming in 2007, and — through massive investment in originals and viewing-data-driven personalization — has replaced the television habit itself.

:::fact
According to the 10-K and the January 2026 earnings release, fiscal 2025 revenue was $45.2 billion, up 16% year over year, with operating income of $13.3 billion (a 29.5% operating margin) and net income of $11.0 billion. Paid memberships crossed 325 million in Q4, and advertising revenue exceeded $1.5 billion — 2.5 times the prior year. Revenue guidance for 2026 started at $50.7–51.7 billion and was narrowed to $51.0–51.4 billion with the Q2 results in July 2026. Q2 revenue was $12.6 billion (up 13% year over year) at a 33.4% operating margin. Ad revenue was expected to reach about $3 billion in 2026, roughly doubling (lowered to about $2.7 billion in the Q3 shareholder letter in October).
:::

:::fact
In Japan, the most-watched single title of 2026 was not a series but a baseball broadcast. According to an official announcement (March 25, 2026), Netflix streamed all 47 games of the 2026 World Baseball Classic exclusively in Japan, to 31.4 million viewers in total. Japan vs. Australia drew 17.9 million, more than any series, film or anime Netflix has shown in the country.

The face of the company changed too. Reed Hastings, who founded it in 1997, announced that he would not stand for re-election to the board at the June 2026 shareholder meeting, ending 29 years with the company (Fortune, April 16, 2026). Co-CEOs Ted Sarandos and Greg Peters have run it since January 2023.
:::

:::pull
The company's entire design philosophy is written in one via header: leave the computing to AWS, carry the bytes on your own boxes.
:::

::scorecard

## UX analysis

Netflix's UX is fully committed to one goal: eliminating the effort of choosing. Both the refinement and its costs are on display.

- **Even the thumbnails are personalized.** The same title shows different artwork depending on your viewing history. Presenting the catalog not as a shelf to browse but as a proposal made to you set the standard other video services now follow.
- **Friction before playback is near zero.** Auto-playing next episodes, intro skipping, synced resume across devices — the obstacles to continuing are systematically removed. But autoplay is also a watch-time maximization device; stopping deliberately becomes the user's job.
- **Global simultaneous release and multilingual experience.** The quality and coverage of subtitles and dubbing enable non-English titles to become global hits — content strategy and UX are directly coupled.
- **The ad-supported tier built a pricing staircase.** A cheap entrance rising toward ad-free, higher resolution, and more screens is also an escape route design: steering users toward downgrade instead of cancellation.

### Which plan to choose in Japan

| | Standard with ads | Standard | Premium |
| --- | --- | --- | --- |
| Per month | ¥990 | ¥1,790 | ¥2,590 |
| Quality | 1080p | 1080p | 4K, HDR |
| Screens at the same time | 2 | 2 | 4 |
| Devices for downloads | 2 | 2 | 6 |
| Adding someone who lives elsewhere | Not possible | 1 person | 2 people |

:::fact
Family living elsewhere do not count as your household. Adding one as an "extra member" costs ¥590 a month each (Netflix Help Center, charagoo). On the plan with ads, titles marked with a lock cannot be watched. There is no free trial.
:::

- **Start with ads.** Quality and the number of screens are the same as Standard. What differs is the ads, the locked titles and whether you can add family living elsewhere.
- **If you use LINE, compare the entrances.** As of December 7, 2026, "LYP Premium with Netflix" still starts at ¥890 a month, the price before the increase (Selectra). No end date has been given.
- **Cancel whenever you like.** You can watch until the end of the period you paid for. If you pay by card, you can also pause a month at a time, up to three months.

How the top two services in Japan differ is covered in [Netflix vs U-NEXT](/en/compare/netflix-vs-unext). If Disney or Pixar titles are what you want, see how to join [Disney+](/en/articles/disney-plus).

## Tech stack

::techstack

:::fact
Netflix began its cloud migration after a 2008 data-center failure and completed it over seven years. The AWS official case study states it now runs across four AWS Regions with thousands of auto-scaling groups, using Aurora, EKS, and EMR. Meanwhile, the CDN that carries video bytes is Netflix's own Open Connect: per the official site, it partners with over 1,000 ISPs and installs Netflix-designed appliances inside their networks at no charge. Chaos Monkey and the Simian Army — deliberately injecting failures into production — are this company's invention and the origin of chaos engineering. Our own observation shows the two-layer design directly: netflix.com's via header lists a us-west-2 instance next to an nflxvideo.net host at a Tokyo IX.
:::

:::guess
Keeping the control plane on AWS while pulling delivery back in-house appears to come down to an asymmetry in cost structure. Login, recommendation, and billing traffic is complex but small in volume — cloud flexibility wins. Video bytes are simple but vast — cloud egress economics don't work, and localizing delivery with boxes inside ISP networks is cheaper for Netflix and for the ISPs alike. The design-for-failure culture symbolized by Chaos Monkey likewise reads as a consequence of scale: run hundreds of microservices on cloud infrastructure and failure must be treated as routine, not exception.
:::

## Business model

Netflix's revenue centers on subscriptions, with advertising emerging as a second engine.

:::fact
Fiscal 2025 delivered $45.2 billion in revenue at a 29.5% operating margin, improved from 26.7% the prior year on the twin engines of pricing and advertising. Ad revenue exceeded $1.5 billion, 2.5x year over year, and was expected to roughly double to about $3 billion in 2026 (reaffirmed with the Q2 results in July 2026). The Q3 2026 shareholder letter of October 20, 2026 lowered the 2026 ad revenue outlook to about $2.7 billion, citing a slightly slower rollout of some ad product capabilities. Q3 revenue was $12.9 billion (up 12% year over year) at a 34.6% operating margin (versus 28.2% a year earlier), and the company expects full-year 2026 revenue of $51.1 billion (up 13%) at a 31.5% operating margin. Free cash flow reached $9.5 billion.
:::

:::fact
Price increases continued in 2026. According to MediaDogs, every plan went up in the United States in March, taking Standard to $19.99. In Japan, on November 14, Standard with ads rose from ¥890 to ¥990 a month, Standard from ¥1,590 to ¥1,790, and Premium from ¥2,290 to ¥2,590 (tax included). Existing members move to the new prices from their billing dates on or after December 14. The service launched in Japan in 2015 at ¥650 before tax, and this is the fourth increase after 2018, 2021 and 2024. For people who subscribe through a mobile carrier or another partner, the notice and the timing depend on that company.
:::

:::fact
Growing by acquisition was a path Netflix nearly took and then left. According to Engadget, Netflix had an agreement to buy the film and TV business of Warner Bros. Discovery, but in February 2026 that company's board judged Paramount Skydance's offer of $31 a share to be superior, and Netflix did not make a counteroffer. The $2.8 billion owed for breaking the agreement was paid by Paramount.
:::

:::guess
The surge in advertising looks like a shift toward monetizing each subscriber on more surfaces as subscriber growth approaches saturation. The decision to stop disclosing quarterly subscriber counts likely reflects the same intent: moving the evaluation axis from headcount to watch time and revenue. Expansion into live events and games reads as investment in a daily reason to open the app — a retention play, suggesting the streaming war's main front has moved from acquisition to keeping.
:::

The first giant service to abandon its own data centers — and the company that brought delivery back onto its own hardware. What Netflix's dissection shows is the sterility of the "cloud versus on-prem" binary. When each workload has different economics, the answer is always a hybrid — and that one via header line is the textbook example.
