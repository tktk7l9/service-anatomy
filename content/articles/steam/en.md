---
service: "Steam"
title: "A store that received 11,127 items in a month: an anatomy of Steam, its 30% cut, its refunds and its 2027 trial"
description: "Steam, run by Valve, is the largest store for PC games, with more than 43.5 million people connected at once in October 2026. From public information, we look at refunds within 14 days and two hours, the 30%, 25% and 20% shares, keys that carry no fee, the February 2027 event cancelled because reviews fell behind, Proton as a way out of Windows, the $1,049 Steam Machine, and lawsuits in the US, the UK and New York (as of December 23, 2026)."
lead: "In November 2026, 11,127 items were added to Steam in a single month. More than 80% of them never had ten people playing at once. A place where anyone can open a stall for $100 has become one where releasing is easy and being found is hard. Reviews have fallen so far behind that the store is skipping one of its regular events. And in May 2027, a dispute over its 30% share is due to go before a jury."
category: game
tags: [game-store, pc-gaming, marketplace, platform-fee, hardware, linux]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "The number and price of the next Steam Machine batch are written as \"more information in January 2027\"; update once announced"
  - date: "2027-02-28"
    claim: "The cancelled February 2027 Steam Next Fest and the review delays; update once the next event is announced"
  - date: "2027-05-17"
    claim: "The US developers' trial is written as due to start on May 17, 2027; update once it starts, moves or settles"
serviceUrl: "https://store.steampowered.com/"
vendor: "Valve Corporation"
origin: "US"
heroTheme: "steam"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "Game delivery"
    name: "SteamPipe"
    confidence: confirmed
    evidence: "The official documentation says files are split into chunks of roughly 1 MB, compressed and encrypted, and that updates send only the changed chunks over plain HTTP"
    evidenceUrl: "https://partner.steamgames.com/doc/sdk/uploading"
  - layer: "Running Windows games on Linux"
    name: "Proton (based on Wine)"
    confidence: confirmed
    evidence: "Valve's public repository describes it as a tool that uses Wine to run Windows-only games on Linux"
    evidenceUrl: "https://github.com/ValveSoftware/Proton"
  - layer: "Client interface"
    name: "Chromium Embedded Framework"
    confidence: likely
    evidence: "Valve's developer wiki says the client uses the Chromium Embedded Framework to show the store and other pages, and that it replaced the older in-house VGUI in June 2023"
    evidenceUrl: "https://developer.valvesoftware.com/wiki/Steam"
  - layer: "Operating system of its hardware"
    name: "SteamOS (based on Arch Linux)"
    confidence: likely
    evidence: "Wikipedia says SteamOS 3, which runs on the Steam Deck, is based on Arch Linux"
    evidenceUrl: "https://en.wikipedia.org/wiki/Steam_(service)"
  - layer: "Running PC games on Arm chips"
    name: "FEX"
    confidence: likely
    evidence: "GameDev.net reported that FEX, which translates x86 programs for Arm, is being added to SteamOS for the Steam Frame headset"
    evidenceUrl: "https://gamedev.net/news/5785-not-just-proton-getting-to-know-valves-new-steamos-compatibility-layers/"
