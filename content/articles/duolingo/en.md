---
service: "Duolingo"
title: "The Owl That Weaponized Guilt — How Duolingo Brings 64.9 Million People Back Every Day, and Why It Could Move AI Conversation Down a Tier"
description: "Duolingo rules language learning. We dissect its loss-aversion gamification (streaks, leagues, the owl), the freemium + subscription business model, the AWS stack of hundreds of Python microservices plus DynamoDB, and the November 2026 decision to move AI conversation from the top-tier Max plan down to the standard paid plan."
lead: "Ignore the green owl's notification and you feel strangely guilty. Duolingo is probably the most heavily engineered product on Earth when it comes to making people continue — not just start — learning a language. We dissect the gamification machinery that brings 64.9 million people back daily (Q3 2026), and the hundreds of AWS microservices underneath it."
category: consumer-app
tags: [language-learning, gamification, aws, python, subscription]
publishedAt: "2026-07-17"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.duolingo.com/"
vendor: "Duolingo, Inc."
origin: "US"
heroTheme: "duolingo"
scores: { product: 4.5, ux: 4.5, tech: 4.0, business: 4.5 }
techStack:
  - layer: "Backend language"
    name: "Python 3 (microservices)"
    confidence: confirmed
    evidence: "Official engineering blog (2025-03) says Duolingo has a lot of sync Python service code and began migrating it to async Python; the 'hundreds of microservices' figure is confirmed in the same blog's aislackbot post (2026-05)"
    evidenceUrl: "https://blog.duolingo.com/async-python-migration/"
  - layer: "Performance-critical core"
    name: "Scala (Session Generator)"
    confidence: confirmed
    evidence: "Official engineering blog (2017-01): the exercise engine was rewritten from Python, cutting average latency from 750ms to 14ms. Later changes are not disclosed"
    evidenceUrl: "https://blog.duolingo.com/rewriting-duolingos-engine-in-scala/"
  - layer: "Cloud platform"
    name: "AWS"
    confidence: confirmed
    evidence: "AWS partner case study: Duolingo built on AWS from inception and runs over 100 microservices on AWS (as of publication)"
    evidenceUrl: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
  - layer: "Containers"
    name: "Amazon ECS"
    confidence: confirmed
    evidence: "AWS partner case study: moved from a monolith to Docker-based microservices with a large-scale migration to Amazon ECS"
    evidenceUrl: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
  - layer: "IaC"
    name: "Terraform"
    confidence: confirmed
    evidence: "AWS partner case study: ECS is managed with Terraform"
    evidenceUrl: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
  - layer: "Compute cost optimization"
    name: "Spotinst (Elastigroup)"
    confidence: confirmed
    evidence: "AWS partner case study (Spotinst): Elastigroup optimized Spot and Reserved Instance usage, cutting compute costs by over 60% in one quarter and total AWS costs by 25% (as of publication)"
    evidenceUrl: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
  - layer: "Database"
    name: "Amazon DynamoDB"
    confidence: confirmed
    evidence: "The title of AWS's official case-study video states 31 billion items stored in DynamoDB; 24,000 read units/sec is confirmed in an archived copy of the since-removed official AWS case study page (both as of publication)"
    evidenceUrl: "https://www.youtube.com/watch?v=fhnAvn2YxZA"
  - layer: "Text-to-speech"
    name: "Amazon Polly"
    confidence: confirmed
    evidence: "Featured on the official AWS machine learning blog as Duolingo's TTS case study"
    evidenceUrl: "https://aws.amazon.com/blogs/machine-learning/powering-language-learning-on-duolingo-with-amazon-polly/"
  - layer: "CDN"
    name: "Amazon CloudFront"
    confidence: likely
    evidence: "Our HTTP header observation (x-cache: Miss from cloudfront, via: cloudfront.net, x-amz-cf-pop: NRT, 2026-09-28); not named in the official case studies"
  - layer: "Service-to-service communication"
    name: "Envoy"
    confidence: likely
    evidence: "Our HTTP header observation (x-envoy-upstream-service-time, 2026-09-28); no official documentation found"
  - layer: "Service catalog"
    name: "OpsLevel"
    confidence: likely
    evidence: "OpsLevel's own published material (2023-01) says Duolingo imported 315 services; not a Duolingo primary source, hence likely"
    evidenceUrl: "https://www.opslevel.com/resources/build-your-catalog-with-service-detection"
  - layer: "Conversational AI"
    name: "OpenAI GPT-4 (at the launch of Duolingo Max); open-weight models (Video Call, 2026)"
    confidence: confirmed
    evidence: "The official Duolingo Max announcement (2023-03) explicitly states it takes advantage of OpenAI's GPT-4 . For Video Call, the CEO said on the Q3 2026 earnings call (2026-11-03) that the cost came down mainly by moving to open-source or open-weight models (the models were not named)"
    evidenceUrl: "https://blog.duolingo.com/duolingo-max/"
