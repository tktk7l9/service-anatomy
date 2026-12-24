---
service: "Telegram"
title: "Is it true that nobody can read it? What Telegram protects and what it hands over"
description: "Telegram is a messaging app used by a billion people. We look at why ordinary chats and groups are not end-to-end encrypted, what is given to authorities, what to think when someone says \"let's move to Telegram\" and where to get help in Japan, the settings to change first, the ¥650-a-month paid plan, the countries and stores that stopped it in 2026, and its revenue and losses (as of December 23, 2026)."
lead: "People often say that Telegram is anonymous and safe. In fact, ordinary chats sit on the company's servers, and phone numbers and IP addresses are handed over under a court order. In Japan it is also known as the place where criminal recruiters move their targets. It pays to know in advance what is protected and what is not."
category: consumer-app
tags: [messaging, encryption, privacy, open-source, advertising, subscription]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-02-28"
    claim: "Check restrictions by country (Russia, Iraq, Jordan), the proceedings against the founder in France and Russia, and whether full-year results for 2025 are out"
  - date: "2027-03-31"
    claim: "Check the price in Japan's App Store (¥650 a month), whether the News screen has reached free users, and whether Dictator has left beta"
serviceUrl: "https://telegram.org/"
vendor: "Telegram FZ-LLC"
origin: "AE"
heroTheme: "telegram"
scores: { product: 4.0, ux: 4.0, tech: 4.0, business: 3.0 }
techStack:
  - layer: "Protocol"
    name: "MTProto 2.0"
    confidence: confirmed
    evidence: "The technical FAQ describes it as Telegram's own protocol"
    evidenceUrl: "https://core.telegram.org/techfaq"
  - layer: "Encryption"
    name: "AES (IGE) / SHA-256 / Diffie-Hellman"
    confidence: confirmed
    evidence: "The same FAQ explains how keys are made for ordinary and secret chats"
    evidenceUrl: "https://core.telegram.org/techfaq"
  - layer: "Library for building apps"
    name: "TDLib"
    confidence: confirmed
    evidence: "The official page says it takes care of networking, encryption and storage, and that the bot service runs on it"
    evidenceUrl: "https://core.telegram.org/tdlib"
  - layer: "Desktop app"
    name: "Qt"
    confidence: confirmed
    evidence: "The official list of apps describes the desktop version as Qt-based"
    evidenceUrl: "https://telegram.org/apps"
  - layer: "AI summaries"
    name: "Cocoon"
    confidence: likely
    evidence: "Described as running on Cocoon, a network that computes without exposing the content"
    evidenceUrl: "https://www.adgully.com/post/24714/pavel-durov-unveils-telegram-news-feed-for-premium-users-at-blockchain-life-2026"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Telegram Premium", monthly: 650 }
  note: "This is the price inside the iPhone app."
  sourceUrls:
    - "https://apps.apple.com/JP/app/id686449807"
