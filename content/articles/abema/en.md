---
service: "ABEMA"
title: "Did the free TV station really turn a profit? An anatomy of ABEMA"
description: "ABEMA is a Japanese video service you can watch free without an account. We look at how far free goes, how to choose between two paid plans that went up in April 2026, how to leave, and why its \"first profit\" and the loss in its accounts are both true."
lead: "\"ABEMA makes its first profit, ten years after launch.\" The month after that November 2026 announcement, accounts for the same year showed a loss. Nobody lied; they counted differently. We check that, along with how much is free and which plan to pick."
category: media
tags: [streaming, video, advertising, subscription]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-02-28"
    claim: "The 30 million weekly users were announced in November 2026. When results for October to December 2026 come out (around February), update the users and the profit figures"
serviceUrl: "https://abema.tv/"
vendor: "AbemaTV, Inc."
origin: "JP"
heroTheme: "abema"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 3.0 }
techStack:
  - layer: "Cloud"
    name: "Google Cloud / AWS"
    confidence: confirmed
    evidence: "A talk by an ABEMA engineer says video delivery runs on AWS and user-facing systems on Google Cloud"
    evidenceUrl: "https://speakerdeck.com/nagapad/da-gui-mo-ibentowozhi-eru-abema-no-akitekutiya-bian-qian-2025"
  - layer: "Running the services"
    name: "Kubernetes (GKE / EKS) / KEDA"
    confidence: confirmed
    evidence: "Same talk. Capacity follows the number of simultaneous viewers and the time of day"
    evidenceUrl: "https://speakerdeck.com/nagapad/da-gui-mo-ibentowozhi-eru-abema-no-akitekutiya-bian-qian-2025"
  - layer: "Video processing and delivery"
    name: "AWS Elemental MediaLive / MediaPackage / MediaTailor"
    confidence: confirmed
    evidence: "Listed in the same talk"
    evidenceUrl: "https://speakerdeck.com/nagapad/da-gui-mo-ibentowozhi-eru-abema-no-akitekutiya-bian-qian-2025"
  - layer: "Data stores"
    name: "Cloud Spanner / Bigtable / MongoDB Atlas / DynamoDB"
    confidence: confirmed
    evidence: "The same talk lists them for different purposes"
    evidenceUrl: "https://speakerdeck.com/nagapad/da-gui-mo-ibentowozhi-eru-abema-no-akitekutiya-bian-qian-2025"
  - layer: "CDN"
    name: "Akamai / CloudFront / Cloud CDN / Fastly"
    confidence: confirmed
    evidence: "The same talk says each has its own use. Image conversion and the waiting room use Cloudflare"
    evidenceUrl: "https://speakerdeck.com/nagapad/da-gui-mo-ibentowozhi-eru-abema-no-akitekutiya-bian-qian-2025"
  - layer: "Counting ad showings"
    name: "Go / Memorystore for Valkey / BigQuery / Pub/Sub"
    confidence: confirmed
    evidence: "Think IT's report on a talk by an AbemaTV engineer at CloudNative Days Winter 2025"
    evidenceUrl: "https://thinkit.co.jp/article/38934"
