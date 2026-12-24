---
service: "WhatsApp"
title: "Reaching people without giving out your number: an anatomy of WhatsApp"
description: "WhatsApp is a free app for messages and calls used by 3.3 billion people a month. From public information, we look at how it differs from LINE, usernames that hide your phone number, settings that stop account takeovers, WhatsApp Plus (¥239 a month in Japan), ads in the Updates tab, whether chats are used to train AI, the rewrite in Rust and the EU order on rival AI (as of December 23, 2026)."
lead: "When you connect with people abroad, the first question is not about LINE but about WhatsApp. Its oldest assumption is now changing: people can reach you by a name, without your phone number. Meanwhile ads have arrived, a paid plan has appeared and an AI button sits on the screen. Can an address book of 3.3 billion people stay quiet?"
category: consumer-app
tags: [messaging, encryption, privacy, advertising, subscription, rust]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "Usernames are described as still rolling out in stages; check whether everyone has them and rewrite"
serviceUrl: "https://www.whatsapp.com/"
vendor: "Meta Platforms, Inc."
origin: "US"
heroTheme: "whatsapp"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Checking photos and videos"
    name: "Rust"
    confidence: confirmed
    evidence: "The official engineering blog (2026-01-27) says about 160,000 lines of C++ were replaced with about 90,000 lines of Rust and shipped to all users"
    evidenceUrl: "https://engineering.fb.com/2026/01/27/security/rust-at-scale-security-whatsapp/"
  - layer: "Server"
    name: "Erlang"
    confidence: likely
    evidence: "Wikipedia, citing press coverage, says it is written in Erlang"
    evidenceUrl: "https://en.wikipedia.org/wiki/WhatsApp"
  - layer: "Message encryption"
    name: "Signal Protocol"
    confidence: likely
    evidence: "An article on the EU report says connecting apps must use encryption equivalent to the Signal Protocol"
    evidenceUrl: "https://ppc.land/metas-2026-dma-report-reveals-whatsapp-ads-a-eu200m-fine-and-a-defiant-stance-on-personalized-advertising/"
  - layer: "AI on private chats"
    name: "Private Processing"
    confidence: likely
    evidence: "Coverage of the November 2026 flaws describes a check that the server runs on trusted hardware"
    evidenceUrl: "https://cybersecuritynews.com/whatsapp-android-flaws/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "WhatsApp Plus", monthly: 239 }
    - { name: "Meta One Core", monthly: 949 }
  note: "Messages and calls are free. Meta One Core also includes the paid features of Instagram and Facebook."
  sourceUrls:
    - "https://gigazine.net/news/20260916-meta-one"