sources:
  - label: "Telegram: FAQ"
    url: "https://telegram.org/faq"
    accessedAt: "2026-12-23"
  - label: "Telegram: privacy policy (revised August 21, 2026)"
    url: "https://telegram.org/privacy"
    accessedAt: "2026-12-23"
  - label: "Matthew Green's blog: ordinary chats and groups are not end-to-end encrypted (2024-08-25)"
    url: "https://blog.cryptographyengineering.com/2024/08/25/telegram-is-not-really-an-encrypted-messaging-app/"
    accessedAt: "2026-12-23"
  - label: "ESET: settings worth changing in Telegram (updated 2026-12-15)"
    url: "https://eset.com/blog/en/home-topics/privacy-and-identity-protection/telegram-privacy-explained"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: what was handed over under a court order (2026-10-20, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2149499.html"
    accessedAt: "2026-12-23"
  - label: "House of Councillors research paper: anonymous and fluid criminal groups (2026-08-06, in Japanese)"
    url: "https://www.sangiin.go.jp/jpn/shiryo/chousa/rippou_chousa/backnumber/2026pdf/20260806146.pdf"
    accessedAt: "2026-12-23"
  - label: "Trend Micro: Japan's criminal marketplace on Telegram (2025-11-12, in Japanese)"
    url: "https://www.trendmicro.com/ja_jp/research/25/k/japans-criminal-marketplace-on-telegram.html"
    accessedAt: "2026-12-23"
  - label: "Kanagawa Prefectural Police: for people who have applied to a criminal job post (in Japanese)"
    url: "https://www.police.pref.kanagawa.jp/ps/suijyou/entry_10.html"
    accessedAt: "2026-12-23"
  - label: "Aichi Prefectural Police: how criminal job posts work and where to get advice (in Japanese)"
    url: "https://www.pref.aichi.jp/police/anzen/R06yarunayamibaito.html"
    accessedAt: "2026-12-23"
  - label: "Cybernews: the flaw in the desktop version, fixed in 7.2.9 (2026-10-09)"
    url: "https://cybernews.com/security/one-click-telegram-desktop-exploit-hijacks-accounts/"
    accessedAt: "2026-12-23"
  - label: "Tezkun: Durov says the voice message flaw was fixed in the summer (2026-12-08)"
    url: "https://tezkun.uz/en/technology/2026/12/08/durov-telegram-voice-message-vulnerability-fixed-in-summer-1386"
    accessedAt: "2026-12-23"
  - label: "App Store: Telegram (prices in Japan, in Japanese)"
    url: "https://apps.apple.com/JP/app/id686449807"
    accessedAt: "2026-12-23"
  - label: "AdminHub: Telegram Premium prices and ways to buy (updated 2026-12-22)"
    url: "https://adminhub.tools/blog/telegram-premium-price/"
    accessedAt: "2026-12-23"
  - label: "Meduza: a news feed for paying users (2026-12-02)"
    url: "https://meduza.io/en/news/2026/12/02/telegram-launches-algorithmic-news-feed-with-channel-recommendations-for-premium-users"
    accessedAt: "2026-12-23"
  - label: "Meduza: trying out the AI agent Dictator (2026-12-23)"
    url: "https://meduza.io/en/feature/2026/12/23/meet-dictator-telegram-s-new-ai-agent-while-everyone-was-busy-talking-about-chatgpt-and-claude-pavel-durov-quietly-launched-his-own-ai-tool-we-put-it-to-the-test"
    accessedAt: "2026-12-23"
  - label: "Tonarism: the brief removal from the App Store and Apple's explanation (2026-08-04, in Japanese)"
    url: "https://www.apple-hacks.com/entry/telegram-app-store-removed-csam"
    accessedAt: "2026-12-23"
  - label: "Telegram: technical FAQ (MTProto)"
    url: "https://core.telegram.org/techfaq"
    accessedAt: "2026-12-23"
  - label: "Telegram: TDLib"
    url: "https://core.telegram.org/tdlib"
    accessedAt: "2026-12-23"
  - label: "Telegram: apps and their source code"
    url: "https://telegram.org/apps"
    accessedAt: "2026-12-23"
  - label: "TradingView: revenue and loss in the first half of 2025 (2026-01-06)"
    url: "https://www.tradingview.com/news/cointelegraph:01e9ad089094b:0-telegram-revenue-jumps-to-870m-in-h1-2025-2b-full-year-target-ft/"
    accessedAt: "2026-12-23"
  - label: "QuantLogix: prospects of a listing and proceedings in two countries (2026-08-15)"
    url: "https://quantlogix.ai/briefing/quantlogix-ipo-brief-telegram-2026-08-15"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: Telegram (users, restrictions by country, history)"
    url: "https://en.wikipedia.org/wiki/Telegram_(software)"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "All accounts"
      use: unstated
  note: "The privacy policy (revised August 21, 2026) does not say whether anything is used to train AI. It says the content of private chats and contacts are not used for ads"
  sourceUrls:
    - "https://telegram.org/privacy"
---

Telegram is a messaging app. A billion people use it, and in much of the world it has become a place to read the news. In Japan it is known for something else as well: the app that criminals use to stay in touch with the people they recruit.

The same belief follows it in both cases. "On Telegram I am anonymous and nobody can read this." Less than half of that is true. This article reads public information about **what is protected and what is handed over**, and **what to think when someone says "let's move to Telegram"**.

## Service overview

You register with a phone number and exchange text, photos, voice and large files. So far it is like any other app. What sets it apart is how many people it can gather.

| What you can do | Limit |
| --- | --- |
| Talk in a group | Up to 200,000 people |
| Broadcast to many people through a channel | No limit on subscribers |
| Send a file | Up to 2 GB each, or 4 GB on the paid plan |
| Read the same chats on a computer, a tablet and a phone | All at the same time |

:::fact
In March 2025 it announced that more than a billion people use it each month. The development team is based in Dubai. The company says private messaging is free and that its income comes from advertising and a paid plan (Wikipedia, Telegram's FAQ).
:::

Chats live on the company's servers rather than on one device. That is why your old conversations appear as they were when you change phones. The same convenience is the other side of a weakness in how they are protected, which comes next.

:::pull
Your old chats all appear on a new device because all of them are on the company's servers.
:::

::scorecard

## UX analysis

- **Fast and light**. It uses its own protocol so that messages get through on a weak signal. The desktop version is nimble too.
- **Packed with features**. Scheduled messages, editing after sending, folders for chats. Several things that cost money on [LINE](/en/articles/line) are free here.
- **Nothing marks an unprotected chat**. The screen does not tell you that a chat, as it comes, has no end-to-end encryption. The strongly encrypted "secret chat" is something you have to choose yourself.
- **Strangers can reach you**. People can find you by phone number or name, and may add you to groups without asking. Change the settings early.
- **Little guidance in Japanese**. The finer points of features and terms have to be read in English.

## What is protected and what is handed over

Ordinary chats are encrypted between the app and the server. Nobody can read them on the way. The company, however, holds the keys on the server side.

| Kind of chat | End-to-end encryption | Where it is stored |
| --- | --- | --- |
| Ordinary one-to-one chat | No | The company's servers |
| Groups and channels | No | The company's servers |
| Secret chat | Yes | Only on the two devices. Not visible on your other devices |
| Calls | Yes | Not stored |

You start a secret chat from the "…" menu on the other person's page. It works for two people only, never for groups, and the other person has to be online when you start it (an explanation by the cryptographer Matthew Green, and ESET).

:::fact
According to the official policy, it may keep IP addresses, devices used and a history of name changes for up to 12 months. If it receives a court order confirming that someone is a suspect in a crime that violates its terms, it may give that person's IP address and phone number to the authorities (Telegram's privacy policy, revised August 2026).
:::

This does not exist only on paper.

:::fact
Since its founder, Pavel Durov, was arrested in France in August 2024, more data has gone to authorities. In 2024 data on more than 2,200 people was handed over in the US alone. In October 2026 US court records showed that it had supplied an account ID, phone number, IP address and times. The content of messages was not included (INTERNET Watch).
:::

If you want the content protected, [Signal](/en/articles/signal), where everything is end-to-end encrypted from the start, suits you better. For ordinary contact with family and friends, one-to-one chats on LINE and [WhatsApp](/en/articles/whatsapp) are protected end to end as well.

## When someone says "let's move to Telegram"

You find a job or an investment on social media, and halfway through you are told to move to Telegram or Signal. The Japanese police list this as a clear sign of danger.

:::fact
The pattern is always the same. A post offers "high pay" and "cash today". Applicants are moved to Telegram or Signal, asked for identity documents, an address and details of their family, and threatened if they refuse. Of the 6,679 people arrested in 2025 for fraud, robbery and other crimes thought to be the work of anonymous groups, about 30% had been drawn in by a post on social media (a research paper of Japan's House of Councillors, August 2026).
:::

It is not too late even after you have sent your ID.

:::fact
The police ask people to come forward "at whatever stage", and say they protect both the person and their family. In Japan the number for advice is #9110. In an emergency call 110 (Kanagawa and Aichi prefectural police).
:::

- **No job or investment needs you to change apps**. A proper company contacts you with its name and phone number.
- **Never sell or lend a bank account, a SIM or an ID**. Japanese bank accounts have been found wanted on Telegram for ¥300,000 to ¥500,000 or more (Trend Micro, November 2025). Whoever hands one over is guilty too.
- **If you find it on a family member's phone, ask first**. Many people use it with friends abroad, for games or for technical communities. Having it is not wrong in itself.

## If you use it, change these settings first

Open "Privacy and Security" in the settings and go through it from the top.

1. **Phone number**. Set who can see it to "Nobody". At first, people who have you in their contacts can.
2. **Groups**. Let only your contacts add you. This keeps you out of unknown investment groups.
3. **Two-step verification**. Add a password of your own to the code sent by SMS. A stolen code is then not enough.
4. **Active sessions**. Log out any device you do not recognise.

Never tell anyone a code you receive, even if the message says it is for your security.

:::fact
In desktop versions before 7.2.9, clicking one crafted link could let someone take over your account. Version 7.2.9 of September 17, 2026 fixed it. No misuse has been reported, and Telegram says there was virtually no risk (Cybernews).
:::

In December another flaw was widely discussed, in which playing a crafted voice message was dangerous. It lay in a component that many apps use, and Durov says Telegram fixed it over the summer. In both cases **an up-to-date version is all you need**.

## Do you need the paid plan?

Telegram Premium costs ¥650 a month in Japan's App Store.

:::fact
You can send files of up to 4 GB, turn voice into text, and see no ads. In December a "News" screen, which lines up the channels you follow with recommended ones, was added for paying users only. Buying it from the official bot is cheaper because there is no app store fee, but the price differs by country (App Store, AdminHub, Meduza).
:::

If you only want to stay in touch, you do not need it. For people who read many foreign news channels every day, translation and summaries are useful.

December also brought a beta of Dictator, an AI that carries out tasks on your computer. It can search your chats and pick out things to do and files. Secret chats are out of its reach. A journalist who tried it needed about two hours to set it up, and found the case for trusting it with personal data unconvincing (Meduza). There is no hurry to install it.

## One day it may not work

Telegram is also an app that countries and stores often stop.

| When | What happened |
| --- | --- |
| February 2026 | Russia restricted it |
| June | India blocked it for a time, saying leaked exam papers were being passed around |
| August 4 | It vanished from the App Store for about an hour. Apple said sexual images of children had been found |
| November 16 | Iraq and Jordan banned it |

:::fact
Telegram says it closed more than 337,900 groups and channels linked to sexual images of children in 2026 (Wikipedia). Nobody outside has verified that number.
:::

It is better not to rely on it alone for work or family. Before you travel, check that it works where you are going.

## Tech stack

::techstack

What stands out most is that it wrote its own rules for communication.

:::fact
The protocol, called MTProto, is meant to deliver reliably over weak mobile connections and to send large files fast. For secret chats and calls, only the two devices create a key, which the company does not know. In a call, read the four emoji on the screen to each other: if they match, nobody is listening in between (Telegram's technical FAQ).
:::

The source code of the apps is public, and anyone can check that the version in the stores is the same as the published one. The code of the servers is not public.

:::guess
Leaving most chats without end-to-end encryption looks like a choice for convenience. Opening the same chat on several devices, or searching old talk in a group of 200,000, is much easier to build when the server holds it in a readable form.
:::

## Business model

For a long time it ran on its founder's money and on loans. Now it earns from advertising, the paid plan, and agreements tied to a cryptocurrency.

:::fact
Revenue for January to June 2025 was $870 million, up 65% from a year earlier. About a third came from agreements tied to the cryptocurrency Toncoin. At the same time, the falling value of the Toncoin it held led to a net loss of more than $220 million. The figures are unaudited (Financial Times, reported by TradingView).
:::

It treats personal data a little differently from other services that live on ads. Ads appear in places such as public channels with 1,000 or more subscribers, matched to the topic. The company says it does not use private chats or contacts for ads. The privacy policy we checked does not say whether anything is used to train AI.

:::fact
Proceedings against the founder continue in two countries. In France he is under investigation over, among other things, not doing enough to prevent crime. In summer 2026 Russia accused him of aiding terrorism. Neither has led to a conviction. The company has reportedly told investors that legal issues must be settled before it can list its shares (Wikipedia, Meduza, QuantLogix).
:::

An app used by a billion people hangs on the decisions and the position of one founder. For something you want to use for years, that is the hardest part to predict.

## Summary

Telegram is excellent for telling many people something and for gathering many people: foreign news, technical communities, large files.

As a tool for keeping secrets it falls short in the state it comes in. If it would hurt you to have something read, say it on Signal.

And when someone with a job or an investment says "let's move to Telegram", end the conversation there. If you are in Japan and have already sent your ID, call #9110 now.
