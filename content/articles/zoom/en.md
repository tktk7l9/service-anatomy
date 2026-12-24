---
service: "Zoom"
title: "The meeting company now sells what comes after the meeting: an anatomy of Zoom"
description: "Is there a reason to choose Zoom when you have Teams or Meet? From public information, we look at the 40-minute free plan and what Pro adds ($15.99 a month), AI at no extra charge, the serious flaws found in the summer of 2026 and the settings a host should check, whether meetings are used to train AI, and a stake in Anthropic estimated at about a third of the company's market value (as of December 23, 2026)."
lead: "Company computers come with Teams or Google Meet. Even so, Zoom's revenue from companies is growing at its fastest pace in more than three years. What it sells is no longer only meetings. Summaries, notes, phone: it takes on the work that follows a meeting, and is reaching into meetings held on rival services too. Who is fine with the free 40 minutes, and who has a reason to pay?"
category: productivity
tags: [video-conferencing, collaboration, ai, b2b, subscription, security]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-02-28"
    claim: "The results for Q3 of fiscal 2027 (August to October 2026) and the estimate of the Anthropic stake are treated as the latest; replace them with the full-year results expected in late February 2027 and re-check the prices in yen and dollars"
serviceUrl: "https://www.zoom.com/"
vendor: "Zoom Communications, Inc."
origin: "US"
heroTheme: "zoom"
scores: { product: 4.0, ux: 4.5, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Relaying video"
    name: "Multimedia Router (MMR)"
    confidence: likely
    evidence: "A technical article by Stream (2026-09-25) describes relay servers that forward each participant only what they need, without mixing or re-encoding"
    evidenceUrl: "https://getstream.io/blog/how-zoom-works/"
  - layer: "Video codecs"
    name: "H.264 / AV1"
    confidence: likely
    evidence: "The same article says AV1 is used when the device can handle it and H.264 otherwise, with up to four streams of different quality sent at once"
    evidenceUrl: "https://getstream.io/blog/how-zoom-works/"
  - layer: "Browser client"
    name: "WebRTC"
    confidence: likely
    evidence: "The same article says the browser client can run on standard WebRTC while the apps use their own variant"
    evidenceUrl: "https://getstream.io/blog/how-zoom-works/"
  - layer: "AI"
    name: "Zoom LLM / SLM + OpenAI + Anthropic + NVIDIA Nemotron"
    confidence: confirmed
    evidence: "The official announcement (2025-12-15) says its own models are combined with models from OpenAI and Anthropic and with open models"
    evidenceUrl: "https://investors.zoom.us/news-releases/news-release-details/zoom-launches-ai-companion-30-agentic-workflows-transforming"
  - layer: "Meeting encryption (optional)"
    name: "ML-KEM + X25519 / ECDH"
    confidence: confirmed
    evidence: "The official blog (updated 2026-12-03) says keys are exchanged with a hybrid of new and existing methods, to prepare for quantum computers"
    evidenceUrl: "https://www.zoom.com/ja/blog/guide-to-post-quantum-end-to-end-encryption"
  - layer: "Cloud"
    name: "Oracle Cloud Infrastructure"
    confidence: confirmed
    evidence: "Oracle's customer story says more than seven petabytes a day pass through its servers"
    evidenceUrl: "https://www.oracle.com/customers/zoom/"
  - layer: "Cloud"
    name: "AWS"
    confidence: likely
    evidence: "A technical article (2020-05-14) says AWS took on much of the traffic that Zoom's own data centres could not"
    evidenceUrl: "https://highscalability.com/a-short-on-how-zoom-works/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Pro", yearly: 21672 }
  note: "On the free plan a meeting ends after 40 minutes. Pro billed monthly was shown in dollars, at $15.99."
  sourceUrls:
    - "https://atsoho.com/apps/p/zoom-workplace"
    - "https://www.zoom.com/ja/products/collaboration-tools/zoom-workplace-pro/"
