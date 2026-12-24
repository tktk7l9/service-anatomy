---
service: "YouTube"
title: "From February 2027 it takes twice as much to start earning: an anatomy of YouTube, its prices and how it pays"
description: "YouTube is a video service used by over 80 million people a month in Japan alone. Revenue passed $60 billion in 2025, and it paid creators, artists and media companies more than $100 billion in four years. From public information, we look at what it costs to remove ads (¥4,800 more a year in Japan if you sign up in the iPhone app), the conditions for earning money that double in February 2027, how mass-produced AI videos are treated, the video chip it designed itself, limits for under-16s in Australia and a US trial, and whether uploads train AI (as of December 23, 2026)."
lead: "In Japan, people aged 18 to 29 spend longer on YouTube than on every terrestrial TV channel combined. It is free for viewers and hands creators 55% of the ad revenue. Over 20 years that promise drew in video from all over the world. In February 2027 the small print changes: the conditions for starting to earn become twice as high."
category: media
tags: [video, streaming, creator-economy, advertising, subscription, google]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "The new Partner Program conditions (from February 1, 2027) and the smaller SoftBank discount are written as upcoming; rewrite once they take effect"
serviceUrl: "https://www.youtube.com/"
vendor: "Google LLC"
origin: "US"
heroTheme: "youtube"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "Video transcoding"
    name: "VCU (custom chip)"
    confidence: confirmed
    evidence: "The official blog (2021-04-21) says YouTube built its own transcoding chip, the VCU, improving compute efficiency by up to 20 to 33 times"
    evidenceUrl: "https://blog.youtube/inside-youtube/new-era-video-infrastructure/"
  - layer: "Video formats"
    name: "H.264 / VP9 / AV1"
    confidence: confirmed
    evidence: "The same post describes using VP9, which is more compact than H.264, and says the next generation of the chip adds AV1"
    evidenceUrl: "https://blog.youtube/inside-youtube/new-era-video-infrastructure/"
  - layer: "Database (2010s)"
    name: "MySQL + Vitess"
    confidence: confirmed
    evidence: "Computerworld (2012-12-14) reported that YouTube was using a Vitess component written in Go in front of MySQL. We could not confirm the current setup from public documents"
    evidenceUrl: "https://www.computerworld.com/article/2493815/youtube-scales-mysql-with-go-code.html"
  - layer: "Languages"
    name: "Python / C++ / Java / Go / JavaScript"
    confidence: likely
    evidence: "The Wikipedia infobox lists Python, C, C++, Java, Go and JavaScript"
    evidenceUrl: "https://en.wikipedia.org/wiki/YouTube"
