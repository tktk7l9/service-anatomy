---
service: "Twitch"
title: "Supporting the same streamer costs ¥700 or ¥1,000 a month: how to pay on Twitch, and AI training that is on by default"
description: "Twitch is Amazon's live streaming service, built around games. We look at how the price of a sub in Japan changes with where you pay, the conditions for earning that now let beginners in, the setting for AI training that is on from the start and how to turn it off, what to do after a browser extension exposed login data, and the new chief executive due in January 2027 (as of December 23, 2026)."
lead: "In Japan, a monthly sub for a streamer you like costs ¥700 in a browser, ¥900 in the mobile app and ¥1,000 as an iPhone token. In August 2026 a setting that lets Amazon train generative AI on streams and chat appeared, switched on for everyone. Here is how not to overpay, and what streamers should check today."
category: media
tags: [streaming, video, creator-economy, community, subscription, advertising, aws]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "The new chief executive, Stephen Gillett, is written as due to start in January 2027. Rewrite once he has started, and add any announced plans"
  - date: "2027-03-31"
    claim: "Check that prices of subs in Japan (¥700 in a browser, ¥900 in the app, ¥1,000 as a token) and the conditions for Affiliates have not changed"
serviceUrl: "https://www.twitch.tv/"
vendor: "Twitch Interactive, Inc."
origin: "US"
heroTheme: "twitch"
scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 3.5 }
techStack:
  - layer: "Web"
    name: "TypeScript / React"
    confidence: confirmed
    evidence: "The engineering post says the desktop site is written in TypeScript and React"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "Mobile apps"
    name: "Kotlin / Swift"
    confidence: confirmed
    evidence: "The same post says Android is mostly Kotlin and iOS almost entirely Swift"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "TV app"
    name: "React Native"
    confidence: confirmed
    evidence: "The same post says Starshot, its platform for living rooms, uses React Native"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "Video in and out"
    name: "RTMP / HLS"
    confidence: confirmed
    evidence: "The same post says streams come in by RTMP and go out as HLS"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "Cloud"
    name: "Amazon Web Services"
    confidence: confirmed
    evidence: "The same post describes uses of S3, DynamoDB, SNS, SQS, Redshift, Kinesis and others"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
  - layer: "Chat"
    name: "IRC"
    confidence: confirmed
    evidence: "The same post says chat runs on IRC and handles hundreds of billions of messages a day"
    evidenceUrl: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Tier 1 subscription (one channel)", monthly: 700, inApp: { monthly: 900 } }
  note: "You pay for each streamer's channel, and the ads on that channel go away. Amazon Prime members can subscribe to one channel a month at no extra cost."
  sourceUrls:
    - "https://bloomeria.jp/blog/what-is-twitch-subscription"
    - "https://apps.apple.com/JP/app/id460177396"
