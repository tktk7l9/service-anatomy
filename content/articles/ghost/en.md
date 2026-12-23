---
service: "Ghost"
title: "A Live Dashboard Instead of Financial Statements — Ghost and the Structure That Cannot Be Acquired"
description: "Ghost, the open-source publishing platform. A nonprofit foundation publishes its ARR, customer count, and churn rate in real time, runs on ~40 people with no investors and no donations, and takes 0% of writers' subscription revenue. A dissection from official sources, through Ghost 6.0's ActivityPub connection to the open social web."
lead: "Ghost's official site displays, at this very moment, its ARR ($11.1 million as of September 28, 2026), customer count (30,579), and net churn (2.92%) — live. It chose a nonprofit foundation, a vessel that makes acquisition structurally impossible, runs profitably with no investors or donations, and takes no cut from the people who write. This is a dissection of that thoroughgoing design."
category: media
tags: [publishing, newsletter, open-source, nonprofit, activitypub]
publishedAt: "2026-07-21"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://ghost.org/"
vendor: "Ghost Foundation"
origin: "GB"
heroTheme: "ghost"
scores: { product: 4.0, ux: 4.0, tech: 4.0, business: 4.0 }
techStack:
  - layer: "Core"
    name: "Node.js + TypeScript"
    confidence: confirmed
    evidence: "Verified the official GitHub repository (TryGhost/Ghost) via the GitHub API (2026-09-28): the primary language is TypeScript, followed by JavaScript (55K+ stars). Published as Node.js open source"
    evidenceUrl: "https://github.com/TryGhost/Ghost"
  - layer: "Federation protocol"
    name: "ActivityPub"
    confidence: confirmed
    evidence: "Official changelog (Ghost 6.0, 2025-08-04) states sites federate via ActivityPub and can be followed from Mastodon, Threads, Bluesky, Flipboard, and more — free on both Ghost(Pro) and self-hosted"
    evidenceUrl: "https://ghost.org/changelog/6/"
  - layer: "Native analytics"
    name: "Ghost Analytics"
    confidence: confirmed
    evidence: "Official changelog (6.0) states first-party analytics ship built in — real-time measurement across web, newsletters, and subscriptions with no external tools"
    evidenceUrl: "https://ghost.org/changelog/6/"
  - layer: "Analytics platform"
    name: "Tinybird + ClickHouse"
    confidence: confirmed
    evidence: "Official changelog (6.0) states Ghost Analytics was made possible through a partnership with Tinybird and is built on the open-source ClickHouse database; self-hosters bring their own Tinybird API key"
    evidenceUrl: "https://ghost.org/changelog/6/"
  - layer: "Payments"
    name: "Stripe"
    confidence: confirmed
    evidence: "The official pricing page states paid subscriptions accept payments through the Stripe integration"
    evidenceUrl: "https://ghost.org/pricing/"
  - layer: "Website delivery"
    name: "Netlify"
    confidence: confirmed
    evidence: "Our own HTTP header observation (server: Netlify, x-nf-request-id; 2026-09-28)"
    evidenceUrl: "https://ghost.org/"
sources:
  - label: "Ghost official: About (live public dashboard — ARR, customers, churn; the nonprofit declaration)"
    url: "https://ghost.org/about/"
    accessedAt: "2026-12-21"
  - label: "Ghost official changelog: Ghost 6.0 (ActivityPub federation, native analytics, 2025-08-04)"
    url: "https://ghost.org/changelog/6/"
    accessedAt: "2026-10-02"
  - label: "Ghost official: Pricing (flat hosting fees; 0% added fees on subscription revenue)"
    url: "https://ghost.org/pricing/"
    accessedAt: "2026-10-02"
  - label: "Ghost official GitHub: TryGhost/Ghost (Node.js, TypeScript, 55K+ stars verified)"
    url: "https://github.com/TryGhost/Ghost"
    accessedAt: "2026-09-28"
  - label: "Ghost: changelog (October–December 2026 updates)"
    url: "https://ghost.org/changelog/"
    accessedAt: "2026-12-21"
  - label: "The Hacker News: Ghost CMS CVE-2026-26980 Exploited to Hijack 700+ Sites (2026-05, updated 06-23)"
    url: "https://thehackernews.com/2026/05/ghost-cms-cve-2026-26980-exploited-to.html"
    accessedAt: "2026-12-22"