sources:
  - label: "Wikipedia: WhatsApp (history, bans by country, events of 2025 and 2026)"
    url: "https://en.wikipedia.org/wiki/WhatsApp"
    accessedAt: "2026-12-23"
  - label: "TNW: WhatsApp Plus in testing, 3.3 billion users, business revenue (2026-04-20)"
    url: "https://thenextweb.com/news/whatsapp-plus-instagram-premium-subscription-meta"
    accessedAt: "2026-12-23"
  - label: "Luft: WhatsApp and LINE compared, and how to start (as of 2026-09-22, in Japanese)"
    url: "https://www.luft.co.jp/media/what-is-whatsapp/"
    accessedAt: "2026-12-23"
  - label: "WhatsApp: usernames FAQ (Japanese page)"
    url: "https://www.whatsapp.com/usernames-faq?lang=ja"
    accessedAt: "2026-12-23"
  - label: "Cyber Security News: username reservations open (2026-06-29)"
    url: "https://cybersecuritynews.com/whatsapp-username-feature-2/"
    accessedAt: "2026-12-23"
  - label: "MacRumors: usernames become active for some users (2026-07-17)"
    url: "https://www.macrumors.com/2026/07/17/whatsapp-rolling-out-new-username-feature/"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Meta One and Plus plan prices in Japan (2026-09-16, in Japanese)"
    url: "https://gigazine.net/news/20260916-meta-one"
    accessedAt: "2026-12-23"
  - label: "WhatsApp: what WhatsApp Plus adds (Japanese page)"
    url: "https://www.whatsapp.com/plus?lang=ja"
    accessedAt: "2026-12-23"
  - label: "Meta: ads in the Updates tab and the data they use (June 2025)"
    url: "https://about.fb.com/news/2025/06/helping-you-find-more-channels-businesses-on-whatsapp/"
    accessedAt: "2026-12-23"
  - label: "PPC Land: ads in the EU and links with other messengers (report of March 2026)"
    url: "https://ppc.land/metas-2026-dma-report-reveals-whatsapp-ads-a-eu200m-fine-and-a-defiant-stance-on-personalized-advertising/"
    accessedAt: "2026-12-23"
  - label: "Neowin: EU says Meta must restore rival chatbots' access (2026-06-10)"
    url: "https://www.neowin.net/news/eu-says-meta-must-restore-rival-chatbots-access-to-whatsapp/"
    accessedAt: "2026-12-23"
  - label: "Meta: generative AI features and your information (September 2023, updated 2025-11-21)"
    url: "https://about.fb.com/news/2023/09/privacy-matters-metas-generative-ai-features/"
    accessedAt: "2026-12-23"
  - label: "EFF: What WhatsApp's \"Advanced Chat Privacy\" Really Does (September 2025)"
    url: "https://eff.org/deeplinks/2025/09/what-whatsapps-advanced-chat-privacy-really-does"
    accessedAt: "2026-12-23"
  - label: "SecurityWeek: WhatsApp fixes flaw uncovered while disrupting scam campaign (2026-11-20)"
    url: "https://www.securityweek.com/whatsapp-fixes-flaw-uncovered-while-disrupting-scam-campaign/"
    accessedAt: "2026-12-23"
  - label: "Cyber Security News: three flaws and the fixed versions (2026-11-21)"
    url: "https://cybersecuritynews.com/whatsapp-android-flaws/"
    accessedAt: "2026-12-23"
  - label: "Al Jazeera: Meta apps restored after a widespread outage (2026-12-14)"
    url: "https://www.aljazeera.com/economy/2026/12/14/instagram-facebook-whatsapp-restored-after-a-widespread-outage-hit-users"
    accessedAt: "2026-12-23"
  - label: "Engineering at Meta: Rust at scale for WhatsApp security (2026-01-27)"
    url: "https://engineering.fb.com/2026/01/27/security/rust-at-scale-security-whatsapp/"
    accessedAt: "2026-12-23"
  - label: "WhatsApp blog: lock your backup with a fingerprint or face (2025-10-30, in Japanese)"
    url: "https://blog.whatsapp.com/encrypting-your-whatsapp-chat-backup-just-got-easier?lang=ja"
    accessedAt: "2026-12-23"
  - label: "Meta results for Q3 2026, via Morningstar (2026-10-21)"
    url: "https://www.morningstar.com/news/pr-newswire/20261021sf75627/meta-reports-third-quarter-2026-results"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Messages with family and friends"
      use: none
    - name: "What you say to Meta AI, and messages shared with AI"
      use: on
  note: "Meta says it does not train on the contents of private messages. Parts that anyone in the chat shares with the AI may be used. To refuse, you send an objection form from Meta's privacy pages."
  sourceUrls:
    - "https://about.fb.com/news/2023/09/privacy-matters-metas-generative-ai-features/"
    - "https://eff.org/deeplinks/2025/09/what-whatsapps-advanced-chat-privacy-really-does"
---

WhatsApp is a free app for messages and calls that you can start with just a phone number. In Japan [LINE](/en/articles/line) is far more familiar, but worldwide WhatsApp has 3.3 billion users a month. Many people in Japan install it only when a hotel abroad, an overseas client or a friend in another country asks, "Do you have WhatsApp?"

Its foundations are now shifting. A way to connect without giving out your number has begun, ads have arrived, and there is a paid plan. From public information, this article looks at what has changed and what is worth setting, with an eye on people who use it from Japan.

## Service overview

What it does resembles the basic part of LINE: text, photos, voice, video calls and groups. While LINE spread through stickers and shops' official accounts, WhatsApp grew by sticking to one thing, talking at once to people in your address book.

