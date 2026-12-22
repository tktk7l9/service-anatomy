---
service: "The Browser Company (Arc / Dia)"
title: "How to Kill a Beloved Browser — Frozen at 5.5% Usage, Arc Stopped Working on December 22, 2026"
description: "The Browser Company froze Arc, a browser with devoted fans, and went all in on Dia, its AI browser. A dissection of the 'novelty tax,' the usage numbers the CEO published in an open letter, the $610 million Atlassian acquisition, and the shutdown on December 22, 2026, a year and a half after the company said it would keep maintaining Arc, from the founder's own letter, official announcements and press reports."
lead: "Only 5.52% of daily active users regularly used Spaces, Arc's signature feature. Live Folders: 4.17%. Calendar Preview: 0.4%. The CEO published his own product's usage rates in an open letter — a public reckoning that love and retention are different metrics — then froze the product and re-bet the company on an AI browser. A year and a half later, on December 22, 2026, Arc was switched off. This is a dissection of that decision."
category: consumer-app
tags: [browser, ai, chromium, swift, acquisition]
publishedAt: "2026-07-21"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
serviceUrl: "https://thebrowser.company/"
vendor: "The Browser Company of New York"
origin: "US"
heroTheme: "browser-company"
scores: { product: 3.5, ux: 4.0, tech: 4.0, business: 3.5 }
techStack:
  - layer: "Browser engine"
    name: "Chromium"
    confidence: confirmed
    evidence: "The CEO's open letter (2025-05-26) states Arc's maintenance continues as regular Chromium updates and security fixes (Arc was shut down on December 22, 2026); both Arc and Dia are Chromium-based"
    evidenceUrl: "https://browsercompany.substack.com/p/letter-to-arc-members-2025"
  - layer: "In-house browser toolkit"
    name: "ADK (Arc Development Kit)"
    confidence: confirmed
    evidence: "The same letter explains Arc won't be open-sourced because the in-house ADK is core to the company's competitive advantage and the foundation of Dia"
    evidenceUrl: "https://browsercompany.substack.com/p/letter-to-arc-members-2025"
  - layer: "Client language"
    name: "Swift"
    confidence: confirmed
    evidence: "Official GitHub (thebrowsercompany/swift-winrt) publishes a WinRT interop library for building Windows apps in Swift (854 stars, verified 2026-09-28) — Swift on Windows as well as macOS"
    evidenceUrl: "https://github.com/thebrowsercompany/swift-winrt"
  - layer: "Website delivery"
    name: "Vercel + Cloudflare"
    confidence: confirmed
    evidence: "Our own HTTP header observation (re-observed 2026-09-28). thebrowser.company returns server: cloudflare alongside x-vercel-id: hnd1::… and 307-redirects to www.thebrowser.company, which returns server: Vercel and x-vercel-cache and is served directly from Vercel"
    evidenceUrl: "https://thebrowser.company/"