incidents:
  - date: "2026-05-25"
    kind: "intrusion"
    summary: "More than 700 Ghost sites that had not been updated were hijacked, and malicious code was inserted into their posts to show visitors a fake verification screen. The fix had been out since February."
    advice: "If you host it yourself, update to 6.19.1 or later, remove any code inserted into posts and create new admin API keys. Updating alone does not remove the code."
    sourceUrls:
      - "https://thehackernews.com/2026/05/ghost-cms-cve-2026-26980-exploited-to.html"
---

## Service overview

Ghost, begun in 2013, is an open-source publishing platform. It handles blogs, newsletters, and paid memberships in one piece of software, serving as the foundation for independent publishers — from individual writers to news organizations — who deliver directly to readers and charge them directly. It is operated by the nonprofit Ghost Foundation, and the official site states it plainly: the company can never be bought or sold, and one hundred percent of revenue is reinvested into the product and the community.

:::fact
Ghost's official About page publishes its operating metrics in real time. At the time of our visit on September 28, 2026, the annual run rate (ARR) stood at $11,099,649, the monthly run rate at $924,970, active customers at 30,579, and net churn at 2.92% (on July 21, 2026, when this article was first written: ARR $10,947,413, 30,493 active customers, 3.05% net churn). When we checked again on December 21, 2026, ARR was $11,094,112, the monthly run rate $924,509, active customers 29,915, and net churn 3.36%: revenue was almost flat while the customer count was about 660 lower than in September. Cumulative installs exceed 100 million, with 9 billion requests served monthly. The team is roughly 40 people (41 listed in December), fully remote across five continents; the page states Ghost was set up as a nonprofit foundation to stay true to its users rather than shareholders or investors, and that it relies on no external donations or grant funding.
:::

:::pull
Public companies file financial statements every quarter. Ghost leaves its current ARR and churn rate on its website, continuously. The difference is the period of the transparency.
:::

::scorecard

## UX analysis

Ghost's UX is designed to shorten the distance between writing and earning. The writer is the protagonist; the platform stays backstage.

- **The editor is the face of the product.** The card-based editor prioritizes writing speed and focus over decoration, and publishing, newsletter delivery, and paywall placement all complete in the same screen.
- **Site, newsletter, and billing are one from the start.** No stitching together a blog tool, an email service, and a membership system — the direct relationship with readers accumulates in a single database.
- **6.0's native analytics reduced the external dependency.** Measurement of web traffic, newsletters, and subscription conversion ships built in, so a publication runs without pasting in Google Analytics (on Ghost(Pro), from the Publisher plan up; self-hosters connect their own Tinybird account) — an internalization that makes sense for both privacy and simplicity.
- **The feeling of ownership is the core of the experience.** A custom domain, data export, and the self-hosting option are always open; being free to leave functions, in reverse, as the reason to stay. It is the same design of trust through exit we saw dissecting Obsidian and Signal.
- **Membership features arrive almost weekly.** The official changelog for October to December 2026 alone lists Stripe Checkout customization (October 21), lifecycle triggers for automations (November 4), custom member fields (November 10), shipping addresses (November 17), comment analytics (December 1), member segments (December 8), editor presence (December 9) and lead magnets (December 10). On December 21 the changelog page itself was running Ghost 6.84.

## Tech stack

::techstack

