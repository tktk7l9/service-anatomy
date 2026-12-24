---
service: "Spotify"
title: "The 'Spotify Model' No Longer Exists — What's Actually Running Is a Machine That Updates 10,000 Repos at Once"
description: "Spotify, the music-streaming giant, dissected: the legendary 'squad' organizational model's real status today, the migration from Kafka to Google Cloud Pub/Sub, and Fleet Management — the system that auto-updates thousands of repositories at once — from the official engineering blog and its shareholder decks."
lead: "Every agile practitioner has heard of 'the Spotify model.' But Spotify itself moved on from that 2012 snapshot long ago. Behind the legend, something quieter — and far more consequential — is what's actually still running."
category: media
tags: [music-streaming, cloud-migration, engineering-culture, subscription, audio]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://open.spotify.com/"
vendor: "Spotify Technology S.A."
origin: "SE"
heroTheme: "spotify"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Cloud platform"
    name: "Google Cloud Platform"
    confidence: confirmed
    evidence: "Official engineering blog: migrated to GCP in stages starting 2016 and retired all four of its own data centers by 2018"
    evidenceUrl: "https://engineering.atspotify.com/2019/12/views-from-the-cloud-a-history-of-spotifys-journey-to-the-cloud-part-1-2"
  - layer: "Event delivery infrastructure"
    name: "Google Cloud Pub/Sub (migrated from Kafka)"
    confidence: confirmed
    evidence: "Official engineering blog: migrated from an older Kafka-based system to Google Cloud Pub/Sub in 2016-2017, decommissioning the old system in February 2017"
    evidenceUrl: "https://engineering.atspotify.com/2019/11/spotifys-event-delivery-life-in-the-cloud"
  - layer: "Infrastructure operating model"
    name: "Fleet Management (automated changes across thousands of repos)"
    confidence: confirmed
    evidence: "Official engineering blog (2023-04): shifted to automatically applying changes across thousands of repositories at once rather than case-by-case, deploying a Log4j fix to 80% of production within 9 hours"
    evidenceUrl: "https://engineering.atspotify.com/2023/04/spotifys-shift-to-a-fleet-first-mindset-part-1"
  - layer: "Edge / load balancing"
    name: "Envoy"
    confidence: confirmed
    evidence: "An incident report on the official engineering blog (2025-05-09) states that Spotify uses Envoy Proxy for its networking perimeter systems. This matches our HTTP header observation (server: envoy / x-envoy-upstream-service-time, 2026-07-20 and 2026-09-28)"
    evidenceUrl: "https://engineering.atspotify.com/2025/05/incident-report-spotify-outage-on-april-16-2025"
sources:
  - label: "Spotify official engineering blog: Fleet Management at Spotify Part 1 (2023-04)"
    url: "https://engineering.atspotify.com/2023/04/spotifys-shift-to-a-fleet-first-mindset-part-1"
    accessedAt: "2026-07-20"
  - label: "Spotify official engineering blog: a history of Spotify's journey to the cloud (2019-12)"
    url: "https://engineering.atspotify.com/2019/12/views-from-the-cloud-a-history-of-spotifys-journey-to-the-cloud-part-1-2"
    accessedAt: "2026-07-20"
  - label: "Spotify official engineering blog: Event Delivery – Life in the Cloud (2019-11 — Kafka to Pub/Sub)"
    url: "https://engineering.atspotify.com/2019/11/spotifys-event-delivery-life-in-the-cloud"
    accessedAt: "2026-07-20"
  - label: "Spotify IR: Q4 2025 Update (shareholder deck, Form 6-K Exhibit 99.1, 2026-02-10)"
    url: "https://s29.q4cdn.com/175625835/files/doc_financials/2025/q4/Q4-2025-Shareholder-Deck-FINAL.pdf"
    accessedAt: "2026-11-03"
  - label: "45 Degrees: The death of the 'Spotify Model', Internet Archive copy of 2026-04-22 (the original page is no longer available)"
    url: "https://web.archive.org/web/20260422230135/https://45degrees.be/the-death-of-the-spotify-model/"
    accessedAt: "2026-10-10"
  - label: "Spotify IR: Q2 2026 Update (shareholder deck, 2026-08-04)"
    url: "https://s29.q4cdn.com/175625835/files/doc_financials/2026/q2/Q2-2026-Shareholder-Deck-FINAL.pdf"
    accessedAt: "2026-11-03"
  - label: "Spotify Newsroom: Spotify Reports Third Quarter 2026 Earnings (2026-10-22)"
    url: "https://newsroom.spotify.com/2026-10-22/spotify-q3-2026-earnings/"
    accessedAt: "2026-12-21"
  - label: "Spotify official engineering blog: incident report on the April 16, 2025 outage (2025-05-09 — Envoy Proxy at the perimeter)"
    url: "https://engineering.atspotify.com/2025/05/incident-report-spotify-outage-on-april-16-2025"
    accessedAt: "2026-09-28"
  - label: "Music Business Worldwide: Spotify cuts around 400 jobs (2026-12-09)"
    url: "https://www.musicbusinessworldwide.com/spotify-cuts-around-400-jobs-approximately-5-of-its-global-workforce/"
    accessedAt: "2026-12-22"
  - label: "TorrentFreak: Anna's Archive loses $322 million Spotify piracy case (2026-04-15)"
    url: "https://torrentfreak.com/annas-archive-loses-322-million-spotify-piracy-case-without-a-fight/"
    accessedAt: "2026-12-22"
  - label: "Music Business Worldwide: Anna's Archive says it is locked out of its servers (2026-12-17)"
    url: "https://www.musicbusinessworldwide.com/annas-archive-sued-by-spotify-and-the-majors-over-86m-track-scrape-says-it-is-locked-out-of-its-servers-this-will-likely-be-the-end/"
    accessedAt: "2026-12-22"
  - label: "Neage Nenpyo: history of Spotify prices in Japan (in Japanese)"
    url: "https://neage-nenpyo.com/spotify/"
    accessedAt: "2026-12-23"
  - label: "NPR: Spotify's Daniel Ek announces he will step aside as CEO (2025-09-30)"
    url: "https://www.npr.org/2025/09/30/nx-s1-5558012/spotifys-daniel-ek-announces-that-hell-step-aside-as-ceo"
    accessedAt: "2026-12-23"
  - label: "Spotify: lossless listening arrives on Premium (2025-09-10)"
    url: "https://newsroom.spotify.com/2025-09-10/lossless-listening-arrives-on-spotify-premium-with-a-richer-more-detailed-listening-experience/"
    accessedAt: "2026-12-23"
  - label: "Spotify strengthens AI protections (2025-09-25)"
    url: "https://newsroom.spotify.com/2025-09-25/spotify-strengthens-ai-protections/"
    accessedAt: "2026-12-23"
  - label: "Spotify Support: how to cancel Premium plans"
    url: "https://support.spotify.com/au/article/cancel-premium/"
    accessedAt: "2026-12-23"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Standard (individual)", monthly: 1080 }
    - { name: "Duo", monthly: 1480, people: 2 }
    - { name: "Family", monthly: 1880, people: 6 }
  note: "Students pay ¥580 a month. In August 2025 the individual plan rose by ¥100 and Family by ¥300."
  sourceUrls:
    - "https://neage-nenpyo.com/spotify/"
