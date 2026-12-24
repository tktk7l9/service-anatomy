---
service: "Dropbox"
title: "The same Plus plan costs ¥14,400 or ¥19,200 a year: how to buy Dropbox, and what ends in 2027"
description: "Dropbox stores and syncs files for more than 700 million registered users. We look at the free plan and its limits of 2 GB and three devices, a price that differs by ¥4,800 a year depending on where you buy in Japan, how someone got into about 5,000 accounts in August 2026 and what to do, the end of Dash in February 2027, and whether your files train AI (as of December 23, 2026)."
lead: "In Japan, Plus costs ¥14,400 if you pay for a year in a browser and ¥19,200 if you pay monthly on an iPhone. In August 2026 someone entered about 5,000 accounts through another company's member site. In 2027 the AI tool Dash ends and the terms change. Here is how to buy without overpaying, and how to keep your files safe."
category: productivity
tags: [subscription, cloud, rust, data-center, collaboration]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-12"
    claim: "From this day, people who pay monthly begin to lose access to Dash. Check that the plan for its end has not changed"
  - date: "2027-02-12"
    claim: "The day Dash ends. Check whether the new screens have reached more countries, and rewrite"
  - date: "2027-03-31"
    claim: "Check that prices inside the iPhone app (Simple ¥900, Plus ¥1,600) and the yearly price in a browser have not changed"
serviceUrl: "https://www.dropbox.com/"
vendor: "Dropbox, Inc."
origin: "US"
heroTheme: "dropbox"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 3.5 }
techStack:
  - layer: "File storage"
    name: "Magic Pocket"
    confidence: confirmed
    evidence: "The engineering blog describes it as the storage system in its own data centres"
    evidenceUrl: "https://dropbox.tech/infrastructure/seventh-generation-server-hardware"
  - layer: "Servers and drives"
    name: "AMD EPYC / SMR HDD"
    confidence: confirmed
    evidence: "The engineering blog names the CPU and says over 99% of the storage fleet uses SMR drives"
    evidenceUrl: "https://dropbox.tech/infrastructure/seventh-generation-server-hardware"
  - layer: "Sync engine"
    name: "Rust"
    confidence: confirmed
    evidence: "The engineering blog says it was rewritten from Python to Rust"
    evidenceUrl: "https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine"
  - layer: "Outside AI"
    name: "OpenAI"
    confidence: confirmed
    evidence: "Listed among the third parties that receive information in the privacy policy FAQ"
    evidenceUrl: "https://help.dropbox.com/ja-jp/security/privacy-policy-faq"
  - layer: "Outside cloud"
    name: "Amazon Web Services / Google Cloud"
    confidence: confirmed
    evidence: "The same list includes Amazon Web Services and Google"
    evidenceUrl: "https://help.dropbox.com/ja-jp/security/privacy-policy-faq"
