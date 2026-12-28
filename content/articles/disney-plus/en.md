---
service: "Disney+"
title: "Where you join decides how you leave: an anatomy of Disney+"
description: "Disney+ costs ¥1,250 a month in Japan, up from ¥770 in 2020. We look at whether to join through the official site, Docomo, Hulu or DMM TV, who should pay yearly, extra members who live elsewhere, the rules for cancelling and pausing, the terms about ads that made news abroad, how the TV app is built, and the results, all from public information (as of December 28, 2026)."
lead: "You can join Disney+ in Japan through its official site, Docomo, Hulu, DMM TV or ABEMA. The prices differ a little, and so does whether you can add family living elsewhere, take a break, or keep watching after you cancel. After price rises in two springs in a row, it pays to decide first where to join."
category: media
tags: [streaming, video, subscription, family, aws]
publishedAt: "2026-12-28"
updatedAt: "2026-12-28"
lastVerified: "2026-12-28"
expires:
  - date: "2027-03-31"
    claim: "Check for another price rise after April 2025 and March 2026: plans, sets and extra members. Also check the date of the terms for Japan and whether they mention ads"
serviceUrl: "https://www.disneyplus.com/ja-jp"
vendor: "ウォルト・ディズニー・カンパニー"
origin: "US"
heroTheme: "disney-plus"
scores: { product: 4.0, ux: 3.5, tech: 4.0, business: 4.0 }
techStack:
  - layer: "Screens on TVs and consoles"
    name: "Rust + WebAssembly"
    confidence: confirmed
    evidence: "An article of 2022 says the screens are written in Rust, compiled to WebAssembly and delivered when the device starts. No public statement on the present setup was found"
    evidenceUrl: "https://www.publickey1.jp/blog/22/disneywebassembly2019.html"
  - layer: "Video playback"
    name: "C++"
    confidence: confirmed
    evidence: "The same article says the playback component (DSS-NVE) is written in C++"
    evidenceUrl: "https://www.publickey1.jp/blog/22/disneywebassembly2019.html"
  - layer: "Recording and processing events"
    name: "Amazon Kinesis + Apache Flink"
    confidence: confirmed
    evidence: "An AWS page says it takes in billions of events an hour for recommendations and operations"
    evidenceUrl: "https://aws.amazon.com/kinesis/data-streams/customers/"
  - layer: "Cloud"
    name: "AWS"
    confidence: confirmed
    evidence: "Both sources above describe AWS being used to deliver the app and process events"
    evidenceUrl: "https://www.publickey1.jp/blog/22/disneywebassembly2019.html"
