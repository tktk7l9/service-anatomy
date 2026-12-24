---
service: "TVer"
title: "Free programs with an expiry date: an anatomy of TVer"
description: "TVer lets you watch programs from Japan's commercial stations for free after they air. We look at the usual one-week limit, why live programs are missing from the TV app, the sign-in request that began in December 2026, and how to stop your data being used for ads."
lead: "In October 2026 TVer was used on a record 53.06 million devices and browsers. It needs no account and no money, but how long and on what you can watch is tightly set. Here is how long you have, what you can watch on, and what you hand over in return."
category: media
tags: [streaming, video, advertising, aws, kubernetes]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "The 53.06 million monthly users and 635 million plays are for October 2026. When figures for December or January come out, update them, including the plays-per-device calculation"
  - date: "2027-03-31"
    claim: "The move of its servers to Kubernetes (EKS) is planned \"from 2026 onward, in stages\". Check the tech blog for whether production has moved"
serviceUrl: "https://tver.jp/"
vendor: "TVer INC."
origin: "JP"
heroTheme: "tver"
scores: { product: 4.0, ux: 3.5, tech: 4.0, business: 3.0 }
techStack:
  - layer: "Servers"
    name: "Amazon Web Services (ECS on Fargate)"
    confidence: confirmed
    evidence: "The official tech blog says the service runs mainly on AWS load balancers and ECS on Fargate, with a move to Kubernetes (EKS) under way"
    evidenceUrl: "https://techblog.tver.co.jp/entry/nishio/tver-infra-architecture"
  - layer: "Entrance and fallback"
    name: "Nginx / Lua / Redis"
    confidence: confirmed
    evidence: "The same post describes them as the setup that returns slightly old data when the database cannot be reached"
    evidenceUrl: "https://techblog.tver.co.jp/entry/nishio/tver-infra-architecture"
  - layer: "App for TVs"
    name: "Solid.js / TypeScript / Vite"
    confidence: confirmed
    evidence: "Listed in the official tech blog (2026-12-06) as the makeup of the rebuilt app"
    evidenceUrl: "https://techblog.tver.co.jp/entry/2026/12/06/090000"
  - layer: "Delivery of the TV app"
    name: "Amazon S3 / CloudFront"
    confidence: confirmed
    evidence: "The same post says the app is served from S3 and CloudFront, with CloudFront Functions controlling the rollout"
    evidenceUrl: "https://techblog.tver.co.jp/entry/2026/12/06/090000"
  - layer: "Ad serving"
    name: "Google Kubernetes Engine / Bigtable / Memorystore"
    confidence: confirmed
    evidence: "Described in a Google Cloud case study as the makeup of the ad server built in-house"
    evidenceUrl: "https://cloud.google.com/blog/ja/topics/customers/tver-has-in-house-developed-its-advertising-infra-using-google-cloud?hl=ja"
  - layer: "Ad log analysis"
    name: "BigQuery"
    confidence: confirmed
    evidence: "The same case study says it analyzes hundreds of millions of log records a day"
    evidenceUrl: "https://cloud.google.com/blog/ja/topics/customers/tver-has-in-house-developed-its-advertising-infra-using-google-cloud?hl=ja"
  - layer: "Performance monitoring"
    name: "New Relic"
    confidence: confirmed
    evidence: "The post on the TV app says screen transitions were measured with New Relic"
    evidenceUrl: "https://techblog.tver.co.jp/entry/2026/12/06/090000"
