---
service: "Substack"
title: "It promised to take only 10% of sales. Now it has a door for advertisers: an anatomy of Substack and its 5 million paid subscriptions"
description: "Substack is a US service that lets writers send their work to readers by email and collect a monthly subscription. Starting is free, and it takes 10% only when a paid subscription is sold. It has passed 5 million paid subscriptions and was valued at $1.1 billion in July 2025. In 2026 it added brokered brand sponsorships, a TV app and AI text detection, disclosed a leak of 663,000 addresses, and was reported to be growing more slowly. This article uses public information to work out what a writer keeps after fees, why prices rise inside the app, what you can take with you when you leave, and how usable it is from Japan (as of December 23, 2026)."
lead: "For a long time Substack's promise fitted in a line. If a writer earns, we take a tenth. If not, nothing. No ads. In 2026 the last part changed. Readers now find things to read inside its screens, and companies can pay to open articles that sit behind a paywall. A tool for letters that arrive by email is turning into a place where people gather."
category: media
tags: [creator-economy, newsletter, publishing, subscription, advertising, aws]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
serviceUrl: "https://substack.com/"
# Affiliate link placeholder: no public affiliate program that pays for referring new writers
# to Substack was found (checked 2026-12-23). Keep this commented out unless the owner finds one.
vendor: "Substack Inc."
origin: "US"
heroTheme: "substack"
scores: { product: 4.0, ux: 4.0, tech: 3.0, business: 3.5 }
techStack:
  - layer: "Application"
    name: "TypeScript / Node.js (Express)"
    confidence: confirmed
    evidence: "The Y Combinator job posting (Systems Engineer) lists Node/Express, and a Built In posting that ran until April 2026 lists TypeScript (Node/Express + React)"
    evidenceUrl: "https://www.ycombinator.com/companies/substack/jobs/gD334As-systems-engineer"
  - layer: "Front end"
    name: "React"
    confidence: confirmed
    evidence: "A job posting on Built In (removed April 2026) lists TypeScript (Node/Express + React) and Postgres"
    evidenceUrl: "https://builtin.com/job/full-stack-product-engineer-creator-activation/8678820"
  - layer: "Data storage"
    name: "PostgreSQL + Redis"
    confidence: confirmed
    evidence: "The Y Combinator job posting (Systems Engineer) lists Postgres and Redis"
    evidenceUrl: "https://www.ycombinator.com/companies/substack/jobs/gD334As-systems-engineer"
  - layer: "Infrastructure"
    name: "AWS"
    confidence: confirmed
    evidence: "The same posting says it runs on AWS"
    evidenceUrl: "https://www.ycombinator.com/companies/substack/jobs/gD334As-systems-engineer"
  - layer: "Payments"
    name: "Stripe"
    confidence: confirmed
    evidence: "The official FAQ says Stripe processes payments and writers connect their own Stripe account"
    evidenceUrl: "https://faq.substack.com/p/how-do-paid-subscriptions-on-substack"
  - layer: "AI text detection"
    name: "Pangram"
    confidence: confirmed
    evidence: "Axios (2026-07-23) and 404 Media (2026-07-28) report that Substack built in Pangram to estimate how much of a text AI wrote"
    evidenceUrl: "https://www.axios.com/2026/07/23/substack-subscribers-ai-generated-content-pangram"
