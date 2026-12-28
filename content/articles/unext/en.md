---
service: "U-NEXT"
title: "An expensive plan, or a plan with a voucher? An anatomy of U-NEXT"
description: "U-NEXT is a Japanese service with unlimited video and magazines plus 1,200 points a month. We look at why joining in the app costs ¥211 more, the sign-up date that bills you two days running, when points expire, and why cancelling stops the video at once."
lead: "U-NEXT had 5.4 million members at the end of August 2026. At ¥2,189 a month it costs more than other video services, and people choose it because 1,200 points come back each month. Here is what you end up paying, and when to join and leave without losing money."
category: media
tags: [streaming, video, subscription, points]
publishedAt: "2026-12-23"
updatedAt: "2026-12-28"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "The 5.4 million members are as of the end of August 2026. When results for September to November 2026 come out (around January), update the count and the sales-per-member calculation"
  - date: "2027-05-31"
    claim: "NBCUniversal films soon after their theatrical release are due \"from spring 2027\". Check whether they have started"
  - date: "2027-12-31"
    claim: "Music is described as aiming for a 2027 start. Check whether it has begun and whether the monthly plan includes it"
serviceUrl: "https://video.unext.jp/"
vendor: "U-NEXT Co., Ltd."
origin: "JP"
heroTheme: "unext"
scores: { product: 4.0, ux: 3.0, tech: 3.5, business: 4.0 }
techStack:
  - layer: "Server"
    name: "Java / Go"
    confidence: confirmed
    evidence: "The company's job posting requires experience in both Java and Go for its core systems"
    evidenceUrl: "https://hrmos.co/pages/unext/jobs/9159306"
  - layer: "Between services"
    name: "GraphQL / gRPC / Kubernetes"
    confidence: likely
    evidence: "The same posting lists them as welcome experience"
    evidenceUrl: "https://hrmos.co/pages/unext/jobs/9159306"
  - layer: "Website"
    name: "Next.js / TypeScript / GraphQL (Apollo)"
    confidence: likely
    evidence: "Listed by the third-party site Japan Dev, not verified by the company"
    evidenceUrl: "https://japan-dev.com/companies/unext"
  - layer: "Mobile apps"
    name: "Swift / Kotlin"
    confidence: likely
    evidence: "The same list gives Swift for iOS, and Kotlin and Java for Android"
    evidenceUrl: "https://japan-dev.com/companies/unext"
  - layer: "Data stores and messaging"
    name: "Cassandra / TiDB / Apache Kafka"
    confidence: likely
    evidence: "The same list names them for the content database and data work"
    evidenceUrl: "https://japan-dev.com/companies/unext"
  - layer: "Hosting"
    name: "OpenStack / Google Cloud"
    confidence: speculative
    evidence: "The same list mentions both a private cloud with OpenStack and Google Cloud. How the load is split today is not known"
    evidenceUrl: "https://japan-dev.com/companies/unext"
sources:
  - label: "U-NEXT Help: prices of the monthly plans (in Japanese)"
    url: "https://help.unext.jp/guide/detail/types-of-service-plan"
    accessedAt: "2026-12-23"
  - label: "U-NEXT: number of videos and titles (2026-01-06, in Japanese)"
    url: "https://www.unext.co.jp/ja/press-room/svod-no1-lineup-2026-01-06"
    accessedAt: "2026-12-23"
  - label: "Money Upload: pro-rating, billing dates and point expiry, based on the official help (in Japanese)"
    url: "https://www.suyamatakuji.com/unext-itsu-keiyaku"
    accessedAt: "2026-12-23"
  - label: "Money Upload: rules for family accounts and simultaneous viewing (in Japanese)"
    url: "https://www.suyamatakuji.com/unext-kazoku"
    accessedAt: "2026-12-23"
  - label: "UseDoor: what stops when you cancel, and what happens to remaining points (in Japanese)"
    url: "https://usedoor.jp/howto/web/web-service/u-next-kaiyaku/"
    accessedAt: "2026-12-23"
  - label: "K-tai Watch: the partnership with NBCUniversal (2026-08-31, in Japanese)"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2136981.html"
    accessedAt: "2026-12-23"
  - label: "gamebiz: U-NEXT HOLDINGS results for the year to August 2026 (in Japanese)"
    url: "https://gamebiz.jp/news/434036"
    accessedAt: "2026-12-23"
  - label: "Branc: the subscription video market in 2025, from GEM Partners (2026-02-26, in Japanese)"
    url: "https://branc.jp/article/2026/02/26/2453.html"
    accessedAt: "2026-12-23"
  - label: "ITmedia Business Online: a different path from Netflix (2026-06-25, page 1, in Japanese)"
    url: "https://www.itmedia.co.jp/business/articles/2606/25/news010.html"
    accessedAt: "2026-12-23"
  - label: "ITmedia Business Online: plans for music (same article, page 4, in Japanese)"
    url: "https://www.itmedia.co.jp/business/articles/2606/25/news010_4.html"
    accessedAt: "2026-12-23"
  - label: "Nikkei: Tsutsumi on starting music in the year to August 2026 (2025, in Japanese)"
    url: "https://www.nikkei.com/article/DGXZQOUC216360R21C25A0000000/"
    accessedAt: "2026-12-23"
  - label: "U-NEXT Help: the end of the HBO Max brand (2026-09-02, in Japanese)"
    url: "https://help.unext.jp/info-video/detail/info060c"
    accessedAt: "2026-12-23"
  - label: "Branc: HBO Max moves to Hulu and Prime Video from October 1 (2026-09-07, in Japanese)"
    url: "https://branc.jp/article/2026/09/07/3077.html"
    accessedAt: "2026-12-23"
  - label: "BANGER!!!: price of the soccer pack (as of 2026-10-25, in Japanese)"
    url: "https://www.banger.jp/news/190066/"
    accessedAt: "2026-12-23"
  - label: "Showcase Plus: paying for the soccer pack with points, and no pro-rating (in Japanese)"
    url: "https://www.showcase-tv.com/entertainment/unext-soccer-pack/"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: U-Next (history)"
    url: "https://en.wikipedia.org/wiki/U-Next"
    accessedAt: "2026-12-23"
  - label: "U-NEXT job posting: server-side engineer, core systems (in Japanese)"
    url: "https://hrmos.co/pages/unext/jobs/9159306"
    accessedAt: "2026-12-23"
  - label: "Japan Dev: U-NEXT's tech stack (third-party summary, not verified by the company)"
    url: "https://japan-dev.com/companies/unext"
    accessedAt: "2026-12-23"