sources:
  - label: "TVer announcement: monthly users and plays for October 2026 (2026-11-09, in Japanese)"
    url: "https://digitalpr.jp/r/147819"
    accessedAt: "2026-12-23"
  - label: "TVer announcement: 100 million app downloads (2026-12-01, in Japanese)"
    url: "https://digitalpr.jp/r/149567"
    accessedAt: "2026-12-23"
  - label: "TVer Fact Books (April 2026 edition, in Japanese)"
    url: "https://tver.co.jp/company/fact-book"
    accessedAt: "2026-12-24"
  - label: "Toyo Keizai Online: TVer's president on its growth (2026-09-12, in Japanese)"
    url: "https://toyokeizai.net/articles/-/957351?display=b"
    accessedAt: "2026-12-23"
  - label: "Mynavi News: moving beyond catch-up streaming (2026-10-27, in Japanese)"
    url: "https://news.mynavi.jp/article/20261027-5204147/"
    accessedAt: "2026-12-23"
  - label: "AV Watch: the redesign on all devices (2026-10-27, in Japanese)"
    url: "https://av.watch.impress.co.jp/docs/news/2151400.html"
    accessedAt: "2026-12-23"
  - label: "TVer Help: the new design (in Japanese)"
    url: "https://help.tver.jp/hc/ja/articles/62664465938329"
    accessedAt: "2026-12-23"
  - label: "TVer Help: changes to profiles in the TV app and a request to sign in (updated 2026-12-22, in Japanese)"
    url: "https://help.tver.jp/hc/ja/articles/61583700523289"
    accessedAt: "2026-12-23"
  - label: "TVer Help: can you watch real-time streaming in the TV app? (updated 2026-06-18, in Japanese)"
    url: "https://help.tver.jp/hc/ja/articles/8506141673625"
    accessedAt: "2026-12-23"
  - label: "4ktv.jp: picture quality, data use and delivery, based on official help and government documents (in Japanese)"
    url: "https://4ktv.jp/streaming/choice-streaming/tver-complete-guide/"
    accessedAt: "2026-12-23"
  - label: "Suulog: what the TVer questionnaire asks, with quotes from the official help (August 2026, in Japanese)"
    url: "https://blog.skeg.jp/archives/2026/08/tver-questionnaire-skip.html"
    accessedAt: "2026-12-23"
  - label: "TVer Privacy Center: what data is collected (in Japanese)"
    url: "https://privacy.tver.jp/what-data/"
    accessedAt: "2026-12-23"
  - label: "Oricon News: TVer apologizes for an app bug and improper handling of data (2023-10-26, in Japanese)"
    url: "https://www.oricon.co.jp/news/2300381/full/"
    accessedAt: "2026-12-24"
  - label: "TVer Tech Blog: where the infrastructure stands (2025-12-11, in Japanese)"
    url: "https://techblog.tver.co.jp/entry/nishio/tver-infra-architecture"
    accessedAt: "2026-12-23"
  - label: "TVer Tech Blog: rebuilding the app for TVs (2026-12-06, in Japanese)"
    url: "https://techblog.tver.co.jp/entry/2026/12/06/090000"
    accessedAt: "2026-12-23"
  - label: "Google Cloud: how TVer built its advertising platform in-house (2026-03-10, in Japanese)"
    url: "https://cloud.google.com/blog/ja/topics/customers/tver-has-in-house-developed-its-advertising-infra-using-google-cloud?hl=ja"
    accessedAt: "2026-12-23"
  - label: "Screens: TVer Ads sales in fiscal 2025 (2026-05-13, in Japanese)"
    url: "https://www.screens-lab.jp/article/31151/intro"
    accessedAt: "2026-12-23"
  - label: "comtri: why TVer is free, with figures from Dentsu's advertising report (in Japanese)"
    url: "https://comtri.jp/tver-why-free-business-model/"
    accessedAt: "2026-12-23"
  - label: "RTB SQUARE: TVer's results for the year to March 2026 (in Japanese)"
    url: "https://rtbsquare.work/archives/60843"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: TVer (history and shareholders, in Japanese)"
    url: "https://ja.wikipedia.org/wiki/TVer"
    accessedAt: "2026-12-23"
---

TVer (pronounced "tee-ver") lets you watch programs from Japan's commercial TV stations for free after they have aired. You do not even need an account. In October 2026 it was used on 53.06 million devices and browsers, the most so far.

