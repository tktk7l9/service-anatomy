---
service: "Discord"
title: "The Gamer Hangout That Reached Nation Scale — Discord's Pragmatism Behind Trillions of Messages"
description: "Discord hosts 200 million people. We dissect the pragmatic engineering — adding Rust to Elixir, swapping Cassandra for ScyllaDB, migrating trillions of messages in nine days — and the Nitro-centered business model that long refused advertising, all from official engineering blog primary sources."
lead: "What began as lightweight voice chat for gaming had, by 2022, quietly become nation-scale infrastructure holding trillions of messages and hammering its databases at roughly 2 million requests per second. Discord's technical history is not trend-chasing but a record of pragmatism: don't replace it until it hurts. We dissect it through the official engineering blog."
category: consumer-app
tags: [chat, community, elixir, rust, realtime]
publishedAt: "2026-07-17"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://discord.com/"
vendor: "Discord"
origin: "US"
heroTheme: "discord"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 3.5 }
techStack:
  - layer: "Realtime platform"
    name: "Elixir (BEAM)"
    confidence: confirmed
    evidence: "The official Elixir website's case study documents large-scale adoption for Discord's gateway and realtime systems (2020-10)"
    evidenceUrl: "https://elixir-lang.org/blog/2020/10/08/real-time-communication-at-scale-with-elixir-at-discord/"
  - layer: "Message database"
    name: "ScyllaDB (migrated from Cassandra)"
    confidence: confirmed
    evidence: "Official engineering blog (2023-03): migrated from 177 Cassandra nodes to 72 ScyllaDB nodes"
    evidenceUrl: "https://discord.com/blog/how-discord-stores-trillions-of-messages"
  - layer: "Message database (until 2022)"
    name: "Apache Cassandra"
    confidence: confirmed
    evidence: "Official engineering blog (2023-03): in early 2022, 177 Cassandra nodes held trillions of messages before the migration to ScyllaDB"
    evidenceUrl: "https://discord.com/blog/how-discord-stores-trillions-of-messages"
  - layer: "Data services layer"
    name: "Rust"
    confidence: confirmed
    evidence: "The same article: data services between the API and databases, with request coalescing, implemented in Rust"
    evidenceUrl: "https://discord.com/blog/how-discord-stores-trillions-of-messages"
  - layer: "Cloud platform"
    name: "Google Cloud (Persistent Disk / Local SSD)"
    confidence: confirmed
    evidence: "Official blog (2022-08) states 'Discord runs most of its hardware in Google Cloud' and details the Local SSD + Persistent Disk 'super-disk' design"
    evidenceUrl: "https://discord.com/blog/how-discord-supercharges-network-disks-for-extreme-low-latency"
  - layer: "Voice / video"
    name: "WebRTC"
    confidence: confirmed
    evidence: "Official blog (2018) describes serving 2.5 million concurrent voice users on WebRTC"
    evidenceUrl: "https://discord.com/blog/how-discord-handles-two-and-half-million-concurrent-voice-users-using-webrtc"
  - layer: "Clients"
    name: "React / React Native"
    confidence: confirmed
    evidence: "Official blog documents the decision to stick with React Native (as of 2018; later changes covered in subsequent official posts)"
    evidenceUrl: "https://discord.com/blog/why-discord-is-sticking-with-react-native"
  - layer: "CDN"
    name: "Cloudflare"
    confidence: likely
    evidence: "Our HTTP header observation (server: cloudflare / cf-cache-status: HIT, 2026-09-28); no official documentation found"