sources:
  - label: "Showcase Plus: prices and features of ABEMA Premium (updated November 2026, in Japanese)"
    url: "https://www.showcase-tv.com/entertainment/vod-abema-premium/"
    accessedAt: "2026-12-23"
  - label: "Selectra: what is free and what is paid on ABEMA (updated December 2026, in Japanese)"
    url: "https://selectra.jp/streaming/abema"
    accessedAt: "2026-12-23"
  - label: "Anime! Anime!: cancelling ABEMA Premium (2026-12-18, in Japanese)"
    url: "https://animeanime.jp/article/2026/12/18/105720.html"
    accessedAt: "2026-12-23"
  - label: "Mixch: where to watch the Premier League (updated September 2026, in Japanese)"
    url: "https://mixch.tv/article/vod-sports/679"
    accessedAt: "2026-12-23"
  - label: "App Store: ABEMA (data used for tracking, in-app prices)"
    url: "https://apps.apple.com/app/id1074866833"
    accessedAt: "2026-12-23"
  - label: "Mynavi News: ABEMA's first full-year operating profit (2026-11-12, in Japanese)"
    url: "https://news.mynavi.jp/article/20261112-5306604/"
    accessedAt: "2026-12-23"
  - label: "gamebiz: AbemaTV's accounts for the year to September 2026 (2026-12-23, in Japanese)"
    url: "https://gamebiz.jp/news/437122"
    accessedAt: "2026-12-23"
  - label: "gamebiz: AbemaTV's accounts for the year to September 2025, and a caution about figures that include other companies (in Japanese)"
    url: "https://gamebiz.jp/news/417709"
    accessedAt: "2026-12-23"
  - label: "gamebiz: CyberAgent's results for the half year to March 2026 (in Japanese)"
    url: "https://gamebiz.jp/news/425822"
    accessedAt: "2026-12-23"
  - label: "Branc: CyberAgent's results for the year to September 2026 (2026-12-04, in Japanese)"
    url: "https://branc.jp/article/2026/12/04/3348.html"
    accessedAt: "2026-12-23"
  - label: "GameBusiness: AbemaTV's first quarterly profit, and WINTICKET's profit (2026-03-06, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/03/06/26356.html"
    accessedAt: "2026-12-23"
  - label: "Speaker Deck: how ABEMA's architecture for large events has changed, 2025 (talk by an ABEMA engineer, in Japanese)"
    url: "https://speakerdeck.com/nagapad/da-gui-mo-ibentowozhi-eru-abema-no-akitekutiya-bian-qian-2025"
    accessedAt: "2026-12-23"
  - label: "Think IT: the distributed counter behind ABEMA's ad platform (2026-02-09, in Japanese)"
    url: "https://thinkit.co.jp/article/38934"
    accessedAt: "2026-12-23"
  - label: "atmarkIT: the systems behind ABEMA's 2022 World Cup (June 2023, in Japanese)"
    url: "https://atmarkit.itmedia.co.jp/ait/articles/2306/02/news004.html"
    accessedAt: "2026-12-23"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "ABEMA Premium with ads", monthly: 680 }
    - { name: "ABEMA Premium", monthly: 1180 }
  note: "Both rose by ¥100 on April 1, 2026. There is no free trial. Events sold one by one, such as fights, are in neither plan."
  sourceUrls:
    - "https://www.showcase-tv.com/entertainment/vod-abema-premium/"
cancellation:
  plan: "ABEMA Premium (both plans)"
  ends: period-end
  refund: none
  note: "You can watch until the expiry date. To stop the next payment, cancel more than 24 hours before renewal. There is no partial refund, and deleting the app does not cancel. When leaving the ¥1,180 plan, you can move to the ¥680 one instead."
  sourceUrls:
    - "https://animeanime.jp/article/2026/12/18/105720.html"
---

ABEMA is a free video service that keeps running like a television station. CyberAgent and TV Asahi set up the company in 2015 and the service began in April 2016. Open the app and the program now on air simply starts, with no account needed.

In November 2026 CyberAgent announced that ABEMA had made its first full-year profit, ten years after launch. Yet the accounts the company filed for the same year show a loss. This article uses public information to check **which of the two is true**, and to look at **how much you can watch for free** and **which plan to pick if you pay**.

## Service overview

There are two ways to watch: "broadcast", which follows a schedule, and "video", which you choose yourself.

| How you watch | Cost | Good for |
| --- | --- | --- |
| Whatever is on air | Free, no account | People who want something on right away |
| Free titles you pick | Free, with ads | The program everyone is talking about, or the first episodes of an anime |
| Premium titles you pick | Paid plan | Watching the rest in one go |
| Special matches and events | Bought one by one | Fans of a particular event, such as a fight night |