sources:
  - label: "Wikipedia: Zoom Communications (history, renaming, the 2020 security issues)"
    url: "https://en.wikipedia.org/wiki/Zoom_Communications"
    accessedAt: "2026-12-23"
  - label: "Zoom: Zoom Workplace Pro and how it differs from Basic (Japanese page)"
    url: "https://www.zoom.com/ja/products/collaboration-tools/zoom-workplace-pro/"
    accessedAt: "2026-12-23"
  - label: "@SOHO: Zoom Workplace prices in yen (checked 2026-07-28, in Japanese)"
    url: "https://atsoho.com/apps/p/zoom-workplace"
    accessedAt: "2026-12-23"
  - label: "tl;dv: Zoom pricing explained (updated 2026-11-23, prices checked in June, in Japanese)"
    url: "https://tldv.io/ja/blog/zoom-pricing/"
    accessedAt: "2026-12-23"
  - label: "Flat: limits of the free Zoom plan (2026-03-25, in Japanese)"
    url: "https://flat.social/ja/guides/zoom-pricing"
    accessedAt: "2026-12-23"
  - label: "ITmedia AI+: why use Zoom's AI when you have Teams and Meet (2026-04-28, in Japanese)"
    url: "https://www.itmedia.co.jp/aiplus/articles/2604/28/news061.html"
    accessedAt: "2026-12-23"
  - label: "Zoom: launch of AI Companion 3.0 (2025-12-15)"
    url: "https://investors.zoom.us/news-releases/news-release-details/zoom-launches-ai-companion-30-agentic-workflows-transforming"
    accessedAt: "2026-12-23"
  - label: "Zoom: what's new, including notes in Meet, Teams and Webex (Japanese page)"
    url: "https://www.zoom.com/ja/products/whats-new/"
    accessedAt: "2026-12-23"
  - label: "Zoom: AI whitepaper, data governance and privacy (Japanese page)"
    url: "https://library.zoom.com/technical-library/ja/ai/ai-whitepaper/data-governance-and-privacy"
    accessedAt: "2026-12-23"
  - label: "@IT: Zoom says it will not train AI without consent (2023-08-10, in Japanese)"
    url: "https://atmarkit.itmedia.co.jp/ait/articles/2308/10/news045.html"
    accessedAt: "2026-12-23"
  - label: "Cyber Security Agency of Singapore: critical flaw in Zoom for Windows (2026-07-16)"
    url: "https://www.csa.gov.sg/alerts-and-advisories/alerts/al-2026-090/"
    accessedAt: "2026-12-23"
  - label: "Malwarebytes: \"Zoomsday\" flaws let one participant attack another (2026-08-12)"
    url: "https://www.malwarebytes.com/blog/bugs/2026/08/zoomsday-flaws-could-let-one-zoom-participant-attack-another"
    accessedAt: "2026-12-23"
  - label: "Zoom: post-quantum end-to-end encryption (updated 2026-12-03, Japanese page)"
    url: "https://www.zoom.com/ja/blog/guide-to-post-quantum-end-to-end-encryption"
    accessedAt: "2026-12-23"
  - label: "Cyber Security News: outage after the zoom.us domain was blocked (April 2025)"
    url: "https://cybersecuritynews.com/global-zoom-outage/amp/"
    accessedAt: "2026-12-23"
  - label: "Stream: How Does Zoom Work? Inside Zoom's Architecture (2026-09-25)"
    url: "https://getstream.io/blog/how-zoom-works/"
    accessedAt: "2026-12-23"
  - label: "High Scalability: A Short on How Zoom Works (2020-05-14)"
    url: "https://highscalability.com/a-short-on-how-zoom-works/"
    accessedAt: "2026-12-23"
  - label: "Oracle: Zoom customer story"
    url: "https://www.oracle.com/customers/zoom/"
    accessedAt: "2026-12-23"
  - label: "Zoom results for Q3 of fiscal 2027, via Morningstar (2026-11-23)"
    url: "https://www.morningstar.com/news/globe-newswire/9883693/zoom-communications-reports-financial-results-for-the%20-third-quarter-of-fiscal-year-2027"
    accessedAt: "2026-12-23"
  - label: "24/7 Wall St.: about a third of Zoom's value is its Anthropic stake (2026-12-21)"
    url: "https://247wallst.com/investing/2026/12/21/about-a-third-of-zoom-stocks-entire-value-is-now-its-anthropic-stake/"
    accessedAt: "2026-12-23"
  - label: "Zoom: acquisition of Common Room (2026-07-02)"
    url: "https://www.zoom.com/en/blog/zoom-to-acquire-common-room/"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Meetings and chat (Zoom Workplace)"
      use: none
    - name: "Contact-centre products (Contact Center, Virtual Agent)"
      use: off
  note: "The official documentation says audio, video, chat, screen sharing and attachments are not used for training. Only customers of the contact-centre products can allow it (as of December 2026). We found no separate statement about the free plan."
  sourceUrls:
    - "https://library.zoom.com/technical-library/ja/ai/ai-whitepaper/data-governance-and-privacy"
