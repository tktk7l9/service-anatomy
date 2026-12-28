---
service: "Cloudflare"
title: "The Internet's Bedrock — What Cloudflare Is, the Name That Appears in About a Third of the Services We've Dissected"
description: "Cloudflare started as a CDN, replaced NGINX with a home-built Rust proxy, and stacked V8-isolate serverless on top. A dissection of the 'invisible infrastructure' that appears in the techStack of 61 of our 177 dissected services (as of December 28, 2026, its own article included) and that now serves this site too, using official engineering blogs and earnings releases."
lead: "Across the 177 services this site has dissected, the same name appears in 61 techStacks (as of December 28, 2026, its own article included) — Cloudflare. It was also the single shared technology in our Notion vs. Obsidian comparison. This company spreads beneath individual services like a geological layer. What is it made of, and how does it make money? This time, we dig into the bedrock itself."
category: dev-tool
tags: [cdn, edge-computing, rust, serverless, security]
publishedAt: "2026-07-21"
updatedAt: "2026-12-28"
lastVerified: "2026-12-21"
serviceUrl: "https://www.cloudflare.com/"
vendor: "Cloudflare, Inc."
origin: "US"
heroTheme: "cloudflare"
scores: { product: 4.5, ux: 4.0, tech: 5.0, business: 4.0 }
techStack:
  - layer: "Edge proxy"
    name: "Pingora (Rust)"
    confidence: confirmed
    evidence: "Official blog states Cloudflare outgrew NGINX (worker-process design, C/Lua safety) and built Pingora in Rust, handling over 1 trillion requests a day; open-sourced February 2024 under Apache 2.0"
    evidenceUrl: "https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/"
  - layer: "Serverless runtime"
    name: "Cloudflare Workers (V8 isolates)"
    confidence: confirmed
    evidence: "Official docs state code runs in V8 isolates rather than containers — a single runtime switches between hundreds or thousands of isolates, starting about 100x faster than a Node process on a container"
    evidenceUrl: "https://developers.cloudflare.com/workers/reference/how-workers-works/"
  - layer: "Network"
    name: "Anycast (global network)"
    confidence: confirmed
    evidence: "Official network page states presence in 348 cities across 100+ countries (checked 2026-09-28), within 50 milliseconds of 95% of the Internet-connected population (most within 20ms)"
    evidenceUrl: "https://www.cloudflare.com/network/"
  - layer: "Implementation language"
    name: "Rust"
    confidence: confirmed
    evidence: "Official blog states Cloudflare built its own proxy, Pingora, in Rust. The open-sourcing post (2024-02-28) also describes Pingora as a Rust framework"
    evidenceUrl: "https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/"
  - layer: "Website delivery"
    name: "Cloudflare"
    confidence: confirmed
    evidence: "HTTP header observation of www.cloudflare.com (server: cloudflare, x-served-by: marketing-site; re-checked 2026-09-28). The company serves its own site with its own product"
    evidenceUrl: "https://www.cloudflare.com/"