Channels are split by subject: news, dating shows, anime, mahjong, shogi, martial arts. The dating show "Kyo, Suki ni Narimashita." (Today, I fell in love) is a flagship that draws a crowd at the same moment every Monday night.

:::fact
More than 1,000 titles can be picked for free without an account. With the paid plan that carries ads, the number is more than 40,000 (Showcase Plus, updated November 2026).
:::

:::pull
As on television, it is free if you keep to its schedule. Keeping to yours costs money.
:::

::scorecard

## UX analysis

- **A program is already running when you arrive**. Video moves before you have chosen anything. That is the reverse of services such as [Netflix](/en/articles/netflix), which start from a list of titles.
- **No account needed**. As long as you watch for free, it asks for neither an e-mail address nor a card.
- **Comments scroll by**. You watch at the same time as others and see how they react, which a recording cannot give you.
- **Starting from the beginning costs money**. Watching a program from its start while it is still on air is only in the higher plan. Open it five minutes late on the free version and you join in the middle.
- **Series can turn paid partway**. Some drama and anime are free for episode one and paid from episode two.
- **Your records are used for ads**. Ads are the price of free. The iPhone app's listing says purchases, browsing history and identifiers are used to track you across other companies' apps and sites. If you do not want that, refuse tracking in your device's settings.

:::fact
Starting a live program from the beginning, downloads and looking back at comments from a broadcast are not available for free (Selectra, updated December 2026).
:::

What is free changes with ABEMA's contracts, and sport changes most of all.

:::fact
England's Premier League has not been on ABEMA since the 2024-25 season. U-NEXT holds it exclusively through 2030-31 (Mixch, updated September 2026).
:::

Old articles saying "watch it free on ABEMA" still show up in searches. If there is a competition you want, check this year's schedule on ABEMA before you sign up.

## If you pay, which plan?

There are two paid plans. Both went up by ¥100 on April 1, 2026.

| | ABEMA Premium with ads | ABEMA Premium |
| --- | --- | --- |
| Per month, tax included | ¥680 (was ¥580) | ¥1,180 (was ¥1,080) |
| Over a year | ¥8,160 | ¥14,160 |
| Ads | Yes | Not in the titles you pick |
| Screens at once | 1 | 2 |
| Start live programs over, downloads | No | Yes |

:::fact
Prices and features follow a list updated after the increase. Events sold one by one are in neither plan; the App Store lists a ticket at ¥6,100. The free trial ended in July 2024 (Showcase Plus).
:::

The difference is ¥500 a month, or ¥6,000 a year. It is easiest to decide in this order.

- **If you can watch when it airs, do not pay**. The free version is enough.
- **If there is one series you want to finish, take the plan with ads**, and leave in the month you finish it.
- **If you often arrive late, share with someone, or watch while out, take the higher plan**. Only that one can start a live program over and download.
- **If you only want to catch up on drama and variety shows from the commercial networks, look at [TVer](/en/articles/tver) before paying**. They are often free there.

### Leaving

:::fact
After you cancel, it works until the expiry date. There is no partial refund. To stop the next payment, cancel more than 24 hours before renewal. Deleting the app does not cancel the plan (Anime! Anime!, December 18, 2026).
:::

When you try to leave the ¥1,180 plan, you can also move down to the ¥680 one. You cannot delete the account itself while a paid plan is running. With no free trial, the least wasteful way is to join once you know what you want to watch.

## Tech stack

::techstack

The hard part of running ABEMA is that **everyone moves at the same moment**. On a service where people watch when they like, their actions spread out by themselves. With broadcasting, everyone acts at once: when a program starts, at half-time, when a commercial break begins.

:::fact
When "Kyo, Suki ni Narimashita." starts at 9 p.m. on Mondays, the number of simultaneous viewers rises about fivefold (talk by an ABEMA engineer, 2025). When a broadcast cuts to commercials, one system's load grows about 200 times within a minute (Think IT, February 2026).
:::