:::fact
The company was set up in February 2009 by Jan Koum and Brian Acton, formerly of Yahoo, and the app came out that May. In February 2014 Facebook, now Meta, announced it would buy it for $19 billion. In January 2016 the fee of $1 a year was dropped (Wikipedia).
:::

:::fact
It passed 3 billion monthly users in May 2025, and an article from April 2026 puts the figure at 3.3 billion. None of the material we checked gives a number for Japan alone.
:::

There are countries where it does not work.

:::fact
On February 11, 2026, Russia blocked WhatsApp completely. It had at least 100 million users there (Wikipedia).
:::

:::pull
If LINE is the front door to daily life in Japan, WhatsApp is an address book that crosses borders.
:::

::scorecard

## UX analysis

- **With a number, you can start at once**. Choose your country and enter the six digits you receive. If the other person is in your address book and uses WhatsApp, you can talk without adding them as a friend.
- **You can see how far a message got**. Sent, delivered and read are shown by the number and colour of check marks. People used to LINE's single "read" mark need to learn this first.
- **Encrypted from the start**. One to one or in a group, text or call, only the sender and the receivers can read or hear it. There is no setting to look for.
- **It leaned on phone numbers**. Join a group and strangers can see your number. In 2026 an answer to this worry finally arrived.
- **AI and ads have moved in**. The list of chats is as quiet as before, but the Updates tab next to it now carries ads, and an AI button has appeared.

## Connecting without giving out your number

On June 29, 2026, WhatsApp opened reservations for usernames. Tell someone the name you chose, and they can reach you without seeing your phone number.

:::fact
A name has 3 to 35 characters: letters, digits, periods and underscores. There is no directory to search, so only people who know the exact name can contact you. If you add a "username key", first-time contacts need both the name and the key. A phone number is still required to register and use the app (WhatsApp).
:::

To reserve one, open Settings, Account, Username in the latest version. In July, some people who had reserved a name found it active. WhatsApp says it is rolling out in stages around the world from the second half of 2026. If yours is not active yet, you can still claim the name.

:::guess
A phone number is hard to change once it is known. For a buyer at a flea market, someone you met once on a trip or a business enquiry, handing over a name is safer than a number. The same applies to impostors, though, who can now approach you without showing a real number. It is probably wise to look at the card shown for a first contact, which lists things like their country and groups you share, before you reply.
:::

Research had already shown the weakness of using phone numbers as the key.

:::fact
In 2025, Austrian researchers reported that by using the feature that checks whether a number is registered about 100 million times an hour, they could collect the numbers of about 3.5 billion people. Meta put a fix in place in October (Wikipedia).
:::

## Settings for using it safely

The contents of your chats are protected. That is why attackers go after the account itself.

1. **Never tell anyone the six digits**. This holds even if the person says they are family or support staff. With that code, they can take over your account.
2. **Do not scan QR codes found outside the official site**. Someone else's device can end up linked to your account. The app has a list where you can check linked devices.
3. **Lock your backup too**. Chats are encrypted between devices, but whether the backup to Google or iCloud is encrypted is your choice. It is under Settings, Chats, Chat backup. Since October 2025 your fingerprint, face or screen lock can serve as the key. If you choose a password or a 64-digit key instead and lose it, the backup cannot be restored.
4. **Keep the app up to date**. The flaws below are closed if you have updated.

:::fact
In November 2026 WhatsApp disclosed three flaws. One, in the Android app, revealed a device's IP address when a message posing as a reply to an ad was merely displayed, and is believed to have been used in a scam. It is fixed in 2.26.17.4 and later. WhatsApp says it saw no sign that the other two were used (SecurityWeek, Cyber Security News).
:::

Encryption hides what you said. Whom you contacted, and when, is another matter.

:::fact
An FBI document reported in 2021 said that WhatsApp hands over user information, including contacts, in response to warrants and similar orders (Wikipedia).
:::

For people who want to leave no trace of their connections either, there is [Signal](/en/articles/signal), which collects as little as possible.

## The paid plan and ads

For ordinary use it stays free. What has changed is around it.

