---
title: "Signal vs Telegram: named together, protected in opposite ways"
description: "We compare Signal and Telegram from the user's side: whether the company can read your chats, what is handed over when a court asks, group sizes and file limits, who sees your phone number, where the money comes from, and what to think when someone tells you to move there. Based on public information as of December 23, 2026."
lead: "Both are called apps with strong secrecy. Yet ordinary chats and groups on Telegram sit on the company's servers, with the company holding the keys. Signal has no way to read yours. This comparison is meant to keep you from mistaking a tool for gathering people for a tool for keeping secrets."
slugA: "signal"
slugB: "telegram"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-03-31"
    claim: "Check Telegram's price in Japan (¥650 a month), Signal's paid backups ($1.99 a month), group limits and restrictions by country"
sources:
  - label: "Matthew Green's blog: how ordinary chats and groups on Telegram are encrypted (2024-08-25)"
    url: "https://blog.cryptographyengineering.com/2024/08/25/telegram-is-not-really-an-encrypted-messaging-app/"
    accessedAt: "2026-12-23"
  - label: "Telegram: privacy policy (revised August 21, 2026)"
    url: "https://telegram.org/privacy"
    accessedAt: "2026-12-23"
  - label: "Telegram: FAQ"
    url: "https://telegram.org/faq"
    accessedAt: "2026-12-23"
  - label: "EFF: how to use Signal (reviewed 2026-06-15)"
    url: "https://ssd.eff.org/module/how-to-use-signal"
    accessedAt: "2026-12-23"
  - label: "Signal Support: group chats"
    url: "https://support.signal.org/hc/articles/360007319331-Group-chats"
    accessedAt: "2026-12-23"
  - label: "Signal Support: linked devices"
    url: "https://support.signal.org/hc/en-us/articles/360007320551"
    accessedAt: "2026-12-23"
  - label: "Signal: government requests and its responses"
    url: "https://signal.org/bigbrother/"
    accessedAt: "2026-12-23"
  - label: "Signal blog: what it costs to run (2023-11-16)"
    url: "https://signal.org/blog/signal-is-expensive/"
    accessedAt: "2026-12-23"
  - label: "TechCrunch: free and paid backups on Signal (2025-09-08)"
    url: "https://techcrunch.com/2025/09/08/signal-introduces-free-and-paid-backup-plans-for-your-chats"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: what Telegram handed over under a court order (2026-10-20, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2149499.html"
    accessedAt: "2026-12-23"
  - label: "TradingView: Telegram's revenue and loss in the first half of 2025 (2026-01-06)"
    url: "https://www.tradingview.com/news/cointelegraph:01e9ad089094b:0-telegram-revenue-jumps-to-870m-in-h1-2025-2b-full-year-target-ft/"
    accessedAt: "2026-12-23"
  - label: "App Store: Telegram (prices in Japan, in Japanese)"
    url: "https://apps.apple.com/JP/app/id686449807"
    accessedAt: "2026-12-23"
  - label: "Aichi Prefectural Police: how criminal job posts work and where to get advice (in Japanese)"
    url: "https://www.pref.aichi.jp/police/anzen/R06yarunayamibaito.html"
    accessedAt: "2026-12-23"
  - label: "Kanagawa Prefectural Police: for people who have applied to a criminal job post (in Japanese)"
    url: "https://www.police.pref.kanagawa.jp/ps/suijyou/entry_10.html"
    accessedAt: "2026-12-23"
---

In Japanese news, [Signal](/en/articles/signal) and [Telegram](/en/articles/telegram) are often named together as "apps with strong secrecy". Inside, they are built in almost opposite ways.

The short answer: **choose Signal to say things you do not want read. Choose Telegram to gather many people, follow announcements and send large files**. Telegram is a poor choice if your reason is that it is safe. This page explains why, from what we could confirm as of December 23, 2026.

## Can the company read it?

| | Signal | Telegram |
| --- | --- | --- |
| Ordinary one-to-one chats | No | Built so that it could |
| Group chats | No | Built so that it could |
| Specially protected chats | Everything, from the start | Only when you choose a "secret chat", and only between two people |
| Calls | No | No |
| Where chats are kept | On your own devices. Optional backups are encrypted there first | On the company's servers |

:::fact
Ordinary Telegram chats and groups are encrypted between the app and the server, and the company holds the keys. There is no way to make a group end-to-end encrypted. On Signal, text, groups and attachments are all end-to-end encrypted (the cryptographer Matthew Green, EFF).
:::

"Could" does not mean "always does". Telegram says it does not use the content of chats for ads. What differs is the reason you are protected: on Telegram a promise, on Signal the design.

:::pull
Telegram promises not to look. Signal has no way to look.
:::

## What is handed over when asked

| | Signal | Telegram |
| --- | --- | --- |
| What it can hand over | When you registered and the day you last connected | Phone number and IP address |
| Records it keeps | Only those two | IP addresses, devices used and more, for up to 12 months |
| When | When a court orders it, for example | When a court order confirms someone is a suspect in a crime that violates the terms |

:::fact
In 2024 Telegram handed over data on more than 2,200 people in the US alone. Court records made public in October 2026 show an account ID, phone number, IP address and times. The content of messages was not included (INTERNET Watch).
:::

The idea that crimes cannot be traced holds for neither app. If the other person's phone is seized, the conversation is on it.

## How much you can do

Here Telegram is far bigger.

| | Signal | Telegram |
| --- | --- | --- |
| Group size | Up to 1,000 | Up to 200,000 |
| Channels for announcements | None | No limit on subscribers |
| Files | Enough for photos and documents | Up to 2 GB each, 4 GB on the paid plan |
| Devices that show the same chats | One phone and up to five linked devices | Any number, with all past chats |
| When you link a new device | You can copy all chats and the last 45 days of media | Everything on the server simply appears |

:::guess
The gap in convenience comes from the gap in protection. If chats sit on a server, any device can open them and the talk of 200,000 people can be searched. If you decide not to keep them there, everything takes a little more work. Neither side is being lazy. They chose different things.
:::

## Can you use it without showing your number?

Both need a phone number to register. What differs is whether others see it at first.

:::fact
On Signal, who can see your number is set to "Nobody" from the start. Who can find you by your number starts as "Everybody", so change it if that bothers you (EFF, June 2026). On Telegram, people who have you in their contacts can see your number. On both you can connect by username alone (Telegram's FAQ).
:::

If you use Telegram, change two things first: who can see your number, and who can add you to groups. The second keeps you out of unknown investment groups.

## Where the money comes from

| | Signal | Telegram |
| --- | --- | --- |
| Run by | A US nonprofit | A company based in Dubai |
| Income | Donations, and backups at $1.99 a month | Ads, a paid plan at ¥650 a month in Japan, and agreements tied to a cryptocurrency |
| Ads | None | In public channels and similar places |

:::fact
Telegram's revenue for January to June 2025 was $870 million, with a loss of more than $220 million caused by the falling value of the cryptocurrency it held. The figures are unaudited (Financial Times, reported by TradingView). Signal estimated that it needs about $50 million a year and raises it through donations (Signal's blog).
:::

Neither is sure to last. Signal could suffer if donations dry up, and Telegram from the cases against its founder or bans by governments. Keep the phone numbers of people who matter to you as well.

## When someone tells you to move there

The two are named together in Japan because of criminal recruiting. Apply for a "well-paid" job on social media and you are told to move to one of them.

:::fact
Police list being steered to particular messaging apps as a sign of criminal recruiting. They say they protect people and their families who come forward, even after an ID has been sent. In Japan the number for advice is #9110 (Aichi and Kanagawa prefectural police).
:::

This says nothing about the quality of the apps. Journalists, lawyers and people who work with other countries use them every day. The danger is **the person who tries to move you to another app in the middle of talk about work or money**.

## How to choose

- **Private talk with family or friends**: Signal.
- **A protected chat among three or more**: Signal. Groups on Telegram are not protected.
- **Foreign news or technical communities**: Telegram.
- **Sending long videos or large documents**: Telegram, but nothing secret.
- **Ordinary contact with family and friends in Japan**: neither. [LINE](/en/articles/line), where they already are, is quicker. Our [comparison of LINE and Signal](/en/compare/line-vs-signal) covers how they protect you.

Many people keep both and give them different jobs. If you do, settle one rule: **no secrets on Telegram**.