cancellation:
  plan: "Premium"
  ends: period-end
  refund: unstated
  note: "Premium lasts until the next billing date, then the account becomes free with ads. Playlists stay. Cancelling during a free trial can move you to the free version at once. If the manager of a family plan cancels, everyone on it goes back to free."
  sourceUrls:
    - "https://support.spotify.com/au/article/cancel-premium/"
---

Squads, tribes, chapters, guilds — anyone in the agile world knows these four words. Companies everywhere have tried to copy this organizational model as "the Spotify model." But Spotify itself set the framework aside over a decade ago. Behind the legend, what's still actually running is quieter, and operates at a far larger scale.

## What the service is

Spotify is a Swedish music, podcast, and audiobook streaming service, founded in 2006 and now listed on the NYSE via American Depositary Shares.

:::fact
Per its Q4 2025 shareholder deck, Spotify ended 2025 with 751 million monthly active users (MAU) and 290 million Premium subscribers, with annual revenue of €17.19 billion (up 9.7% year over year) — of which Premium subscriber revenue was €15.35 billion, 89.3% of total revenue. By the end of June 2026, MAU had grown to 777 million and Premium subscribers to 300 million (Q2 2026 shareholder deck), and by the end of September to 788 million MAU (up 11% year over year) and 306 million subscribers (up 9%) (Q3 2026 results release). "The Spotify model" traces back to a 2012 paper, "Scaling Agile @ Spotify," by Henrik Kniberg and Anders Ivarsson, who have since repeatedly explained it was only a snapshot of that moment, never intended as a generic framework.
:::

:::fact
Founder Daniel Ek stepped down as CEO on January 1, 2026 and became executive chairman; Gustav Söderström and Alex Norström took over as co-CEOs. According to NPR (September 30, 2025), a few months before the announcement Ek's investment firm, Prima Materia, had put more than $700 million into Helsing, a German company that develops military technology. In protest, artists including Deerhoof and Massive Attack pulled their music from Spotify.
:::

:::pull
While the world kept copying "the Spotify model," Spotify itself had already moved on to the next problem: how do you move 10,000 repositories at once?
:::

::scorecard

## UX analysis

Spotify's UX centers on machine-learning-driven curation, polished to minimize the need for active searching.

- **Discover Weekly and Wrapped became the face of the experience.** Auto-generated playlists from listening history and the annual year-in-review are less a feature than a symbol of the Spotify brand itself.
- **The free tier functions as an entry point, constraints included.** The ad-supported free plan is both a funnel toward paid conversion and an exposure point for content beyond music — podcasts and audiobooks.
- **The audiobook expansion tests UX consistency.** Folding books into a music app can read as feature bloat to existing users, and as the platform's scope widens, the tension with "simplicity as a music app" persists.
- **Reaction to price increases is quiet but consequential.** With Premium accounting for nearly 90% of revenue, sensitivity to pricing changes ties directly to the health of the whole business.