sources:
  - label: "Cloudflare official press release: Q4 and fiscal year 2025 results ($2,167.9M revenue, +30% YoY; 2026-02-10)"
    url: "https://www.cloudflare.com/press/press-releases/2026/cloudflare-announces-fourth-quarter-and-fiscal-year-2025-financial-results/"
    accessedAt: "2026-09-28"
  - label: "Cloudflare official blog: How we built Pingora (why they left NGINX; 1 trillion requests/day)"
    url: "https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/"
    accessedAt: "2026-09-28"
  - label: "Cloudflare official blog: open-sourcing Pingora (2024-02-28, Apache 2.0)"
    url: "https://blog.cloudflare.com/pingora-open-source/"
    accessedAt: "2026-09-28"
  - label: "Cloudflare official docs: How Workers works (the V8 isolate architecture)"
    url: "https://developers.cloudflare.com/workers/reference/how-workers-works/"
    accessedAt: "2026-09-28"
  - label: "Cloudflare official: the global network (348 cities; 95% within 50ms)"
    url: "https://www.cloudflare.com/network/"
    accessedAt: "2026-12-21"
  - label: "Cloudflare IR: Q4 and fiscal year 2025 results press release (Form 8-K Exhibit 99.1, 2026-02-10)"
    url: "https://cloudflare.net/files/doc_financials/2025/q4/Q4-25-Exhibit-99-1_FINAL.pdf"
    accessedAt: "2026-11-03"
  - label: "Cloudflare IR: Q2 2026 results press release (Form 8-K Exhibit 99.1, 2026-08-06 — $696.1M revenue, +36% YoY)"
    url: "https://cloudflare.net/files/doc_financials/2026/q2/Q2-26-Exhibit-99-1.pdf"
    accessedAt: "2026-11-03"
  - label: "Cloudflare official press release: Q3 2026 results ($782.5M revenue, +39% YoY, 2026-11-05)"
    url: "https://www.cloudflare.com/press/press-releases/2026/cloudflare-announces-third-quarter-2026-financial-results/"
    accessedAt: "2026-12-21"
  - label: "Cloudflare Docs: Observability pricing (logs and traces, checked 2026-12-21)"
    url: "https://developers.cloudflare.com/observability/pricing/"
    accessedAt: "2026-12-22"
  - label: "Cloudflare blog: Code Orange: Fail Small — our resilience plan following recent incidents"
    url: "https://blog.cloudflare.com/fail-small-resilience-plan/"
    accessedAt: "2026-12-22"
  - label: "Cloudflare blog: Code Orange: Fail Small is complete (2026-05-01)"
    url: "https://blog.cloudflare.com/code-orange-fail-small-complete/"
    accessedAt: "2026-12-22"
  - label: "Startup Fortune: Cloudflare's Thanksgiving Incident Hit Its Dashboard and API, Not Its CDN (2026-11)"
    url: "https://startupfortune.com/cloudflares-thanksgiving-incident-hit-its-dashboard-and-api-not-its-cdn/"
    accessedAt: "2026-12-22"
  - label: "Cloudflare press release: a permission-based approach to AI crawlers (2025-07-01)"
    url: "https://www.cloudflare.com/en-ca/press/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large/"
    accessedAt: "2026-12-23"
  - label: "Cloudflare press release: new defaults for AI crawlers (2026-07-01)"
    url: "https://www.cloudflare.com/press/press-releases/2026/cloudflare-allows-the-agentic-internet-to-flourish-with-a-simple-philosophy-your-content-your-rules/"
    accessedAt: "2026-12-23"
  - label: "Search Engine Journal: Cloudflare lets sites disallow AI training without blocking Googlebot (2026-09-15)"
    url: "https://www.searchenginejournal.com/cloudflare-lets-sites-disallow-ai-training-without-blocking-googlebot/589559/"
    accessedAt: "2026-12-23"
  - label: "TechNode Global: Cloudflare separates search from AI training (2026-09-16)"
    url: "https://technode.global/2026/09/16/cloudflare-search-ai-training-controls/"
    accessedAt: "2026-12-23"
  - label: "Press Gazette: Cloudflare says bot blocking is fueling publisher AI deals (2026-08-17)"
    url: "https://pressgazette.co.uk/platforms/cloudflare-says-bot-blocking-is-fueling-publisher-ai-deals/"
    accessedAt: "2026-12-23"
  - label: "Cloudflare Docs: AI Search limits & pricing (checked 2026-12-22)"
    url: "https://developers.cloudflare.com/ai-search/platform/limits-pricing"
    accessedAt: "2026-12-23"
  - label: "SecurityWeek: Cloudflare lays off 1,100 employees in AI-driven restructuring (2026-05-11)"
    url: "https://www.securityweek.com/cloudflare-lays-off-1100-employees-in-ai-driven-restructuring/"
    accessedAt: "2026-12-23"
  - label: "Debevoise & Plimpton: Delaware court enjoins Cloudflare recapitalization (October 2026)"
    url: "https://www.debevoise.com/insights/publications/2026/10/delaware-court-enjoins-cloudflare-recapitalization"
    accessedAt: "2026-12-23"
  - label: "Billionaires.Africa: December ruling on founder control of Cloudflare (2026-12-15)"
    url: "https://www.billionaires.africa/2026/12/15/american-billionaire-matthew-prince-loses-court-fight-to-keep-control-of-cloudflare/"
    accessedAt: "2026-12-23"
  - label: "Cloudflare: network and CDN plans"
    url: "https://www.cloudflare.com/plans/network-cdn.md"
    accessedAt: "2026-12-23"
  - label: "Cloudflare official blog: Ahead of the deadline, how Cloudflare is upgrading your domain's cryptography (2026-12-11)"
    url: "https://blog.cloudflare.com/pq-your-domain/"
    accessedAt: "2026-12-28"
  - label: "Google official blog: Keeping HTTPS connections safe in Chrome (2026-12-03, updated 12-11)"
    url: "https://blog.google/security/keeping-https-connections-safe-in-chrome/"
    accessedAt: "2026-12-28"
  - label: "PPC Land: Cloudflare swaps the locks on more than 100 million web certificates (2026-12)"
    url: "https://ppc.land/cloudflare-swaps-the-locks-on-more-than-100-million-web-certificates/"
    accessedAt: "2026-12-28"
  - label: "Anthropic: Joint statement with OpenAI on recent advances in cryptography (2026-12-05)"
    url: "https://www.anthropic.com/news/joint-statement-cryptography"
    accessedAt: "2026-12-28"
