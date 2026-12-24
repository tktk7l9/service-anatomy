---
service: "Instagram"
title: "Encrypted DMs ended and staying off the viewer list went on sale: an anatomy of Instagram in 2026"
description: "Instagram is a photo and video service used by more than 3 billion people a month. From public information, we look at why friends' photos gave way to strangers' videos, what Instagram Plus adds (¥319 a month in Japan), the end of encrypted DMs in May 2026, how to keep AI from reusing public posts, 20,225 accounts taken over through an AI support tool, Teen Accounts and the two-hour daily limit due in the US, and the 1,000 models behind its recommendations (as of December 23, 2026)."
lead: "In 2026 Instagram rewrote several of its promises. The option that hid DMs even from the company is gone, and public photos can become material for AI. Watching Stories without leaving a trace now has a price. Teenagers in the US are about to get a limit of two hours a day. What changed behind the familiar screen, and what should you set?"
category: media
tags: [social-network, short-video, creator-economy, advertising, privacy, child-safety]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "The two-hour daily limit for US teenagers is written as due to start in February 2027; rewrite once it starts and check whether it spreads to other countries"
serviceUrl: "https://www.instagram.com/"
vendor: "Meta Platforms, Inc."
origin: "US"
heroTheme: "instagram"
scores: { product: 4.5, ux: 3.5, tech: 4.5, business: 4.5 }
techStack:
  - layer: "Recommendations"
    name: "Recommendation models (1,000+)"
    confidence: confirmed
    evidence: "The official engineering blog (2025-05-21) says more than 1,000 machine learning models are running and that candidates pass through sourcing, early-stage ranking and late-stage ranking"
    evidenceUrl: "https://engineering.fb.com/2025/05/21/production-engineering/journey-to-1000-models-scaling-instagrams-recommendation-system/"
  - layer: "Sending live video"
    name: "Media over QUIC (MoQ)"
    confidence: confirmed
    evidence: "The official engineering blog (2026-10-12) says live video sent from iPhone and Android moved from RUSH, an in-house protocol, to MoQ, which is being standardised"
    evidenceUrl: "https://engineering.fb.com/2026/10/12/video-engineering/shipping-media-over-quic-at-meta-scale-for-instagram-live-ingest/"
  - layer: "Android interface"
    name: "Jetpack Compose"
    confidence: confirmed
    evidence: "The official engineering blog (2025-01-24) presents an episode in which an engineer explains its introduction in the Android app"
    evidenceUrl: "https://engineering.fb.com/2025/01/24/android/bringing-jetpack-compose-to-instagram-for-android/"
  - layer: "Server"
    name: "Django (Python)"
    confidence: likely
    evidence: "ByteByteGo, a technical newsletter, says the back end is centred on Django in Python, with heavy functions rewritten in C++"
    evidenceUrl: "https://blog.bytebytego.com/p/how-instagram-scaled-its-infrastructure"
  - layer: "Databases"
    name: "PostgreSQL / Apache Cassandra"
    confidence: likely
    evidence: "The same article says PostgreSQL holds profiles and comments, and Cassandra holds feeds and activity logs"
    evidenceUrl: "https://blog.bytebytego.com/p/how-instagram-scaled-its-infrastructure"