sources:
  - label: "The Browser Company official letter: Letter to Arc members 2025 (CEO Josh Miller — usage data and the freeze decision, 2025-05-26)"
    url: "https://browsercompany.substack.com/p/letter-to-arc-members-2025"
    accessedAt: "2026-09-28"
  - label: "Atlassian official blog: announcing the acquisition of The Browser Company (2025-09-04)"
    url: "https://www.atlassian.com/blog/announcements/atlassian-acquires-the-browser-company"
    accessedAt: "2026-09-28"
  - label: "CNBC: Atlassian agrees to acquire The Browser Co. for $610 million in cash (2025-09-04)"
    url: "https://www.cnbc.com/2025/09/04/atlassian-the-browser-company-deal.html"
    accessedAt: "2026-09-28"
  - label: "Atlassian press release: Atlassian Completes Acquisition of The Browser Company of New York (2025-10-21, Business Wire release as republished)"
    url: "https://finance.yahoo.com/news/atlassian-completes-acquisition-browser-company-120500937.html"
    accessedAt: "2026-09-28"
  - label: "9to5Mac: Arc hits 1.0 and drops its waitlist (2023-07-25)"
    url: "https://9to5mac.com/2023/07/25/arc-browser-no-waitlist/"
    accessedAt: "2026-09-28"
  - label: "The Browser Company official GitHub: swift-winrt (Swift-on-Windows tooling)"
    url: "https://github.com/thebrowsercompany/swift-winrt"
    accessedAt: "2026-09-28"
  - label: "Dia official: release notes (Windows v1.0, latest versions)"
    url: "https://www.diabrowser.com/changelog"
    accessedAt: "2026-12-21"
  - label: "The Next Web: Arc browser shuts down today as its maker cites security in the age of AI (2026-12-22)"
    url: "https://thenextweb.com/news/arc-browser-shut-down-browser-company-dia-data-deleted"
    accessedAt: "2026-12-22"
  - label: "CyberInsider: Arc browser to stop working on December 22 as team shifts to Dia (timeline and migration steps)"
    url: "https://cyberinsider.com/arc-browser-to-stop-working-on-december-22-as-team-shifts-to-dia/"
    accessedAt: "2026-12-22"
  - label: "Every: Vibe Check: Dia Makes a Better Browser Than an AI Assistant (2026-12-15, new features and pricing)"
    url: "https://every.to/vibe-check/vibe-check-dia-update"
    accessedAt: "2026-12-22"
---

## Service overview

The Browser Company of New York is a startup that builds browsers. Arc, opened to the public in July 2023 when it dropped its waitlist, won devoted fans with bold redesigns — sidebar-first tab management, Spaces for switching work contexts. But in May 2025 the company stopped building new features for Arc and pivoted to Dia, an AI browser; that September, Atlassian announced it would acquire the company, and the deal closed on October 21. On December 22, 2026, Arc stopped working on macOS and Windows.

:::fact
In an open letter dated May 26, 2025, CEO Josh Miller disclosed Arc's own feature usage rates: 5.52% of daily active users regularly used multiple Spaces, 4.17% used Live Folders, 0.4% used Calendar Preview on Hover. He called the problem a "novelty tax": for most people Arc was simply too different, with too many new things to learn, for too little reward. Dia, by contrast, was reported to have 40% of DAUs chatting with tabs and 37% using personalization. On September 4, 2025, Atlassian announced the acquisition — approximately $610 million in cash, per CNBC. According to Atlassian's press release, the acquisition was completed on October 21, 2025.
:::

:::fact
Arc's end took a different form from the continued maintenance promised in the 2025 letter. The Browser Company announced the shutdown on October 22, 2026 and closed new sign-ups the same day. According to CyberInsider, Arc Search on iOS and Android lost its AI features, sign-in and sync on November 23. On December 22 the Mac and Windows versions stopped working and every account was deactivated, with personal data tied to the accounts to be deleted within 30 days. According to The Next Web (December 22, 2026), the company explained that "Keeping a browser secure takes constant, dedicated work that is only increasing in the age of AI" and said it is moving its security work to Dia. At its peak, according to Miller, Arc had more than one million weekly active users.
:::

:::pull
"Loved" and "used" turned out to be different metrics. A CEO publishing his own product's usage rates is an unusually honest format for a product's funeral.
:::

Correction (September 28, 2026). The first version said Arc was released publicly in 2022, which was wrong. According to 9to5Mac's reporting, Arc had been available only through a waitlist until it reached version 1.0 and dropped the waitlist on July 25, 2023, when anyone could start using it.

::scorecard

## UX analysis

Arc's UX ranks among the most praised in the industry — and among the least retained. The gap itself is the lesson.

