---
service: "Bluesky"
title: "48 Million Signed Up, Half as Many Show Up — Bluesky Is Betting on a Spec You Can Move Out With, Not an App"
description: "Dissecting Bluesky, the decentralized social network: the AT Protocol federation that separates PDS, Relay, and AppView; account portability via DIDs; stackable moderation; Spaces for limited audiences; and a plan to earn from payments rather than ads — from official announcements and press reports."
lead: "Every complaint about social media shares one root: your account and your audience are hostages of the operator. Bluesky implements 'move out with your whole account' as a technical specification. Registrations have grown to about 48 million, but by one estimate half as many people open the app each month as in late 2024. The company is shifting its weight to the protocol anyway."
category: media
tags: [social-media, decentralized, at-protocol, open-source, community]
publishedAt: "2026-07-17"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
serviceUrl: "https://bsky.app/"
vendor: "Bluesky Social, PBC"
origin: "US"
heroTheme: "bluesky"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 2.5 }
techStack:
  - layer: "Protocol"
    name: "AT Protocol (OSS)"
    confidence: confirmed
    evidence: "The official AT Protocol overview describes atproto as a decentralized protocol for large-scale social web applications, with Bluesky's basic social behaviors provided by the app.bsky.* lexicons"
    evidenceUrl: "https://atproto.com/guides/overview"
  - layer: "Federation architecture"
    name: "PDS / Relay / AppView (role separation)"
    confidence: confirmed
    evidence: "The official AT Protocol overview names three core services: data hosting (PDS), collecting updates into one firehose (Relay), and network-wide aggregation (App View)"
    evidenceUrl: "https://atproto.com/guides/overview"
  - layer: "Identity"
    name: "DID + signed data repositories"
    confidence: confirmed
    evidence: "The official AT Protocol overview: user data lives in signed data repositories authenticated by DIDs, so an account can migrate to a new PDS without the server's involvement"
    evidenceUrl: "https://atproto.com/guides/overview"
  - layer: "Reference implementation"
    name: "TypeScript (official OSS monorepo)"
    confidence: confirmed
    evidence: "Primary language of the official bluesky-social/atproto repository (checked via GitHub API, 2026-09-28)"
    evidenceUrl: "https://github.com/bluesky-social/atproto"
  - layer: "Self-hosting"
    name: "PDS (official container distribution)"
    confidence: confirmed
    evidence: "The official repository distributes the PDS container image and compose configuration"
    evidenceUrl: "https://github.com/bluesky-social/pds"
  - layer: "Moderation"
    name: "Ozone (swappable labeler)"
    confidence: confirmed
    evidence: "The official blog describes moderation split out as independent labeler services, with Ozone released as OSS"
    evidenceUrl: "https://web.archive.org/web/20260808024029/https://docs.bsky.app/blog/blueskys-moderation-architecture"
