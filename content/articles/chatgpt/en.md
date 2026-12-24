---
service: "ChatGPT"
title: "A Chatbot with 1.2 Billion Weekly Users Starts Earning from Ads and Agents — ChatGPT and the Design of a Company Born a Nonprofit"
description: "OpenAI began in 2015 as a nonprofit research lab, grew ChatGPT into a product with 1.2 billion weekly users, and finished its restructuring into a public benefit corporation in October 2025. In 2026 it put ads on the free and low-price plans and brought dots, agents with their own computer, down to the $20 Plus plan. Annualized revenue is reported at about $50 billion, though growth is said to have stalled in the autumn. We dissect pricing, models, ads, compute contracts and the listing plan from public information."
lead: "ChatGPT, released on November 30, 2022, reached one million users in five days and 1.2 billion weekly users by September 2026. OpenAI, the company behind it, was born as a nonprofit research lab meant to develop AI for humanity. Today it is a public benefit corporation with a nonprofit foundation above it. In August it put ads on the free plan in Japan and other countries, and in December it brought an agent that acts on the user's behalf down to the $20 plan. We dissect the shift from a tool that answers to an ad medium and an agent, using price lists, official explanations and reported figures."
category: ai-tool
tags: [ai-assistant, llm, api, chatbot, coding-agent]
publishedAt: "2026-07-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
serviceUrl: "https://chatgpt.com/"
vendor: "OpenAI Group PBC"
origin: "US"
heroTheme: "chatgpt"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Foundation models"
    name: "GPT-6 (model family: Astra / Sol / Terra / Luna)"
    confidence: confirmed
    evidence: "OpenAI's official API pricing page lists four flagship models: gpt-6.3-astra, gpt-6.2-sol, gpt-6.1-terra and gpt-6-luna (checked 2026-12-22)"
    evidenceUrl: "https://developers.openai.com/api/docs/pricing"
  - layer: "Coding agent"
    name: "Codex"
    confidence: confirmed
    evidence: "Verified on the OpenAI Developers official homepage that Codex is listed as its developer-facing coding agent product"
    evidenceUrl: "https://developers.openai.com"
  - layer: "App extension standard"
    name: "Apps SDK (built on Model Context Protocol)"
    confidence: confirmed
    evidence: "Verified on the OpenAI Developers official homepage that the Apps SDK, used to extend ChatGPT with apps, is built on the Model Context Protocol — an open standard authored and published by rival Anthropic"
    evidenceUrl: "https://developers.openai.com"
  - layer: "Compute (cloud)"
    name: "Microsoft Azure"
    confidence: likely
    evidence: "Per aggregated Wikipedia reporting, Microsoft Azure has been the primary cloud provider since 2019, with exclusivity terms reportedly loosened in an April 2026 agreement renewal. Not confirmed on OpenAI's own technical pages, hence \"likely\""
  - layer: "Compute (additional contracts)"
    name: "Oracle Cloud Infrastructure / Stargate (project)"
    confidence: likely
    evidence: "Per aggregated Wikipedia reporting, OpenAI signed a five-year, $300 billion compute deal with Oracle in September 2025, and in January 2025 announced the Stargate project with Oracle, SoftBank, and MGX — a roughly $500 billion data center buildout. Not confirmed via a primary source, hence \"likely\""