sources:
  - label: "TechCrunch: Substack raises $100M Series C (2025-07-17)"
    url: "https://techcrunch.com/2025/07/17/substack-raises-100m-from-chernin-group-andreessen-horowitz-skims-ceo-and-more/"
    accessedAt: "2026-12-23"
  - label: "TechCrunch: Substack confirms data breach (2026-02-05)"
    url: "https://techcrunch.com/2026/02/05/substack-confirms-data-breach-affecting-email-addresses-and-phone-numbers"
    accessedAt: "2026-12-23"
  - label: "Have I Been Pwned: Substack breach (about 663,000 accounts)"
    url: "https://haveibeenpwned.com/Breach/Substack"
    accessedAt: "2026-12-23"
  - label: "Sulat: Substack and Beehiiv growth slows, WSJ reports (2026-11-30)"
    url: "https://news.sulat.com/2026/11/30/substack-beehiiv-slowdown/"
    accessedAt: "2026-12-23"
  - label: "Nieman Lab: Substack is launching a sponsorship program (2026-06-16)"
    url: "https://www.niemanlab.org/2026/06/substack-is-launching-a-sponsorship-program/"
    accessedAt: "2026-12-23"
  - label: "PPC Land: three formats that let brands pay to open paywalled posts (2026-10)"
    url: "https://ppc.land/substack-adds-three-formats-that-let-brands-pay-to-open-paywalled-posts/"
    accessedAt: "2026-12-23"
  - label: "Nieman Lab: Substack's TV app (2026-01-22)"
    url: "https://www.niemanlab.org/2026/01/substacks-pivot-to-video-is-now-on-your-tv/"
    accessedAt: "2026-12-23"
  - label: "The Blog Herald: 32 million subscriptions from inside the app in three months (2026-05-27)"
    url: "https://blogherald.com/blog-platforms-tools/n-substack-reported-32-million-new-subscribers-from-inside-the-app-in-three-months-most-bloggers-are-missing-what-that-means/"
    accessedAt: "2026-12-23"
  - label: "Substack FAQ: how paid subscriptions work (fees)"
    url: "https://faq.substack.com/p/how-do-paid-subscriptions-on-substack"
    accessedAt: "2026-12-23"
  - label: "Substack: In-app payments (IAP) FAQ"
    url: "https://on.substack.com/p/in-app-payments-iap-faq"
    accessedAt: "2026-12-23"
  - label: "Substack: Publisher Agreement (updated 2026-11-02)"
    url: "https://substack.com/pa"
    accessedAt: "2026-12-23"
  - label: "Substack Help: blocking AI from training on your publication"
    url: "https://support.substack.com/hc/en-us/articles/20382615953556"
    accessedAt: "2026-12-23"
  - label: "Ghost docs: migrating from Substack"
    url: "https://docs.ghost.org/migration/substack.md"
    accessedAt: "2026-12-23"
  - label: "App Store (Japan): Substack (languages, version history, in-app prices)"
    url: "https://apps.apple.com/jp/app/substack/id1581650857"
    accessedAt: "2026-12-23"
  - label: "Morning Sun: Substack names a partnership lead for Japan (2026-06-30)"
    url: "https://morningsun.jpn.com/article/substack-japan-creator-economy-push"
    accessedAt: "2026-12-23"
  - label: "shiritomo: Japanese creators opening Substacks (updated 2026-04-30)"
    url: "https://hashout.jp/sns/328/"
    accessedAt: "2026-12-23"
  - label: "Sogyotecho: what Substack is (state of Japanese support, updated 2026-10-12)"
    url: "https://sogyotecho.jp/substack/"
    accessedAt: "2026-12-23"
  - label: "Platformer: the push alert for a Nazi newsletter (2025-07-31)"
    url: "https://www.platformer.news/substack-nazi-push-notification/"
    accessedAt: "2026-12-23"
  - label: "Axios: tools for spotting AI-generated text (2026-07-23)"
    url: "https://www.axios.com/2026/07/23/substack-subscribers-ai-generated-content-pangram"
    accessedAt: "2026-12-23"
  - label: "404 Media: writers push back on the AI detection tool (2026-07-28)"
    url: "https://404media.co/substackers-say-new-ai-detection-tool-is-a-witch-hunt"
    accessedAt: "2026-12-23"
  - label: "Y Combinator: Substack job posting (Systems Engineer)"
    url: "https://www.ycombinator.com/companies/substack/jobs/gD334As-systems-engineer"
    accessedAt: "2026-12-23"
  - label: "Built In: Substack job posting (Full Stack Product Engineer)"
    url: "https://builtin.com/job/full-stack-product-engineer-creator-activation/8678820"
    accessedAt: "2026-12-23"
  - label: "Stripe: Pricing (Japan)"
    url: "https://stripe.com/jp/pricing"
    accessedAt: "2026-11-03"
aiTraining:
  plans:
    - name: "All writers"
      use: unstated
  note: "The agreement with writers says their content may not be used to train third-party AI models. We found nothing about Substack's own AI. A setting asks outside AI tools not to train on your publication."
  sourceUrls:
    - "https://substack.com/pa"
    - "https://support.substack.com/hc/en-us/articles/20382615953556"