sources:
  - label: "Bluesky official docs: Federation Architecture (PDS / Relay / AppView) (Internet Archive)"
    url: "https://web.archive.org/web/20260806102822/https://docs.bsky.app/docs/advanced-guides/federation-architecture"
    accessedAt: "2026-10-03"
  - label: "AT Protocol official: Protocol Overview (DIDs, signed repositories, PDS / Relay / App View)"
    url: "https://atproto.com/guides/overview"
    accessedAt: "2026-10-03"
  - label: "Bluesky official blog: disclosing the $100M Series B (2026-03 — 43M users, ~20B public records)"
    url: "https://bsky.social/about/blog/03-19-2026-series-b"
    accessedAt: "2026-07-17"
  - label: "Bluesky official blog: Bluesky's Moderation Architecture (Internet Archive)"
    url: "https://web.archive.org/web/20260808024029/https://docs.bsky.app/blog/blueskys-moderation-architecture"
    accessedAt: "2026-10-03"
  - label: "TechCrunch: Bluesky announces $100M Series B after CEO transition (2026-03)"
    url: "https://techcrunch.com/2026/03/19/bluesky-announces-100m-series-b-after-ceo-transition/"
    accessedAt: "2026-07-17"
  - label: "Bluesky official blog: Bluesky names Toni Schneider CEO (2026-07-10)"
    url: "https://bsky.social/about/blog/07-10-2026-toni-schneider-ceo"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: active user estimates (Similarweb, 2026-08-11)"
    url: "https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/"
    accessedAt: "2026-12-22"
  - label: "Skyscraper: registered users over time (third-party counter, December 2026)"
    url: "https://getskyscraper.com/blog/how-many-people-use-bluesky-2026-user-growth"
    accessedAt: "2026-12-22"
  - label: "Bluesky official blog: service interruption and DDoS update (2026-04-20)"
    url: "https://bsky.social/about/blog/04-20-2026-bluesky-service-interruption-update3"
    accessedAt: "2026-12-22"
  - label: "Bluesky official blog: the moderation inbox (2026-10-30)"
    url: "https://bsky.social/about/blog/10-30-2026-moderation-inbox"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Attie, an AI app for building custom feeds (2026-03-28)"
    url: "https://techcrunch.com/2026/03/28/bluesky-leans-into-ai-with-attie-an-app-for-building-custom-feeds/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: research features in Attie (2026-07-24)"
    url: "https://techcrunch.com/?p=3146304"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: building games and sites with Attie (2026-10-15)"
    url: "https://techcrunch.com/?p=3178080"
    accessedAt: "2026-12-22"
  - label: "AT Protocol official blog: the ATP working group at the IETF (2026-04-02)"
    url: "https://atproto.com/blog/kicking-off-the-atp-working-group"
    accessedAt: "2026-12-22"
  - label: "Public Ledger of Credentials Organization: formation announcement (2026-09-28)"
    url: "https://blog.plcred.org/3mwlphq42d227"
    accessedAt: "2026-12-22"
  - label: "AT Protocol official blog: Spaces public beta (2026-12-01)"
    url: "https://atproto.com/blog/the-spaces-public-beta-is-now-live"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: plans for payments (2026-10-15)"
    url: "https://techcrunch.com/2026/10/15/bluesky-wants-to-make-it-easier-to-buy-sell-and-fundraise-on-the-network/"
    accessedAt: "2026-12-22"
  - label: "Bluesky official blog: profile links (2026-10-22)"
    url: "https://bsky.social/about/blog/10-22-2026-introducing-profile-links"
    accessedAt: "2026-12-22"
  - label: "Ivris Tech: summary of the CEO interview with The Verge (secondary)"
    url: "https://ivristech.com/bluesky-monetization-2026-affiliate-model/"
    accessedAt: "2026-12-22"
  - label: "Bluesky: 2025 transparency report (2026-01-29)"
    url: "https://bsky.social/about/blog/01-29-2026-transparency-report-2025"
    accessedAt: "2026-12-22"
  - label: "Mississippi Free Press: Bluesky is back for Mississippi adults (2025-12-10)"
    url: "https://www.mississippifreepress.org/bluesky-is-back-for-mississippi-adults-but-larger-social-giants-still-havent-implemented-required-age-checks/"
    accessedAt: "2026-12-22"
  - label: "Bluesky on Bluesky: we do not use your content to train generative AI (2024-11-15)"
    url: "https://bsky.app/profile/bsky.app/post/3layuzbto2c2x"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Bluesky (checked 2026-09-10)"
    url: "https://isittrainingonme.com/app/bluesky/"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "Posts (for generative AI)"
      use: none
  note: "This is a promise made from the official account; the privacy policy does not mention it. It does not bind third parties who collect public posts."
  sourceUrls:
    - "https://bsky.app/profile/bsky.app/post/3layuzbto2c2x"
    - "https://isittrainingonme.com/app/bluesky/"
---