sources:
  - label: "Discord engineering blog: How Discord Stores Trillions of Messages (2023-03)"
    url: "https://discord.com/blog/how-discord-stores-trillions-of-messages"
    accessedAt: "2026-09-28"
  - label: "Discord engineering blog: supercharging network disks (2022-08 — GCP stated)"
    url: "https://discord.com/blog/how-discord-supercharges-network-disks-for-extreme-low-latency"
    accessedAt: "2026-09-28"
  - label: "Elixir official: real-time communication at scale with Elixir at Discord (2020-10)"
    url: "https://elixir-lang.org/blog/2020/10/08/real-time-communication-at-scale-with-elixir-at-discord/"
    accessedAt: "2026-07-17"
  - label: "Discord engineering blog: 2.5 million concurrent voice users on WebRTC (2018)"
    url: "https://discord.com/blog/how-discord-handles-two-and-half-million-concurrent-voice-users-using-webrtc"
    accessedAt: "2026-07-17"
  - label: "Business of Apps: Discord statistics (200M+ MAU estimates, continuously updated)"
    url: "https://www.businessofapps.com/data/discord-statistics/"
    accessedAt: "2026-07-17"
  - label: "Wikipedia: Discord (aggregates MAU, IPO filing reports, and Nitro pricing)"
    url: "https://en.wikipedia.org/wiki/Discord"
    accessedAt: "2026-09-28"
  - label: "BleepingComputer: Discord to let search engines index public server messages (2026-10-28)"
    url: "https://www.bleepingcomputer.com/news/security/discord-to-let-search-engines-index-public-server-messages/"
    accessedAt: "2026-12-21"
  - label: "Discord blog: Getting Global Age Assurance Right: What We Got Wrong and What's Changing (2026-02-24)"
    url: "https://discord.com/blog/getting-global-age-assurance-right-what-we-got-wrong-and-whats-changing"
    accessedAt: "2026-12-22"
  - label: "The Next Web: Discord rolls out global age checks that sort most users automatically (2026-09-27)"
    url: "https://thenextweb.com/news/discord-global-age-checks-teen-default"
    accessedAt: "2026-12-22"
  - label: "shattered.io: Discord Age Verification (summary of the October 2025 vendor breach and the December 2026 terms, 2026-12-18)"
    url: "https://shattered.io/discord-age-verification-ico-13-of-14-providers-dec-15-privacy-policy-dec-18/"
    accessedAt: "2026-12-22"
  - label: "Discord: Nitro"
    url: "https://discord.com/nitro"
    accessedAt: "2026-12-22"
  - label: "Discord Support: File Attachments FAQ (updated 2026-12-21)"
    url: "https://support.discord.com/hc/en-us/articles/25444343291031"
    accessedAt: "2026-12-23"
  - label: "Discord blog: Every voice and video call on Discord is now end-to-end encrypted (2026-05-18)"
    url: "https://discord.com/blog/every-voice-and-video-call-on-discord-is-now-end-to-end-encrypted"
    accessedAt: "2026-12-23"
  - label: "FOX 7 Austin: Texas forces Discord to implement UK-style age verification and safety rules (2026-07-27)"
    url: "https://www.fox7austin.com/news/texas-forces-discord-implement-uk-style-age-verification-safety-rules"
    accessedAt: "2026-12-22"
  - label: "Courthouse News Service: Florida AG sues Discord over child safety concerns (2026-10-15)"
    url: "https://www.courthousenews.com/florida-ag-sues-discord-over-child-safety-concerns/"
    accessedAt: "2026-12-22"
  - label: "LegalHelp: State attorney general suits against Discord (accessed 2026-12-22)"
    url: "https://legalhelp.us/discord-lawsuit-state-ag-suits-texas-order-and-mdl/"
    accessedAt: "2026-12-22"
  - label: "PPC Land: Discord's December 15 policy names ad IDs it collects on sponsored content (2026)"
    url: "https://ppc.land/discords-december-15-policy-names-ad-ids-it-collects-on-sponsored-content/"
    accessedAt: "2026-12-22"
  - label: "Pryv: Does Discord Use Your Data for AI?"
    url: "https://www.pryv.ai/guides/does-discord-use-your-data-for-ai"
    accessedAt: "2026-12-22"
  - label: "Digital Citizen: Double Counter Discord bot breach (October 2026)"
    url: "https://www.digitalcitizen.life/double-counter-discord-bot-breach-275000-emails/"
    accessedAt: "2026-12-23"
  - label: "Discord: update on a security incident involving third-party customer service (2025-10-03, updated 10-09)"
    url: "https://discord.com/press-releases/update-on-security-incident-involving-third-party-customer-service"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: Discord's chairman to become Twitch's CEO (2026-12-04, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/12/04/28989.html"
    accessedAt: "2026-12-23"
  - label: "Discord Support: cancelling Nitro"
    url: "https://support.discord.com/hc/articles/19580873036695"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Messages and other data"
      use: unstated
  note: "The policy says data may be used for machine learning such as age estimation, but says nothing about large language models. Use for improvement can be turned off with \"Use Data to Improve Discord.\""
  sourceUrls:
    - "https://ppc.land/discords-december-15-policy-names-ad-ids-it-collects-on-sponsored-content/"
    - "https://www.pryv.ai/guides/does-discord-use-your-data-for-ai"
incidents:
  - date: "2025-10-03"
    kind: "leaked"
    via: "5CA, a customer support contractor"
    summary: "Names, email addresses and messages of people who had contacted support leaked. ID photos sent for age checks, from about 70,000 people, may also have been seen. Passwords and full card numbers were not included."
    advice: "Discord says it only contacts people from noreply@discord.com and never calls."
    sourceUrls:
      - "https://discord.com/press-releases/update-on-security-incident-involving-third-party-customer-service"
  - date: "2026-10-04"
    kind: "leaked"
    via: "Double Counter, another company's bot"
    summary: "The company behind a bot that spots troublemakers was broken into. Discord IDs and usernames of about 28 million people, about 27 million IP addresses with rough locations and about a million email addresses were copied. Discord's own systems were not breached."
    advice: "Review the bots in your servers and the permissions they hold."
    sourceUrls:
      - "https://www.digitalcitizen.life/double-counter-discord-bot-breach-275000-emails/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Nitro Basic", monthly: 2.99 }
    - { name: "Nitro", monthly: 9.99 }
  note: "These are the prices shown for the United States. Other countries see their own at checkout."
  sourceUrls:
    - "https://discord.com/nitro"