It can be free because it carries ads. In exchange, how long a program stays and which devices can play it are tightly set. "It was there yesterday and it is gone today" and "I can't watch it live on my TV" mostly come down to this. This article uses public information to look at **how long and on what you can watch**, and **what you hand over in return**.

## Service overview

Five commercial broadcasters in Tokyo started it on October 26, 2015. Video sites were then full of pirated programs, and the stations earned nothing from them. TVer began as their answer: put the programs out officially (Toyo Keizai Online).

| What you can do | Conditions |
| --- | --- |
| Catch-up viewing | Usually one week after broadcast, varying by program |
| Real-time streaming (at the same time as the broadcast) | Phones, tablets and computers. Not in the TV app |
| Start-over viewing (from the beginning while a program is still on air) | Same as above |
| Live events such as sports | Also in the TV app on some models |
| Downloads | Not available. Recording is prohibited too |
| Watching from abroad | Not available |

:::fact
More than 110 stations take part, and about 1,000 programs are available at any time (TVer's announcements and fact book, 2026). App downloads passed 100 million, according to an announcement on December 1, 2026. Nippon TV formally started real-time streaming in October 2021, and all five networks had joined by April 2022.
:::

The week before a program disappears shapes how people use TVer. Adding a show to your favorites tells you when a new episode is out. Since autumn 2026 it can also send a LINE message when a performer you like appears. With a serial, there is no guarantee that you can still go back to the first episode near the end, so it pays to start early.

:::pull
A free program carries an expiry date where the price tag would be.
:::

::scorecard

## UX analysis

- **No account, but a questionnaire.** The first time, it asks for your birth year and month, gender and postal code. Playback does not start until you answer.
- **Shelves rather than search.** Programs from rival stations sit on the same screen, and the home screen gives a large space to suggestions based on what you have watched.
- **You can speed up the program but not skip the ads.** Ads before and during a program play to the end.
- **The TV does less.** The TV app has neither real-time streaming nor start-over viewing, and casting from a phone does not allow real-time streaming either. Mirroring the screen by cable or AirPlay is not a recommended setup. NHK's [NHK ONE](/en/articles/nhk-one) does play live channels in its TV app ([the two compared](/en/compare/nhk-one-vs-tver)).
- **It uses a lot of data.** The guide is about 450 MB per 30 minutes on a phone and about 700 MB on a TV or a computer in high quality. An hour of drama every day away from Wi-Fi comes to about 27 GB a month.

:::fact
The interface was rebuilt on every device between late September and October 2026. Program images became larger, TVer's own color was toned down, and text size now follows the device's setting. In the TV app, plays per user rose by about 10% (AV Watch, Mynavi News). There is no way to go back to the old design.
:::

### If you watch on a TV, sign in

Since December 15, 2026 the TV app's opening screen has been changing in stages. If you are not signed in, it asks whether you want to sign in or continue as a guest.

:::fact
Without signing in, only one profile, "Guest," will be available. The official help says that profiles not linked to a TVer ID are deleted, except the top one and "Guest."
:::

If your family wants to keep separate favorites and watch histories, giving each person a TVer ID protects them from this and later changes. The ID is free.

## Tech stack

TVer's load arrives all at once, on the hour, following the TV schedule.

:::fact
In the largest surge so far, the number of viewers grew about 15-fold in less than a minute. Before big programs, engineers raise server capacity by hand to 4 to 10 times the usual level. That happens a few times a year (TVer's tech blog, December 2025).
:::

::techstack

The tech blog calls the present system "1.0," the version with Nginx at the entrance "1.5," and the version that moves its containers to Kubernetes "2.0." The aim of 2.0 is to cut the one to two minutes it takes to add servers to less than one. There is also a "TVer that doesn't go down" project: when the database cannot be reached, the system returns slightly old information instead of an error.

:::fact
The app for TVs was renewed from late September 2026 as well. Switching screens is about 2.5 times faster on the home screen and about 3.8 times faster on episode pages. The AI tool Claude Code was involved in more than 80% of the commits (TVer's tech blog, December 2026).
:::

:::guess
People keep TVs for a long time. The tech blog says the new app supports Chromium versions 51 to 132, and version 51 dates from 2016. Having to run on ten-year-old TVs appears to be one reason the TV app does less and gets features later. The official help does not explain why real-time streaming is unavailable on TVs.
:::

## Business model

Viewers pay nothing. The income is advertising, sold both by the stations that make the programs and by TVer itself.

:::fact
Sales of "TVer Ads," the advertising TVer sells itself, reached 166% of the previous year's level in fiscal 2025, with 2,780 advertisers. Viewers finish 96% of 15-second ads (TVer's announcements and fact book). The amount is not disclosed. Net profit for the year to March 2026 was ¥229 million, down about 78% (statutory notice, via RTB SQUARE).
:::

:::fact
Advertising in online video of TV programs came to ¥80.5 billion across Japan in 2025, up 23.3%. Advertising on terrestrial TV was ¥1,633.3 billion, down 0.1% (Dentsu's annual advertising report, via comtri).
:::

It is growing, but online viewing still brings in about one twentieth of what broadcasting does. The shareholders are the stations: five in Tokyo became joint largest shareholders in 2020, and five in Osaka joined in 2021 (Wikipedia). Companies that live on broadcasting are giving away their programs after broadcast. Seen from that position, TVer's limits are easier to understand.

:::guess
Keeping programs to one week appears to leave stations room to sell them again, on their own paid services or to companies such as [Netflix](/en/articles/netflix). TVer has not explained it that way.
:::

### More devices, but not more plays on each

:::fact
In December 2025, 44.6 million devices and browsers produced 650 million plays. In October 2026, 53.06 million produced 635 million (TVer's announcements). That works out at about 14.6 plays each, then about 12.0.
:::

Programs differ between the end of the year and autumn, so the two months cannot be compared directly. Still, reaching more people and keeping them longer are clearly separate problems.

On October 27, 2026, TVer and the five Tokyo stations held their first joint presentation. TVer's president, Hiroshi Oba, said that after 11 years "we still haven't moved beyond catch-up streaming," and promised to rebuild the TV experience of coming across a program by chance (Mynavi News). A feature called "Scenes," which plays memorable moments one after another as you swipe, has been rolling out since November. The reports we read did not mention longer availability.

## What you hand over instead of money

The official help says answers to the questionnaire are used to improve the service and to deliver suitable programs and ads (as quoted by Suulog). Once you have answered, it does not appear again on the same device, and signing in with a TVer ID stops it on other devices too.

| What TVer collects | Examples |
| --- | --- |
| What you answered | Birth year and month, gender, postal code, interests |
| What you watched | Programs, viewing time, activity on the site |
| About the device | Advertising ID, IP address, model |
| What it receives from other companies | Purchase records, TV viewing records, location-related information and more |

To stop your data from being used for ads, turn off the advertising ID on the device itself. You will see just as many ads, but they will not be matched to your viewing or profile (TVer's privacy center).

:::fact
In October 2023 TVer found that a bug in its iPhone app had been undoing this kind of opt-out. On about 450,000 devices, information such as programs watched, birth year and month, postal code and gender had gone to outside companies. Names and email addresses were not included (TVer's announcement, Oricon News).
:::

You are not asked for your name or phone number. Even so, birth year and month, gender and postal code together are quite enough to be useful to advertisers. What is collected and where to stop it are both published, so it is worth knowing before you use it.

## Conclusion

TVer is the TV schedule stretched by one week. The extra week is free, and you pay for it with ads and a record of what you watched.

Three habits help. Start serials early. If a family shares a TV, give each person an ID. Watch live programs on a phone or a computer. And if there is something you want to see before it goes, add it to your favorites now.