As Twitter turned into X, the world was reminded of an unspoken default: a social network belongs to its operator, and users are tenants. Bluesky is the technical rebuttal. It implements the separation of accounts, data, and follow graphs from the operator, not as an ideal but as protocol specification. In 2026 that specification spread beyond the company while the app itself lost momentum.

## What the service is

At first glance, Bluesky is a microblogging network that looks a lot like vintage Twitter. But the real product is the AT Protocol (atproto) beneath it; the Bluesky app is officially just one application on the protocol.

:::fact
Per the official blog (March 2026), Bluesky raised a $100 million Series B led by Bain Capital Crypto in April 2025 (over $120 million raised in total). The network holds roughly 20 billion public records (posts, likes, and so on); over 1,000 atproto apps are used weekly and SDKs are downloaded 400,000+ times monthly. The operator is a public benefit corporation. Founding CEO Jay Graber moved to the role of Chief Innovation Officer, and Toni Schneider, interim CEO since March 2026, became CEO on July 10. Schneider was the founding CEO of Automattic, the company behind WordPress.com.
:::

User numbers have to be read in two parts: everyone who ever signed up, and the people using it now.

:::fact
Registrations stood at 47,948,492 on December 1, 2026 and passed 48.1 million on December 8, per a third-party counter (Bluesky Stats by Jaz, cited by Skyscraper). Bluesky does not publish daily or monthly active users. Similarweb estimates reported by TechCrunch (August 11, 2026) put the mobile app's monthly users at 10.7 million in Q2 2026, down about 52% from an average of roughly 22.1 million in Q4 2024, with about 3 million daily users in July 2026. In the same estimates Threads had 147 million daily users and X had 123.7 million. The figures cover the mobile app only, not the web version or third-party clients.
:::

April 2026 also brought outages from a large DDoS attack. As of April 20 the official blog said the app had been largely stable since the evening of April 16 and that there was no evidence of unauthorized access to private user data.

:::fact
Bluesky promised early on not to train AI on posts. In a post from its official account on November 15, 2024, it wrote that it does not use people's content to train generative AI and has "no intention of doing so." According to Is It Training on Me? (checked September 10, 2026), the privacy policy says nothing about training. And because the network is open, the promise does not bind third parties who collect public posts from outside.
:::

:::pull
Bluesky's product is not "an X alternative app." It is a specification that makes the operator of a social network replaceable — the app is merely the demonstration.
:::

::scorecard

## UX analysis

Bluesky's experience design commits to being a decentralized network that never makes you think about decentralization.

- **Conservative surface, radical substance.** The UI follows old Twitter's grammar almost exactly, minimizing switching costs. The complexity of federation is deliberately sunk into the protocol layer and hidden from the surface.
- **Feeds you can choose — and build.** Instead of a single For You algorithm, custom feeds can be selected or authored. It is the feature where the ideology shows most: editorial control of the timeline shifts from operator to user.
- **Moderation is stackable too.** By subscribing to labelers, users choose whose judgments about unwanted content to adopt — aiming at a third path between one central standard and lawlessness. On October 30, 2026 a "moderation inbox" entered beta, gathering your reports, actions taken on your account, and appeals inside the app.
- **AI lives in a separate app.** Attie, announced in March 2026, is a standalone app that builds custom feeds from plain-language requests. It added topic research in July and, in October, tools for making and publishing simple games, sites, and polls. It is free, per TechCrunch (July 24).
- **The weaknesses: network effects, and explaining it to normal people.** A social network without your friends is dead on arrival, and the value of DIDs and PDSes stays invisible until you need to migrate. Like insurance, the product proves its worth only after the disaster — structurally hard to market. Estimates of falling usage alongside rising registrations can be read as that weakness showing up in the numbers.

:::fact
Decentralized or not, the official app has to deal with age-check laws in each place. According to its 2025 transparency report (January 29, 2026), Bluesky added age assurance to its app for the first time in 2025, using Kids Web Services, which belongs to Epic Games, and checked 274,163 accounts in the UK, 52,924 in the US and 37,873 in Australia. Users outside those jurisdictions are unaffected. In Mississippi it cut off access when the state's law took effect in August 2025, and since December it has let back in only adults who verify that they are 18 or over. According to the Mississippi Free Press, the company criticizes the law for limiting free speech and placing a disproportionate burden on smaller platforms.
:::