sources:
  - label: "Wikipedia: YouTube (history, results and languages)"
    url: "https://en.wikipedia.org/wiki/YouTube"
    accessedAt: "2026-12-23"
  - label: "PPC Land: YouTube ad revenue in Q3 2026 (reported 2026-10-28)"
    url: "https://ppc.land/youtube-ad-revenue-gains-9-to-11-2bn-its-slowest-growth-of-2026/"
    accessedAt: "2026-12-23"
  - label: "YouTube Official Blog: The future of YouTube 2026, letter from the CEO (2026-01-21)"
    url: "https://blog.youtube/inside-youtube/the-future-of-youtube-2026/"
    accessedAt: "2026-12-23"
  - label: "AdverTimes: Brandcast 2026, over 80 million monthly users in Japan (2026-11-04, in Japanese)"
    url: "https://www.advertimes.com/?p=563063"
    accessedAt: "2026-12-23"
  - label: "pricey: YouTube Premium prices in Japan and how Lite differs (as of 2026-10-07, in Japanese)"
    url: "https://www.pricey.jp/web/articles/4636"
    accessedAt: "2026-12-23"
  - label: "Gizmodo Japan: YouTube Premium price increase in the US (2026-04-14, in Japanese)"
    url: "https://www.gizmodo.jp/2026/04/youtube-premium-price-hike-usa-2026.html"
    accessedAt: "2026-12-23"
  - label: "SoftBank: changes to its YouTube Premium discount (2026-11-11, in Japanese)"
    url: "https://www.softbank.jp/mobile/info/personal/news/price_plan/20261111a/"
    accessedAt: "2026-12-23"
  - label: "YouTube Official Blog: Reimagining video infrastructure to empower YouTube (2021-04-21)"
    url: "https://blog.youtube/inside-youtube/new-era-video-infrastructure/"
    accessedAt: "2026-12-23"
  - label: "Vitess documentation: History"
    url: "https://vitess.io/docs/overview/history/"
    accessedAt: "2026-12-23"
  - label: "Computerworld: YouTube scales MySQL with Go code (2012-12-14)"
    url: "https://www.computerworld.com/article/2493815/youtube-scales-mysql-with-go-code.html"
    accessedAt: "2026-12-23"
  - label: "Forest Watch: YouTube outage traced to its recommendation system (2026-02-18, in Japanese)"
    url: "https://forest.watch.impress.co.jp/docs/news/2086752.html"
    accessedAt: "2026-12-23"
  - label: "YouTube Official Blog (Japan): Partner Program updates for 2027 (2026-08-11, in Japanese)"
    url: "https://blog.youtube/intl/ja-jp/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/"
    accessedAt: "2026-12-23"
  - label: "XenoSpectrum: YouTube monetization thresholds double from February 2027 (in Japanese)"
    url: "https://xenospectrum.com/youtube-ypp-2027-monetization-thresholds/"
    accessedAt: "2026-12-23"
  - label: "Engadget: YouTube explains its AI slop policy (2026-08-05)"
    url: "https://engadget.com/2226445/youtube-explains-ai-slop-policy-why-some-creators-wont-get-paid/"
    accessedAt: "2026-12-23"
  - label: "Tubefilter: YouTube stops paying subscription revenue for fully AI music (2026-12-07)"
    url: "https://www.tubefilter.com/2026/12/07/youtube-demonetizing-ai-music/"
    accessedAt: "2026-12-23"
  - label: "CNBC via NBC Bay Area: Google is using YouTube videos to train its AI (2025-06-19)"
    url: "https://www.nbcbayarea.com/news/business/money-report/google-is-using-youtube-videos-to-train-its-ai-video-generator/3896620/"
    accessedAt: "2026-12-23"
  - label: "YouTube Help: Your content and third-party training"
    url: "https://support.google.com/youtube/answer/15509945"
    accessedAt: "2026-12-23"
  - label: "YouTube Help: access restrictions for users under 16 in Australia"
    url: "https://support.google.com/youtube/answer/16758081"
    accessedAt: "2026-12-23"
  - label: "Insurance Journal: Google and Meta denied new trial in youth addiction case (2026-06-11)"
    url: "https://amp.insurancejournal.com/news/national/2026/06/11/873311.htm"
    accessedAt: "2026-12-23"
  - label: "Ministry of Internal Affairs and Communications: FY2025 survey of media use (published 2026-06-26, PDF, in Japanese)"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
  - label: "YouTube Help: cancel YouTube Premium"
    url: "https://support.google.com/youtube/answer/6308278?hl=en"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "People who upload videos"
      use: always
  note: "Google has confirmed that it uses a subset of YouTube videos to train its own AI, and uploaders are reported to have no way to refuse. Training by other companies is not allowed unless you turn it on, and the setting is off from the start."
  sourceUrls:
    - "https://www.nbcbayarea.com/news/business/money-report/google-is-using-youtube-videos-to-train-its-ai-video-generator/3896620/"
    - "https://support.google.com/youtube/answer/15509945"
upcoming:
  - date: "2027-02-01"
    kind: "terms"
    title: "The bar for earning money doubles"
    summary: "To earn ad revenue, a channel will need 8,000 hours of watch time in a year instead of 4,000, or 20 million Shorts views in 90 days instead of 10 million. Channels already in the program stay in."
    advice: "If you meet the current conditions, apply in January."
    sourceUrls:
      - "https://blog.youtube/intl/ja-jp/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/"
  - date: "2027-02-01"
    kind: "price"
    title: "SoftBank cuts its discount on Premium"
    summary: "The discount on YouTube Premium for SoftBank mobile customers in Japan goes from up to 25% to 10%."
    sourceUrls:
      - "https://www.softbank.jp/mobile/info/personal/news/price_plan/20261111a/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Premium Lite", monthly: 780 }
    - { name: "Premium (individual)", monthly: 1280, yearly: 12800, inApp: { monthly: 1680 } }
    - { name: "Family", monthly: 2280, people: 6 }
  note: "Students pay ¥780 a month for Premium. With Premium Lite, ads stay on Shorts and some other videos."
  sourceUrls:
    - "https://www.pricey.jp/web/articles/4636"
cancellation:
  plan: "YouTube Premium"
  ends: period-end
  refund: unstated
  note: "The benefits last to the end of the billing period. You can pause instead of cancelling. If you joined in the iPhone app, cancel from your Apple account."
  sourceUrls:
    - "https://support.google.com/youtube/answer/6308278?hl=en"
---

YouTube lets anyone post a video and anyone watch for free. In Japan, over 80 million people use it each month, more than 95% of adults who are online.

Age still makes a difference, though. In a December 2025 survey of 1,800 people aged 13 to 79 by Japan's Ministry of Internal Affairs and Communications, 81.5% used YouTube. The share is above 90% from the teens to the 40s, 72.6% in the 60s, and 48.5%, about half, in the 70s.