pricing:
  currency: JPY
  free: false
  plans:
    - { name: "Monthly plan", monthly: 2189, inApp: { monthly: 2400 }, people: 4 }
  note: "Comes with ¥1,200 worth of points every month for new films and books. If you use them all, the streaming part costs you ¥989."
  sourceUrls:
    - "https://help.unext.jp/guide/detail/types-of-service-plan"
cancellation:
  plan: "Monthly plan (signed up on the web)"
  ends: at-once
  refund: none
  note: "You are billed on the 1st, so cancel just before the month ends. Points left over can be used until they expire, and books and videos you bought stay."
  sourceUrls:
    - "https://usedoor.jp/howto/web/web-service/u-next-kaiyaku/"
    - "https://www.suyamatakuji.com/unext-itsu-keiyaku"
---

U-NEXT is a Japanese service that puts films, drama, anime, sport, magazines and e-books under one contract. At the end of August 2026 it had 5.4 million paying members, the most of any video service run by a Japanese company.

At ¥2,189 a month it looks expensive next to [Netflix](/en/articles/netflix) from ¥990 or Prime Video from ¥600. People still choose it for the 1,200 points that come back every month and for the breadth of its catalog. This article uses public information to look at **what you end up paying** and **which days to join and leave so that you do not lose money**.

## Service overview

It began in 2007 as GyaO NEXT and took its present name in 2009. In 2023 it absorbed Paravi, which had carried programs from TBS and TV Tokyo.

| What you get | Details |
| --- | --- |
| Video included in the plan | Films, drama, anime, variety shows and more |
| Video paid for with points | Newer films and others. One point is worth ¥1 |
| Magazines | More than 210 titles, read as many as you like |
| E-books | About 1.29 million, mostly bought one by one |
| Sport | Soccer, golf and more. Some needs a separate pack |

:::fact
There are 440,000 videos, of which 390,000 are included in the plan and 50,000 are rentals paid for with points or money (U-NEXT, January 6, 2026). Each episode of a drama counts as one video. Counted by title, the main genres such as films, drama and anime come to more than 48,000.
:::

Its foreign titles changed a great deal in autumn 2026. "HBO Max", which it had long carried exclusively in Japan, ended there on September 30. In its place, it had signed a partnership with NBCUniversal of the United States in August.

:::fact
U-NEXT stopped offering titles under the HBO Max brand on September 30, 2026. The last day can differ by title and is shown on each title's page. It says Warner Bros. films and others continue (U-NEXT notice, September 2, 2026). Since October 1 they can be watched on [Hulu](/en/articles/hulu-japan) at no extra charge, or on Prime Video with an add-on from ¥1,000 a month (Branc, September 7, 2026).
:::

**If HBO drama is what you want, U-NEXT is no longer the place**. Some older guides still call it the exclusive home.

:::fact
Under the deal, "Universal+" titles have been arriving in stages since October 2026, exclusively in Japan. From spring 2027, films that have only recently left theaters are due to join them. The two companies also plan benefits for members at the Universal Studios Japan theme park (K-tai Watch, August 31, 2026).
:::

:::pull
Of 440,000 videos, 50,000 cost extra. The title's own page tells you which kind yours is.
:::

::scorecard

## UX analysis

- **Everything is in one app.** After a film you can buy the book it was based on in the same place, next to the magazines.
- **Paid titles share the shelf.** It is easy to pick something you thought was included and find a price in points. Titles that need points carry a mark.
- **It suits families.** One contract allows up to four accounts. Watch histories stay separate, and purchases can be restricted on a child's account.
- **Four people can watch at once, but not the same title.** Two family members cannot play the same drama at the same time in different rooms. Sharing is meant only for family members living together.
- **Signing up inside the app costs more.** The same monthly plan is ¥2,189 on the web and ¥2,400 in the app.