## Tech stack

::techstack

:::fact
Per official documentation, the network splits into three roles: the PDS (personal data server — holds your signed repository of posts), the Relay (crawls the whole network and merges it into a single firehose), and the AppView (assembles feeds and aggregations from the firehose). Users are identified by DIDs, and because data repositories are cryptographically verifiable, an account can move to a new PDS without the old server's cooperation. The reference implementation is open-source TypeScript, an official PDS container is distributed for self-hosting, and moderation is split out as Ozone, an open-source labeler.
:::

:::guess
This is pragmatic decentralization — federate in principle, but run the working system centrally first. The official docs themselves expect Relays to converge on a few large full-network providers plus a long tail of partial ones, given the resource demands; the design reads as "a replaceable center," not pure P2P. The sharpest divergence from ActivityPub (Mastodon and kin) is putting account portability at the spec's center — a visible lesson learned from federations that force users to choose a server on day one.
:::

2026 was also the year the specification started moving out of the company's hands.

:::fact
On standards, the IETF created an Authenticated Transfer Protocol (ATP) working group (official blog, April 2). Its initial scope is the data structure of public repositories, how they are synchronized, the AT URI scheme, and requirements for resolving account identifiers. Labeling and moderation, and non-public data, are out of scope. For the PLC directory, which manages account identifiers, a registered Swiss association called the Public Ledger of Credentials Organization announced its formation on September 28. Bluesky provided the bootstrap funding, and the association plans to take over the directory's assets and operations.
:::

:::fact
The other change is that a specification built around public data gained places only some people can see. The mechanism, called Spaces, reached alpha in August and public beta on December 1. Per the official blog, data still lives in each person's own PDS, and only people granted access can see what is inside. It is enabled across the network, including Bluesky, and more than 1,300 PDS hosts turned it on within 24 hours.
:::

:::guess
Handing standards and identifiers to outside bodies appears meant to back the promise of a replaceable operator with structure rather than goodwill. The weakest point of that promise was that Bluesky itself runs the identifier ledger. Once the handover is done there will be one weak point fewer, but as of this writing it is still a plan.
:::

## Business model

The most unfinished organ in this dissection is monetization, though its direction came into view during 2026.

:::fact
The official blog frames the Series B as funding growth and open social infrastructure, and no advertising or subscription revenue has been disclosed. At TechCrunch Disrupt on October 15, 2026, Schneider and COO Rose Wang said payments would arrive "in the coming months." The feature would let people financially support posts and accounts they like, as a first step toward revenue without ads. Wang rejected the idea that advertising is an inevitable step that ruins the network. No fees, launch date, or payment provider were given. On October 22 profiles gained a links section, where links to support sites such as Patreon and Ko-fi appear as prominent green buttons.
:::

:::guess
In an August interview on a podcast from The Verge, Schneider reportedly leaned toward taking a share of the subscription and shopping revenue that Bluesky generates, putting it as "We make money when everybody else makes money" (per a summary by Ivris Tech). Rather than the paid plan reported earlier as Bluesky+, the company appears to be choosing to be the route money travels through. Fee income, however, scales with how many people are there and how much money moves. If the estimates of falling usage are right, both have to grow while the $100 million lasts. The structural dilemma also remains: the more the protocol succeeds, the more replaceable Bluesky the company becomes. How it resolves that, through the PBC structure and its head start inside its own ecosystem, is the real thing to watch.
:::

What Bluesky is trying to prove is not that social media can be good, but that you can leave when it turns bad. People only settle where an exit is guaranteed. The 2026 numbers pose the question from the other side: what makes people stay in a place they can leave at any time? The specification has begun to spread beyond the company. What it needs next is a reason to open the app every day.
