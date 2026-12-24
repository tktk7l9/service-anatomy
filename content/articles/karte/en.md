---
service: "KARTE"
title: "Your data leaked from a company you never heard of: dissecting KARTE and 212 leaks"
description: "KARTE works behind the websites of shops and banks in Japan, reading what visitors do and showing messages to suit them. In a break-in on November 13, 2026, part of the customer data passed on by 570 companies leaked, and 212 companies and organisations, including DHC, JINS and ZOZOTOWN, have disclosed it. We look at what leaked, why former customers were included, and what users and companies should do now (as of December 23, 2026)."
lead: "Your data leaks from a service you never joined. In November 2026 this happened to tens of millions of people in Japan. KARTE, which works behind the websites of shops and banks, was broken into, and 212 companies and organisations have apologised. Even data of companies that had ended their contracts was still there. Here is how it works and what to do now, so that you stay calm the next time."
category: saas
tags: [marketing-automation, analytics, security, google-cloud, kubernetes]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-20"
    claim: "KARTE is described as stopped, with a target of mid-January 2027 for its return. Check whether it is back or delayed and whether the final report on the cause is out, and rewrite"
  - date: "2027-02-28"
    claim: "Check the results for the 15 months to December 2026 (outlook: revenue ¥18.5 billion, operating loss ¥900 million) and any announcement on compensating companies"
serviceUrl: "https://karte.io/"
vendor: "PLAID, Inc."
origin: "JP"
heroTheme: "karte"
scores: { product: 3.5, ux: 3.0, tech: 3.0, business: 2.5 }
techStack:
  - layer: "Frontend"
    name: "Vue.js / React"
    confidence: confirmed
    evidence: "Listed among the technology in use in slides by PLAID (2025-10-25)"
    evidenceUrl: "https://speakerdeck.com/plaidtech/plaid-unique-tech-and-internship-life"
  - layer: "Languages"
    name: "Node.js / TypeScript / Java / Go"
    confidence: confirmed
    evidence: "Listed among the technology in use in slides by PLAID (2025-10-25)"
    evidenceUrl: "https://speakerdeck.com/plaidtech/plaid-unique-tech-and-internship-life"
  - layer: "Visitor data"
    name: "Cloud Bigtable"
    confidence: confirmed
    evidence: "A 2022 talk explained that visitor data is read from Bigtable and updated with each event"
    evidenceUrl: "https://dev.classmethod.jp/articles/google-cloud-day-2022-karte/"
  - layer: "Other databases"
    name: "BigQuery / Spanner / MongoDB / Redis"
    confidence: confirmed
    evidence: "Listed among the technology in use in slides by PLAID (2025-10-25)"
    evidenceUrl: "https://speakerdeck.com/plaidtech/plaid-unique-tech-and-internship-life"
  - layer: "Hosting"
    name: "Google Cloud / AWS / Kubernetes"
    confidence: confirmed
    evidence: "The same slides list GCP, AWS and Kubernetes"
    evidenceUrl: "https://speakerdeck.com/plaidtech/plaid-unique-tech-and-internship-life"
sources:
  - label: "PLAID: frequently asked questions on the intrusion (in Japanese)"
    url: "https://plaid.co.jp/notice/202611-faq/"
    accessedAt: "2026-12-23"
  - label: "IT Kisyakai Report: PLAID's findings and plan to restart (2026-11-20, in Japanese)"
    url: "https://www.itkisyakai.com/entry/2026/11/20/222142"
    accessedAt: "2026-12-23"
  - label: "PLAID: the intrusion and the stop of KARTE (2026-11-13, in Japanese)"
    url: "https://plaid.co.jp/news/20261113/"
    accessedAt: "2026-12-23"
  - label: "TechnoEdge: data of former customers leaked too (2026-11-20, in Japanese)"
    url: "https://www.techno-edge.net/article/2026/11/20/5781.html"
    accessedAt: "2026-12-23"
  - label: "The Shashi: how the intrusion unfolded and its effect on results (in Japanese)"
    url: "https://the-shashi.com/tse/4165/decisions/karte-unauthorized-access-2026/"
    accessedAt: "2026-12-23"
  - label: "aevus: 212 companies and organisations that disclosed leaks (as of 2026-12-11, in Japanese)"
    url: "https://aevus.jp/blog/karte-plaid-unauthorized-access-affected-companies-2026.html"
    accessedAt: "2026-12-23"
  - label: "BOXIL: features and pricing of KARTE (updated 2026-07-07, in Japanese)"
    url: "https://boxil.jp/service/4522/"
    accessedAt: "2026-12-23"
  - label: "Storm Corporate Research: report on PLAID (2026-10-01, PDF, in Japanese)"
    url: "https://pdf.irpocket.com/C4165/xoA3/IjHJ/NFue/B2eM.pdf"
    accessedAt: "2026-12-23"
  - label: "PLAID slides: technology in use and scale (2025-10-25, in Japanese)"
    url: "https://speakerdeck.com/plaidtech/plaid-unique-tech-and-internship-life"
    accessedAt: "2026-12-24"
  - label: "DevelopersIO: how KARTE uses Bigtable (2022-04-28, in Japanese)"
    url: "https://dev.classmethod.jp/articles/google-cloud-day-2022-karte/"
    accessedAt: "2026-12-23"