:::fact
Ghost's core is open source running on Node.js; the official repository's primary language is TypeScript, followed by JavaScript, and it has over 55,000 stars (verified via the GitHub API on 2026-09-28). Ghost 6.0, released August 4, 2025, ships ActivityPub federation as standard: users on Mastodon, Threads, Bluesky, Flipboard, and other networks can follow a Ghost site directly. The capability is free on both Ghost(Pro) and self-hosted installations. The release also bundled first-party analytics requiring no external tools. The analytics were made possible through a partnership with Tinybird and are built on the open-source ClickHouse database. On Ghost(Pro) they are included at no extra cost from the Publisher plan up, with data stored in EU regions; self-hosters sign up for a free Tinybird account and bring their own API key.
:::

:::guess
The investment in ActivityPub reads as a structural answer to the independent publisher's greatest weakness: distribution dependence on platforms. Rather than having reach dictated by X's or Facebook's algorithms, a publication connects to readers over an open protocol — the publishing edition of the "transparency you can exit" we saw in the Bluesky dissection. That the technology choices center on the careful operation of a boring tool — Node.js — rather than ambitious self-building (the Figma pattern) or bold assembly (the Supabase pattern) looks like maintainability winning, as it must, when roughly 40 people support 100 million installs. Handing the analytics platform to Tinybird likely reflects the same judgment about what a small team can carry itself.
:::

Correction (September 28, 2026). The first version gave Ghost 6.0's release date as August 5, 2025, which was incorrect. The official changelog was published on August 4, 2025.

## The other price of running it yourself

:::fact
In May 2026, hijackings of sites running older versions of Ghost spread. According to The Hacker News, attackers used an SQL injection vulnerability in the Content API (CVE-2026-26980, CVSS 9.4) that lets anyone read the contents of the database without signing in, including the key to the admin API. The fix had shipped in February in version 6.19.1. With stolen keys, attackers inserted malicious JavaScript into articles and showed visitors a fake verification screen meant to get them to install malware. More than 700 sites were affected, and a follow-up study in June found that only 17 of the compromised sites it examined had been updated. Because updating alone does not remove inserted code, the advice is also to clean up articles and replace credentials, including the admin API key.
:::

:::guess
About three months passed between the fixed version and the confirmed attacks. The freedom to take the source code and run it on one's own server comes paired with the responsibility of applying updates. This appears to be one reason people who would rather not look after it pay for a contract that leaves operation to others, such as Ghost(Pro).
:::

## Business model

Ghost's revenue combines the free open-source core with flat-fee managed hosting, Ghost(Pro).

:::fact
Per the official pricing page, Ghost(Pro) charges flat monthly fees (for up to 1,000 members: from $15 a month for Starter to $199 for Business when billed yearly, or $18 to $239 when billed monthly), and Ghost adds 0% in fees on writers' subscription revenue (payment processor fees apply separately). Paid subscriptions take payments through the Stripe integration and are available from the Publisher plan ($29 a month, billed yearly) up, not on Starter. The About page states one hundred percent of this revenue is reinvested into the product and community.
:::

Correction (October 2, 2026). Earlier versions gave the Starter price as "$18, billed yearly," which does not match the official pricing page as of October 2, 2026: there, $18 is the price when billed monthly, and billed yearly it is $15 a month ($180 a year). We could not confirm whether this is a price change or an error in our earlier text.

:::guess
Flat pricing with no revenue share means the more a writer earns from subscriptions, the better the deal — the sharpest possible counter-position to newsletter platforms that take a percentage. The nonprofit foundation is not a tax story; it is a trust device that structurally guarantees no acquisition-driven change of direction, and it functions as sales material for writers exhausted by platforms that transform under new owners. An ARR of roughly $11 million is small by for-profit SaaS standards, but the combination — 3% churn, 40 people, zero outside capital — is solving a different optimization problem: not maximum growth but maximum endurance. It looks like one completed form of that solution.
:::

A live dashboard instead of financial statements; acquisition deleted by charter; no cut of the writer's revenue. What Ghost's dissection reveals belongs to the same lineage as Signal and Obsidian — trust proven by structure, applied to publishing. There is no dramatic growth curve. But the fact that a business which removed growth from its objectives has stayed profitable for over a decade is, in this field, the most eloquent data point of all.