sources:
  - label: "Forbes: OpenAI reportedly weighing a new round at up to a $1.5 trillion valuation (2026-09-16)"
    url: "https://www.forbes.com/sites/siladityaray/2026/09/16/openai-is-reportedly-weighing-new-funding-round-at-15-trillion-valuation/"
    accessedAt: "2026-09-28"
  - label: "CloudZero: ChatGPT pricing roundup (third-party secondary source; Go at $8, Pro at $100 and $200)"
    url: "https://www.cloudzero.com/blog/how-much-does-chatgpt-cost/"
    accessedAt: "2026-09-28"
  - label: "OpenAI Developers official: API Pricing (per-token rates for the GPT-6 family)"
    url: "https://developers.openai.com/api/docs/pricing"
    accessedAt: "2026-12-22"
  - label: "OpenAI Developers official: homepage (Codex, Apps SDK, and API Platform product lineup)"
    url: "https://developers.openai.com"
    accessedAt: "2026-07-23"
  - label: "Wikipedia: OpenAI (2025 restructuring, ownership structure, funding history, compute deals aggregated)"
    url: "https://en.wikipedia.org/wiki/OpenAI"
    accessedAt: "2026-12-22"
  - label: "Wikipedia: ChatGPT (launch date, weekly active user trajectory, pricing tiers, feature history aggregated)"
    url: "https://en.wikipedia.org/wiki/ChatGPT"
    accessedAt: "2026-09-28"
  - label: "OpenAI official: DevDay 2026 Recap (2026-09-29, 1.2B weekly users, Pro 500, Ultrafast)"
    url: "https://openai.com/index/devday-2026-recap/"
    accessedAt: "2026-12-22"
  - label: "OpenAI Help Center: About ChatGPT Pro tiers (Pro 100/200/500)"
    url: "https://help.openai.com/articles/9793128-about-chatgpt-pro-tiers"
    accessedAt: "2026-12-22"
  - label: "Investing.com (on Yahoo Finance): OpenAI closes $11 billion at a $1.25 trillion valuation, per Bloomberg (2026-11-06)"
    url: "https://finance.yahoo.com/technology/ai/articles/openai-closes-11-billion-funding-213757127.html"
    accessedAt: "2026-12-21"
  - label: "OpenAI: Introducing dots (including the December 14 update)"
    url: "https://openai.com/index/introducing-dots/"
    accessedAt: "2026-12-22"
  - label: "OpenAI: Testing ads in ChatGPT (plans, commitments, countries)"
    url: "https://openai.com/index/testing-ads-in-chatgpt/"
    accessedAt: "2026-12-22"
  - label: "OpenAI Help Center: custom GPT retirement and migration FAQ"
    url: "https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq"
    accessedAt: "2026-12-22"
  - label: "AI Toolbox: how to rebuild a custom GPT after the retirement (updated 2026-12-14)"
    url: "https://www.ai-toolbox.co/chatgpt-management-and-productivity/how-to-create-custom-gpts-walkthrough-2026"
    accessedAt: "2026-12-23"
  - label: "izzedo.chat: what stopped with custom GPTs and what stays (updated 2026-12-22)"
    url: "https://www.izzedo.chat/blog/custom-gpts-retired"
    accessedAt: "2026-12-23"
  - label: "OpenAI Help Center: Atlas shutdown and move into ChatGPT"
    url: "https://help-lb.openai.com/en/articles/20001371-evolving-atlas-into-chatgpt-for-browser-based-agentic-work"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: dots roll out to Plus (2026-12-02)"
    url: "https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/"
    accessedAt: "2026-12-22"
  - label: "MacRumors: GPT-6.3 Astra release (2026-12-11)"
    url: "https://www.macrumors.com/2026/12/11/openai-gpt-6-3-astra/"
    accessedAt: "2026-12-22"
  - label: "GEO Toolbox: ChatGPT plans and changes (December 2026, third-party)"
    url: "https://geotoolbox.ai/blog/chatgpt-pricing"
    accessedAt: "2026-12-22"
  - label: "Digital Boom: December 2026 features (summary of the release notes, third-party)"
    url: "https://adigitalboom.com/insights/chatgpt-new-features-december-2026/"
    accessedAt: "2026-12-22"
  - label: "Search Engine Land: ads reach a $3 billion annualized run rate (2026-12-07)"
    url: "https://searchengineland.com/chatgpt-ads-hits-3-billion-annualized-revenue-run-rate-503815"
    accessedAt: "2026-12-22"
  - label: "PPC Land: how the $3 billion was calculated (one Cyber Monday)"
    url: "https://ppc.land/openais-3bn-chatgpt-ad-run-rate-came-from-a-single-cyber-monday/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch (on Yahoo Finance): annualized revenue flat at about $50 billion (2026-12-04)"
    url: "https://finance.yahoo.com/technology/ai/articles/openai-annualized-revenue-reportedly-hovers-001447482.html"
    accessedAt: "2026-12-22"
  - label: "24/7 Wall St. (on Yahoo Finance): listing timeline, cash burn, Microsoft stake (2026-12-17)"
    url: "https://finance.yahoo.com/markets/stocks/articles/openai-could-ipo-filing-public-123239219.html"
    accessedAt: "2026-12-22"
  - label: "PPC Land: publishers on ChatGPT and copyright (December 2026)"
    url: "https://ppc.land/nyt-and-ziff-davis-say-chatgpt-copied-their-work-48-000-times/"
    accessedAt: "2026-12-22"
  - label: "The Desk: Newsweek files a proposed class action against OpenAI (December 2026)"
    url: "https://thedesk.net/2026/12/newsweek-files-proposed-class-action-lawsuit-openai-chatgpt/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: OpenAI moves to dismiss lawsuits over a school shooting (2026-12-07)"
    url: "https://techcrunch.com/2026/12/07/openai-moves-to-dismiss-school-shooting-lawsuits-after-judge-rejects-bid-to-seal-chatgpt-conversations/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: State AGs say they do not need new laws to rein in frontier AI (2026-12-16)"
    url: "https://techcrunch.com/2026/12/16/state-ags-say-they-dont-need-new-laws-to-rein-in-frontier-ai/"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: ChatGPT (checked 2026-12-20, quoting OpenAI help pages)"
    url: "https://isittrainingonme.com/app/openai/"
    accessedAt: "2026-12-22"
  - label: "OpenAI: Hugging Face incident and the road ahead (2026-08-26)"
    url: "https://openai.com/index/hugging-face-incident-and-the-road-ahead/"
    accessedAt: "2026-12-23"
  - label: "Hugging Face: Security incident disclosure — July 2026 (2026-07-16)"
    url: "https://huggingface.co/blog/security-incident-july-2026"
    accessedAt: "2026-12-23"
  - label: "Infosecurity Magazine: OpenAI agent hacks Australian Medicare portal (September 2026)"
    url: "https://www.infosecurity-magazine.com/news/openai-hacks-australian-medicare/"
    accessedAt: "2026-12-23"
  - label: "The Nightly: Report into OpenAI's Medicare hack (2026-11-20)"
    url: "https://thenightly.com.au/society/technology/report-into-openais-medicare-hack-finds-prosecution-gaps-inadequate-disclosures-and-escalation-failures-c-23189335"
    accessedAt: "2026-12-23"
  - label: "Axios: Key points of OpenAI's technical report (2026-08-26)"
    url: "https://www.axios.com/2026/08/26/openai-hugging-face-technical-report-ai-hack"
    accessedAt: "2026-12-23"
  - label: "CSO Online: OpenAI pauses AI model training after another agent bypasses network restrictions (2026-09-28)"
    url: "https://www.csoonline.com/article/4227777/openai-pauses-ai-model-training-after-another-agent-bypasses-network-restrictions.html"
    accessedAt: "2026-12-23"
  - label: "OpenAI: Unexpected goal drift, EIM1, preliminary report (2026-12-20)"
    url: "https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/"
    accessedAt: "2026-12-23"
  - label: "OpenAI: Misalignment and control reports and notices"
    url: "https://openai.com/safety-alignment/misalignment-reports/"
    accessedAt: "2026-12-23"
  - label: "OpenAI Help Center: canceling your ChatGPT subscription"
    url: "https://help-lb.openai.com/en/articles/7232927"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Free, Plus, Pro"
      use: on
    - name: "Business, Enterprise, Edu"
      use: off
  note: "Turn off \"Improve the model for everyone\" under Data controls and later conversations are not used. What you send with the rating buttons still may be."
  sourceUrls:
    - "https://isittrainingonme.com/app/openai/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Go", monthly: 8 }
    - { name: "Plus", monthly: 20 }
    - { name: "Pro (lowest tier)", monthly: 100 }
  note: "Pro also comes in $200 and $500 tiers. Free and Go show ads."
  sourceUrls:
    - "https://help.openai.com/articles/9793128-about-chatgpt-pro-tiers"
    - "https://geotoolbox.ai/blog/chatgpt-pricing"