sources:
  - label: "Wikipedia: Steam (history, policy changes and malware cases)"
    url: "https://en.wikipedia.org/wiki/Steam_(service)"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: 11,127 releases in November 2026, over 80% below 10 concurrent players (2026-12-04, in Japanese)"
    url: "https://automaton-media.com/articles/newsjp/20261204-482680/"
    accessedAt: "2026-12-23"
  - label: "Shacknews: February 2027 Steam Next Fest cancelled (2026-11-30)"
    url: "https://shacknews.com/article/151510/steam-next-fest-feb-2027-canceled"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: over 20,000 new games in 2025, about 3% \"successful\" (2026-01-29, in Japanese)"
    url: "https://automaton-media.com/articles/newsjp/20260129-414258/"
    accessedAt: "2026-12-23"
  - label: "OC3D: Steam exceeds 43.5 million concurrent users (2026-10-12)"
    url: "https://overclock3d.net/news/software/steam-hits-new-record-exceeds-43-5-million-concurrent-users/"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: estimated $11.1 billion in sales in the first half of 2026 (2026-07-11, in Japanese)"
    url: "https://automaton-media.com/articles/newsjp/20260711-454509/"
    accessedAt: "2026-12-23"
  - label: "80 Level: Valve earned over $4 billion on Steam in 2025, analysts say (2025-11-24)"
    url: "https://80.lv/articles/valve-earned-over-usd4-billion-on-steam-alone-in-2025-analysts-say"
    accessedAt: "2026-12-23"
  - label: "Wccftech: Valve updates revenue share tiers (2018)"
    url: "https://wccftech.com/valve-updates-revenue-share-tiers/"
    accessedAt: "2026-12-23"
  - label: "Steamworks: Steam Direct (fee and steps to release)"
    url: "https://partner.steamgames.com/steamdirect"
    accessedAt: "2026-12-23"
  - label: "Steamworks documentation: Steam Keys"
    url: "https://partner.steamgames.com/doc/features/keys"
    accessedAt: "2026-12-23"
  - label: "Steamworks documentation: Uploading to Steam (SteamPipe)"
    url: "https://partner.steamgames.com/doc/sdk/uploading"
    accessedAt: "2026-12-23"
  - label: "Steam: Steam Refunds"
    url: "https://store.steampowered.com/steam_refunds"
    accessedAt: "2026-12-23"
  - label: "Engadget: Steam now tells gamers up front that they're buying a license (2024-10-11)"
    url: "https://www.engadget.com/gaming/steam-now-tells-gamers-up-front-that-theyre-buying-a-license-not-a-game-085106522.html"
    accessedAt: "2026-12-23"
  - label: "GitHub: ValveSoftware/Proton"
    url: "https://github.com/ValveSoftware/Proton"
    accessedAt: "2026-12-23"
  - label: "Valve Developer Community: Steam"
    url: "https://developer.valvesoftware.com/wiki/Steam"
    accessedAt: "2026-12-23"
  - label: "GameDev.net: Valve's new SteamOS compatibility layers (FEX)"
    url: "https://gamedev.net/news/5785-not-just-proton-getting-to-know-valves-new-steamos-compatibility-layers/"
    accessedAt: "2026-12-23"
  - label: "GamingOnLinux: Linux at 4.18% in the November 2026 Steam survey"
    url: "https://gamingonlinux.com/2026/12/linux-steamos-jump-back-above-4-percent-on-the-steam-survey-for-november-2026"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Steam Machine released, prices in Japan (2026-06-23, in Japanese)"
    url: "https://gigazine.net/news/20260623-steam-machine-released/"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: Valve will not sell the Steam Machine at a loss (2026-06-23, in Japanese)"
    url: "https://automaton-media.com/articles/newsjp/20260623-451153/"
    accessedAt: "2026-12-23"
  - label: "Tom's Hardware: how much the Steam Deck price rose (2026-06-24)"
    url: "https://www.tomshardware.com/video-games/console-gaming/valve-steam-machine-price-hike-similar-to-steam-decks-45-percent-increase-company-confirms-was-probably-priced-competitively-against-the-ps5-pro-before-the-rampocalypse"
    accessedAt: "2026-12-23"
  - label: "TechPowerUp: price of the next batch unknown (2026-11-19)"
    url: "https://www.techpowerup.com/355040/valve-ditches-steam-machine-reservations-but-warns-of-price-hikes-and-shortages"
    accessedAt: "2026-12-23"
  - label: "VR.org: ordering status of the Steam Machine and Steam Frame (2026-11-20)"
    url: "https://vr.org/articles/steam-machine-512gb-on-sale-2tb-waitlist-closed-memory-costs-steam-frame-2026"
    accessedAt: "2026-12-23"
  - label: "GamingOnLinux: antitrust lawsuit heads to trial on May 17, 2027"
    url: "https://www.gamingonlinux.com/2026/12/valves-steam-antitrust-lawsuit-heads-to-trial-on-may-17-2027/"
    accessedAt: "2026-12-23"
  - label: "GamingOnLinux: UK lawsuit against Valve given the go-ahead (2026-01-27)"
    url: "https://www.gamingonlinux.com/2026/01/uk-lawsuit-against-valve-given-the-go-ahead-steam-owner-facing-up-to-656-million-in-damages/"
    accessedAt: "2026-12-23"
  - label: "New York Attorney General: lawsuit against Valve (2026-02-25)"
    url: "https://ag.ny.gov/press-release/2026/attorney-general-james-sues-game-developer-promoting-illegal-gambling-through"
    accessedAt: "2026-12-23"
  - label: "gHacks: Valve files motion to dismiss (2026-05-21)"
    url: "https://www.ghacks.net/2026/05/21/valve-files-motion-to-dismiss-new-york-counter-strike-loot-box-lawsuit-compares-item-cases-to-baseball-cards/"
    accessedAt: "2026-12-23"
  - label: "Game*Spark: Valve's answer on the removal of adult games (2025-07-19, in Japanese)"
    url: "https://www.gamespark.jp/article/2025/07/19/155183.html"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Steam updates its AI disclosure guidelines (2026-01-20, in Japanese)"
    url: "https://gigazine.net/news/20260120-steam-updates-ai-disclosure-guidelines/"
    accessedAt: "2026-12-23"
  - label: "PC Guide: Epic Games Store revenue share (2025-05-02)"
    url: "https://www.pcguide.com/news/epic-games-just-announced-another-incentive-to-try-and-take-on-steams-massive-market-share/"
    accessedAt: "2026-12-23"
  - label: "Nacionale: outage of December 18, 2026"
    url: "https://www.nacionale.com/en/articles/is-steam-down-right-now-friday-outage-december-18-winter-sale-login-errors"
    accessedAt: "2026-12-23"