cancellation:
  plan: "Nitro"
  ends: period-end
  refund: conditional
  note: "The perks last to the end of the billing period, and until then you can undo the cancellation. You have to cancel on the same kind of device you bought it on; if you bought it on an iPhone, cancel with Apple. Refunds are only for purchases that meet the refund policy."
  sourceUrls:
    - "https://support.discord.com/hc/articles/19580873036695"
---

Born in 2015 as lightweight voice chat for gaming sessions, Discord somehow became the default "standing hangout" for everything — study groups, OSS projects, fandoms, AI communities. Under the hood it is not a playground for fashionable tech. It is a showcase of pragmatism: don't replace it until it hurts; when it hurts, replace it without hesitation.

## What the service is

Discord is text, voice, and video communication organized into servers (communities). Gaming was the starting point, but today it serves as general-purpose standing community infrastructure.

:::fact
According to the official Nitro page (checked December 22, 2026, US display), Nitro Basic costs $2.99 a month and Nitro $9.99. Without paying, a file can be up to 20 MB: the limit, cut from 25 MB to 10 MB in September 2024, was raised in August 2026. Basic includes custom emoji usable on any server and uploads of up to 50 MB. Nitro adds uploads of up to 1 GB, HD video streaming and the Starter Edition of Xbox Game Pass, among other things.
:::

:::fact
Per the official engineering blog, stored messages reached the trillions by early 2022, and as of an August 2022 post the database fleet was handling roughly 2 million requests per second. Industry statistics put MAU above 200 million (Business of Apps estimates; the Wikipedia aggregate also gives 200 million as of 2025). Revenue rests on the two-tier Nitro and Nitro Basic subscriptions, server boosts, and more recently sponsor-driven programs like Quests — for years Discord did not adopt an ad model that sells user data.
:::