This article uses public information to look at what it costs to remove the ads, on what terms people who post are paid, and what changes in February 2027.

## Service overview

Uploading, watching, comments, live streams, short videos called Shorts, music, films and an app for children: almost everything to do with video is here. Revenue from ads on a video is shared with the person who made it, once they meet certain conditions. That promise, that being watched brings in money, has kept the uploads coming.

:::fact
According to Wikipedia, YouTube was created in February 2005 by three former PayPal employees, Chad Hurley, Steve Chen and Jawed Karim, and Google bought it in November 2006 for $1.65 billion. Ad revenue in 2025 was $40.4 billion, and total revenue including subscriptions passed $60 billion.

The CEO's letter of January 2026 says Shorts averages 200 billion views a day and that YouTube paid more than $100 billion to creators, artists and media companies over the previous four years.
:::

:::fact
Google gave the figures for Japan at Brandcast 2026, an event for advertisers on October 29, 2026. People aged 18 to 29 spend more time on YouTube than on all terrestrial TV stations combined. Among internet video watched on TV sets, YouTube has ranked first in viewing time for three years running (AdverTimes).
:::

:::pull
What beat television was not programmes that look like television. It was the promise to hand more than half the ad money to whoever made the video.
:::

::scorecard

## UX analysis

- **The next video appears without searching.** The home page and the list beside each video are chosen from what you have watched. There is always something to watch even if you never open the channels you follow. The convenience and the difficulty of stopping come from the same mechanism.
- **Language matters less.** In December 2025, an average of more than 6 million people a day watched at least 10 minutes of video dubbed automatically by AI. You can follow an explanation in a language you do not speak, and creators can be found abroad.
- **You can ask a video questions.** More than 140 million people used Ask, which answers questions about a video, in June 2026, up from just over 20 million the previous December. It helps anyone who needs one part of a long video, though fewer may watch to the end.
- **It has moved to the living room.** It began on computers, but in the US it took 15.8% of all TV viewing time (Nielsen, August 2026). Even Shorts are watched for 2 billion hours a month on TV screens.
- **Ads are hard to avoid.** If you watch for free, ads appear before and during videos. The official way to cut them is one of the paid plans below.

:::fact
When recommendations stop, so does the front door. At about 10 a.m. on February 18, 2026 (Japan time), videos stopped appearing on the home page, although search and subscriptions still worked. The cause was a fault in the recommendation system, and everything was back by a little after 1 p.m. (Forest Watch).
:::

## What it costs to remove the ads

These are the prices in Japan (per month, tax included, as of October 7, 2026).

| Plan | Per month | Ads |
| --- | --- | --- |
| Premium (signing up on the web) | ¥1,280 (¥12,800 a year) | None |
| Premium (signing up in the iPhone app) | ¥1,680 | None |
| Premium Lite | ¥780 | Remain on Shorts and some others |
| Family (up to 6 people) | ¥2,280 | None |
| Student | ¥780 | None |

:::fact
The same plan costs ¥400 more a month if you sign up in the iPhone app, or ¥4,800 a year (calculated by this site). In February 2026, Lite gained playback while another app is open and downloads for offline viewing, though not for music or Shorts.
:::

:::fact
In the US, prices rose in 2026: the individual plan went from $13.99 to $15.99 a month. In Japan the price has not changed since it rose from ¥1,180 to ¥1,280 in August 2023. That time, Japan followed the US. From February 1, 2027, the mobile carrier SoftBank will cut the discount it gives its customers from as much as 25% to 10%.
:::

:::guess
If you listen to music on the way to work, Premium, which includes the music app, makes sense. For video alone, Lite is probably enough. If two or more people at home want Premium, the family plan is cheaper. It is reasonable to expect the increase to reach Japan, so people who know they will stay could fix a year's price by paying annually.
:::

## Tech stack

::techstack

More than 500 hours of video arrive every minute. Each one is remade in many sizes and formats, so it plays on an old phone, a large TV or a slow connection. That conversion is at the centre of YouTube's technology.

:::fact
The newer the method for shrinking video, the more computing it needs. According to the official blog, the VP9 format looks better than H.264 at a smaller size but takes about five times the computing to produce. From 2015 YouTube built its own chip that does nothing but convert video, the VCU, and raised computing efficiency by up to 20 to 33 times compared with its earlier system. The next generation was to support AV1, which shrinks video further.
:::

:::guess
A dedicated chip pays for itself only at a company that repeats the same job on an enormous scale. Smaller files cost less to send and use less of the viewer's data. Rivals probably struggle to catch up not only because of the number of creators, but also because of this difference in cost per video.
:::