- **The beauty of the redesign scaled with its learning cost.** The vertical sidebar, Spaces, the hidden URL bar — designs that broke browser convention created passionate fans, but as the letter's numbers show, the majority stopped before learning the new concepts.
- **Fan enthusiasm is not a proxy for retention.** Praise on social media and a hot community coexisted with 5.52% actual usage. It is a quantified example of the danger of steering a product by the loudest voices.
- **Dia swung to the "nothing to learn" side.** It looks like a normal browser and centers on AI chat — an interaction pattern users already learned from ChatGPT. Instead of teaching new concepts, the design rides habits that already spread.
- **The promise to maintain it had no end date.** The 2025 letter said Chromium updates and security fixes would continue without new features, and forced no one to move. About a year and a half later, the move became compulsory. Passwords, history, tabs and extensions can be carried over to Dia, but the Boosts and Easels people made in Arc cannot. Not having written "until when" into the promise appears to have made the anger of the remaining fans greater.

## Tech stack

::techstack

:::fact
Arc and Dia are both Chromium-based; the 2025 open letter said Arc's maintenance would continue as regular Chromium updates and security patches (it was shut down on December 22, 2026). It also explains why Arc won't be open-sourced: the in-house browser toolkit ADK (Arc Development Kit) is core to the company's competitive advantage and the foundation of Dia. The clients are written in Swift — including on Windows, for which the company built and open-sourced its own Swift/WinRT interop library (verified on the official GitHub).
:::

:::guess
In browsers as a category, building the engine itself is impractical — differentiation concentrates in the layer above. Placing the competitive moat in ADK, an in-house layer atop Chromium, looks like the same shape of judgment as Supabase stacking value on Postgres or Vercel on AWS. The investment in Swift interop for Windows reads as both an obsession with UI quality and a single-language strategy for keeping macOS and Windows parity with a small team.
:::

## Business model

The Browser Company had not seriously begun monetizing before the acquisition. It ran on VC funding, and the exit was a sale to Atlassian.

:::fact
Atlassian announced the acquisition on its official blog (September 4, 2025), with CEO Mike Cannon-Brookes stating that "today's browsers weren't built for work. They were built for browsing." The stated plan develops Dia as the knowledge worker's browser along three lines: optimization for SaaS apps, AI capabilities with a memory of work context, and enterprise-grade security and admin controls. Per CNBC, the price was approximately $610 million, paid in cash from Atlassian's balance sheet. The acquisition closed on October 21, 2025.
:::

:::fact
According to Dia's official release notes, Dia for Windows shipped as v1.0 on October 6, 2026 ("Welcome to your new home on Windows"). Both the Mac and Windows versions have kept updating almost weekly; as of December 21, 2026, the latest were v1.62.0 for Mac (December 15) and v1.11.0 for Windows (December 17). The groundwork the company had published for writing Windows apps in Swift (swift-winrt) has turned into a shipping product after the acquisition.
:::

:::fact
A little over a year after the acquisition, Dia has also shown how it will charge. According to Every (December 15, 2026), it is free as a browser, AI features cost $10 a month, and heavier use costs $100 a month. At the limit, AI features pause until the next billing cycle unless the user buys extra credits in $20 increments. The December update lets users place an AI chat, notes, scheduled tasks and Autopilot, an early-preview agent that operates pages for you, next to the page they are on. Miller told the publication, "If you like Codex, then you are not who this is for," and "This is for someone that still uses ChatGPT like a Google search replacement."
:::

:::guess
The $610 million price looks less like a valuation of a consumer browser business and more like an acquisition of a team proven able to ship a browser, plus its technology. Standalone monetization — subscriptions, search deals — is brutal in a market where Chrome reigns for free; under Atlassian, where a browser can be redefined as the entry point to enterprise SaaS, Dia arguably found one of its few viable survival paths. The bet's outcome hangs on which gets amplified by Atlassian's distribution: the building ability Arc proved, or the spreading difficulty Arc exposed.
:::

Publish your own usage numbers, freeze a beloved product, sell the company along with the new bet, and in the end stop even the maintenance you had promised — the three and a half years since Arc opened to everyone are unusually dense as a textbook of product judgment. "Novelty tax" is a warning to every maker with UX ambition — and, at the same time, the irony stands: only by paying that tax did they earn the lesson that leads to Dia. The forms Arc left behind live on in other browsers: on the day the shutdown was announced, Firefox wrote that Arc had influenced its sidebar and split view.