:::pull
Discord's technology choices have a consistent literary style — "use Elixir until you need Rust, and Cassandra until you need ScyllaDB."
:::

::scorecard

## UX analysis

Discord's UX stays faithful to its metaphor: a standing place.

- **Server = building, channel = room.** Unlike social feeds where conversation washes away in a stream, Discord's conversations belong to places. The spatial metaphor gives communities the feeling of somewhere to come back to.
- **Voice channels mean "enter the room and you're together."** You don't place a call; you walk in. This design between asynchronous and synchronous is why a gaming tool extended naturally to hangouts, cowork calls, and events.
- **Not even the operator can hear a call.** According to the official blog (2026-05-18), since March 2026 all voice and video calls except stage channels have been end-to-end encrypted by default. They use DAVE, an openly published protocol, and it is the same on computers, phones, browsers, game consoles and bots. Text conversations are not covered, and because many features are built on being able to read text, Discord says it has no current plans to extend it to them.
- **The bot API created a culture.** Role assignment, music, moderation, minigames — the bot ecosystem lets server owners extend their own spaces, effectively outsourcing feature development to the community.
- **The weakness is newcomer cognitive load.** Every server has its own structure, rules, and culture, and the notification model is intricate. "Home once you settle in, a maze until you do" — that structural unfriendliness keeps capping growth.

:::fact
According to BleepingComputer (October 28, 2026), Discord announced that its Discoverable Servers, public communities with at least 1,000 members (about 63,000 servers), will get a public Server Web Page readable on the web without an account or invite, and that their conversations will be indexed by search engines. Automatic summaries of conversations from November 16 onward appear on the pages first; eligible messages themselves start appearing and being indexed gradually from mid-December. Private servers and DMs are excluded. Admins can exclude channels and users can exclude their future messages, and users under 18 are excluded automatically. In the EU, the UK, Canada, Brazil, Australia and South Korea, sharing is off by default (opt-in). New terms of service and a privacy policy covering this took effect on December 15.
:::

:::fact
Age checks also reached every user in 2026. In February, Discord announced that it would launch "teen-by-default" worldwide in March, putting everyone on settings for teens until their age is confirmed, then moved it to the second half of the year after a backlash. In an official blog post (2026-02-24), co-founder and CTO Stanislav Vishnevskiy acknowledged that many people came away believing everyone would have to submit a face scan or ID because the company had not explained it well enough. The global rollout began on September 22.

According to The Next Web (2026-09-27), signals such as account age, servers joined and activity sort more than 90% of users into adult, teen or unconfirmed without their submitting anything, and Discord says it does not read message content. The rest choose from a credit card check, age information from app stores, a video selfie processed on the device, an ID scan and other methods. Until confirmed as adults, users cannot enter age-restricted channels, and sensitive images are blurred.
:::

:::fact
State attorneys general have also kept suing over child safety: New Jersey first, in April 2025, then Nevada, Indiana and Texas in May 2026, and Florida on October 15. They claim, among other things, that Discord's description of its safety does not match reality and that its age checks are insufficient; no court has made findings on those claims. In Texas, Discord agreed in July to a temporary injunction under which it extends the age assurance and default safety settings it uses in the UK to users in that state within 90 days. According to FOX 7 Austin, Discord admits neither the allegations nor liability, and a trial on the merits is set for 2027. On the Florida suit, a Discord spokesperson told Courthouse News Service that its characterization "does not reflect the platform we have built," noting that Discord has no algorithmic feeds, infinite scroll or public likes.
:::

:::guess
Discord's own past is a reason for its caution with IDs. In October 2025, a company handling its customer support was breached, exposing among other things copies of IDs submitted for age checks. Discord named the company as 5CA and said about 70,000 people may have had photos of their IDs exposed. It has since stopped manual reviews of ID documents. Part of Discord's ease was that a room worked without the operator needing to know who was in it, or in what capacity. The changes of 2026, making conversations on public servers searchable while estimating everyone's age, appear to be moving a closed hangout step by step toward a place that can be seen from outside and that asks about the people inside.
:::
:::fact
The terms and privacy policy were renewed on December 15, 2026. According to PPC Land, they now say Discord may use data to develop machine learning models, including ones that estimate age group and rank notifications, but the words "AI" and "generative" never appear, and nothing is said about training large language models. The collection of advertising IDs when you engage with sponsored content was added too. According to Pryv, use for improving features can be turned off with "Use Data to Improve Discord" under Data & Privacy in the user settings, though use for safety cannot.
:::