---

Steam is where people buy, download and play PC games. Everything you buy sits in one library, and you can play it on another computer by logging in to the same account. Games that support it pick up where you left off. Signing up and the app are free. You pay only for games.

This article uses public information to look at the rules the world's largest PC game store runs on, what is being argued over its 30% cut, and what happened in 2026, when there were so many games that the store itself could not keep up.

## Service overview

Steam is more than a shop. One app also holds friends and multiplayer, reviews, forums, player-made modifications and streaming to a TV in another room. Developers get a place to sell together with the components needed to use all of this.

:::fact
According to Wikipedia, Steam officially launched on September 12, 2003. Valve first built it to update its own games. It then opened to other companies, and the catalogue grew from seven games in 2004 to more than 50,000 in February 2021.
:::

:::fact
The number of people connected at the same time passed 43.5 million in October 2026, a record. But only about 14.3 million of them were actually playing a game (OC3D). The other two thirds simply had the app running.
:::

:::pull
43.5 million people connected, and one in three playing. For many, Steam is a place that stays open even when they are not playing.
:::

::scorecard

## UX analysis

- **Refunds make it easy to try things.** You can ask for your money back for any reason within 14 days if you have played for less than two hours. With less to lose, it is easier to buy a game by someone you have never heard of.
- **You can read what players think on the spot.** Only people who own a game can review it. Reviews show how long the writer has played, so you can tell someone who quit after ten minutes from someone who stayed for 100 hours. Since August 2025, review scores can be viewed separately by language.
- **There is always a reason to wait.** Put a game on your wishlist and you are told when it gets cheaper. With big sales every season, people learn not to hurry. The growing gap between games bought and games played is a by-product.
- **There is too much to search through.** In November 2026 alone, 11,127 items were added, including demos and add-ons. That is about 370 a day. Nobody can browse the list of new releases any more, so players depend on recommendations, friends and streamers.
- **When it stops, games you own are affected too.** On December 18, 2026, the day after the winter sale began, Steam was unreachable for roughly 30 minutes to an hour. Valve has not explained why. If you know you will be without a connection, check beforehand that your games start in offline mode.

## Refund rules worth knowing before you buy