incidents:
  - date: "2026-02-05"
    kind: "leaked"
    summary: "Users' email addresses, phone numbers and other data were viewed without permission. It happened in October 2025 and took about four months to notice. The company gives no number; Have I Been Pwned counts about 663,000 addresses. Card numbers and passwords were not included."
    advice: "Watch for fake emails aimed at users of this service. Do not open links; go to the official app or site yourself."
    sourceUrls:
      - "https://techcrunch.com/2026/02/05/substack-confirms-data-breach-affecting-email-addresses-and-phone-numbers"
      - "https://haveibeenpwned.com/Breach/Substack"
---

Substack sends what you write to readers by email and collects a monthly subscription from the ones who want more. It costs nothing to start. In Japan, people who had been writing email magazines or posting on [note](/en/articles/note) began opening Substacks in noticeable numbers in the spring of 2026.

This article uses public information to look at what the 10% fee comes to in practice, why writers gather here, and why some leave.

## Service overview

One account makes you both a reader and a writer. A writer has a page under their own name, and each post goes to the inbox of everyone who signed up. Audio and video work too, and there is a feed of short posts called Notes. For each post, the writer decides whether anyone can read it or only people who pay.

:::fact
Chris Best, Hamish McKenzie and Jairaj Sethi started Substack in 2017. Paid subscriptions stood at 2 million in 2023 and passed 5 million in March 2025. Counting free ones, it reports more than 50 million subscriptions. In July 2025 it raised $100 million led by BOND and The Chernin Group, lifting its valuation from $650 million in 2021 to $1.1 billion (TechCrunch).
:::

As of October 2026 the company said more than 100,000 publishers earn money from subscriptions and that the top ten together make over $100 million a year. Divide that up and it is clear that only a few earn a lot.

:::pull
If you earn nothing, it costs nothing. The more you earn, the closer it comes to being the most expensive tool of all.
:::

::scorecard

## UX analysis

- **There is little to decide before you start.** Enter a name and a description and you can send your first issue the same day. Sending costs nothing however many people are on the list. Next to [beehiiv](/en/articles/beehiiv), whose fee rises with the size of the list, or [Ghost](/en/articles/ghost), which you can run on your own server, the first step is the lightest.
- **Readers find you from inside.** According to figures the company shared, the three months to autumn 2025 brought 32 million new free subscriptions and nearly 500,000 paid ones, mostly from Notes and the app. Recommendations can bring readers without search or promotion on other social networks. For writers, this is the biggest draw.
- **In return, you do not choose how it looks.** You can change colours and a logo, but every writer's page has much the same shape. It feels less like running your own shop than having a shelf in a large bookstore.
- **Prices look higher in the app.** When someone subscribes in the iPhone app, the price is raised automatically to cover Apple's commission (30% in the first year, 15% after that). The writer receives roughly what a web subscription would bring. For a reader, subscribing in a browser is cheaper.
- **In Japanese you can read, but getting help is hard.** The app supports 19 languages, Japanese among them. A Sogyotecho article updated in October 2026 says most of the official site, and contacting support, still assume English.

:::fact
In June 2026 Substack named Oki Ito, a former ByteDance executive officer, as its partnership lead for Japan (Morning Sun). The Japanese App Store page shows subscriptions at around 900 to 3,000 yen a month.
:::

### Letting readers check whether a person wrote it

In July 2026 Substack added a way to estimate how much of a text was written by AI. It uses technology from a company called Pangram, and readers can check any text of more than 100 words. Writers can turn detection off, and can have results they believe are wrong removed. There is also a space to explain how a piece was made.

It drew objections. Some worry that people writing in English as a second language are more easily mistaken for AI. Pangram's chief executive puts the error rate at around one in 10,000 (404 Media). Substack says the results do not affect what it recommends.

## Tech stack

::techstack

:::fact
According to its job postings, Substack is written in TypeScript, with Node.js and Express on the server and React on the screen. It keeps data in PostgreSQL and Redis and runs on AWS. Stripe handles payments, and each writer connects a Stripe account of their own.
:::

:::guess
These are all parts with a long record that many people know how to use. It suggests a company that places its value in the link between readers and writers, not in surprising technology. Having writers hold their own Stripe account is also what makes moving out possible, as described below: the subscription contracts are not locked inside Substack.
:::