incidents:
  - date: "2026-11-16"
    kind: "leaked"
    summary: "Someone broke into its databases. Part of the customer data that 570 companies had passed to KARTE, behaviour records of 487 companies and connection keys of 754 leaked. Data of companies whose contracts had ended, which should have been deleted, was included."
    advice: "Check the notices of the companies you are a member of to see whether your data is included. Companies that use KARTE should replace every key they had given it."
    sourceUrls:
      - "https://plaid.co.jp/notice/202611-faq/"
      - "https://www.itkisyakai.com/entry/2026/11/20/222142"
      - "https://www.techno-edge.net/article/2026/11/20/5781.html"
upcoming:
  - date: "2027-01"
    kind: "feature"
    title: "KARTE, now stopped, is expected to return in stages"
    summary: "PLAID, which stopped KARTE after the break-in, aims to bring it back in stages from the middle of January 2027. This is a goal, not a fixed date."
    advice: "Companies that use KARTE can use the time to review which data they send to it."
    sourceUrls:
      - "https://www.itkisyakai.com/entry/2026/11/20/222142"
---
In November 2026, similar apologies arrived one after another from a cosmetics company, an optician, banks and an airline in Japan. The same name appears in all of them: KARTE. The people who received them had never signed up for it or installed its app. Their data was in it all the same.

KARTE is a tool that companies put into their own websites and apps. It is made by a Japanese company called PLAID. This article uses public information to look at what KARTE does behind the scenes, why data of more than 200 companies leaked through one tool, and what users and companies should do now. It has nothing to do with Plaid, the American company that connects bank accounts; only the names are alike.

## Service overview

KARTE gives an online shop or a bank's website the eyes of a sales assistant.

:::fact
It reads what visitors do on a site or app as it happens, and shows small windows, chats or surveys that suit each person. It extends to app notifications, experiments with different versions of a page, and messages by email and LINE (BOXIL, July 2026).
:::

Seen from the visitor's side, it works like this.

| What you do (examples) | What stays in KARTE | What the company sends back |
| --- | --- | --- |
| Look at a product again and again | Pages seen and buttons pressed | A window saying "only a few left", or a coupon |
| Log in as a member | Member number and rank | Messages meant only for you |
| Leave with items in the cart | What you did before leaving | An email or notification later |