sources:
  - label: "charagoo: prices and ways to join Disney+ (2026-12-18, in Japanese)"
    url: "https://charagoo.jp/disneyplus-price/"
    accessedAt: "2026-12-28"
  - label: "uzurea.net: the price rise of the set with Hulu, and past prices (2026-04-27, in Japanese)"
    url: "https://uzurea.net/hulu-disneyplus-setplan-price-increase-202605/"
    accessedAt: "2026-12-28"
  - label: "ipodtouching: the calendar of the March 2026 price rise (in Japanese)"
    url: "https://movie.ipodtouching.info/disney-plus-neage-20260325/"
    accessedAt: "2026-12-28"
  - label: "Oricon: how sets compare with separate subscriptions (in Japanese)"
    url: "https://life.oricon.co.jp/rank-svod/special/knowledge/disneyplus-fee/"
    accessedAt: "2026-12-28"
  - label: "Anime! Anime!: sharing an account and extra members (2026-12-14, in Japanese)"
    url: "https://animeanime.jp/article/2026/12/14/105621.html"
    accessedAt: "2026-12-28"
  - label: "Disney+ Help Center: cancelling and pausing (in Japanese)"
    url: "https://help.disneyplus.com/ja/article/disneyplus-cancel"
    accessedAt: "2026-12-28"
  - label: "Disney+: subscriber agreement for Japan (in Japanese)"
    url: "https://www.disneyplus.com/ja-jp/welcome/subscriber-agreement"
    accessedAt: "2026-12-28"
  - label: "Impress Watch: the launch in Japan (May 2020, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/1255387.html"
    accessedAt: "2026-12-28"
  - label: "GENIC PRESS: the video market in 2025 and shares (GEM Partners, in Japanese)"
    url: "https://genicpress.com/2010521/amp/"
    accessedAt: "2026-12-28"
  - label: "Disney+: ESPN in Japan (in Japanese)"
    url: "https://www.disneyplus.com/ja-jp/explore/articles/espn-on-disney-plus"
    accessedAt: "2026-12-28"
  - label: "Wikipedia: the company that runs Hulu in Japan"
    url: "https://en.wikipedia.org/wiki/Hulu_Japan"
    accessedAt: "2026-12-28"
  - label: "GeekSpin: the change to the terms of plans without ads (2026-09-20)"
    url: "https://geekspin.co/disney-to-put-ads-on-its-ad-free-plans/"
    accessedAt: "2026-12-28"
  - label: "BroadcastPro ME: the new terms and what the US help pages say (2026-09-21)"
    url: "https://www.broadcastprome.com/news/disney-terms-change-allows-promotional-content-and-ads-on-all-tiers/"
    accessedAt: "2026-12-28"
  - label: "Dpost: the vertical videos \"Verts\" (2026-03-13, in Japanese)"
    url: "https://dpost.jp/2026/03/13/wp-133617/"
    accessedAt: "2026-12-28"
  - label: "GV Wire: TikTok videos on Disney+ (2026-12-14)"
    url: "https://gvwire.com/2026/12/14/disney-tiktok-to-bring-short-form-creator-videos-to-disney-streaming-service/"
    accessedAt: "2026-12-28"
  - label: "Publickey: the Disney+ app and WebAssembly (2022, in Japanese)"
    url: "https://www.publickey1.jp/blog/22/disneywebassembly2019.html"
    accessedAt: "2026-12-28"
  - label: "AWS: customers of Kinesis Data Streams (Disney+)"
    url: "https://aws.amazon.com/kinesis/data-streams/customers/"
    accessedAt: "2026-12-28"
  - label: "Broadband TV News: fiscal 2026 results and local originals (2026-11-18)"
    url: "https://www.broadbandtvnews.com/2026/11/18/disney-to-triple-international-originals-as-streaming-profits-double/"
    accessedAt: "2026-12-28"
  - label: "Business Model Analyst: the end of subscriber and profit figures"
    url: "https://businessmodelanalyst.com/disney-streaming-profit-disclosure-ends/"
    accessedAt: "2026-12-28"
  - label: "The Walt Disney Company (Japan): the deal with THE SEVEN (2026-04-21, in Japanese)"
    url: "https://www.disney.co.jp/corporate/news/2026/20260421"
    accessedAt: "2026-12-28"
  - label: "charagoo: the price of Hulu and the rise of October 2026 (2026-12-11, in Japanese)"
    url: "https://charagoo.jp/hulu-price/"
    accessedAt: "2026-12-28"
cancellation:
  plan: "Subscribed on the official site"
  ends: period-end
  refund: none
  note: "Monthly subscribers can also pause. People who joined through Docomo lose access as soon as they cancel and pay for the whole month. The set with DMM TV cannot be cancelled for the first 20 days."
  sourceUrls:
    - "https://help.disneyplus.com/ja/article/disneyplus-cancel"
    - "https://www.disneyplus.com/ja-jp/welcome/subscriber-agreement"
    - "https://charagoo.jp/disneyplus-price/"
pricing:
  currency: JPY
  free: false
  plans:
    - { name: "Standard", monthly: 1250, yearly: 12500 }
    - { name: "Premium", monthly: 1670, yearly: 16700 }
  note: "Prices on the official site. One extra member who lives elsewhere costs ¥540 a month. There are also sets with Hulu, DMM TV and ABEMA."
  sourceUrls:
    - "https://charagoo.jp/disneyplus-price/"
---
In a home where children watch the same animated film again and again, ¥1,250 a month for Disney+ feels cheap. In a home where an adult joined for one drama and forgot about it, it is expensive. In Japan the price went up in the spring of 2025 and again in the spring of 2026. This article first checks where it is cheapest to sign up, how family members living elsewhere are treated, and what is left when you cancel. After that it looks at how the service is built and where the money goes.