## Tech stack

::techstack

:::fact
The realtime platform is Elixir, documented in the official Elixir case study. Message storage is detailed in the official blog (March 2023): running 177 Cassandra nodes hit its limits, prompting a migration to 72 ScyllaDB nodes. P99 latency for fetching historical messages improved from 40–125ms to 15ms, and inserts from 5–70ms to 5ms. The migration tool was rewritten in Rust, processed 3.2 million records per second, and moved trillions of messages in nine days. Rust data services sit between the API and the databases, coalescing requests to hot partitions. Most hardware runs in Google Cloud, where a "super-disk" combining Local SSDs and Persistent Disks stopped disk operations from queueing up even at peak load, per the official blog. Voice and video are WebRTC-based.
:::

:::fact
Bots are run by outside companies, so how well they are protected varies by company. On October 4, 2026, Tellter, the French company behind Double Counter, a bot that spots raiders and alternate accounts, was breached. According to Digital Citizen, the company's own report says the attacker copied about 28 million Discord IDs and usernames, about 27 million records of IP addresses and rough locations, and about 1 million email addresses. The attacker also took over the bot's access and posted invitations to their own server in about 50 large communities.

Discord said its own systems were not breached and blocked new installs of the bot while it investigated. No passwords or card numbers were involved, according to Tellter.
:::

:::guess
The through-line in these changes is an operating philosophy: languages and databases are tools, replaced only when the pain is measured. The Elixir/Rust division of labor — BEAM for managing concurrent connections, Rust for CPU-bound hot paths — will keep being cited as the textbook use of each. Cloudflare appears in our observations as the CDN, likely for static assets, while the realtime path presumably runs through Discord's own gateway fleet.
:::

Correction (September 28, 2026). The first version of this article said the super-disk design "roughly halved I/O wait," which was wrong. What the official blog (August 2022) says is that at peak load the databases no longer queued up disk operations, query latency did not degrade, and there were fewer outstanding disk reads than on Persistent Disks; the "roughly halved" figure does not appear in the post.

## Business model

Discord's revenue design is best read as a deliberate deviation from the social-media default of advertising.

:::fact
The pillars are the Nitro (premium) and Nitro Basic subscriptions, selling comforts like higher upload limits and custom emoji. Communities can pay for their spaces through server boosts, and sponsor-driven revenue such as game-linked Quests has been introduced in recent years. According to the Wikipedia aggregate, Discord was reported to have filed confidentially for an IPO in January 2026, with Goldman Sachs and JPMorgan as underwriters (press reports). As far as we could find, as of December 21, 2026 there were no reports of a listing or of a public registration statement (S-1).
:::

:::fact
In December 2026 it was announced that Stephen Gillett, who has chaired Discord's board for six years, will become chief executive of [Twitch](/en/articles/twitch) in January 2027. He leaves the Discord post at the start of the year (GameBusiness.jp). The article we read does not name his successor at Discord.
:::

:::guess
Estimates attribute the majority of revenue to Nitro, and the history of refusing ads converted privacy and communal comfort into brand equity. Yet monetization per user remains modest against 200 million MAU, and the reported IPO preparations amount to a public exam on a hard problem: raising revenue per user without breaking the room's atmosphere. Quests — rewards rather than ads — reads as the search for that compromise.
:::

On the way from gamer chat to nation-scale infrastructure, Discord never once rewrote everything. It replaces only what hurts, based on measurements, with tools that are reliably stronger — behind the trillions of messages lies this plain, tough engineering prose.