:::fact
Since November 13, 2026, KARTE has been completely stopped (PLAID). The aim is to bring it back in steps from mid-January 2027 (PLAID's announcement of November 20, 2026).
:::

::scorecard

## What happened on November 13, 2026

:::fact
Early that morning, someone exploited a weakness in a process that could be reached from the internet. They stole credentials for connecting to databases and read out the data. With the stolen credentials they also took over an account of PLAID and got into the admin console. PLAID noticed at 8:59, began stopping all services at about 14:27, and finished containing the attack at about 15:23 (The Shashi, PLAID's FAQ).
:::

:::fact
Four kinds of data leaked (PLAID's announcement of November 20, 2026).

| What leaked | Companies affected |
| --- | --- |
| Part of the customer data companies had passed to KARTE | 570 |
| Records of behaviour on sites, member ranks and so on | 487 |
| Temporarily stored data (estimated maximum) | 409 |
| Keys for connecting to other services | 754 |

In addition, 79,249 email addresses used to log in to KARTE leaked, as did 45,816 contacts received through sales and other work.
:::

:::pull
One tool held the customers of 570 companies. That is why one break-in became 570 leaks.
:::

Counting only those that have come forward, there were 212 companies and organisations as of December 11 (aevus). These are some of the largest.

:::fact
Numbers announced by each company. Some are maximums or include duplicates, so they cannot be added up (list by aevus, as of December 11).

| Company or service | Number | Announced |
| --- | --- | --- |
| DHC | About 19.11 million records | November 18 |
| JINS | Up to about 18.29 million records | November 17 |
| [ZOZOTOWN](/en/articles/zozotown) | About 15.24 million people | Follow-up of December 9 |
| Sumitomo Mitsui Banking Corporation | Up to about 14 million records | November 20 |
| Peach Aviation | Up to about 9.44 million records (cumulative) | November 26 |
| World | Up to about 9.32 million records | November 26 |
| Marui | About 8.83 million records | November 20 |
| Epos Card | About 8.5 million records | November 20 |
| MUFG Bank | About 6.5 million records | November 18 |
| CAMPFIRE | About 5.82 million records | November 18 |
| Nikkei ID | About 5.4 million records | November 27 |

:::

What leaked differs from company to company. At some it was only member numbers and gender; at others it included names and email addresses. Most of the companies with large numbers say that passwords and card numbers are not included (aevus). For services covered on this site that made an announcement, you can see the details in the [list of data leaks](/en/incidents?q=KARTE).

## Why customers of companies that had left were included

The gravest part is not the number. It is that data which should no longer have existed was still there.

:::fact
KARTE's terms say that personal data is deleted within 90 days after a contract ends. For some companies this had not been done. Data of Offers, a job service that ended its contract in November 2023, was among what leaked. In its first notice, on November 16, PLAID wrote that "companies using the service" were affected. On November 20 it corrected this, saying that companies whose contracts had ended were included, and apologised (TechnoEdge).
:::

:::guess
Relying on people to do the deleting has been given as one cause. The steps for starting to use a service are used often, so they get polished. The steps for leaving are rarely used, so they are forgotten. It is a failure that could probably happen with any company's tool.
:::

## What users can do now

Asking PLAID whether your data leaked will not bring an answer.

:::fact
PLAID says that it holds the data on behalf of companies and cannot answer individual enquiries, and asks people to contact the company whose service they use. In Japan, the consumer hotline (188) helps with suspicious contacts, and the police consultation line (#9110) with actual harm (PLAID's FAQ).
:::

- **Open the notices of the companies you are a member of, yourself.** Shops, banks, cards and travel, in that order, is the quickest way.
- **Do not open links in emails about an "apology for the leak" or "compensation procedures".** There is no better time than now to send fakes that look like the real notices.
- **If you use the same email address and password in several places, change the password.** Even if no password leaked, a known address makes login attempts easier.
- **Close accounts you no longer use.** As this case shows, data may remain in outside tools even after you leave. You can ask the company whether it has been deleted.

## What companies using it can do now

:::fact
Since November 24, affected companies have been receiving the details of what leaked, one after another. No fee is charged for November or for the time the service is stopped (PLAID's announcement of November 20, 2026).
:::

- **Replace every key you had given it.** Keys of 754 companies leaked. Even while KARTE is stopped, the keys still open other services.
- **Before it comes back, cut down the data you pass.** A member number and "days since the last purchase" are enough for many messages. Go through names, phone numbers and dates of birth one by one and ask whether they were needed.
- **When a contract ends, get proof of deletion.** This is not only about KARTE. List the tools you have left, and ask.

## UX analysis

- **For the company that uses it, it is easy to handle.** Windows can be put up and improved without writing code.
- **For the visitor, it is invisible.** The window looks like a message from the shop. Unless you read the privacy policy, you do not know another company is behind it.
- **There are as many places to check as companies that used it.** The answer to "did mine leak?" is scattered over each company's notices. There is no official page that covers them all.

:::guess
The windows are parts laid on top of a site. Most shops probably still worked when they stopped appearing. For visitors, it was a tool whose absence went unnoticed.
:::

:::guess
Through this incident, visitors learned for the first time the name of a company that keeps records of what they do. Simply writing in the window "we are showing this because of the item you looked at last week" would change how it is received. To win back trust after it returns, KARTE probably needs a design that shows what used to be out of sight.
:::

## Tech stack

::techstack

:::fact
At its busiest, KARTE has received more than 134,000 events in a second, and it answers in under a second (the record up to March 2023, slides by PLAID). According to a 2022 talk, visitor data was kept in Bigtable on Google Cloud: 14.5 billion users in total, and 450 terabytes. Each time an event arrives, the data is read, brought up to date and used to decide what to show (DevelopersIO).
:::

For speed, the data is gathered in one place. That is its strength, and it became its weakness here.

:::fact
PLAID concluded that closing the way in was not enough and that the structure of the system had to be fixed. An outside body will also examine it. The final report on the cause has not been published yet (PLAID's announcement of November 20, 2026, The Shashi).
:::

## Business model

Prices are not public; each company gets a quote (BOXIL).

:::fact
There are 254 companies that pay ¥10 million or more a year, at an average of ¥3.22 million a month (Storm Corporate Research, October 2026). Revenue for the 12 months to September 2026 was ¥16.407 billion, up 22.5%. On November 20 the company cut its outlook for the 15 months to December 2026: revenue from ¥20.8 billion to ¥18.5 billion, and an operating profit of ¥1.6 billion to a loss of ¥900 million. The reason is that it will not charge fees while the service is stopped (The Shashi).
:::

:::guess
The outlook does not say how much of the cost of compensating companies it covers. What probably matters more is whether contracts continue. By reaching deep into daily work, KARTE had become a tool that was hard to leave. After two months without it, some companies have found that they can manage. The number that come back when it restarts will show what the service is really worth.
:::

## Summary

What happened at KARTE is not a story about one unusually careless company. Many companies handed their customers' data to one tool, the customers did not know, and the data had not gone even after some had left. There are many other tools of the same kind.

As a user, know that your data can leak from a company whose name you have never heard, and trust the notice you opened yourself rather than a link in a message. If you work at a company, pass on less data, and check that the tools you left have deleted theirs. When the same thing happens with another tool, that is where the difference will show.