expires:
  - date: "2027-01-15"
    claim: "The replacement of managed certificates is described as planned by January 15. Rewrite it once its completion is announced"
  - date: "2027-02-23"
    claim: "Windows ending trust in P-256 root certificates is described as still to come. Rewrite it once the date has passed"
  - date: "2027-03-15"
    claim: "Chrome, Edge and Apple's products ending trust in P-256 certificate authorities is described as still to come. Rewrite it once the date has passed"
upcoming:
  - date: "2027-02-23"
    kind: "ending"
    title: "Windows stops trusting P-256 root certificates"
    summary: "Certificates managed by Cloudflare are due to be replaced automatically by January 15. Sites that uploaded a certificate of their own are not switched automatically."
    advice: "If you use your own certificate, check before this day whether its certificate authority uses a P-256 key, and have it reissued if so."
    sourceUrls:
      - "https://blog.cloudflare.com/pq-your-domain/"
  - date: "2027-03-15"
    kind: "ending"
    title: "Chrome, Edge and Apple's products stop trusting P-256 certificate authorities"
    summary: "Opening a site that still uses an old certificate shows a full-page warning in Chrome. This also applies to sites that do not use Cloudflare."
    advice: "If you run a website, ask your hosting company or the company that sold you the certificate whether yours is affected."
    sourceUrls:
      - "https://blog.google/security/keeping-https-connections-safe-in-chrome/"
      - "https://blog.cloudflare.com/pq-your-domain/"
---

## Service overview

Cloudflare is the network service that stands in front of websites and APIs. Founded in 2009 and listed on the NYSE in 2019 (ticker: NET), it began with CDN, DDoS protection, and DNS, and has grown into an edge platform spanning serverless compute (Workers) and object storage (R2).

Cloudflare holds a special place for this site, too. It appears in the techStack of 61 of the 177 services we've dissected (as of December 28, 2026, its own article included; 22 of 54 on September 28, 2026, and 12 of 25 when this article first ran in July 2026), and it was the single technology shared by both sides of our Notion vs. Obsidian comparison. This site itself moved from Vercel to Cloudflare Workers on September 12, 2026, and is now served from this layer. Dig into individual services and this layer keeps showing up — this article's subject is the layer itself.