sources:
  - label: "Wikipedia: Instagram (history, users by country and main events)"
    url: "https://en.wikipedia.org/wiki/Instagram"
    accessedAt: "2026-12-23"
  - label: "exchange4media: 3 billion monthly users, focus on Reels and DMs (2025-09-25)"
    url: "https://www.exchange4media.com/digital-news/instagram-crosses-3bn-monthly-users-strengthens-focus-on-reels-and-dms-147825.html"
    accessedAt: "2026-12-23"
  - label: "Meta: over 33 million monthly accounts in Japan (2019-06-07, in Japanese)"
    url: "https://about.fb.com/ja/news/2019/06/japan_maaupdate-2/"
    accessedAt: "2026-12-23"
  - label: "Social Media Today: growth of each Meta platform (2026-10-22)"
    url: "https://socialmediatoday.com/news/meta-offers-insights-on-individual-platform-growth/833807"
    accessedAt: "2026-12-23"
  - label: "MediaPost: Meta results for Q3 2026 (2026-10-22)"
    url: "https://www.mediapost.com/publications/article/418930/meta-q3-boosts-ad-biz-users.html"
    accessedAt: "2026-12-23"
  - label: "Euronews: FTC appeals after Meta wins monopoly case (2026-01-21)"
    url: "https://euronews.com/business/2026/01/21/ftc-presses-on-with-appeal-after-metas-monopoly-battle-win"
    accessedAt: "2026-12-23"
  - label: "Web Tantosha Forum: Instagram Plus launches in Japan at ¥319 a month (2026-06-08, in Japanese)"
    url: "https://webtan.impress.co.jp/n/2026/06/08/52761"
    accessedAt: "2026-12-23"
  - label: "Meta: Introducing Instagram Plus (2026-06-05, in Japanese)"
    url: "https://about.fb.com/ja/news/2026/06/introducing-instagram-plus/"
    accessedAt: "2026-12-23"
  - label: "INSTA LAB: tuning recommendations comes to the main feed (2026-06-11, in Japanese)"
    url: "https://find-model.jp/insta-lab/instagram-algorithm-update-main-feed/"
    accessedAt: "2026-12-23"
  - label: "Meta: agreement with US state attorneys general (2026-08-26, updated 08-27)"
    url: "https://about.fb.com/news/2026/08/agreement-with-state-attorneys-general-supporting-teens/"
    accessedAt: "2026-12-23"
  - label: "iGeeksBlog: Meta will limit US teens to two hours a day (2026-12-17)"
    url: "https://www.igeeksblog.com/meta-teen-two-hour-limit-instagram-facebook/"
    accessedAt: "2026-12-23"
  - label: "Al Jazeera: New Mexico court orders Meta to pay $567m (2026-08-07)"
    url: "https://www.aljazeera.com/news/2026/8/7/new-mexico-court-orders-meta-to-pay-567m-over-harm-to-youths"
    accessedAt: "2026-12-23"
  - label: "Meta: Teen Accounts in Japan (2025-01-21, in Japanese)"
    url: "https://about.fb.com/ja/news/2025/01/instagram-teen-accounts-in-japan/"
    accessedAt: "2026-12-23"
  - label: "Meta: new content standards for Teen Accounts (2026-05-08, in Japanese)"
    url: "https://about.fb.com/ja/news/2026/05/instagram-teen-accounts-13-movie-ratings/"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: AI age estimation starts in Japan (2026-11-10, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2155108.html"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: end-to-end encryption for DMs to end (2026-03-15, in Japanese)"
    url: "https://gigazine.net/news/20260315-instagram-e2ee-dm-end/"
    accessedAt: "2026-12-23"
  - label: "Malwarebytes: Meta's confusing new approach to chat privacy (2026-05)"
    url: "https://www.malwarebytes.com/blog/news/2026/05/metas-confusing-new-approach-to-chat-privacy"
    accessedAt: "2026-12-23"
  - label: "BleepingComputer: Meta AI support data breach affects 20,000 Instagram accounts (2026-06-08)"
    url: "https://www.bleepingcomputer.com/news/security/meta-ai-support-data-breach-affects-20-000-instagram-accounts/"
    accessedAt: "2026-12-23"
  - label: "gori.me: unrequested password reset emails (2026-01-12, in Japanese)"
    url: "https://gori.me/facebook/instagram/163035"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Meta One and Plus plan prices in Japan (2026-09-16, in Japanese)"
    url: "https://gigazine.net/news/20260916-meta-one"
    accessedAt: "2026-12-23"
  - label: "ITmedia NEWS: how to stop reuse of public posts (2026-07-08, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2607/08/1260708087/"
    accessedAt: "2026-12-23"
  - label: "Is It Training On Me?: Meta, public posts and AI training"
    url: "https://isittrainingonme.com/app/metaai/"
    accessedAt: "2026-12-23"
  - label: "Engineering at Meta: Journey to 1000 models (2025-05-21)"
    url: "https://engineering.fb.com/2025/05/21/production-engineering/journey-to-1000-models-scaling-instagrams-recommendation-system/"
    accessedAt: "2026-12-23"
  - label: "Engineering at Meta: Media over QUIC for Instagram Live (2026-10-12)"
    url: "https://engineering.fb.com/2026/10/12/video-engineering/shipping-media-over-quic-at-meta-scale-for-instagram-live-ingest/"
    accessedAt: "2026-12-23"
  - label: "ByteByteGo: How Instagram Scaled Its Infrastructure"
    url: "https://blog.bytebytego.com/p/how-instagram-scaled-its-infrastructure"
    accessedAt: "2026-12-23"
  - label: "Ministry of Internal Affairs and Communications: FY2025 survey of media use (published 2026-06-26, PDF, in Japanese)"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Public posts and comments"
      use: on
  note: "There is no switch: you send an objection form from Meta's privacy pages, and it affects only training that begins afterwards. DMs with friends are said not to be used unless you share them with an AI."
  sourceUrls:
    - "https://isittrainingonme.com/app/metaai/"
incidents:
  - date: "2026-06-08"
    kind: "takeover"
    summary: "An AI helpdesk for people locked out of their accounts had a flaw and sent password reset links to email addresses that were not the owner's. 20,225 accounts were taken over."
    advice: "Only accounts without two-factor authentication were taken. Turn it on in the settings."
    sourceUrls:
      - "https://www.bleepingcomputer.com/news/security/meta-ai-support-data-breach-affects-20-000-instagram-accounts/"
upcoming:
  - date: "2027-02"
    kind: "terms"
    title: "In the United States, under-18s are limited to two hours a day"
    summary: "Under the settlement with state attorneys general, a limit of two hours a day across Instagram and Facebook is due to start in February 2027. Parents can lift it. It covers the states and territories that joined; nothing has been announced for other countries."
    sourceUrls:
      - "https://www.igeeksblog.com/meta-teen-two-hour-limit-instagram-facebook/"
      - "https://about.fb.com/news/2026/08/agreement-with-state-attorneys-general-supporting-teens/"
---

Instagram is a service for sharing photos and videos. It began in 2010 as an app for editing a photo and showing it to friends, and more than 3 billion people a month now use it.

But the first thing you see when you open it is no longer necessarily a friend's photo. This article uses public information to look at how it changed, what the paid plan adds (¥319 a month in Japan), and which rules on messages, public posts and teenagers changed in 2026.

## Service overview

There are four main places to share. Posts are photos and videos you keep. Stories disappear after 24 hours. Reels are short videos. DMs are messages between two people or in a group.

:::fact
Monthly users passed 3 billion in September 2025. The previous published figure, from 2022, was 2 billion. Adam Mosseri, who runs Instagram, said "almost all" of its growth had come from DMs, Reels and recommendations, and that the app would be reorganised around them (exchange4media).
:::

:::fact
For Japan, the last figure we could confirm on Meta's own site is 33 million monthly accounts in March 2019. An estimate cited by Wikipedia puts it at about 57.5 million in January 2025, the sixth highest of any country.

In December 2025 Japan's Ministry of Internal Affairs and Communications asked 1,800 people aged 13 to 79, and 54.8% used Instagram. Use was highest in their 20s (82.6%), followed by the 30s (76.6%) and 40s (67.1%), and even 15.8% of people in their 70s used it. The share was up from the year before, and higher among women.
:::

:::pull
Growth came from DMs, Reels and recommendations. The original screen, a list of what your friends are up to, is not on that list.
:::

::scorecard

## UX analysis

- **It moves toward your taste without a search.** Reels and recommendations show posts by people you do not follow. In July to September 2026, almost 45% of recommended Reels were less than a day old. New things arrive quickly, but posts by friends are easily buried.
- **You can now correct the recommendations.** The app shows a list of what it thinks interests you, and you can add or remove topics. It began with Reels and reportedly reached the main feed in June 2026. When an unwanted topic keeps appearing, this is quicker than marking posts one by one.
- **Things disappear, so posting feels light.** Stories vanish in 24 hours, and only the author sees the reactions. Not having to be perfect has kept many people posting.
- **People know that you looked.** Opening a Story adds your name to the list of viewers. The feature that removes this awkwardness is now part of the paid plan.
- **It is hard to know when to stop.** Reels has no end. In the US, that design itself was fought over in court, and teenagers' time will now be limited.

## What the paid plan adds

Instagram Plus launched worldwide in June 2026. In Japan it costs ¥319 a month in the app. Ordinary use remains free.

| Feature | Free | Plus (¥319 a month in Japan) |
| --- | --- | --- |
| Preview a Story without being listed as a viewer | No | Yes |
| How long your Stories stay up | 24 hours | Up to 48 hours |
| Lists for choosing who sees a Story | One (Close Friends) | As many as you like |
| Posts pinned to the top of your profile | 3 | 6 |
| Position on your friends' screens | Normal | Prioritised |
| How often your Stories were replayed | Not shown | Shown |

:::fact
The announcement groups the features into Stories, previews for viewers and decorating your profile. It does not say that ads are removed (Meta, Web Tantosha Forum).

In September 2026 Meta One Core began, at ¥949 a month in Japan. It combines the Plus plans of Instagram, Facebook and [WhatsApp](/en/articles/whatsapp) with more use of Meta AI. The three plans bought separately come to ¥877 a month, so the difference of ¥72 is the AI part (GIGAZINE).
:::

:::guess
Much of what the fee buys concerns how you appear to others rather than convenience. It makes sense for people who post Stories daily and want to divide their audience finely. For those who only watch, previewing without a trace is probably the only reason to pay. The person being watched, meanwhile, has no way to know who previewed.
:::

## What changed in 2026, and what to set

The app looks the same, but the promises behind it changed a good deal this year. Three things are worth checking.

### 1. Assume the company can read your DMs

:::fact
On May 8, 2026, Instagram ended the optional end-to-end encryption for DMs, which had kept messages readable only by the sender and the recipient. Meta said very few people used it. It had never been on by default and was buried deep in the settings (GIGAZINE, Malwarebytes).
:::

Malwarebytes advises treating Instagram DMs as readable by Meta and not sending passwords, bank details or compromising photos. For important conversations there are apps that are encrypted from the start, such as [Signal](/en/articles/signal).

### 2. Photos on a public account can become material for AI

:::fact
In July 2026 Meta released Muse Image, an AI that makes pictures. On public accounts, reuse is allowed from the start, so other people can remake your posts with AI. At launch the feature was not available in Japan, but public posts by people in Japan could be used by people elsewhere (ITmedia NEWS, July 8, 2026).
:::

To stop it, open the menu at the top right of your profile, go to the sharing and reuse section and turn off posts and Reels. Anything made before you turn it off remains. Private accounts are not affected.

### 3. Turn on two-factor authentication

:::fact
In June 2026 Meta disclosed that a flaw in an AI-assisted tool for people locked out of their accounts had let attackers take over 20,225 accounts. The tool sent password reset links to email addresses that did not belong to the owner. The accounts taken were those without two-factor authentication (BleepingComputer).

In January, many people received password reset emails they had not asked for. A security company reported that data on 17.5 million accounts was circulating, while Instagram said there had been no breach of its systems (gori.me).
:::

However long your password is, it does not help if the support desk is what gives way. Two-factor authentication, which you can turn on in the settings, would have prevented the takeovers above. Do not open links in emails you did not ask for.

## When children use it

In Japan too, people aged 13 to 17 are automatically given a Teen Account with limits.

:::fact
The account is private, and DMs arrive only from people the teenager is connected to. After 60 minutes in a day, a notice suggests stopping. Notifications are silent from 10 p.m. to 7 a.m. Under 16, loosening any of this needs a parent's approval (Meta, January 2025).

In May 2026 Meta aligned what teenagers are shown with the thinking behind film ratings for ages 13 and up, and added a stricter setting for parents. In November it began using AI in Japan to find accounts that seem to belong to teenagers, even if registered with an adult's date of birth, and to apply the same limits.
:::

Stronger rules are about to begin in the US.

:::fact
In August 2026 Meta reached an agreement with attorneys general of US states and territories who had sued over harm to young people. Under-18s will be limited to two hours a day across Instagram and Facebook combined, and blocked from midnight to 6 a.m., unless a parent allows otherwise. The two-hour limit is due to start in February 2027.

Meta will pay up to about $18 billion over ten years. About 30% of that is due only if TikTok and YouTube accept similar measures and payments. The terms apply only in the states and territories that joined.
:::

:::fact
New Mexico is not part of the agreement. There, a jury ordered Meta to pay $375 million in March 2026, and in August a judge ordered it to pay $567 million, mainly for treatment for young people. Meta says it will appeal (Al Jazeera).
:::

:::guess
We found no announcement that the two-hour limit will apply to teenagers in Japan or other countries. There, it is up to the teenager to stop at the 60-minute notice, or to a parent to add settings. Since the mechanism already exists inside the app, whether it spreads is probably a matter of decision rather than technology.
:::

## Tech stack

::techstack

Instagram builds a different screen for each of 3 billion people. The centre of its technology has moved from storing photos to deciding what to show next.

:::fact
According to the official engineering blog, more than 1,000 machine learning models work on recommendations. Light calculations first gather a large number of candidates, each stage narrows them down, and only the last few get the heavy calculations. There were so many models that it was no longer clear which mattered, so the team built a register that ranks their importance and cut the time to launch a new model from days to hours.
:::

:::fact
For live video, Instagram said in October 2026 that it had moved the way phones send their pictures from an in-house method to Media over QUIC. Quality and stability stayed the same. The aim was not speed but alignment with a method that is becoming an industry standard.
:::

:::guess
The original system is one large program written in Python. According to a technical article, the team has kept it, rewriting only the heaviest parts in C++, instead of starting again. Fixing only what hurts has worked all the way to 3 billion users, which is probably an encouraging precedent for small services.
:::

## Business model

Most of the income appears to be advertising, but Meta does not publish figures for Instagram alone.

:::fact
Meta's revenue in July to September 2026 was $64.6 billion, up 26% from a year earlier, of which $63.06 billion was advertising. Ads were shown 10% more often, and the average price rose 14%. Time spent per person on Instagram keeps growing at a double-digit rate (MediaPost).
:::

:::guess
A plan at ¥319 a month is tiny on this scale. Meta presumably started it to have income other than advertising as rules on using personal data for ads tighten in many countries. It did not take the list of viewers away from free users. It put the ability to stay off that list up for sale, which is characteristic of the company.
:::

Meta's purchase of Instagram for $1 billion in 2012 also ended up in court.

:::fact
The US Federal Trade Commission (FTC) argued that Meta had kept a monopoly by buying a rival, and wanted Instagram split off. In November 2025 the court found that TikTok and YouTube are real competitors and that the FTC had not proven Meta holds a monopoly today. The FTC said in January 2026 that it would appeal (Euronews).
:::

Instagram changed from a place to see what friends are doing into a place to watch videos by strangers. Long-time users may regret it, but in court that change served as evidence that it competes with TikTok and YouTube, and it protected the company.

## Is it used to train AI?

Public posts and comments are used from the start. To refuse, you do not flip a setting but send an objection form from Meta's privacy pages, and it affects only training that begins afterwards. DMs with friends are said not to be used unless you share them with an AI. Other services are covered in the [list of whether input trains AI](/en/ai-training).

## Summary

If you only watch, the free version is enough. Paying makes sense for people who use Stories almost every day. Before that, turn on two-factor authentication, check the sharing and reuse section if your account is public, and keep secrets out of DMs. All three take a few minutes. Families might use the start of the two-hour rule in the US this February as a reason to talk about whether a 60-minute notice is enough or a real limit is needed.

If you care less about people and just want to collect images of haircuts or rooms you like, [Pinterest](/en/articles/pinterest) gets you there faster. If you would rather talk in text than in photos, [Threads](/en/articles/threads) starts from the same account, but public or private is set separately, so check it on the day you begin.