:::fact
The in-app price is stated in U-NEXT's official help. The difference is ¥211 a month, or ¥2,532 a year.
:::

## What you end up paying

The 1,200 points a month mean different things to people who use them all and people who do not.

| How you use it | How to think about the monthly cost |
| --- | --- |
| You use all the points every month | ¥1,200 of the ¥2,189 becomes new films or books, so the included video costs ¥989 |
| You do not use the points | ¥2,189 for the included video and magazines |
| Four family members share it | About ¥547 each, and the points can be shared |
| You also watch soccer | The soccer pack is ¥2,600 a month. With 1,200 points put toward it, ¥3,589 in all |

:::fact
Points expire. The monthly 1,200 last 90 days, the 500 you receive when you first join last 30 days, and points you buy last 180 days. They cannot be used to pay the monthly fee (Money Upload's summary of the official help).
:::

Because the monthly points last 90 days, you cannot save them for half a year toward something big. In practice the most you can build up is three months' worth, 3,600 points. If you buy in bulk, use the ones closest to expiring first.

### The day you join and the day you leave

The easiest way to lose money on U-NEXT is not a bad film but a bad date.

:::fact
There is no pro-rating. The day after the 31-day free trial ends, you are charged a full month. The next charge comes on the first of the following month, and then on the first of every month (Money Upload's summary of the official help).
:::

If you start the trial on September 30, for example, you pay ¥2,189 on October 31 and another ¥2,189 the next day, November 1. That is ¥4,378 in two days. Someone who starts on September 1 pays once on October 2 and gets almost the whole month.

- **Start early in the month.** The trial then also ends early in a month.
- **Leave just before the end of the month.** If you signed up on the web, the included video stops the moment you cancel, and the rest of the month is not refunded. Even if you decide in the first week that you are finished, it pays to wait and cancel at the end.
- **Your points stay after you leave.** You can use them until they expire, and books and videos you bought remain available. Deleting the account itself, however, removes your purchases too (UseDoor, citing the official help).
- **Remember where you signed up.** If you joined inside an app, you cancel on your phone's subscriptions screen.

## Tech stack

::techstack

A job posting for server engineers asks for experience in both Java and Go. The core systems for members, titles and payments appear to be long-lived Java, with newer parts added in Go and Kotlin.

:::guess
The hard part of U-NEXT is probably not delivering video but the number of ways it has to count things: included, points, purchases, packs and magazines. The same button means different things depending on the contract, and each title has its own dates and rights. Much of what makes the screens confusing appears to come from how many ways there are to sell, not from a lack of engineering.
:::

## Business model

:::fact
In the year to August 2026, the content distribution business had sales of ¥144.46 billion, up 12.5%, and an operating profit of ¥11.276 billion, up 16.9%. Both were records. Members grew by 450,000 over the year to 5.4 million (gamebiz, October 2026).
:::

:::guess
Dividing sales by the average of the member counts at the start and end of the year gives about ¥2,300 per member per month. The monthly plan is ¥1,990 before consumption tax, so members bring in more than that. Extra points, packs such as sport, and book purchases are presumably the rest. The company does not publish the breakdown.
:::

In its market it is second.

:::fact
Subscription video in Japan was worth ¥601.7 billion in 2025, up 14.3%. By value Netflix was first with 27.1%, followed by U-NEXT and Prime Video (GEM Partners, via Branc).
:::

Facing cheaper rivals, U-NEXT has added more to the plan rather than cutting the price. People who watch sport are said to stay longer and use the service more often than those who do not (ITmedia Business Online, June 2026). Music is planned as well. In 2025 its president, Tenshin Tsutsumi, said it would start in the year to August 2026 (Nikkei); the aim is now described as 2027.

TBS Holdings became a shareholder with about 20% in 2023. In 2026 the group made an anime studio a subsidiary, moving from buying titles into making them.

:::guess
The wider the catalog, the higher the cost. A service with members only in Japan is at a disadvantage when it bids for the same titles as a company with members around the world. That is presumably why U-NEXT signs exclusive deals for whole catalogs, as with NBCUniversal: it is more predictable than competing title by title. The price is that when a contract ends, many titles leave at once. With HBO Max, that is what happened.
:::

## Conclusion

U-NEXT is not an expensive streaming plan. It is a streaming plan with a ¥1,200 shopping voucher attached every month.

For someone who buys new films or manga each month, it is good value. For someone who wants only what is included, it is expensive. If you are unsure, add up what you spent last month on books and film rentals. Whether it reaches ¥1,200 is roughly where the line falls.

If you do join, do it on the web rather than in the app, and early in the month. If all you want is commercial TV programs that have just aired, the free [TVer](/en/articles/tver) is often enough. [Netflix vs U-NEXT](/en/compare/netflix-vs-unext) sets out how the two differ in what you pay and how you leave.