:::fact
The weakness in sound quality went away in 2025. According to the official announcement (September 10, 2025), lossless playback at up to 24-bit/44.1 kHz was added to Premium, and Japan was among the first markets to get it.

The line on AI-made music was drawn the same autumn. According to the official announcement (September 25, 2025), Spotify had removed more than 75 million spam tracks in the previous 12 months. Songs that imitate someone's voice are allowed only with that person's permission, and a filter that spots mass uploads, duplicates and extremely short tracks keeps them out of recommendations. Creators can state in a song's credits that AI was used, but Spotify notes that a missing credit does not mean AI was not used.
:::

## Tech stack

::techstack

:::fact
Per the official engineering blog, Spotify migrated to Google Cloud Platform in stages starting in 2016 and had retired all four of its self-operated data centers by 2018. Event delivery infrastructure originally depended on an older Kafka version paired with Hadoop, but migrated to Google Cloud Pub/Sub in 2016-2017, fully decommissioning the old system in February 2017. An official blog post from April 2023 describes a shift to "Fleet Management" — automatically applying changes across thousands of repositories at once rather than case by case — citing a Log4j vulnerability fix deployed to 80% of production within 9 hours. The same post notes a single Java runtime upgrade once took eight months and roughly 2,000 semi-automated pull requests. An official incident report from May 2025 states that Spotify uses Envoy Proxy for its networking perimeter, the first software to receive users' traffic.
:::

:::fact
The recordings themselves have been taken, too. In December 2025, the shadow library Anna's Archive announced that it had collected audio files for 86 million tracks from Spotify and released some of them. Spotify and the three major labels sued, and according to TorrentFreak, a federal court in New York on April 14, 2026 ordered the operators, who never appeared, to pay $322.2 million. Of that, $300 million is for Spotify: $2,500 for each of 120,000 files whose copy protection was circumvented. According to Music Business Worldwide, the operators posted on December 16 that they had been locked out of their servers and that this would likely be the end. Who they are remains unknown.
:::

:::guess
Moving from Kafka to Google Cloud Pub/Sub looks like a response to a specific design weakness — the Kafka version in use at the time couldn't persist events, making Hadoop a single point of failure — rather than a general aversion to Kafka. The investment in Fleet Management likely reflects an organization with hundreds of development teams hitting the limits of relying on individual teams' goodwill to apply changes. It suggests an ongoing internal tension between the autonomous, decentralized ideal the "Spotify model" represented and the centralized, bulk control that operating at real scale actually requires.
:::

## Business model

Spotify's revenue structure leans almost entirely on Premium subscriptions.

:::fact
In Japan, according to Neage Nenpyo, a site that records price rises (it says it checked the official page on November 1, 2026), Standard for one person costs ¥1,080 a month, Duo for two ¥1,480, Family for up to six ¥1,880 and Student ¥580. The price for one person stayed at ¥980 from the 2016 launch until August 2025, when every plan went up: by ¥100 for one person and by ¥300 for Family.
:::

:::fact
Per its shareholder decks, of €17.19 billion in full-year 2025 revenue, Premium subscriber revenue was €15.35 billion (89.3%), with the Ad-Supported business — including advertising revenue — making up roughly the remaining tenth. At the end of 2025, Premium subscribers stood at 290 million and MAU at 751 million. In Q2 2026, revenue was €4.777 billion, of which Premium was €4.331 billion (90.7%) and Ad-Supported €446 million; at the end of June, Premium subscribers were 300 million and MAU 777 million. In its Q3 2026 results on October 22, 2026, revenue was €5.0 billion (up 16% year over year, 14% in constant currency), gross margin 33.0%, and operating income €672 million.
:::

:::fact
About seven weeks after those results, on December 9, 2026, Spotify told employees it was cutting about 400 jobs, roughly 5% of its workforce. According to Music Business Worldwide, co-CEOs Alex Norström and Gustav Söderström wrote in a memo that the company is changing its leadership structure, simplifying how it works and concentrating talent in key cities. It proposes closing its Netherlands office and shrinking its engineering presence in Germany, and about 250 more roles may be affected in 2027, subject to consultation with works councils. It expects charges of €40 million to €45 million in the fourth quarter. Full-time headcount was 7,284 at the end of September.
:::

:::guess
The extreme reliance on Premium revenue likely reflects the structurally thin margins of music streaming, where label royalty payments eat into gross profit; expansion into podcasts and audiobooks plausibly aims to capture higher-margin business to offset that. The scale of free users (the gap between MAU and Premium subscribers, over 400 million) represents significant potential ad inventory, but with Ad-Supported still around a tenth of revenue, whether Spotify can meaningfully scale ad revenue beyond music remains the open question going forward.
:::

The myth of "the Spotify model" has outlived the real Spotify that inspired it. While the ideal of autonomous squads got the press, the actual Spotify was quietly building a centralized machine to move 10,000 repositories at once — and that tension between ideal and scale may be the truest description of the company there is.