:::fact
In February 2026 Substack disclosed that someone outside the company had accessed users' email addresses, phone numbers and other data without permission. The access took place in October 2025 and went unnoticed for about four months. The company says card numbers, passwords and financial information were not included. It has not said how many people were affected. Have I Been Pwned, which tracks leaks, counted about 663,000 addresses.
:::

:::guess
For a newsletter service, the list of email addresses is the most important thing it holds for others. If you have an account, check the sender before opening links in email that claims to come from Substack.
:::

## Business model

Substack takes 10% of paid subscription sales. It takes nothing from people who write for free. On top of that come the fees of Stripe, which processes the payments.

:::fact
Stripe's price list for Japan charges 3.6% for card payments and 0.7% for recurring billing. If those rates apply as they stand, by this site's own arithmetic one subscription of 1,000 yen a month loses 100 yen to Substack and about 43 yen to Stripe, leaving about 857 yen.
:::

Where does the balance tip against tools with a fixed monthly price? This table shows the sales at which 10% equals the other tool's fee.

| Compared with | Monthly fee (billed yearly) | Subscription sales at which the cost is equal |
| --- | --- | --- |
| Ghost Publisher (up to 1,000 members) | $29 | $290 a month |
| beehiiv Lite (up to 1,000 subscribers) | $49 | $490 a month |
| beehiiv Lite (up to 10,000 subscribers) | $119 | $1,190 a month |

:::guess
At $5 a month, Ghost becomes cheaper at around 58 paying readers. Many writers stay anyway, probably because they see the 10% as the price of the readers who find them inside Substack. Put the other way round, 10% is expensive for a writer who brings in every new reader on their own.
:::

### Beyond the promise of no ads

:::fact
On June 15, 2026, Substack announced a program that brokers brand sponsorships for writers. The first partners were Yahoo Scout, Whatnot, Granola, Balenciaga, T-Mobile, Polymarket and Uber. In October it added formats in which a company pays to open articles: a month of paid access for free readers, or one paid post made free for everyone. Substack has not said how much it keeps.
:::

In March 2025 co-founder Hamish McKenzie had called advertising something for the distant future. Chief executive Chris Best says these are not arbitrarily inserted ads, and that writers choose whom they work with.

:::fact
In November 2026 the Wall Street Journal reported that Substack's revenue growth was slowing, and that its finance and product leads were among those who left during the year (as summarised by Sulat). No newer figure for paid subscriptions has appeared since the "more than 5 million" of March 2025.
:::

:::guess
To grow on 10% of subscriptions alone, either more readers must pay or each must pay more. There is a limit to how many subscriptions one reader will carry, which is probably why company money was let in. For writers it is a chance to earn more. For readers, it may become harder to tell why an article is free.
:::

### The argument over what to carry

:::fact
In July 2025 some users received a push alert encouraging them to subscribe to a newsletter that promotes Nazi ideas. Substack said it was an error, apologised, and took the system offline. Earlier, in 2024, the influential newsletter Platformer had moved to another service over Substack's decision not to remove such publications.
:::

Substack has held that readers can choose for themselves among opposing views. That position is harder to keep once the company spreads articles through recommendations and alerts. A place that rents out shelves and a place that walks people up to them are asked different questions.

## What you can take when you leave

The agreement with writers says they own what they create and control their own list. Posts and the subscriber list can be exported. Paying readers who signed up on the web can move to another service without interrupting their payments, as long as the same Stripe account is used.

:::fact
There are two exceptions. Readers who subscribed in the iPhone app cannot be moved with their billing, because Apple manages it. And Ghost's official guide says Substack's 10% stays on existing paid subscriptions after the move, and tells you whom to contact to have it removed.
:::

## Is your writing used to train AI?

The agreement with writers (updated November 2, 2026) says it does not permit their content to be used to train third-party AI models. We found no statement about Substack's own AI. The publication settings also have a switch that asks outside tools such as ChatGPT not to train on your work. The help page notes that this only works with tools that respect it, and that it may make you harder to find in AI-powered search. Other services are covered in the [list of whether input trains AI](/en/ai-training).

## Summary

Substack suits people who have few readers yet and want to be found. It costs nothing, and if things go well the readers come from inside. If you already have an audience and your subscriptions bring in more than a few hundred dollars a month, set the 10% beside the number of readers who found you there and do the sum once. Whichever you choose, exporting your subscriber list regularly is something you can start today.