sources:
  - label: "Duolingo IR: surpasses 50 million DAUs, DAU +36% / revenue +41% (Q3 2025 release)"
    url: "https://investors.duolingo.com/news-releases/news-release-details/duolingo-surpasses-50-million-daily-active-users-grows-dau-36"
    accessedAt: "2026-07-17"
  - label: "Duolingo IR: Q3 2026 shareholder letter (2026-11-03)"
    url: "https://investors.duolingo.com/static-files/e1ee336e-b024-486f-875c-afd722653067"
    accessedAt: "2026-12-21"
  - label: "Duolingo Blog: introducing Duolingo Max (GPT-4, 2023-03)"
    url: "https://blog.duolingo.com/duolingo-max/"
    accessedAt: "2026-09-28"
  - label: "Duolingo Blog: rewriting Duolingo's engine in Scala (2017-01)"
    url: "https://blog.duolingo.com/rewriting-duolingos-engine-in-scala/"
    accessedAt: "2026-09-28"
  - label: "AWS official case study: 31 billion items on DynamoDB (page removed; Internet Archive copy)"
    url: "https://web.archive.org/web/20210119193643/https://aws.amazon.com/solutions/case-studies/duolingo-case-study-dynamodb/"
    accessedAt: "2026-09-28"
  - label: "AWS official video: Duolingo Stores 31 Billion Items on Amazon DynamoDB"
    url: "https://www.youtube.com/watch?v=fhnAvn2YxZA"
    accessedAt: "2026-09-28"
  - label: "AWS partner case study (Spotinst): compute costs cut by over 60% in one quarter"
    url: "https://d1.awsstatic.com/case-studies/partner-case-studies/Duolingo%20PDF.pdf"
    accessedAt: "2026-09-28"
  - label: "Duolingo official blog: hundreds of microservices in production (2026-05, replaces the now-404 OpsLevel case study)"
    url: "https://blog.duolingo.com/aislackbot/"
    accessedAt: "2026-09-28"
  - label: "Duolingo official blog: starting the async Python migration (2025-03)"
    url: "https://blog.duolingo.com/async-python-migration/"
    accessedAt: "2026-09-28"
  - label: "OpsLevel: build your catalog with Service Detection (Duolingo imported 315 services, 2023-01)"
    url: "https://www.opslevel.com/resources/build-your-catalog-with-service-detection"
    accessedAt: "2026-09-28"
  - label: "Duolingo Q3 2026 earnings call transcript (StockAnalysis, 2026-11-03)"
    url: "https://stockanalysis.com/stocks/duol/transcripts/725415-q3-2026/"
    accessedAt: "2026-12-22"
  - label: "DuoGuides: Duolingo Max Discontinued: What Happens Next In 2026 (where Max subscribers and features go)"
    url: "https://duoguides.com/duolingo-max-discontinued-what-happens-subscription/"
    accessedAt: "2026-12-22"
  - label: "Yahoo Finance: Duolingo sued by its own investors over AI (2026-12-06)"
    url: "https://finance.yahoo.com/markets/stocks/articles/duolingo-sued-own-investors-over-001613535.html"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Duolingo (checked 2026-12-13)"
    url: "https://isittrainingonme.com/app/duolingo/"
    accessedAt: "2026-12-22"
  - label: "Fortune: The CEO on the \"AI-first\" memo (2025-08-18)"
    url: "https://fortune.com/2025/08/18/duolingo-ceo-admits-controversial-ai-memo-did-not-give-enough-context-insists-company-never-laid-off-full-time-employees/"
    accessedAt: "2026-12-23"
  - label: "RecurDash: how to cancel Super Duolingo, quoting its help center"
    url: "https://recurdash.com/guides/how-to-cancel-duolingo-plus"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Audio"
      use: on
    - name: "Text typed in features such as Video Call"
      use: always
  note: "Audio sharing for product improvement can be turned off in the app settings. No setting was found for text. Child users' audio is excluded. Based on a third-party summary; we could not fetch the policy directly."
  sourceUrls:
    - "https://isittrainingonme.com/app/duolingo/"