:::fact
Per the official earnings release (February 10, 2026), fiscal year 2025 revenue was $2,167.9 million, up 30% year over year. The full-year GAAP operating loss was $207.2 million (9.6% of revenue), while non-GAAP operating income was $303.9 million (14.0%). For Q4 alone, revenue was $614.5 million, the GAAP operating loss was $49.2 million (8% of revenue), and non-GAAP operating income was $89.6 million (14.6%). Q4 included the largest contract in company history, averaging $42.5 million per year, and remaining performance obligations grew 48% year over year as the shift to large contracts continues.

Per the Q2 2026 earnings release (August 6, 2026), quarterly revenue was $696.1 million, up 36% year over year, and full-year revenue guidance is $2,864.0 to $2,870.0 million. The Q3 2026 release that followed (November 5, 2026) reported quarterly revenue of $782.5 million, up 39% year over year, a GAAP operating loss of $67.9 million (8.7% of revenue) and non-GAAP operating income of $137.1 million (17.5%), and raised full-year revenue guidance to $2,963.0 to $2,964.0 million. The network spans 348 cities in 100+ countries (official network page, checked September 28, 2026), within 50 milliseconds of 95% of the world's Internet-connected population.
:::

Correction (September 28, 2026). The first version presented the Q4-only operating figures (a GAAP operating loss of $49.2 million and non-GAAP operating income of $89.6 million) as fiscal year 2025 figures, which was wrong. They have been replaced with the full-year figures, and the Q4 figures are now given as quarterly figures.

:::pull
A name that appears in 61 of 177 dissections is no longer "a service" — it is closer to the ground the other services stand on.
:::

::scorecard

## UX analysis

Cloudflare's users are developers and operators. Its UX aims at one thing: compressing planet-scale infrastructure into an individual's settings page.

- **Change your nameservers, get 348 cities.** The moment you point a domain's nameservers at Cloudflare, CDN, DDoS protection, and TLS light up at edges worldwide. The physical scale of the infrastructure is fully decoupled from the effort of configuring it.
- **The free plan is real.** From personal blogs to small sites like this one, CDN and DDoS protection cost nothing. Traffic observed from free users feeds the threat-detection models — a design where free doesn't degrade the product but strengthens it.
- **One dashboard to hold it all.** DNS, caching, security rules, and Workers deployments fit in a single console, folding what used to be a multi-vendor operation into one company.
- **The developer-facing surface is wrangler and the docs.** Workers development centers on a CLI (wrangler) and documentation, with a short path from local run to deploy. A genuinely exotic execution model — code running at the edge — is translated into the experience of ordinary JavaScript development.

## Tech stack

::techstack

:::fact
Cloudflare's core proxy is Pingora, built in-house to replace NGINX after the company, in its own words, outgrew it. Per the official blog, the reasons were NGINX's worker-process design (unbalanced CPU load, weak connection reuse) and the safety of C/Lua extensions; Pingora, written in Rust, handles over 1 trillion requests a day and was open-sourced under Apache 2.0 on February 28, 2024. Workers, the serverless platform, runs on V8 isolates rather than containers — official docs state a single runtime switches among hundreds to thousands of isolates, starting roughly 100x faster than a Node process on a container.
:::

:::guess
What Pingora and Workers share appears to be a single judgment: generic execution units — processes, containers — are too heavy at edge scale. In a design that runs every service in all 348 cities, per-request fixed costs multiply, so investment in lightweight execution units — isolates, a single-binary Rust proxy — pays back fastest. Building Pingora in-house rather than buying, and then open-sourcing it, reads as recruiting PR but also as a standardization play: keeping the de facto edge implementation under Cloudflare's own design.
:::

## When the ground shakes

:::fact
At the end of 2025, Cloudflare had two global outages in close succession. According to its official blog, on November 18 an automatic update to its bot management configuration left it unable to deliver traffic properly for about 2 hours and 10 minutes, and on December 5 a change to a security setting stopped 28% of the applications behind it for about 25 minutes. The shared cause was a wrong configuration reaching the whole world within seconds: software was released in stages, the company explained, but configuration was not. In the November outage Turnstile, used to verify sign-ins, also went down, and some people could not get into the dashboard.
:::