---

Zoom is a service for talking face to face with people somewhere else. Open the link you were sent and you are in the meeting. In 2020, when much of the world could not go out, everyone started using it at once, and "to Zoom" became another way of saying to hold a meeting.

Six years on, company computers come with Teams or Google Meet. So why pay for Zoom? From public information, this article looks at what you get for free and what paying adds, the settings a host should check, how AI is handled, and an unexpected asset that is said to make up about a third of the company's value.

## Service overview

Zoom today is not only a meeting product. At its centre is Zoom Workplace, which bundles meetings, chat, phone, documents, short video clips and scheduling. In November 2024 the company dropped "Video" from its name, Zoom Video Communications.

:::fact
It began in April 2011, when Eric Yuan, who had led Webex engineering at Cisco, left with about 40 engineers. The service launched in January 2013 with a limit of 25 people per meeting. It went public on April 18, 2019 at $36 a share and rose more than 72% on the first day (Wikipedia).
:::

:::fact
Daily meeting participants grew from 10 million in December 2019 to 300 million in April 2020 (Oracle's customer story).
:::

It is also moving beyond meetings. In autumn 2025 it announced the purchase of BrightHire, which makes AI for job interviews, and in July 2026 it bought Common Room, which finds companies likely to buy. Both connect what was said in a meeting to the work of hiring and selling.

:::pull
What Zoom sells is moving from the meeting itself to what happens after it.
:::

::scorecard

## UX analysis

- **Guests do not get lost**. Opening the link is enough. For a meeting between companies, a class or a family gathering, you spend little time teaching the other side how to use it. This is the core of why it spread.
- **On a thin connection, the voice survives**. When the network gets worse, sharpness and smoothness of the picture go first. Spending less time staring at a frozen screen is a strength that no feature list shows.
- **Only the host has to think**. Waiting room, passcode, permission to share screens: the host decides a lot. The ease on the guest's side rests on settings on the host's side.
- **The window is getting crowded**. Chat, documents, phone and AI buttons have been added, and people who only want a meeting see things they do not need.
- **It cuts off at 40 minutes**. A free meeting ends just as the talk gets going. It is inconvenient, though some people like that it stops meetings from dragging on.

## What changes when you pay

First, see whether the free plan is enough.

| | Free (Basic) | Paid (Pro) |
| --- | --- | --- |
| Length of one meeting | Up to 40 minutes | Up to 30 hours |
| People in a meeting | Up to 100 | Up to 100 |
| Recording to the cloud | No | 10 GB per licence |
| AI such as meeting summaries | Not included, per the official table | Included at no extra charge |
| Short videos (Clips) | Five, up to 2 minutes each | No limit |

:::fact
The official product page we checked shows Pro at $15.99 per user a month when billed monthly. In Japan, a list by @SOHO based on the official pricing page (checked on July 28, 2026) shows ¥1,806 a month for Pro and ¥2,336 for Business, which allows 300 people, both on annual contracts. A year of Pro comes to ¥21,672.
:::

Sources disagree about the price. The comparison site tl;dv lists Pro at $16.99 billed monthly and $14.16 a month billed annually, as checked in June 2026. Decide by the amount shown when you sign up.

Descriptions of the 40 minutes differ too. The official table limits a free meeting to 40 minutes and we saw no difference by number of people. Some guides say one-to-one calls have no limit. For an important one-to-one talk, send the link for a second meeting in advance in case the first is cut off.

:::guess
The time limit depends on the plan of the person who hosts. People who only join do not have to pay. In a group of five, it is enough for the one who always hosts to have Pro. If you talk once or twice a month for about 30 minutes, the free plan is probably fine. If you go past 40 minutes several times a week, the price is small next to the trouble of rejoining each time.
:::

## Why choose Zoom when you have Teams or Meet

A company with Microsoft 365 or Google Workspace already has a meeting tool. Interviewed by ITmedia, Zoom's own managers gave two reasons to choose it.

- **No extra charge for AI**. With a paid licence you get AI that summarises meetings and answers questions about parts you missed. Microsoft 365 Copilot, the comparison in the article, costs about $30 per user a month.
- **Phone is built in**. A company can move its phone lines to Zoom and have calls transcribed and summarised. The editors add that Teams has a phone feature too, but that a carrier must be chosen separately for outside calls.

:::fact
In December 2025 Zoom launched AI Companion 3.0, which works in a browser. It searches meeting summaries, transcripts and files in Google Drive and OneDrive together and writes out what to do next. For people without a paid plan, the AI is sold on its own for $10 a month (Zoom).
:::

The other change is that Zoom now reaches into other companies' meetings. Its note-taking feature, My Notes, also works in Google Meet, Microsoft Teams and Webex. Even when Zoom is not chosen as the place to meet, it wants to be where the record and summary are kept. [Granola](/en/articles/granola), which works with any meeting app, aims at the same spot.

:::guess
Giving AI away at no extra charge also means that costs rise the more people use it. ITmedia's article says it remains to be seen how long this can last. If free AI is what makes you sign a long contract, bear in mind that the terms may change at renewal.
:::

## Settings a host should check

In the summer of 2026, serious flaws were found in Zoom one after another.

:::fact
On July 16 a Singapore government agency warned about a flaw in Zoom for Windows (CVE-2026-53412), rated 9.8 out of 10. An attacker who was not logged in could have taken over accounts across the network. Versions before 7.0.0 are affected.

On August 12, three flaws in the feature for drawing on a shared screen were published under the name "Zoomsday". One participant in a meeting could have attacked another. Zoom Workplace on computers and phones is fixed in 7.1.5, or 7.0.6 for the 7.0 line (Malwarebytes).
:::

Before you host, look at four things.

1. **Update the app**. If a computer has not been updated for a long time, do it before joining. If you will not use Zoom for a while, removing it is fine too.
2. **Use a waiting room or a passcode**. This keeps strangers out. A different link for each meeting also stops people from coming in through an old one.
3. **Turn off what you do not use**. Drawing, whiteboard, remote control and file transfer can be off when they are not needed. This matters most for open events that anyone can join.
4. **For real secrets, use stronger encryption**. With end-to-end encryption on, even Zoom cannot read the contents.

:::fact
With end-to-end encryption, cloud recording, My Notes and chat that continues after the meeting are not available. Everyone must join from the Zoom app or a Zoom Room. It also supports methods designed for the age of quantum computers (Zoom, updated December 3, 2026).
:::

Here you trade convenience for secrecy. Leaving everyday meetings as they are and switching only for personnel or contract talks is a realistic split.

There is also the newer worry of whether the other person is who they seem to be. In April 2026 Zoom announced that it would work with World ID, which proves that someone is human, against AI that imitates faces. If you are being rushed about money or a contract, the surest step is to hang up and call back on a number you already know.

## Tech stack

::techstack

What makes video meetings hard is that the combinations of video multiply as people join.

:::fact
According to a technical article, Zoom's relay servers do not merge or re-encode video. Each participant's device sends up to four streams of different quality, and the server picks and forwards only the one that suits each viewer's window size and connection. A call between two people can connect directly without a server (Stream, September 25, 2026).
:::

The heavy work is shared among everyone's devices rather than done by the server, so servers stay light and can handle many meetings. Together with quickly spreading the overflow to AWS and Oracle's cloud, this is how it held up when use grew thirtyfold in 2020. Oracle says it took nine hours from deployment to live production.

:::fact
Even so, it can stop for unexpected reasons. On April 16, 2025, it was unavailable around the world for about two hours. Zoom's machines were running, but its address, zoom.us, had been blocked after a miscommunication between the companies that manage the domain (Cyber Security News).
:::

## Business model

Zoom lives on monthly and yearly fees. They split into large company contracts and plans that individuals and small firms buy on the web.

| August to October 2026 | Revenue | Change from a year earlier |
| --- | --- | --- |
| Companies (Enterprise) | $805.4 million | Up 8.6% |
| Bought on the web (Online) | $485.3 million | Down 0.6% |
| Total | $1,290.6 million | Up 4.9% |

:::fact
On average 2.8% of web customers leave each month, slightly more than the 2.7% of a year earlier. 4,732 companies paid more than $100,000 over the past year. In December 2026 Zoom also began paying a dividend of $0.25 a share (results of November 23, 2026).
:::

If 2.8% leave every month, about three in ten are replaced over a year (our calculation). Among individuals, those arriving and those leaving roughly cancel out. Growth comes from companies, where Zoom adds AI, phone and contact-centre tools to raise what each one pays.

:::fact
Another asset is its shares in the AI company Anthropic. Zoom invested $51 million in May 2023 and added $300.9 million during 2026. 24/7 Wall St. estimates that at the December 18 share price the stake is worth about $8.2 billion, or about 36% of Zoom's market value of $22.98 billion. That is before tax, the shares cannot be sold right away, and it is not a figure Zoom has published.
:::

:::guess
The main business grows about 5% a year, yet the company's value swings with the price of a company it invested in. For users, one reading is that Zoom is not under pressure to raise prices in a hurry. Then again, a rising share price does not make meetings easier to use. To judge whether it will last, whether company contracts keep growing is probably a better sign than the stock.
:::

## Are your meetings used to train AI?

Officially, no.

:::fact
Zoom's documentation says it does not use customers' audio, video, chat, screen sharing or attachments to train its own or other companies' AI models, except where the account settings allow it. As of December 2026, only customers of two contact-centre products can choose to allow it. Models from OpenAI and Anthropic are used for summaries and other features, and Zoom says those companies do not keep the contents, apart from limited exceptions such as detecting abuse.
:::

The promise has a history. In August 2023, wording in the terms of service was read as letting Zoom train AI on meetings. After the uproar, Zoom said it would not do so without consent.

Not being used for training is different from leaving no record, though. Summaries and transcripts stay with whoever hosted the meeting. If there is something you would rather not have written down, it is fine to ask at the start whether AI notes are running. Other services are covered in the [list of whether input trains AI](/en/ai-training).

## Summary

If 40 minutes is enough, stay on the free plan. If you talk for longer several times a week, only the person who hosts needs Pro. If your company already uses Teams or Meet, the reason to reconsider is less the quality of the meetings than AI and phone at no extra charge.

Whichever way you use it, there is one thing you can do today: open the Zoom app and check for updates. The flaws found in the summer of 2026 are closed if you have updated.