cancellation:
  plan: "Super"
  ends: period-end
  refund: none
  note: "It works to the end of the period you paid for, and your streak and progress stay. If you joined on the web, cancel on the web; if you joined in the iPhone or Android app, use that store's screen. There is no refund for unused time."
  sourceUrls:
    - "https://recurdash.com/guides/how-to-cancel-duolingo-plus"
---

There are countless language apps, but only Duolingo gets people to the point where *not* opening the app feels wrong. Winning on the design of continuation rather than the quality of teaching materials — that product philosophy has drawn both praise and criticism while bringing more than 60 million people back every single day.

## What the service is

Duolingo is a language-learning app that is free to start. Lessons are chopped into minutes-long units, and you progress like a game — stacking XP, streaks, and league rankings.

:::fact
Per the official investor-relations release (Q3 2025), daily active users surpassed 50 million, with DAUs up 36% and revenue up 41% year over year. The latest Q3 2026 shareholder letter (November 3, 2026) reports 64.9 million DAUs (up 29% year over year), 153.1 million MAUs (up 13%), and 13.1 million paid subscribers (up 14%). The offering had three tiers: free (with ads), Super Duolingo (ad-free and more), and the top tier Duolingo Max, announced in March 2023 with GPT-4-powered conversation features such as Roleplay. Sales of Max to new users ended in November 2026.
:::

:::fact
What you say and write while practising may also train Duolingo's AI. The privacy policy, as quoted by Is It Training on Me? (checked December 13, 2026), says Duolingo may create recordings and transcripts of the text and audio you submit and use them to improve its products, including training its own AI models. You can turn off sharing audio in the app settings, but the site found no setting that covers text typed in features such as Video Call. Child users' speech is not shared for product improvement. We could not fetch the text of the policy directly.
:::

:::pull
Duolingo's competitor is not other language apps. It is everything else on your phone — and every design decision says so.
:::

::scorecard

## UX analysis

Duolingo's gamification is textbook-grade applied behavioral science.

- **The streak is a loss-aversion machine.** It moves people not with "a reason to study today" but with "a reason not to break the chain." The more days you stack, the higher the psychological cost of stopping — motivation designed as debt.
- **Leagues reset social comparison weekly.** The weekly leaderboard manufactures "one step from promotion/demotion" tension, quietly swapping the goal from learning volume to ranking.
- **Notifications arrive in character.** Not a sterile reminder, but "Duo is sad." The meme-ified notification copy is a rare case of brand marketing and retention mechanics being the same feature.
- **The criticism deserves space too.** Users and researchers have repeatedly noted that optimizing streaks and rankings can drift away from actual language acquisition. Being a genius at retention is not the same as being the optimal path to fluency.

## Tech stack

::techstack

:::fact
Per Duolingo's own engineering blog, the company runs hundreds of microservices (May 2026) and has a lot of sync Python service code that it has begun migrating to async Python (March 2025). Per the AWS partner case study, Duolingo has built on AWS since its inception. The official engineering blog (2017) documents rewriting the Session Generator — the core module that decides which exercises you see — from Python to Scala, cutting average latency 98%, from 750ms to 14ms. AWS's official case study reports 31 billion items stored in DynamoDB.

According to a partner case study (Spotinst), moving from a monolith to microservices on Terraform-managed Amazon ECS initially raised costs, so Duolingo used Spotinst (Elastigroup) to optimize Spot and Reserved Instance usage, cutting compute costs by over 60% in a single quarter and total AWS costs by 25%. Voices are synthesized with Amazon Polly. Our own observation on September 28, 2026 confirmed CloudFront (x-cache) and Envoy (x-envoy-upstream-service-time) headers.
:::