:::fact
On May 1, 2026, the official blog reported that the company-wide plan that followed, "Code Orange: Fail Small", was complete. Configuration changes now also go out gradually while their effect is watched, and are rolled back automatically if something goes wrong. When a new configuration cannot be read, systems keep running on the last good one. Eighteen key services have an emergency way in, and more than 200 people took part in a drill. Still, on November 26, 2026, the dashboard and API were unstable for about two hours. Cloudflare said cache delivery and edge security were not affected.
:::

:::guess
The speed at which a setting reaches the whole world in seconds is a strength against attacks, and it spreads mistakes just as fast. When a company named in the tech stack of 61 of this site's 177 anatomies has an outage, many services stop at once. That the impact on November 26 stayed within the dashboard and API can be read as a sign that designing for smaller failures has begun to work, but since no cause has been published, this cannot be stated with certainty.
:::

## Letting AI's robots in, or keeping them out

:::fact
Standing in front of so many sites, Cloudflare has also become the gatekeeper for the robots AI companies send to collect articles. On July 1, 2025 it announced that every newly registered domain would first be asked whether to let AI crawlers in, and it started testing Pay Per Crawl, which charges for each visit. In an announcement on July 1, 2026 it sorted the robots into three purposes, search, AI agents and training, and let site owners choose for each. By its own count, automated programs make more than half of all web requests.
:::

:::fact
The hard case was Google, which uses one robot for both search and AI. Under the July plan, robots with mixed purposes were to be blocked from September 15 on pages with ads, which could have made those pages disappear from Google's search results as well. According to Search Engine Journal, the answer that arrived on September 15 was a new setting, Disallow AI Training. It states the refusal in robots.txt and still lets the robot in for search. It covers robots from companies that commit, among other things, to not letting the refusal affect search results; Google, Microsoft and Apple qualified. On new sites with ads, it is the preset.
:::

:::fact
Getting paid is still an experiment. Press Gazette reported in August that Pay Per Crawl remained a closed test and that its successor, Pay Per Use, was "still at a very early stage." On December 1 Cloudflare began charging for AI Search, which makes your own site or files searchable by AI. Each month 5 million tokens of ingestion and 1,000 queries of each kind are free; beyond that, semantic search costs $0.75 per 1,000 queries.
:::

:::guess
The power to make blocking the default comes not from law or a court but from sitting on the path the traffic takes. That is reassuring for people who run sites, and it is also an arrangement in which one company decides which robots count as good. The shift from blocking Google without exception to letting it in on conditions was probably made because customers could not be asked to risk vanishing from search. And robots.txt is a request, not an enforcement mechanism. Whether anyone can verify that content was kept out of training remains to be seen.
:::

## Replacing 100 million certificates before the deadline

:::fact
Cloudflare also issues and renews the certificates that show a site is genuine. On its official blog on December 11, 2026, it said it would replace more than 100 million certificates it manages by January 15, 2027, without waiting for their renewal dates. The keys used to sign them change from a type called P-256 to the longer P-384. Customers do not have to do anything.
:::

:::fact
The hurry comes from deadlines set by the browsers. On December 3, Google announced that from March 15, 2027, Chrome will stop trusting certificate authorities that issue with P-256 keys. A site still on an old certificate after that will show a full-page warning. Edge and Apple's products follow on the same day, and Windows stops trusting P-256 root certificates earlier, on February 23. In the same week, on December 5, OpenAI and Anthropic acknowledged that while testing unreleased AI they had found weaknesses in some of the cryptography that protects the internet. They have not said which.
:::

The sites that need care are **those that uploaded a certificate of their own to Cloudflare**. These are not replaced automatically.