sources:
  - label: "Dropbox: results for the third quarter of 2026 (2026-11-05)"
    url: "https://www.morningstar.com/news/business-wire/20261105521246/dropbox-announces-third-quarter-2026-results"
    accessedAt: "2026-12-23"
  - label: "The Next Web: the founder steps down (2026-05-26)"
    url: "https://thenextweb.com/news/dropbox-ceo-drew-houston-steps-down-ashraf-alkarmi"
    accessedAt: "2026-12-23"
  - label: "Dropbox help: how many devices you can link (in Japanese)"
    url: "https://help.dropbox.com/ja-jp/account-access/computer-limit"
    accessedAt: "2026-12-23"
  - label: "Dropbox help: how long deleted files are kept (in Japanese)"
    url: "https://help.dropbox.com/ja-jp/account-settings/data-retention-policy"
    accessedAt: "2026-12-23"
  - label: "Dropbox help: what Dropbox Simple is"
    url: "https://help.dropbox.com/plans/dropbox-simple"
    accessedAt: "2026-12-23"
  - label: "LUFT: prices of Dropbox in yen (in Japanese)"
    url: "https://www.luft.co.jp/media/dropbox-pricing-plans/"
    accessedAt: "2026-12-23"
  - label: "App Store: Dropbox (in-app prices in Japan, in Japanese)"
    url: "https://apps.apple.com/JP/app/id327630330"
    accessedAt: "2026-12-23"
  - label: "PricingSaaS: Dropbox prices and their history (as of 2026-10-26)"
    url: "https://pricingsaas.com/companies/dropbox"
    accessedAt: "2026-12-23"
  - label: "BleepingComputer: accounts breached through a Lenovo flaw (2026-09-02)"
    url: "https://bleepingcomputer.com/news/security/dropbox-accounts-breached-through-lenovo-email-verification-flaw"
    accessedAt: "2026-12-23"
  - label: "9to5Mac: scope of the breach and what the company said (September 2026)"
    url: "https://9to5mac.com/2026/09/01/dropbox-login-breach-seemingly-caused-by-egregious-authentication-failure/"
    accessedAt: "2026-12-23"
  - label: "Dropbox help: revised terms and privacy policy (from 2027-01-01, in Japanese)"
    url: "https://help.dropbox.com/ja-jp/security/terms-service-privacy-policy"
    accessedAt: "2026-12-23"
  - label: "Dropbox help: Dash is retiring (2027-02-12)"
    url: "https://help.dropbox.com/installs/dash-deprecation"
    accessedAt: "2026-12-23"
  - label: "Dropbox help: the new experience and its use of AI (updated 2026-12-22)"
    url: "https://help.dropbox.com/installs/dropbox-new-experience"
    accessedAt: "2026-12-23"
  - label: "Dropbox help: Dropbox Passwords discontinued (2025-10-28, in Japanese)"
    url: "https://help.dropbox.com/ja-jp/installs/dropbox-passwords-discontinuation"
    accessedAt: "2026-12-23"
  - label: "Dropbox help: privacy policy explained (updated 2024-04-08, in Japanese)"
    url: "https://help.dropbox.com/ja-jp/security/privacy-policy-faq"
    accessedAt: "2026-12-23"
  - label: "Dropbox engineering blog: seventh-generation hardware (2025-07-02)"
    url: "https://dropbox.tech/infrastructure/seventh-generation-server-hardware"
    accessedAt: "2026-12-23"
  - label: "Dropbox engineering blog: rewriting the sync engine (2020-03-09)"
    url: "https://dropbox.tech/infrastructure/rewriting-the-heart-of-our-sync-engine"
    accessedAt: "2026-12-23"
  - label: "StockStory: key points of the third-quarter 2026 earnings call"
    url: "https://stockstory.org/us/stocks/nasdaq/dbx/news/earnings-call/dbx-q3-2026-deep-dive-ai-initiatives-and-tigris-acquisition-shift-growth-narrative"
    accessedAt: "2026-12-23"
  - label: "Dropbox Help: cancelling or changing an individual plan (Japanese page)"
    url: "https://help.dropbox.com/ja-jp/billing/cancel-subscription"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Documents you store and their metadata (Dropbox's own models)"
      use: always
  note: "Dropbox says its own models, used to improve search or summarise documents, may be trained on users' documents and metadata, and describes no way to refuse only this training. What is sent to outside AI companies such as OpenAI is not used to train their models, it says"
  sourceUrls:
    - "https://help.dropbox.com/ja-jp/security/privacy-policy-faq"
    - "https://help.dropbox.com/installs/dropbox-new-experience"
incidents:
  - date: "2026-09-01"
    kind: "takeover"
    via: "Lenovo ID, the member site of Lenovo"
    summary: "Through a flaw in how Lenovo's member site checked email addresses, someone entered about 5,000 accounts between August 4 and 21 and downloaded files from about 1,500 of them. Dropbox passwords were not broken."
    advice: "Check the linked devices and browsers in the settings and remove any you do not recognise. Turn on two-step verification."
    sourceUrls:
      - "https://bleepingcomputer.com/news/security/dropbox-accounts-breached-through-lenovo-email-verification-flaw"
      - "https://9to5mac.com/2026/09/01/dropbox-login-breach-seemingly-caused-by-egregious-authentication-failure/"
upcoming:
  - date: "2027-01-01"
    kind: "terms"
    title: "New terms of service and privacy policy"
    summary: "Revised terms and a revised privacy policy take effect. For most people, Dropbox says, they explain current practice more clearly and do not change how data is used."
    sourceUrls:
      - "https://help.dropbox.com/ja-jp/security/terms-service-privacy-policy"
  - date: "2027-02-12"
    kind: "ending"
    title: "Dash, the AI search tool, ends"
    summary: "Dropbox Dash, which searches all of a company's information, ends, and its index and chat history are deleted. People who pay monthly lose access on their renewal date between January 12 and February 12."
    advice: "If you want to keep your chat history, ask Dropbox support for it before February 12. Files stored in Dropbox are not affected."
    sourceUrls:
      - "https://help.dropbox.com/installs/dash-deprecation"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Plus", yearly: 14400, inApp: { monthly: 1600, yearly: 15400 } }
    - { name: "Professional", yearly: 24000 }
  note: "The free plan has 2 GB and up to three devices. Inside the app you can also choose Simple, 500 GB at ¥900 a month."
  sourceUrls:
    - "https://www.luft.co.jp/media/dropbox-pricing-plans/"
    - "https://apps.apple.com/JP/app/id327630330"
cancellation:
  plan: "Paid plans for individuals"
  ends: period-end
  refund: none
  note: "It works to the last day of the billing cycle, then becomes Basic with 2 GB. If you are over that, syncing and sharing can stop, and Dropbox may delete files if it stays that way, so move them first. If you joined through the App Store or Google Play, cancel there."
  sourceUrls:
    - "https://help.dropbox.com/ja-jp/billing/cancel-subscription"
---
Dropbox lets you open the files on your computer or phone the same way from any other device. It began in 2007 and has more than 700 million registered users. Its idea was sync that anyone could use: change a file in one place, and it changes in the other.

Today Dropbox is in the middle of a big change. Its founder has decided to step down as CEO, and its AI tool, Dash, ends in February 2027. In the summer of 2026, someone got into about 5,000 accounts by way of a computer maker's member site. This article uses public information to look at where free ends and paid begins, how the price depends on where you sign up, and how to guard against unwanted logins.

## Service overview

:::fact
Dropbox has more than 700 million registered users (The Next Web, May 2026). Of these, 18.2 million pay, and revenue for July to September 2026 was $637.3 million, up 0.5% on the year (Dropbox results, November 5, 2026).
:::

Divide one by the other and fewer than 3 people in 100 pay. The rest use the free plan, Basic.

| Plan | Storage | Devices you can link | How long deleted files can be restored |
| --- | --- | --- | --- |
| Basic (free) | 2 GB | 3 | 30 days |
| Simple | 500 GB | 3 | Not stated |
| Plus | 2 TB | No limit | 30 days |
| Family (up to 6 people) | 2 TB shared | No limit | 30 days |
| Professional | 3 TB | No limit | 180 days |

:::fact
Device limits, restore periods and the storage of Simple are from Dropbox's help pages. The other storage figures are from LUFT, a Japanese site that explains apps.
:::

::scorecard

## Who can live with 2 GB for free?

A few hundred photos from a current phone fill 2 GB, so it is too small as a home for pictures. It is enough if you only move documents and notes between two or three devices.

The three-device wall comes sooner than you expect. A phone, a home computer and a work computer, and you are done. For a fourth, use a browser: opening Dropbox on the web does not count as a device.

:::pull
Sync is not a backup. Delete a file on one device and it disappears from the others too. You have 30 days to bring it back, on Plus as well as on the free plan.
:::

Get this wrong and you lose files that matter.

- **Keep one more copy of anything you cannot lose.** An external drive or another service will do.
- **If you notice you deleted something by mistake, restore it the same day.** After 30 days you cannot do it yourself.
- **For work, consider Professional, which gives you 180 days.** Mistakes found at the end of a month or a quarter may be too late for 30.

## The same plan costs different amounts depending on where you buy

The prices below are for Japan. The pattern is the same as with many apps: buying inside the phone app costs more.

:::fact
Inside the iPhone app in Japan, Simple is ¥900 a month, Plus is ¥1,600 a month or ¥15,400 a year, Family is ¥2,800 a month and Professional is ¥2,600 a month (App Store, as of November 2026). If you pay for a year in a browser, Plus works out at ¥1,200 a month and Professional at ¥2,000 (LUFT). In the United States, Plus is $11.99 a month, or $9.99 a month when billed for a year (PricingSaaS, October 2026).
:::

| How you buy Plus in Japan | Paid in a year | More than the cheapest way |
| --- | --- | --- |
| One year in a browser | ¥14,400 | ¥0 |
| One year on an iPhone | ¥15,400 | ¥1,000 |
| Monthly on an iPhone | ¥19,200 | ¥4,800 |

Look twice at Simple as well. ¥900 a month for 500 GB is ¥10,800 a year. Add ¥3,600 and you reach Plus, with four times the storage and no device limit. When your phone is full and you feel like tapping the button at once, open a browser first and compare.

:::fact
Simple is sold only inside the iPhone and Android apps, and only in some countries. If you cancel, you go back to the free Basic plan at the end of the period you paid for (help page).
:::

## Someone got into 5,000 accounts

:::fact
Between August 4 and 21, 2026, someone entered Dropbox accounts and in some cases viewed or downloaded files. No password was broken. The member site of the computer maker Lenovo had a flaw in how it checked who owned an email address, so a person could register with someone else's. Dropbox trusted a Lenovo member to be that person and let them in. About 5,000 accounts were entered, and files were downloaded from about 1,500 of them (BleepingComputer, 9to5Mac).
:::

Dropbox ended every session opened through Lenovo and now asks for the Dropbox password as well. The owners did nothing wrong: the way in was one they may never have used. There are still things you can check yourself.

- **In the security settings, look at the devices and browsers that are linked.** Remove any you do not recognise.
- **Turn on two-step verification.** It leaves fewer ways in than a password alone.
- **Do not store copies of ID, contracts or lists of passwords.** If you must, lock the file itself.

:::guess
Signing in with another company's account is convenient, but you also take on the weakness of that company's checks. People often do not know which companies are connected to their account. It seems wise to assume that the more you connect, the thinner your protection becomes.
:::

Leaks disclosed by other services are in our [list of leaks by service](/en/incidents).

## What changes in 2027

:::fact
Revised terms of service and a revised privacy policy take effect on January 1, 2027. For most people, Dropbox says, they explain current practice more clearly and do not change how data is used or shared (help page).
:::

:::fact
Dropbox Dash, an AI tool for searching all of a company's information, ends on February 12, 2027. Its search index and chat history are deleted after that. Only the chat history can be kept, and you have to ask support for it before then. People who pay monthly lose access on their renewal date between January 12 and February 12 (help page).
:::

AI features move into Dropbox itself. Most of the world will have to wait for them.

:::fact
For now, only teams that are billed in the United States, the United Kingdom or Australia and use English can have the new screens. You can also go back to the old ones and not use AI (help page).
:::

Dropbox Passwords, a tool for storing passwords, also ended on October 28, 2025 (help page). Dropbox's extra features do not always last. You are less likely to be caught out if you rely only on the basics: a place to keep files.

## UX analysis

- **It works like an ordinary folder.** There is nothing new to learn. After 19 years, this is still its greatest strength.
- **One link is enough to hand over a file.** The other person does not have to sign up. For sending large files to clients, it is still easy.
- **Free users feel the limits clearly.** With 2 GB and three devices, the plan is built to make you decide early whether to pay or leave.
- **Names and features change often.** Some, such as Dash and Passwords, ended within a few years.

For writing documents together, [Google Workspace](/en/articles/google-workspace) or [Notion](/en/articles/notion) is quicker. Dropbox suits work where files made in special software, such as photos, video and drawings, have to be passed on exactly as they are.

## Are your files used to train AI?

Two things need to be kept apart here.

:::fact
Dropbox's explanation of its privacy policy (updated April 8, 2024) says that its own models, used to improve search results or summarise documents, may be trained on users' documents and metadata. The page describes no way to refuse only this training. What is sent to outside AI companies such as OpenAI, on the other hand, is not used to train their models and is deleted from their servers, according to the page about the new screens.
:::

Not handing content to outsiders and using it to improve its own features are different things. If this bothers you, lock sensitive files before you store them. You can also choose a service built so that even the company cannot see inside, such as [Proton](/en/articles/proton). Compare other services in our [list of who trains AI on your content](/en/ai-training).

## Tech stack

::techstack

Dropbox is known as the company that left the big cloud providers and built its own warehouse.

:::fact
In 2015 it moved the data of its US users from outside hosts to data centres it runs itself. That was over 90% of the roughly 600 PB it held. It now runs tens of thousands of servers and millions of drives, and more than 99% of its storage uses SMR drives, which write in a way that packs in more data (Dropbox engineering blog, July 2, 2025).
:::

:::guess
In the business of keeping files, the cost of the place to keep them decides the profit. Owning costs money at first, but with enough volume each unit gets cheaper. That 80% of revenue remains as gross profit appears to owe much to this choice.
:::

:::fact
The part that syncs files on your device was rewritten from Python to Rust in 2020. It took about four years, partly because the old one had no reliable way to tell that a moved file was still the same file. Millions of simulated situations are tested every day (Dropbox engineering blog, March 9, 2020).
:::

## Business model

Almost all of its income is monthly or yearly fees.

:::fact
In July to September 2026, 18.2 million people paid, an average of $138.76 a year each. Gross margin was 80.6% and operating margin 27.5%. Free cash flow for the three months came to $251.8 million (Dropbox results).
:::

It is very profitable, but it is not growing. Paying users rose by only about 20,000 in three months.

:::fact
On May 26, 2026, founder Drew Houston, CEO for 19 years, announced that he would step down. His successor is Ashraf Alkarmi, who joined in November 2024, and for now the two share the post (The Next Web). In October the company decided to cut about 9% of its staff. On November 5 it launched DBX Agent Cloud, which sells data storage to companies that build AI, and said it would buy Tigris Data, a company in the same field, for about $350 million (Dropbox results, StockStory).
:::

:::guess
Apple, Google and Microsoft, which make the phones and computers, include storage of their own from the start. Winning more individuals is hard, so Dropbox seems to have chosen to sell its warehouse and its skill at moving data to companies that build AI. Do not expect prices for individuals to fall much.
:::

For users, two things matter. There is little reason to worry that the company will collapse soon, and new features will mostly be aimed at teams at work.

## Conclusion

If you only want a place for phone photos, look first at the storage that came with your phone: iCloud on an iPhone, Google on Android. It is already connected, so there is less to do.

Dropbox is for people who move large files, exactly as they are, between devices from different makers. If that is you, pay for a year in a browser. And keep one more copy of anything you cannot afford to lose.