It also left something for the outside world.

:::fact
In 2010, when the MySQL database was nearing its limits under growing load, the YouTube team built a system that spreads data over many machines while looking like one to the software using it. That is Vitess. It was later released publicly, and people who built it went on to start [PlanetScale](/en/articles/planetscale). The documents we checked do not say whether YouTube still uses it.
:::

## Business model

Revenue rests on two pillars: ads and monthly subscriptions.

:::fact
Ad revenue in July to September 2026 was $11.2 billion, up 9% from a year earlier. That was the slowest growth of the year, below 11% in January to March and 13% in April to June. Music and Premium together passed 150 million members worldwide, including trials (PPC Land).
:::

Of the ad revenue on a video, the creator receives 55% and YouTube 45%. For Shorts, the creator's share is 45%.

:::guess
Take the $40.4 billion of ads from 2025's $60 billion, and roughly $20 billion comes from elsewhere. Already a third is money paid directly by viewers. Ads follow the economy, while subscriptions arrive every month. YouTube is probably spreading the cheaper Lite plan to earn more than ads would bring from people who will not pay for full Premium.
:::

## The terms for creators change in February 2027

To receive ad revenue, you join the YouTube Partner Program. Its conditions become stricter on February 1, 2027.

| To earn ad revenue (new applicants) | Until January 2027 | From February 1, 2027 |
| --- | --- | --- |
| Long videos (last 365 days) | 4,000 hours watched | 8,000 hours watched |
| Shorts (last 90 days) | 10 million views | 20 million views |

Meeting either one is enough. There are separate conditions such as the number of subscribers, and the articles we checked do not mention a change to them.

:::fact
The new conditions do not apply to people already in the program. There is, however, a separate rule for Shorts income. While a channel has fewer than 10 million Shorts views in the last 90 days, its share of Shorts ads and subscriptions stops, and it resumes automatically once the channel reaches that number. Income from long videos continues. The conditions for viewer support, such as Super Chat, and for shopping do not change (YouTube Official Blog, August 11, 2026).
:::

:::guess
Short videos have become easy to make, and easy to mass-produce with AI. YouTube seems to think it can keep quality up by concentrating the money on people who are watched steadily, rather than spreading it thinly over channels with few views. For anyone starting now, a realistic plan is to be found through Shorts and earn from long videos.
:::

If you are thinking of applying and are close to the current conditions, check whether you can do so by the end of January 2027.

## How to treat videos made by AI

YouTube hands out tools for making things with AI, and also has to clear away the pile of things made with AI.

:::fact
In December 2025, more than 1 million channels a day used YouTube's AI creation tools. At the same time the rules on earning money became stricter. The target was renamed from "repetitious content" to "inauthentic content", and videos mass-produced from a template, or in which AI personas give advice on serious matters such as money, no longer qualify. The vice president in charge said the company is "agnostic" about which tools are used (Engadget, August 5, 2026).

In December 2026 it began excluding songs made entirely by AI from Premium and YouTube Music payouts. It is also widening a system that finds AI songs imitating a singer's voice and lets the singer ask for removal (Tubefilter).
:::

:::guess
The line is drawn by effort and originality, not by whether AI was used. But the judging is done by machines and a limited number of people. Videos made in good faith will probably be caught up as well, so how easy it is to appeal will matter.
:::

## Children and young people

:::fact
In Australia, people under 16 have been unable to log in to YouTube since December 10, 2025. They cannot subscribe, like or post, and their channels are hidden until they turn 16. The data is kept and can be restored then (YouTube Help).

In the US, a California jury in March 2026 found Meta and Google negligent in a case about young people becoming addicted to social media and harmed in their mental health, and awarded $6 million. In June the judge denied both companies' requests for a new trial. Google has said it plans to appeal.
:::

:::guess
The judge said the dispute is about how the services are designed, not what users post. If playing one video after another, or the way recommendations are shown, can itself create liability, the effect will not stop with young people, because those parts are at the heart of the convenience.
:::

## Is it used to train AI?

Yes. In June 2025 Google confirmed that it uses a subset of YouTube videos to train its own AI (CNBC). The report says uploaders have no way to refuse training by Google. Training by other companies is not allowed unless you turn it on in the settings. It is off from the start, so there is nothing you need to do. We did not look at how viewers' histories are handled. Other services are covered in the [list of whether input trains AI](/en/ai-training).

## Summary

For viewers in Japan, where you sign up makes a difference of ¥4,800 a year. Sign up on the web, and if you can live with ads on Shorts and do not need the music app, Lite is enough. For creators, January 2027 is the last month to apply under the current conditions. If you already earn money, check your Shorts views over the last 90 days.