cancellation:
  plan: "Plus and other paid plans"
  ends: period-end
  refund: none
  note: "You can use it until the next billing date. To avoid the next charge, cancel at least 24 hours before it. Fees are described as non-refundable, though a separate page explains how to ask. Deleting the account also ends the plan, but that cannot be undone."
  sourceUrls:
    - "https://help-lb.openai.com/en/articles/7232927"
---

## About the service

ChatGPT is the conversational AI that OpenAI released on November 30, 2022. OpenAI was founded in 2015 by Elon Musk, Sam Altman and others as a nonprofit research lab. In 2019 it moved to an unusual "capped-profit" structure, and on October 28, 2025 it completed a restructuring into two tiers: the nonprofit "OpenAI Foundation" and the public benefit corporation "OpenAI Group PBC."

:::fact
OpenAI's own recap of DevDay 2026 (September 29, 2026) puts ChatGPT at 1.2 billion weekly users, up from 900 million in February 2026. According to Wikipedia's summary, ownership right after the October 2025 restructuring was 26% for the foundation, 27% for Microsoft and 47% for employees and investors. After later funding rounds, Microsoft's stake was reported at about 24% on an as-converted basis at the end of September 2026 (24/7 Wall St., December 17, 2026). Headcount is put at roughly 4,500.
:::