## What it is

Disney+ is the subscription video service of The Walt Disney Company. Besides Disney, Pixar, Marvel, Star Wars and National Geographic, it carries dramas and films for adults, Korean dramas and Japanese anime.

:::fact
It started in Japan on June 11, 2020, together with NTT Docomo. Members of "Disney DELUXE", which had begun the year before, could move over at no extra cost (Impress Watch). GEM Partners estimates Japan's subscription video market in 2025 at ¥601.7 billion, with Disney+ at 8.4%: fourth, after Netflix, U-NEXT and Prime Video.
:::

There is more sport too. At the current price you can watch part of the programming of ESPN, the American sports channel. It is in English only; Japanese subtitles are promised for "the future", without a date.

:::pull
Pay yearly if you will watch for ten months or more. If there are months when you will not watch, pay monthly and pause.
:::

::scorecard

## In Japan the price has grown 1.6 times in six years

| Date of change | Standard | Premium |
| --- | --- | --- |
| June 2020 (start) | ¥770 | None |
| October 2021 | ¥990 | None |
| November 2023 | ¥990 | ¥1,320 |
| April 2025 | ¥1,140 | ¥1,520 |
| March 2026 | ¥1,250 | ¥1,670 |

:::fact
In 2026 new members paid the current price from March 25, and existing members from bills dated May 1 or later. A year costs ¥12,500 for Standard and ¥16,700 for Premium (all with tax). There is no free trial. Both plans in Japan are described as free of ads.
:::

The two plans are ¥420 a month apart. Three things differ: picture quality (1080p or 4K), sound, and how many devices can watch at once (two or four). The titles are the same. If you mostly watch on a phone or tablet, Standard is enough. If your family uses three or more devices at once in different rooms, choose Premium.

A year costs the same as ten monthly payments. Nothing is returned for the remaining months if you stop early, so choose it **only when you know you will watch for ten months or more**.

### Where it is cheapest to sign up

| How you join | Standard | Premium |
| --- | --- | --- |
| Official site, Docomo, J:COM | ¥1,250 | ¥1,670 |
| Set with DMM TV | ¥1,490 | ¥1,790 |
| Set with Hulu | ¥1,890 | ¥2,150 |

:::fact
Compared with paying for the two separately, on Standard the set with DMM TV saves ¥310 (Oricon) and the set with Hulu ¥680, because the price of Hulu alone rose to ¥1,320 in October 2026 while the set stayed the same (charagoo, 2026-12-11). There is also a set with ABEMA, from ¥1,640 a month. Docomo gives discounts or points to people on certain mobile plans. It is no longer possible to sign up through the App Store or Google Play (charagoo, 2026-12-18).
:::

Correction (December 28, 2026). When first published, this article said the set with Hulu saves ¥386. That was calculated from the price of Hulu before it went up.

The set with DMM TV works out at ¥240 more than the official price for a second service. For a home that watches a lot of anime it is likely to be the best value.

If you join through a set or Docomo, however, you cannot pay yearly, add an "extra member" (see below) or pause. The set with DMM TV cannot be cancelled for the first 20 days. Read the next two sections before deciding on price alone.

[Hulu in Japan](/en/articles/hulu-japan) is run by a subsidiary of Nippon Television and is a different company from Hulu in the United States. Since December 2026 Americans can use Disney+ and Hulu combined in one app, but that has nothing to do with a Hulu subscription in Japan.

## Sharing at home, and adding someone who lives elsewhere

:::fact
Only people in the same "household" can share an account at no extra cost. The household is judged by such things as your home's internet connection. Parents in another town or a child living alone are outside it, even though they are family.

Someone who lives elsewhere can be added as an "extra member" for ¥540 a month, one per account. They must be 18 or over and live in the same country. They can watch on one device and have one profile. Only people who subscribed on the official site can do this (Anime! Anime!, 2026-12-14).
:::