| | Price in Japan | What you get |
| --- | --- | --- |
| WhatsApp | Free | Messages, calls, groups, encryption |
| WhatsApp Plus | ¥239 a month | Pin 20 chats instead of 3, plus colours, icons, ringtones and a schedule for notifications |
| Meta One Core | ¥949 a month | The Plus plans of WhatsApp, Instagram and Facebook, and more use of Meta AI |

Bought separately, the three Plus plans cost ¥239, ¥319 and ¥319 a month, or ¥877 together. Core costs ¥72 more. Only people who want to make more images with AI need to choose it.

:::fact
Ads arrived in June 2025. They appear only in the Updates tab, where Channels and Status live, and not among your chats. They are chosen using things such as your country or city, language, the channels you follow and how you react to ads. Meta says it does not use chats, calls or the groups you are in (Meta).
:::

:::guess
If you connect WhatsApp to Instagram and Facebook through Accounts Center, more information can be used for ads. Managing everything in one place is convenient, but if you want to keep your messaging app separate, not connecting it is an option.
:::

## Tech stack

::techstack

In an app where photos and videos arrive from strangers, the part that opens files is the most exposed. WhatsApp rebuilt it.

:::fact
According to the official engineering blog, the part that checks and prepares video and other files went from about 160,000 lines of C++ to about 90,000 lines of Rust (the two counts are not made the same way). Many of Meta's serious flaws had come from mistakes in handling memory in C and C++. The new version has reached all users, and the company says it is also better in speed and memory use.
:::

It is also working on a hard problem: having AI summarise chats that stay encrypted. Private Processing runs the AI on special hardware that cannot be looked into, so that even Meta's staff cannot read the chats.

:::fact
One of the flaws disclosed in November 2026 was in the check that this system relies on. Under certain conditions, someone inside Meta could have slipped past it. WhatsApp says it was not abused and has fixed the apps (Cyber Security News).
:::

Staying up is part of what a messaging app must do. On December 14, 2026, it went down across much of the world together with Instagram and Facebook. Agree on a second way to reach the people who matter.

## Business model

It is free for individuals because companies pay.

:::fact
Messages that companies send, such as booking confirmations and delivery notices, cost money. Since July 2025 they are charged per message rather than per conversation. At the end of 2025 this was running at more than $2 billion a year, up 54% from a year earlier (TNW).
:::

:::fact
In Meta's accounts, paid messages and monthly plans fall under "other revenue", separate from ads. It came to $1,097 million in July to September 2026, up from $690 million. That is less than 2% of Meta's total of $64,601 million.
:::

With 3.3 billion users, direct income is still small. That is why Meta keeps adding ads, paid plans and AI that answers for shops. The EU, however, stopped it from keeping that entrance for its own AI alone.

:::fact
Meta banned other companies' AI, such as ChatGPT and Copilot, from running inside WhatsApp. It later let them back for a fee, but in June 2026 the European Commission said the fee was so high that it amounted to a ban, and ordered Meta to restore the terms that applied before October 15, 2025. It is an interim order until the antitrust investigation ends (Neowin).
:::

In the EU, people can also exchange messages between WhatsApp and other apps. BirdyChat and others were connected in November 2025. We found no statement that users in Japan can use this.

## Are chats used to train AI?

Chats with family and friends are not. What you show to an AI is a different matter.

:::fact
Meta says it does not use the contents of private messages with family and friends to train AI. However, if anyone in the chat chooses to share messages with the AI, that part may be used for training (Meta, update of November 21, 2025). Exchanges in which someone calls "@Meta AI" are not end-to-end encrypted either (EFF).
:::

A claim once spread that AI would read all your chats unless you changed a setting. EFF says it is false. The setting, Advanced Chat Privacy, stops people from exporting the chat, stops photos from being saved automatically and turns off some AI features. It is worth switching on for groups that matter. You can compare other services in the [list of whether input trains AI](/en/ai-training).

## Summary

For family and friends inside Japan, there is little reason to move from LINE. If you expect to deal with people abroad, install it and confirm your number before you leave, so you are not stuck when you arrive.

If you already use it, there are three things to do today: reserve a username, encrypt your backup and update the app. The ¥239 Plus plan can wait until three pinned chats are no longer enough.