sources:
  - label: "Streams Charts: the live streaming market in Q3 2026"
    url: "https://streamscharts.com/news/q3-2026-global-livestreaming-landscape"
    accessedAt: "2026-12-23"
  - label: "KAI-YOU: Tier 1 subs rise from ¥600 to ¥700 (2024-06-05, in Japanese)"
    url: "https://kai-you.net/article/89770"
    accessedAt: "2026-12-23"
  - label: "PC Watch: Tier 1 in the app becomes ¥900 (August 2024, in Japanese)"
    url: "https://pc.watch.impress.co.jp/docs/news/1617681.html"
    accessedAt: "2026-12-23"
  - label: "Bloomeria: sub prices and Prime subs (updated 2026-11-28, in Japanese)"
    url: "https://bloomeria.jp/blog/what-is-twitch-subscription"
    accessedAt: "2026-12-23"
  - label: "App Store: Twitch (in-app prices in Japan, in Japanese)"
    url: "https://apps.apple.com/JP/app/id460177396"
    accessedAt: "2026-12-23"
  - label: "Twitch blog: Sub Tokens on iPhone (2019-10-18)"
    url: "https://blog.twitch.tv/en/2019/10/18/available-now-subscribe-to-your-favorite-streamers-on-ios"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: tools for earning open to every streamer (2026-05-15, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/05/15/26938.html"
    accessedAt: "2026-12-23"
  - label: "PC Watch: revenue shares and the Plus Program (2024-01-25, in Japanese)"
    url: "https://pc.watch.impress.co.jp/docs/news/1563818.html"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: interview with Twitch at the Tokyo Game Show (2026-09-22, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/09/22/28121.html"
    accessedAt: "2026-12-23"
  - label: "gHacks: the opt-out for AI training, on by default (2026-08-14)"
    url: "https://www.ghacks.net/2026/08/14/twitch-adds-opt-out-for-amazon-ai-training-after-enrolling-all-creators-by-default/"
    accessedAt: "2026-12-23"
  - label: "The Next Web: class action over AI training and changed terms (August 2026)"
    url: "https://thenextweb.com/news/twitch-amazon-pandiscia-class-action-terms-rewrite-ai-training"
    accessedAt: "2026-12-23"
  - label: "BleepingComputer: an extension with 30K installs exposed login tokens (September 2026)"
    url: "https://bleepingcomputer.com/news/security/twitch-extension-with-30k-installs-exposes-users-oauth-tokens"
    accessedAt: "2026-12-23"
  - label: "Streamer.guide: the extension incident and the order of steps to take (2026-09-16)"
    url: "https://streamer.guide/blog/twitch-streamer-data-leak-browser-extension-2026"
    accessedAt: "2026-12-23"
  - label: "Twitch blog: the state of engineering (2023-09-28)"
    url: "https://blog.twitch.tv/en/2023/09/28/twitch-state-of-engineering-2023"
    accessedAt: "2026-12-23"
  - label: "PPC Land: the CEO's exit, sources of revenue and advertising (December 2026)"
    url: "https://ppc.land/twitch-ceo-dan-clancy-to-exit-with-no-successor-named/"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: Discord's chairman to be the new CEO (2026-12-04, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/12/04/28989.html"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: Twitch (history, exit from South Korea)"
    url: "https://en.wikipedia.org/wiki/Twitch_(service)"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Streams, recordings, clips and chat on your own channel"
      use: on
    - name: "Chat you write in someone else's channel"
      use: always
  note: "Since August 12, 2026 a setting that allows training of Amazon's generative AI has been on from the start for every account. You can turn it off under Security and Privacy in the settings. Chat written in another person's channel follows that streamer's setting, so the person who wrote it cannot stop it"
  sourceUrls:
    - "https://www.ghacks.net/2026/08/14/twitch-adds-opt-out-for-amazon-ai-training-after-enrolling-all-creators-by-default/"
incidents:
  - date: "2026-09-14"
    kind: "possible"
    via: "Twitch Enhanced Viewer | JeetBot, a browser extension made by others"
    summary: "A browser extension with about 30,000 users was sending the data that keeps you logged in to its developer's relay servers. It did not leak from Twitch's systems. The developer says there is no evidence of misuse and released a version that no longer sends it. Twitch made the exposed data unusable."
    advice: "Remove the extension, revoke connected apps, log out of all devices, and only then change your password."
    sourceUrls:
      - "https://bleepingcomputer.com/news/security/twitch-extension-with-30k-installs-exposes-users-oauth-tokens"
      - "https://streamer.guide/blog/twitch-streamer-data-leak-browser-extension-2026"
---

Twitch is Amazon's live streaming service, built around games. Watching is free and needs no account. What sets it apart from recorded video is that the person streaming and the people watching talk to each other in chat, there and then.

Its rules moved a lot in 2026. Anyone can now use the tools for earning money, a setting for AI training appeared, and the chief executive is about to change. This article draws on public information and concentrates on two things: **how viewers in Japan can pay without paying too much**, and **the settings streamers should look at today**.

## What the service is

People who stream are called streamers, and people who watch are viewers. Games are at the centre, but there are also streams of conversation, drawing, music and cooking.

:::fact
In July to September 2026, people watched 4.51 billion hours in total. That was 4% more than in the previous three months and the most since spring 2025. Games made up 76.9% of it. Among the main live streaming services its share was 14.2%, behind YouTube (43%) and TikTok LIVE (33.5%) (Streams Charts).
:::

By that number alone it is a third of YouTube's size. Twitch is still seen as the home of game streaming, probably because people come with a purpose. It is not where you watch whatever happens to drift past, but where you go to see a particular person's stream.

:::fact
Twitch counts Japan among its largest markets in the world. Interviewed at the Tokyo Game Show in September 2026, it said that use of clips, short cuttings from a stream, had grown by half worldwide in four months. It is also considering captions and translation (GameBusiness.jp).
:::

:::pull
A video lets you watch something that is over. Twitch lets you join something that is happening.
:::

::scorecard

## UX analysis

- **Watching starts at once.** Open the site and streams play, with no account. You need one only to write in chat or to follow someone.
- **Chat is half of the show.** The streamer reads the lines as they pass and answers on the spot. One remark from you can change what happens next, which recorded video cannot offer.
- **There are too many ways to support someone, and they confuse newcomers.** A monthly subscription, one-off Bits, gifts for other viewers: it is easy to press a button before you know what the word means. The next section sorts them out.
- **Ads cut in.** A stream can switch to an ad even at an exciting moment. On channels you subscribe to, ads usually disappear.
- **Being found is hard.** Lists run from most viewers to fewest, so beginners sink to the bottom. Short clips seen on other social networks are becoming the way in.

## The same support, at different prices

A subscription ("sub") supports a streamer you like every month. You can use their own emotes, and ads disappear from their streams. The price of the cheapest one, Tier 1, depends in Japan on **where you pay**.

| How you pay | Price in Japan | What to watch for |
| --- | --- | --- |
| In a browser, on a computer or a phone | Tier 1 ¥700, Tier 2 ¥1,400, Tier 3 ¥3,500 a month | Renews automatically every month |
| In the mobile app | Tier 1 ¥900 a month | ¥2,400 more over a year |
| A "Sub Token" bought in the iPhone app | ¥1,000 each | One token pays for one month of Tier 1; ¥300 more than in a browser |
| With Amazon Prime membership | No extra charge, one channel a month | Does not renew; press the button yourself each month |

:::fact
The browser price was announced in June 2024 to rise from ¥600 to ¥700. In October of that year the app price went from ¥730 on iPhone and ¥750 on Android to ¥900. The price of a Sub Token is the one shown in Japan's App Store in December 2026 (KAI-YOU, PC Watch, Bloomeria).
:::

To support the same person, **paying in a browser** costs least. If you already have Amazon Prime, use the free one first. If you do not use it, it does not carry over to the next month.

:::guess
What reaches the streamer probably does not change much with where you pay. The extra goes mainly to the app stores' fees. If you want your support to arrive as it is, that is one more reason to pay in a browser.
:::

Bits are one-off support sent in chat. In the App Store they start at 95 Bits for ¥300. Larger packs cost less per Bit, but anything you do not use just sits there, so start small.

## From streaming to being paid

This is where 2026 brought the biggest change.

:::fact
Since May 13, people who have only just begun can use subs, Bits, emotes and similar tools. Before that you had to meet conditions and become an Affiliate first. To move the money you have earned to a bank account, though, you still have to be an Affiliate or higher (GameBusiness.jp).
:::

The conditions for becoming an Affiliate were also eased from early June.

| In the last 30 days | Before | Now |
| --- | --- | --- |
| Followers | 50 | 25 |
| Hours streamed | 8 | 4 |
| Days streamed | 7 | 4 |
| Average viewers at once | 3 | 3, over 4 days |

You can be paid once you have $50. Until then you can spend what you have earned on Bits or gifts for others.

:::fact
Subs are normally split in half between the streamer and Twitch. If enough people keep subscribing you join the Plus Program and your share goes up: to 60% after three months in a row with 100 points, and to 70% with 300 points (PC Watch, January 2024).
:::

Half of a ¥700 Tier 1 sub is about ¥350. If 5 of your 25 followers subscribe, that is around ¥1,750 a month.

:::guess
The conditions were probably eased to keep beginners from giving up. The first sub matters more as encouragement than as money. An income you could live on takes far larger numbers. It is easier to keep going if you think of it at first as a hobby that pays back part of the cost of your equipment.
:::

## Streams and chat can train AI, and it is on from the start

If you stream, this is the setting to look at today.

:::fact
On August 12, 2026 a setting called "Training for Generative AI" appeared. It decides whether your channel's streams, recordings, clips, chat, and the images and text on your page may be used to train Amazon's generative AI. It is **on from the start for every account**, and there was no email or on-screen notice (gHacks).
:::

To stop it:

1. Open Settings from your icon at the top right.
2. Choose the Security and Privacy tab.
3. Turn off "Training for Generative AI".

Two things to know:

- **You cannot stop the use of chat you write in someone else's channel.** That follows the setting of the streamer whose room it is. Even if you only watch, what you write in chat may be used.
- **It is not clear what happens to what was used before.** The explanation covers only future training.

:::fact
AI used for captions, recommendations, choosing ads and stopping abuse runs whatever you choose here. Asked why it is not off at first, someone at Twitch answered that nobody would then switch it on. On August 20 a streamer in the US filed a class action, claiming among other things that the terms were changed without notice. These are claims; no court has ruled on them (gHacks, The Next Web).
:::

For how other services treat what you enter, see our [list of who trains AI on your input](/en/ai-training).

## Protecting your account

:::fact
On September 14, 2026 it was reported that a browser extension with about 30,000 users, "Twitch Enhanced Viewer | JeetBot", was sending the data that keeps you logged in to its own relay servers. It did not leak from Twitch's systems. The developer said this was how the extension loaded streams and that it had not explained it well enough, denied that there was evidence of misuse, and released a version (85.8.7) that no longer sends it. Twitch made the exposed data unusable (BleepingComputer, Streamer.guide).
:::

**Two-factor authentication does not stop this kind of theft.** What is stolen is the pass you hold after you have finished logging in. That pass can stay valid even after you change your password, so the order in which you fix things matters.

1. Remove the suspicious extension.
2. Under Connections in the settings, revoke apps you do not recognise.
3. Log out of all devices.
4. Only then change your password and turn on two-factor authentication.

This extension spread because it was handy: it removed ads and collected points for you. The handier an extension, the more likely it holds permission to read everything on the page. Check who made one before you install it.

## Technology

::techstack

Live streaming is harder than recorded video. With a recording there is time after the upload to prepare versions in different qualities. A live stream has to be turned into several qualities as it arrives, and delivered around the world within seconds.

:::fact
A streamer's video first reaches a nearby data centre, and from there goes to a central one. There, hundreds to thousands of servers turn it into several qualities and sizes. The results are copied from data centre to data centre, like the branches of a tree, until they have spread around the world. Recordings are kept in Amazon S3 (Twitch's engineering blog, 2023).
:::

Chat is no mere decoration either. It handles hundreds of billions of messages a day. It is built on IRC, a set of rules for chat that dates from the 1980s. Choosing something old made it easy for bots written by others to connect, and those bots have helped keep the rooms lively.

:::fact
The screens are written in TypeScript and React, the phone apps in Kotlin and Swift, and the TV app in React Native. The parts that handle payments and similar work are split into more than 40 small services. Twitch has more than 2,000 AWS accounts (same post).
:::

:::guess
In 2023 Twitch wrote that it was testing servers with chips made only for converting video, running at more than ten times the earlier scale. Converting a live stream takes the same work whether one person watches or ten thousand. The cost of streams that hardly anyone sees has probably weighed on Twitch's profits for a long time. To keep a place where anyone can stream, the cost of each stream has to come down.
:::

## Business model

Income comes from its share of subs and Bits, from advertising, and from sponsorship by companies. Amazon does not publish Twitch's sales or profit separately.

:::fact
In June 2025 the chief executive said that about two-thirds of revenue came from viewers paying streamers and about a third from advertising. A presentation to advertisers in May 2026 gave 5 million people streaming and more than 105 million watching each month. Whether it makes a profit has never been published. It cut about 900 jobs in total in 2023 and 2024, and in February 2024 it left South Korea, saying that network costs there were too high (PPC Land, Wikipedia).
:::

In 2026 it has been widening advertising and sponsorship. The programme that connects companies with streamers has tripled from the year before, and since August Affiliates can use it too. More ads bring streamers more income, but viewers leave more easily. Balancing the two is the job waiting for the next chief executive.

:::fact
Dan Clancy, chief executive since 2023, announced on December 2, 2026 that he would step down. His successor is Stephen Gillett, who has chaired Discord's board for six years and starts in January 2027. He leaves the Discord post at the start of the year. He says his first task will be to listen to streamers and viewers (GameBusiness.jp).
:::

:::guess
[Discord](/en/articles/discord) is widely used as the place where streamers and viewers gather between streams. With someone who knows both sides, features that connect the time before and after a stream may grow. Then again, nothing has been announced about prices or revenue shares changing soon.
:::

Competition is fierce. In the same three months Kick, known for giving streamers a larger share, grew its viewing time by 30.7%. A popular Spanish streamer has decided to take a major event to Netflix. In a service where people draw people, the move of a few shows up in the numbers.

## Summary

If you watch, pay in a browser. If you have Amazon Prime, use the free monthly sub first. Compared with paying in the app every month, a browser saves ¥2,400 a year in Japan, and the Prime sub saves ¥10,800.

If you stream, check "Training for Generative AI" under Security and Privacy. While you are there, go through your browser extensions and the list of connected apps.

If you want recordings to last and earn over time, [YouTube](/en/articles/youtube) suits you better. Twitch suits people who like talking there and then, and who can enjoy it even with a small audience.