:::fact
The blog asks these customers to check, before February 23, whether there is a P-256 certificate authority anywhere in the chain and, if so, to have the certificate reissued or switch to one managed by Cloudflare. The announcement covers certificates between visitors and Cloudflare; the connection from Cloudflare to the origin server has to be considered separately. More than 70% of the browser traffic reaching Cloudflare is, it says, already protected by new encryption believed to hold even against quantum computers.
:::

:::guess
Being able to replace 100 million certificates in about a month appears to come from having moved them out of each owner's hands and into a system that distributes them automatically. The speed that delivers a setting to the whole world at once is also a weakness, as the section on outages showed, but it is a strength in a replacement with a deadline. The ones likely to be left behind are probably not small sites on free certificates but companies that bring their own for a reason.
:::

## Business model

Cloudflare's revenue is subscription-based, climbing a staircase from the free plan through paid self-serve tiers to enterprise contracts.

:::fact
According to the official pricing page, the plans that protect and speed up a site come in four steps. Free costs $0. Pro is $20 a month billed annually or $25 billed monthly, and Business is $200 or $250. Above that are individual contracts. Moving up a step adds more rules, better support channels (from community forums to tickets, chat and phone) and uptime commitments; the 100% uptime SLA starts with Business.
:::

:::fact
Per the official earnings release, fiscal 2025 revenue of $2,167.9 million (up 30%) came with a GAAP operating loss of $207.2 million. Meanwhile, new annual contract value grew nearly 50% year over year — the fastest since 2021 — including the record deal averaging $42.5 million per year, and full-year non-GAAP operating margin held at 14.0%. In Q2 2026 (announced August 6, 2026), revenue was $696.1 million (up 36%), the GAAP operating loss was $205.7 million (30% of revenue), and non-GAAP operating income was $96.1 million (14%). In Q3 (announced November 5, 2026), revenue was $782.5 million (up 39%), the GAAP operating loss narrowed to $67.9 million (8.7%), and non-GAAP operating income rose to $137.1 million (17.5%).
:::

:::fact
According to the official documentation (checked 2026-12-21), logs and traces from Workers, together with R2 and AI Gateway logs among others, moved to a single price based on data volume on December 1, 2026. The free plan covers 0.5 GB a day with seven days of retention, and anything beyond the limit is not recorded until the next day (00:00 UTC). Paid plans include 50 GB of ingestion and 10 GB-months of storage per billing cycle, then charge $0.25 per GB ingested and $0.10 per GB-month stored. Free, Pro and Business accounts switched automatically; Enterprise moves at its next contract renewal.
:::

:::fact
Behind the growth there was pain inside the company and a dispute with shareholders. According to SecurityWeek, in May 2026 Cloudflare announced it would lay off more than 1,100 employees. Management said this was "not a cost-cutting exercise" and pointed to internal use of AI, up more than 600% in three months. The dispute was over the founders' votes. As Debevoise & Plimpton explains, the two founders' voting power had slipped from 60% in 2021 to 50.3% in June 2026, and a restructuring of the shares was proposed that would have let them keep control while selling stock. On October 16 a Delaware court temporarily blocked it, finding a reasonable probability that the special committee reviewing the plan had not acted in good faith. According to press reports, on December 9 it blocked the plan permanently because the two-thirds vote required by the company's charter had never been obtained.
:::

:::guess
Continuing to invest through GAAP losses looks like a bet on the nature of infrastructure: once you become the bedrock, you cannot be swapped out. Maximize the base with a free plan, strengthen threat detection with the observed traffic, and use that credibility to win enterprise security and network budgets — to keep a loop where scale itself becomes product quality, expanding the surface beats near-term operating profit. The 48% growth in remaining performance obligations suggests the strategy is crystallizing into large contracts — and also, one suspects, that a head-on collision with the major clouds is drawing closer.
:::

A name that surfaced 61 times across 177 dissections is becoming less of a structure on the internet and more of its ground. Abandon NGINX and build your own; abandon containers and choose isolates — the obsession with staying light enough to remain the ground is the consistent theme of this company's engineering. Next time a dissection turns up a cf-ray header, this is the layer spreading underneath.