- **When you travel or visit family**, choose the option to watch while away and enter the code sent to your email.
- **Profiles**: up to seven. Choose "Junior Mode" for children, and put a four-digit PIN on the adults' profiles.
- **Downloads**: on up to ten devices. They stop playing after 30 days without an internet connection, so connect once and check before a flight.
- **When you stop an extra member**, removing the person does not stop the charge. Cancel the extra member add-on itself.

## Cancelling and pausing

:::fact
If you subscribed on the official site, you can keep watching until the end of the period you paid for, even after you cancel. The terms say that a partly used period is not refunded. Monthly subscribers can also pause, and pay nothing while paused. An extra member is paused too.

People who joined through Docomo lose access as soon as they cancel, and are charged for the whole month (charagoo).
:::

With the official site, you can cancel on the day you finish what you wanted to see. With Docomo, do it just before the end of the month. For the same service, the right day depends on where you joined.

## Will ads come to the plans without ads?

In September 2026 a change to the terms of use drew attention outside Japan.

:::fact
An email to members in the United Kingdom and elsewhere said that on any plan, promotions, sponsorships and ads may appear before or after a title. Junior Mode is exempt. The help pages in the United States say that titles on Premium are generally not interrupted by commercials (GeekSpin, BroadcastPro ME).
:::

In the version we checked for this article, the terms for Japan were still dated September 23, 2023, and we found no clause about showing ads. Nothing says that ads are coming to Japan. When terms change, members are told by email.

## UX analysis

- **It offers worlds rather than a long list.** The first screen has entrances for brands such as Disney, Pixar and Marvel. Children who do not know a title can choose by picture.
- **For titles aimed at adults, search is quicker.** The company's name suggests "for children", but there are many dramas and films for adults. Search by title or actor instead of scrolling through the shelves.
- **Browsing by short vertical video began in the United States.** "Verts", started in March 2026, lets you swipe through scenes. On December 14 Disney said it would also show videos made by TikTok users. We could not confirm whether it can be used in Japan.

:::guess
If you know what you want to watch, the present screens cause little trouble. Vertical video appears to be a way of keeping people who want to watch something but cannot decide. On a child's device, a Junior Mode profile probably also narrows which videos appear.
:::

## Tech stack

::techstack

:::fact
The apps on televisions and game consoles are built on a shared base called the ADK. The screens are written in Rust, turned into a small format called WebAssembly, and fetched from AWS when the device starts. A component written in C++ plays the video (Publickey, 2022).
:::

People keep televisions for years. Rebuilding an app for each device and waiting for each store's review makes repairs slow. When the contents are delivered later, old televisions can get the same screens.

:::fact
Billions of events an hour, such as records of what was watched, are received by Amazon Kinesis and processed with Apache Flink, then used for recommendations and for monitoring (AWS).
:::

## Business model

:::fact
In fiscal 2026, which ended around the end of September, streaming (Disney+ and Hulu together) made an operating profit of $2.57 billion, nearly twice the year before, at a margin of 11.5%. Revenue in the last quarter was $6.05 billion, of which $931 million was advertising (Broadband TV News, 2026-11-18).

Disney stopped publishing subscriber numbers after the end of fiscal 2025, when the two had 196 million subscriptions together. From the next results it will not show the profit of streaming separately either.
:::

The time of selling cheaply to gain members is over; the company now earns from the members it has. The two rises in a row in Japan are part of that.

:::guess
8.4% of Japan's ¥601.7 billion market is about ¥50.5 billion. To keep raising prices at that size, Disney needs titles that people can see only there. In April 2026 it signed a multi-year deal with THE SEVEN, a production company in the TBS group, to make live-action Japanese dramas together. It also says it will roughly triple its local originals in three years. The case for paying more appears to be moving from the old classics to new dramas.
:::

## Conclusion

- **You have small children and watch all year**: pay yearly on the official site. Standard is often enough.
- **You also watch a lot of anime**: the set with DMM TV.
- **Only when there is something you want to see**: pay monthly on the official site, and cancel or pause when you have finished.
- **You want family living elsewhere to watch**: subscribe on the official site and add an extra member.
- **You want many genres in one service**: read [Netflix compared with U-NEXT](/en/compare/netflix-vs-unext) first.

Prices have gone up two springs in a row, so look at the price page once before the spring of 2027.