To prepare for this, ABEMA set itself the goal of "breaking small". It splits the service into small parts so that one failure does not spread to the others. It also built a waiting room for moments when too many people arrive.

The turning point was the 2022 soccer World Cup.

:::fact
For it, ABEMA ran more than 300 small services on both Google Cloud and AWS, with about 12,000 cores. Video went out from Tokyo, with a spare in Seoul (atmarkIT, June 2023). It reached 17 million people in a day and 34 million in a week.
:::

The ad system has a broadcaster's trick too. If an ad runs more often than the contract says, the extra showings earn nothing. So ABEMA counts showings in two steps (Think IT): first fast, then again with duplicates removed to correct the number. To keep writes from piling up on a single figure, it counts in several places and adds them up when reading.

:::guess
From this design, ABEMA appears to be less a video company than a company that gathers people at the same time. Much of an ad's price depends on how many are watching at one moment. Going down at the busiest moment would lose the time that sells for the most. The preparation for crowds is presumably about protecting sales as much as comfort.
:::

## Business model

ABEMA's income comes in three broad kinds: advertising, paid plans and events sold one by one. It does not publish the amount of each.

### Which number is the profit?

Three figures are in circulation for the year to September 2026.

| Figure | Amount | What it counts |
| --- | --- | --- |
| CyberAgent's announcement | ¥200 million profit | ABEMA's operating profit, leaving out special incentive payments |
| AbemaTV's filed accounts | ¥30 million loss | The same company's operating result, with those payments included |
| Media & IP business | ¥14.8 billion profit | ABEMA plus other companies, including betting on public races and anime |

:::fact
Sales were ¥67.1 billion, up 15.4% on the year, and weekly users passed 30 million (Mynavi News, November 2026). The filed accounts for the same period show an operating loss of ¥30 million and a net loss of ¥621 million (gamebiz, December 23, 2026).
:::

Neither the announcement nor the accounts are untrue. **The difference is whether the special incentives are counted.** Either way, it is a large improvement on the ¥4,592 million operating loss in the accounts a year earlier.

:::guess
The special incentives appear to be one-time rewards, to staff and perhaps others, in an anniversary year. The documents we checked give neither the amount nor who received them. If they do not happen every year, the figure without them may be closer to the company's underlying strength. Still, the money did leave the company, and a reader who only sees "profitable after ten years" may miss that.
:::

The third figure, ¥14.8 billion, is not ABEMA's profit alone. It includes WINTICKET, where people can bet on bicycle and motorcycle races.

:::fact
The company behind WINTICKET made a net profit of ¥5.5 billion in the year to September 2025, about five times the year before (GameBusiness, March 2026). gamebiz, reporting on CyberAgent in 2025, also cautioned that this business's figures include companies other than AbemaTV.
:::

Headlines still shorten it to "ABEMA". A report on the half year to March 2026 speaks of a "¥10.3 billion profit at ABEMA", which is again the figure for the whole business.

The model is to gather people with free broadcasts and earn the money back from advertising and from other businesses next door. That is close to what television stations have long done by selling their own events and goods between programs.

:::guess
Having a free broadcaster close to a betting service can be seen in two ways: it may widen the ways to enjoy sport, and it may bring betting closer to everyday life. We found no material showing which effect is larger.
:::

For the next ten years, CyberAgent's president Takahiro Yamauchi says it will make more original programs. When a company owns the rights itself, it can also earn abroad and from goods, and the program does not vanish when a contract ends, as sports rights do.

## Conclusion

For people who can keep to its schedule, ABEMA is still an almost entirely free television, with no account required.

You pay when you want it to keep to yours. Since April 2026 that costs ¥680 or ¥1,180 a month. There is no free trial, so choose what to watch first, join, and cancel at least a day before renewal once you have finished.

If you hear that ABEMA turned a profit after ten years, ask which profit. The company's announcement says ¥200 million in the black; its accounts say ¥30 million in the red. The gap is small and both point the same way, but headlines and accounts often differ like this at other companies too.