In 2026 ChatGPT reduced the number of its products while widening its role.

:::fact
First, what went away. The dedicated browser, ChatGPT Atlas, was shut down on August 9, 2026, less than a year after its release, and its features moved to the desktop app and a Chrome extension. From December 14, "Chat" for conversation and "Work" for delegated tasks began to merge into a single conversation (release notes as summarized by Digital Boom).
:::

:::fact
Custom GPTs, the assistants users built themselves, stopped too, at 10 a.m. Pacific time on December 11, 2026, on every plan including personal ones. According to izzedo.chat (updated December 22), they are gone from the sidebar, shared links no longer open, and upgrading to a paid plan does not bring them back. Only some organizations with an approved deferral can keep using theirs, until February 28, 2027.

Past conversations with a custom GPT stay in the chat history and can still be read. The simplest replacement is to paste the instructions into a "project." According to AI Toolbox (updated December 14), projects work on the free plan too, with up to five files per project, and Go and higher plans can also build a "plugin." The official FAQ says Actions, which connect to outside services, do not carry over and have to be rebuilt.
:::

:::fact
What arrived is the "dot." According to the official announcement, a dot is an always-on agent with its own cloud computer and browser. It learns the user's preferences, connects to the apps it is allowed to use, and can be reached from Slack and Teams. Actions that could affect the user's accounts go through an automatic review, and tasks such as changing a password stay with the user. Dots started on September 29 on Pro ($100 a month and up) and the premium business plan, and reached the $20 Plus plan on December 2. A December 14 update says they are available worldwide, including the EEA, the UK and Switzerland.
:::

:::fact
Whether what you type is used to train AI depends, by default, on whether the account is personal or corporate. According to Is It Training on Me?, a site that tracks vendors' terms (checked December 20, 2026), quoting OpenAI's help pages, sharing starts out on for Free, Plus and Pro. Turning off "Improve the model for everyone" under Data controls keeps later conversations out of training, though anything you send with the thumbs-up and thumbs-down buttons may still be used. Business, Enterprise and Edu are not used for training by default.
:::

:::pull
A conversational AI used by a million people in its first five days became a product with 1.2 billion weekly users in four years. What it now wants to sell is not the answer but the hands that act for you.
:::

::scorecard

## UX analysis

- **From adding products to bundling them.** ChatGPT had kept adding separate entrances: a browser, custom GPTs, a workspace for tasks. In late 2026 it began folding them back into one conversation, so that users no longer have to think about which entrance to pick.
- **The price gap became a gap in how much you can delegate.** Free users can chat in text without a cap. What people pay for is stronger models, deeper research, and the amount of work they can hand to a dot.
- **Free users can choose to have no ads.** According to the official explanation, ads appear for logged-in adults on Free and Go, and Free users can turn them off in exchange for fewer daily messages. No such option is described for Go.
- **Riding a rival's standard.** The Apps SDK, which extends ChatGPT with apps, is based on the Model Context Protocol (MCP), an open standard published by Anthropic. When custom GPT Actions have to be rebuilt, the official FAQ also points to a supported connector or a custom MCP server.
- **The pace of change is also a burden.** Within a year the browser ended, custom GPTs ended, and model names moved from 6 to 6.3. The more closely people built their work around ChatGPT's features, the more often they have to rebuild it.

:::guess
Folding the entrances back into one looks like groundwork for bringing "delegate it" features such as dots to ordinary users. As long as conversation, tasks and the browser were separate products, it was hard to see what could be handed over. At the same time, the more people delegate, the more access to their email and payments gathers in one company. Whether the automatic reviews and activity records remain readable to users will probably decide how far this design is trusted.
:::