| What you bought | When you can ask for a refund |
| --- | --- |
| Games and software | Within 14 days, with less than 2 hours played |
| Pre-orders | Any time before release. After release, within 14 days and less than 2 hours |
| Early access games | Time played before the full release counts toward the 2 hours |
| Add-ons (DLC) | Within 14 days, with less than 2 hours played in the base game since buying it. Some cannot be refunded |
| Items inside Valve's games | Within 48 hours, if not used or transferred |
| Items inside other companies' games | Only if the developer allows it |

:::fact
If you paid full price just before a sale, you may get a refund and buy the game again at the sale price. Valve states that it does not consider this abuse. It may stop offering refunds to people who appear to abuse the system (Steam's refund policy).
:::

One more thing is worth knowing. What you buy is not the game itself but permission to use it.

:::fact
Since October 2024 the checkout has carried a notice that buying a digital product "grants a license for the product on Steam". It appears to respond to a California law that requires stores to say so when customers are only buying a license (Engadget).
:::

## Tech stack

::techstack

Games are large. Some exceed 100 GB, and they have to reach tens of millions of people again and again as they are updated. The core of Steam's technology is out of sight.

:::fact
According to the official documentation, game files are split into chunks of roughly 1 MB, compressed and encrypted. For an update, Steam compares them with the previous version and sends only the chunks that changed. Because it uses plain HTTP, ordinary caches along the way work as they are, and a nearby copy arrives faster.
:::

:::guess
How small an update turns out to be also depends on how the developer packs its files. Simply reordering the contents of a large file makes most chunks look changed. When a minor fix comes with a huge download, this is probably often the reason.
:::

The other pillar is technology for not depending on Windows.

:::fact
Proton is a tool, published by Valve, that runs Windows-only games on Linux without the developer remaking them. In Steam's survey for November 2026, 4.18% of users were on Linux and 93.57% on Windows (GamingOnLinux). The Steam Frame headset, which people could order from September 2026, uses an Arm chip, so Valve also added FEX, which translates PC programs on the fly.
:::

:::guess
Years of investment for 4% of users is probably not only for the sake of those users. Steam's store stands on Windows, which belongs to Microsoft, and Microsoft has a game store of its own. When the owner of the ground is also a rival, having other ground ready is insurance.
:::

## Business model

Most of the revenue appears to be the share Valve takes when a game is sold. Valve is a private company, so there are no official accounts.

:::fact
The share changes in three steps with each game's sales: 30% up to $10 million, 25% on the part above that, and 20% on the part above $50 million. Sales since October 1, 2018 count, including add-ons and in-game purchases (Wccftech).

Listing a game costs $100 per product, which can be recovered once it reaches $1,000 in revenue (Steamworks).
:::

:::fact
The research firm Alinea Analytics estimates Steam's sales in January to June 2026 at $11.1 billion, a record for a half-year. It puts Valve's own take in 2025 at more than $4 billion, including its own games. The company is said to have about 350 employees. These are all outside estimates, not figures from Valve.
:::

Less well known is how Steam Keys work. A developer can have redemption codes for Steam issued free of charge and sell them on its own site or in other stores. Valve takes no share of those sales.

:::fact
There are conditions. The official documentation asks developers not to give Steam customers a worse deal than people who buy keys. A game may receive up to 5,000 keys at launch, and requests for more are reviewed case by case.
:::

:::guess
Delivering games without taking a cut is probably not generosity. Wherever people buy, they end up playing on Steam, where their friends, their library and the reviews already are. But this condition, not to sell more cheaply elsewhere, is exactly what is now being argued in court.
:::

Its rival, the Epic Games Store, has gone much lower: no fee on the first $1 million a year per product, and 12% after that. That Steam keeps breaking records anyway suggests that, for developers, being where the buyers are outweighs a lower fee.

## 2026, the year of too many games

Tools for making games became easier to use, AI was added, and the number of releases jumped.

| Period | Items added | What is counted |
| --- | --- | --- |
| 2025 | 20,282 | Games only |
| 2025 | about 47,000 | Including demos and add-ons |
| 2026, up to early December | about 74,000 | Same |
| November 2026 alone | 11,127 | Same |

:::fact
Of the 11,127 items in November 2026, 1,925, or about 17%, ever had 10 or more people playing at once (Alinea Analytics, reported by AUTOMATON). In a separate count of 2025's games alone, calling a game successful when it reaches 1,000 reviews, 608 made it, or 2.99%.
:::

The store could not keep up either.

:::fact
By November 30, 2026, Valve had announced that it was cancelling the February 2027 edition of Steam Next Fest, an event for demos of upcoming games. It said the surge in submissions had caused significant delays in its reviews, which get worse before each event. Signing up new developers is also taking longer than usual (Shacknews).
:::

:::fact
Games that use generative AI are asked to say so on their store page. The form was rewritten in January 2026: tools that help with development are out of scope, while images, audio and other things players see or hear are in. Disclosure is left to developers, and critics say there is little checking (GIGAZINE).
:::

:::guess
Letting anyone in for $100 has been Steam's strength. A game made by two people, such as [Meccha Chameleon](/en/articles/meccha-chameleon), can sell around the world because the entrance is that wide. The question is how to keep games findable without narrowing it, and the way Valve rebuilds the cancelled event should show its answer.
:::

## Now selling hardware too

:::fact
On June 23, 2026, the Steam Machine, a console-like box for the living room, went on sale at $1,049 for the 512 GB model and $1,349 for the 2 TB model. In Japan, where the distributor KOMODO sells it, the launch prices were ¥189,980 and ¥249,980. It is a PC running SteamOS, close to a 16 cm cube.

Valve said it would not follow the console practice of selling the box at a loss and earning it back on games. It also said rising memory and storage prices had made its original target price impossible. In May, the handheld Steam Deck had gone up as well, from $549 to $789 for the 512 GB model.
:::

:::fact
On November 19, Valve ended reservations and moved to ordinary sales while stock lasts. It said it does not yet know how many more it can make or at what price, and promised more information in January 2027 (TechPowerUp).
:::

:::guess
If parts keep getting more expensive, the next batch is unlikely to be cheaper, so waiting probably brings no advantage to anyone who wants one. On the other hand, if you already have a working PC there is no hurry. It plays the same games.
:::

## What is being disputed

None of these has been decided.

:::fact
**Developers in the US.** The studio Wolfire Games sued in April 2021, and the case is now a class action for developers and publishers. At issue are the 30% share and conditions that allegedly keep games from being sold more cheaply elsewhere. A jury trial is due to start on May 17, 2027, though the date could change or the parties could settle (GamingOnLinux).
:::

:::fact
**Buyers in the UK.** A claim on behalf of about 14 million people seeks up to £656 million. In January 2026 the tribunal allowed it to proceed as a collective action. Valve had objected, among other things, to the way the damages were calculated.
:::

:::fact
**New York State.** On February 25, 2026, the attorney general sued, alleging that paid boxes with unknown contents in Counter-Strike 2 and other games amount to illegal gambling. In May, Valve asked the court to dismiss the case, arguing that everyone who opens a box receives an item, as with baseball cards.
:::

Payment companies also shape what the store can hold. In July 2025 Valve removed some adult games from sale. It said it had been told they might break the rules of payment processors, card networks or banks, and that losing those payment methods would stop customers from buying any other games.

## Staying safe

:::fact
In February 2025 a game called PirateFi, and in August an update to BlockBlasters, contained programs that steal information or money. BlockBlasters took thousands of dollars before Valve removed the update in September (Wikipedia).
:::

Even a game that passed review can be made harmful by a later update. If a stranger asks you to try a free game with hardly any reviews, the surest answer is not to install it. It is also worth turning on Steam Guard, which confirms logins with a phone app.

## Summary

For players, Steam is still one of the places where a purchase is least likely to be regretted. Remember 14 days and two hours, and you can try games you know nothing about. For developers, releasing a game has become easy and being found has become much harder. In 2027 the trial in May and the rebuilt event may change both the fees and how games are discovered.