:::guess
The Envoy header suggests service-to-service traffic is governed by a service mesh or an Envoy-based proxy layer. Together with the service catalog (OpsLevel) described in OpsLevel's own published material and IaC (Terraform), the picture is heavy investment in service standardization so a small team can operate hundreds of services — and the Session Generator story suggests the standing policy remains "build fast in Python, then rewrite only the bottlenecks in a harder language."
:::

Correction (September 28, 2026). The first version of this article attributed the partner case study's "over 60% compute cost reduction in one quarter" to the migration to Terraform-managed ECS, which was wrong. Per that case study, costs actually rose after the move to ECS, and the 60%+ reduction is credited to instance optimization with Spotinst (Elastigroup). We also replaced the first version's claim that the backend is "mostly written in Python 3," since the sources do not support "mostly," with wording that follows the official blog.

## Business model

Duolingo's revenue is a two-stage design: free users fuel ads and virality; serious learners get lifted into subscriptions.

:::fact
The free tier carries ads; Super Duolingo sells comfort (no ads, and more) and Video Call, conversation with an AI character. Per the Q3 2026 shareholder letter, revenue was $309.0 million (up 14% year over year), of which subscription revenue was $270.0 million (up 18%) and advertising revenue $20.8 million (down 1%). Full-year 2026 guidance is $1,221 million in revenue (up 18%) and $1,296 million in bookings (up 12%). As a public company (NASDAQ: DUOL), Duolingo discloses its numbers quarterly.
:::

:::fact
AI conversation used to be the headline feature of Max, the top tier. On the earnings call (November 3, 2026), CEO Luis von Ahn said the company had decided to sunset Max, and CFO Gillian Munson said it had "essentially stopped selling Max to new users." Video Call moves to Super and is to reach all paid users by the end of 2026, about ten times as many people as under Max. Cost is the background: the AI cost, about $0.30 per call at launch, is now "well under $0.01," mainly from moving to open-source or open-weight models. Individual Max subscribers move to a Super Family plan at a similar price. The Max Family plan stays for now, and its future is to be decided in 2027.
:::

:::fact
Duolingo had already met resistance to putting AI first in 2025. That April, CEO Luis von Ahn wrote a memo to staff declaring the company "AI-first" and saying it would gradually stop using contractors for work AI can handle. Posted on LinkedIn, it drew a wave of criticism. According to Fortune (August 18, 2025), von Ahn later said, "This was on me. I did not give enough context," and explained that the company had never laid off full-time employees and had no plans to.
:::

:::fact
Around the time of this change, shareholders filed suit. According to Yahoo Finance (December 6, 2026), investors who bought shares over roughly the past year and a half allege that more advertising, prompts to buy higher tiers, AI-made lessons and the April 2025 switch from Hearts to Energy lowered the quality of the app and the value of its paid plans. Duolingo had not issued a statement on the suit when the article was published. These are the plaintiffs' claims, and no court has ruled on them.
:::

:::guess
Putting AI features in the top tier is a form many apps have chosen. Each use costs money, so it is safer to offer it only to people paying a high price. Duolingo appears to have been able to give up that form a little over three and a half years after announcing it because the cost fell to less than a thirtieth, and there was no longer a reason to fence it off. To go after spending that used to go to classrooms and online tutoring, a conversation partner that comes with every paid plan is stronger than one reserved for a few high-paying members.

There is tension in the numbers, though. Daily users grew 29% while revenue grew 14%, far below the 41% of a year earlier. This can be read as the result of putting a better free experience and more users first and monetization second. Adding Video Call to Super is presumably a way to lift those added users into paying by adding value rather than raising prices. Ads remain an auxiliary line that monetizes the scale of free users, and they shrank slightly in the third quarter.
:::

"An education app more addictive than games" is a criticism Duolingo probably takes as a compliment. Since the greatest enemy of learning is quitting, the technology of continuation is as fundamental a competitive edge as the quality of the material — and proving that thesis at a scale of more than 60 million people a day is this product's real invention.