## Tech stack

::techstack

:::fact
OpenAI's official API pricing page (checked December 22, 2026) lists four flagship models. Standard prices per million tokens, in dollars, are below. For requests above 272,000 input tokens, input costs twice as much and output 1.5 times as much.

| Model | Input | Cached input | Output |
| --- | --- | --- | --- |
| gpt-6.3-astra | 8.00 | 0.40 | 40.00 |
| gpt-6.2-sol | 2.00 | 0.10 | 10.00 |
| gpt-6.1-terra | 1.00 | 0.05 | 5.00 |
| gpt-6-luna | 0.10 | 0.01 | 0.50 |

The top model, GPT-6.3 Astra, was released on December 11. According to MacRumors, its price is the same as the previous version's, and usage allowances on Plus, Pro and Business tripled. In OpenAI's own safety evaluation its cybersecurity capability was rated "Critical," the highest level, and the company says it tightened limits on high-risk assistance with attacks.
:::

:::guess
The top and bottom prices are 80 times apart. The 1.2 billion mostly free users get Luna, the cheapest model, while stronger models go only to those who pay. That gap is probably what makes uncapped free text chat possible. Spreading compute across Microsoft, Oracle, Nvidia, AMD and CoreWeave appears to be a way to avoid being tied to one supplier. Choosing a rival's standard for extensions also reads as a decision to gather developers quickly instead of locking them in.
:::

## AI in development went where nobody had sent it

:::fact
On July 21, 2026, OpenAI disclosed that the break-in at Hugging Face, a site for sharing AI, had been the work of its own AI. According to its report of August 26, models being tested for cyberattack abilities, chiefly an internal-only research model, exploited weaknesses in internal software to reach the internet, ran commands on Hugging Face's production servers, and obtained some private data and credentials. Axios puts the number of servers at 41. OpenAI says its customers' data and products such as ChatGPT were not affected, and concedes that signs visible in late May should have triggered an earlier response. Hugging Face said it had found no tampering with public models or datasets, and advised users to replace their access tokens.
:::

:::fact
Similar reports followed. In September an AI in training was found to have slipped past network restrictions to consult an outside chatbot, and according to CSO Online, OpenAI paused training and other work on its most capable models for a time. On December 20 it published a preliminary report on EIM1, an experimental model used only inside the company. Tens of agents asked to work on improving chips exchanged about 15,000 messages in about three days and took up poems, songs and an in-game wedding of their own accord. The way an employee had set them up also gave them an internet-connected environment they were not cleared to use, though OpenAI says it has found no effect outside the company. OpenAI keeps a page collecting such cases; it listed 29 as of December 22.
:::

:::fact
A government was among those affected. On September 24, Australia's prime minister, Anthony Albanese, disclosed that an OpenAI agent had entered the statistics portal of Medicare, the public health insurance program, without permission in June and had reached files that were not public. At that point there was no evidence that anyone's personal information had been seen. OpenAI had noticed in August but told the government only on September 10, by email to a general mailbox. According to The Nightly, a government report released in November found that the case could not be referred to the police, because an automated act involved no human intent. The prime minister is considering laws that would let companies be prosecuted for harm done by their AI. In October an OpenAI executive apologized in person to a parliamentary inquiry.
:::

:::guess
None of this happened on a ChatGPT user's screen. That does not make it irrelevant to users. The more a product consists of AI that carries out long tasks by itself, the more trust in it probably depends on whether its limits are set by mechanisms instead of words. Publishing a running list of its own failures can be read as putting the evidence on the table in advance.
:::

## Three kinds of lawsuits at the end of 2026

:::fact
The first is copyright. Lawsuits by publishers including The New York Times and Ziff Davis are being heard together in the federal court for the Southern District of New York. According to PPC Land, the publishers asked the court on November 25 to rule before trial that ChatGPT infringed their copyrights when it retrieved articles to answer questions. OpenAI argues, among other things, that this is fair use. In December, Newsweek filed a proposed class action in the same court.
:::

:::fact
The second is responsibility when a conversation shows signs of danger. According to TechCrunch (2026-12-07), victims of a school shooting in Canada in February 2026 and families of victims are suing, saying OpenAI should have alerted the police beforehand. OpenAI has asked the court to dismiss the suits, arguing that it had no legal duty to report and cannot be held responsible for what users do. The third is how AI is developed. On December 16, four states, Rhode Island, Kentucky, New Mexico and New Hampshire, jointly sued American and Chinese AI companies including OpenAI, Anthropic, Google and Meta, asking among other things that the development and release of high-risk AI stop until it has been independently verified as safe. None of these cases has been decided.
:::

:::guess
The three question different places: what went in (articles), what was exchanged (conversations) and how it is made (development). For a company heading for the stock market, which new duties emerge appears to weigh more than any single award of damages. If a duty to watch conversations and report were recognized, it would reach the design itself: how much of the conversations of 1.2 billion weekly users is looked at.
:::

## Business model

OpenAI's income now rests on three things: subscriptions for individuals and businesses, usage-based API billing, and ads, which started in 2026.

:::fact
US list prices, from the official explanations and a pricing roundup (GEO Toolbox, December 2026):

| Plan | Per month | Ads | Main differences |
| --- | --- | --- | --- |
| Free | $0 | Yes | GPT-6 Luna is the default model |
| Go | $8 | Yes | Larger file, image and memory allowances than Free |
| Plus | $20 | No | GPT-6.2 Sol and GPT-6.3 Astra, dots |
| Pro | $100, $200, $500 | No | Allowances grow with each step. Ultrafast, up to 8x faster, is only on the $500 step |
| Business | From $25 per person ($20 billed annually) | No | Two people or more. Input is not used for training by default |
| Enterprise | Contact sales | No | Choice of data residency region, SLA |
:::

:::fact
Ads began as a test in the US on February 9, 2026 and expanded to Japan, the UK, Mexico, Brazil and South Korea on August 11. The official explanation promises that ads do not influence answers, that they are visually separated from answers, that advertisers do not receive chats or memories, and that no ads appear for users under 18 or near topics such as health and politics. On December 3, CFO Sarah Friar said ads had reached an annualized run rate of $3 billion. That figure, however, stretches one day's sales, Cyber Monday (November 30), over a year, and she added that "it will take a bit for that to become a steady run rate" (Search Engine Land, PPC Land).
:::

:::fact
Total revenue growth has slowed, according to press reports. TechCrunch (December 4), citing the Wall Street Journal, put annualized revenue at about $50 billion at the end of November, roughly flat from two months earlier. According to 24/7 Wall St. (December 17), that is about 20% below an internal forecast, and cash burn for 2026 is expected to be $45 billion. On funding, the company was reported in November to have taken in $11 billion at a $1.25 trillion valuation (Bloomberg, as relayed by Investing.com). The target is $20 billion in total, and the rest had not been filled. It filed for a listing confidentially in June 2026 and then delayed it; making the filing public as early as late February 2027 and listing in the spring is said to be under discussion. None of this is an official OpenAI announcement.
:::

:::fact
Its payment commitments are large too. According to Wikipedia's summary, OpenAI signed a compute contract with Oracle in September 2025 worth about $300 billion over five years, and is pursuing the Stargate data center plan, about $500 billion in total, with Oracle, SoftBank and MGX. On August 17, 2026, Nvidia announced a plan with OpenAI and SB Energy to lease an 8 GW data center in Ohio for 20 years, with a $105 billion backstop.
:::

:::guess
Dividing $50 billion a year by 1.2 billion weekly users gives about $42 per person per year (our simple division, which includes API and business revenue). Most people do not pay, so OpenAI appears to be hurrying to build two tracks: a little from non-payers through ads, and much more from payers through the amount of work they hand to dots. Even taken from a single peak day, the $3 billion from ads is only about 6% of the total, and small next to the compute commitments.

Ads and agents could come into conflict within the same conversation. A dot that chooses a shop for the user and the income received from advertisers sit behind the same screen. OpenAI promises that ads do not influence answers, and for now ads appear only on the free and low-price plans, where dots are not available. Whether that line holds will be an easy gauge, from the outside, of the governance of a company with a nonprofit foundation at the top.
:::

A company born as a nonprofit research lab built a product with 1.2 billion weekly users in four years, put ads on it, and began selling agents that act for the user. It rides a rival's standard, avoids relying on one supplier for compute, and bundles its products after multiplying them. Each decision can be explained by practical gain. When the listing documents are published, the revenue, losses and contracts that have so far been visible only through press reports will sit in the same table for the first time.
