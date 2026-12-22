---
title: "Make vs Zapier — Credits That Drain Just by Watching, and Tasks That Count Only What Reaches an App"
description: "A comparison of the workflow automation tools Make and Zapier based on their official pages, help centers and price lists as of December 22, 2026. Make counts each module that runs as one credit, from $9 a month for 10,000 credits (annual billing, on the price list that covers Japan). Zapier counts only successful app actions as tasks, from $19.99 a month for 750 tasks. The unit price differs by about 30 times, but Make uses a credit every time it checks for data, even when there is none. The article estimates the monthly cost of four uses, then covers the free plans, AI billing, where data is kept and referral terms, as material for deciding which way of counting fits your own use."
lead: "\"Zapier or Make, which is cheaper?\" can usually be answered with \"Make.\" The list price per unit differs by about 30 times. If people still keep choosing Zapier, it is because the two count different things. Zapier does not count checking for new data, filtering, or formatting. Make counts even a check that found nothing. Reading both companies' pricing and help pages and counting the same workflow with both rulers shows which uses flip the order and which do not."
slugA: "make"
slugB: "zapier"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
expires:
  - date: "2027-01-05"
    claim: "Free period for Zapier MCP tool calls (until noon Eastern time on January 5, 2027; 1 task per call after that)"
sources:
  - label: "Make official: Pricing"
    url: "https://www.make.com/en/pricing"
    accessedAt: "2026-10-06"
  - label: "Make Help Center: How features use credits"
    url: "https://help.make.com/how-features-use-credits"
    accessedAt: "2026-12-22"
  - label: "Make Help Center: Operations"
    url: "https://help.make.com/operations"
    accessedAt: "2026-09-30"
  - label: "Make Help Center: Extra credits"
    url: "https://help.make.com/extra-credits"
    accessedAt: "2026-12-22"
  - label: "Make Help Center: Make AI credit usage and models update on Dec 10"
    url: "https://help.make.com/make-ai-credit-usage-and-models-update-on-dec-10"
    accessedAt: "2026-12-22"
  - label: "Make official: Security"
    url: "https://www.make.com/en/security"
    accessedAt: "2026-12-22"
  - label: "Make official: Affiliate program"
    url: "https://www.make.com/en/affiliate"
    accessedAt: "2026-12-22"
  - label: "Gravity: Make pricing explained (published 2026-10-29, updated 12-10; price lists by country)"
    url: "https://gravity.fast/blog/make-pricing-explained/"
    accessedAt: "2026-12-22"
  - label: "PricingSaaS: Make raises Core, Pro and Teams prices, trims annual discount to flat 25% (2026-12-21)"
    url: "https://pricingsaas.com/companies/make/diffs/2026W52"
    accessedAt: "2026-12-22"
  - label: "Zapier: Pricing"
    url: "https://zapier.com/pricing"
    accessedAt: "2026-12-22"
  - label: "Zapier: Pricing (text version with the price of every tier)"
    url: "https://zapier.com/pricing.md"
    accessedAt: "2026-12-22"
  - label: "Zapier: Task usage rates (tasks per step)"
    url: "https://zapier.com/pricing/rates"
    accessedAt: "2026-12-22"
  - label: "Zapier Help Center: How pay-per-task billing works in Zapier (updated 2026-08-15)"
    url: "https://help.zapier.com/hc/en-us/articles/15279018245901-How-pay-per-task-billing-works-in-Zapier"
    accessedAt: "2026-12-22"
  - label: "Zapier: Security & Compliance"
    url: "https://zapier.com/security-compliance"
    accessedAt: "2026-12-22"
  - label: "Zapier: Press (company figures)"
    url: "https://zapier.com/press"
    accessedAt: "2026-12-22"
  - label: "Zapier: Ambassador & Affiliate Program Terms (2026-11-06)"
    url: "https://zapier.com/legal/ambassador-affiliate-terms"
    accessedAt: "2026-12-22"
  - label: "PartnerStack: Zapier's program listing"
    url: "https://market.partnerstack.com/page/zapier"
    accessedAt: "2026-12-22"
  - label: "Help Net Security: Zapier exploit chain shows how known anti-patterns compose into critical risk (2026-05-28)"
    url: "https://www.helpnetsecurity.com/2026/05/28/token-security-zapier-exploit-chain/"
    accessedAt: "2026-12-22"
---

[Make](/en/articles/make) and [Zapier](/en/articles/zapier) connect one app to another and run "when this happens, do that" automatically. Both date from 2012, and neither can be placed on your own server: they run only in the company's cloud. The difference lies in the unit on the invoice and in the moments when that unit is spent.

This site has not run the same workflow on both to compare them, and does not rank ease of use or speed. All amounts are in US dollars and exclude tax. If running your own server is also an option, see [Make vs n8n](/en/compare/make-vs-n8n) and [Zapier vs n8n](/en/compare/zapier-vs-n8n).

## Counting the same moves with two rulers

| Move | Make | Zapier |
| --- | --- | --- |
| Check whether there is new data | 1 credit (even with no data) | 0 |
| Write to or send through an app | 1 credit per item | 1 task when it succeeds |
| Narrow by a condition | 0 (filter) | 0 (Filter) |
| Branch | 0 (router) | 0 (Paths) |
| Split a list and handle items one by one | 1 credit to split, then one per item in later modules | 0 to split (Looping), then one per item in later actions |
| Combine several items into one | 1 credit (aggregator) | 0 (Digest) |
| Run code | 2 credits per second of execution | 1 task per run (plus 1 per 30 seconds beyond the plan's allowance) |
| A failed action | no statement was found in the help that failures are not counted | 0 |

:::fact
Make's Help Center explains that a trigger uses "1 credit per run, regardless of whether they return data," and that "even when a trigger finds no new data, it still uses 1 credit for checking." It lists routers, filters and error-handling modules as costing no credits. According to Zapier's pricing page and its "Task usage rates," triggers, polling for new data and failed actions are not counted. Built-in tools such as Tables, Forms, Filter, Formatter, Paths, Delay, Looping, Sub-Zap, Digest and Storage use 0 tasks.
:::

:::pull
Zapier counts only what was done to an app. Make also counts the looking, the splitting and the combining. In exchange, each unit costs about one thirtieth.
:::

## The prices side by side (as of December 22, 2026)

| | Make | Zapier |
| --- | --- | --- |
| Free | 1,000 credits a month, 2 active scenarios, 15-minute interval | 100 tasks a month, up to 2 steps, 15-minute interval |
| Cheapest paid plan | Core, 10,000 credits at $9 a month (annual) or $10.59 (monthly) | Professional, 750 tasks at $19.99 a month (annual) or $29.99 (monthly) |
| List price per unit (this site's calculation) | 0.09 cents | about 2.7 cents |
| Adding volume | move up a step within the same plan | choose from 17 steps between 750 and 2 million (Team starts at 2,000) |
| When it runs out | buy more at a 25% premium (can be automatic) | switches to pay-per-task: 1.25 times the base rate on annual billing, 2.5 times on monthly. Stops at 3 times the plan's limit |
| Shortest checking interval | 1 minute | Professional 2 minutes, Team 1 minute |

:::fact
According to the text version of Zapier's pricing page (checked 2026-12-22), Professional on annual billing costs, per month, $19.99 for 750 tasks, $39 for 1,500, $49 for 2,000, $89 for 5,000, $129 for 10,000, $289 for 50,000 and $489 for 100,000. Monthly billing is roughly 1.5 times that. Team, for up to 25 people, starts at $69 for 2,000 tasks and is $169 for 10,000.
:::

:::fact
Make's price list differs by country. According to Gravity's survey (published 2026-10-29, updated 12-10), $9 a month is the annual-billing price of 10,000 credits in a group of countries that includes Japan, as read on October 23. On the US list as of December 10, Core on annual billing was $11 for 10,000 credits, $20 for 20,000, $37 for 40,000 and $65 for 80,000. PricingSaaS recorded the 10,000-credit price rising to $12 on December 20. This site could not confirm the prices for 20,000 credits and above on the list that covers Japan.
:::

## Estimating four uses

From here on this is this site's own calculation. The trigger is assumed to be one where the app sends the notice (a webhook or instant trigger), counted on Make as 1 credit per notice. Both use the monthly price on annual billing, with no AI steps.

| Use | Zapier | Make |
| --- | --- | --- |
| 100 inquiries a month, sent to a sheet and a notification | 200 tasks, $19.99 on Professional | 300 credits, within the free allowance |
| 500 orders a month, reflected in 3 apps | 1,500 tasks, $39 | 2,000 credits, $9 on Core |
| 1,000 applications a month, handled in 5 apps | 5,000 tasks, $89 | 6,000 credits, $9 on Core |
| 10,000 records a month, written to 3 apps | 30,000 tasks, $289 on the 50,000 step | 40,000 credits, $37 on the US price list |

When notices arrive by themselves, Make is smaller at every volume, and the gap widens as the number grows. What about watching an app that cannot send notices?

:::fact
On Make, every check uses one credit. Checking every 15 minutes for a month is 4 × 24 × 30 = 2,880 checks, so 2,880 credits even if not one new item appears. The free 1,000 credits run out in about 10 days. Checking every minute takes 43,200 credits, more than four times Core's 10,000. Zapier uses 0 tasks however long it keeps checking every two minutes.
:::

:::guess
So the order appears to flip for one kind of use: watching at short intervals for something that rarely happens. If something happens only 30 times a month and is checked every two minutes, Make spends more than 20,000 credits on checks alone, while Zapier needs only the tasks for those 30 items. This can be avoided by design, though. Using a webhook, lengthening the interval or pausing at night changes how fast Make's credits drain. Zapier's unit price can be read as including the price of not having to do this.
:::

## What the free plans can do

Make's free plan gives 1,000 credits a month and runs up to two scenarios with branches and multiple steps. As calculated above, though, one scenario checking every 15 minutes uses up the allowance partway through the month. Running once a day, or receiving notices, lasts a month if the number of items is small.

Zapier's free plan gives 100 tasks a month and is limited to two steps, one trigger and one action. There is no limit on the number of workflows, and watching does not reduce the allowance. Signing up also starts a 14-day trial of Professional without a card.

If you want to build something and understand how it works, Make goes further for free. If you want one simple notification to keep running without attention, Zapier does.

## With AI, the units swell

| Item | Make | Zapier |
| --- | --- | --- |
| Using the models the company provides | 1 credit per operation plus credits based on token count | 1, 3 or 5 tasks by model tier. New steps default to 3 |
| Using your own API key | 1 credit per operation (paid plans) | 1 task |
| Being called from an outside AI (MCP) | Make MCP server | included in every plan. Free until noon Eastern time on January 5, 2027, then 1 task per call |
| Building by conversation | Maia | Copilot |

:::fact
According to Make's Help Center, the standard models moved to the GPT-6 family on December 10, 2026, and the credits needed for the same work became 1.25 to 2 times on Small and Medium and 2.5 to 4 times on Large. Zapier began charging by model tier on June 15, 2026. Each time a model calls a tool, the same number of tasks is added.
:::

Both convert the cost of AI into their own unit. Make's grows with the length of the text the AI reads, Zapier's with the model tier and the number of calls. Zapier is easier to predict when summarizing a long document once; Make is easier when making many short judgments. If you have your own API key, you can avoid the swelling on either.

## Where data is kept, and who protects it

:::fact
According to Make's official page, its infrastructure sits in a private environment on AWS, and it cites SOC 2 Type II and SOC 3 audits and an information security program certified to ISO 27001. A customer's organization is placed in one of its EU or US zones. According to Zapier's official page, it is hosted on AWS in the United States and undergoes annual SOC 2 Type II and SOC 3 audits. That its official blog says it is not compliant with HIPAA, the US standard for medical information, was confirmed in the [Zapier article](/en/articles/zapier).
:::

:::fact
In May 2026 the security company Token Security published an attack path on Zapier that led from a free account to being able to rewrite its public packages. It was fixed by March after being reported, and Zapier says there is no evidence of misuse and that it did not reach customer data.
:::

If you need it to run inside the EU, Make has EU zones, while Zapier's official page names only AWS in the United States. Whichever you choose, the keys to the apps you connect are handed to the company. Removing connections you no longer use, and not connecting with accounts that have broad permissions, are precautions you can take yourself afterwards.

## The companies, and their referral terms

| Item | Make | Zapier |
| --- | --- | --- |
| Operator | Celonis (bought Integromat in 2020, renamed it Make in 2022) | Zapier, Inc. (independent) |
| Apps it connects | more than 3,000 | more than 10,000 (as of November 2026) |
| Referral reward | 35% of the referred customer's payments for 12 months | $100 for each new paying customer, once |
| How to start | anyone with an account | by application (since November 2026) |

When you read an article that recommends one over the other, it helps to know that the reward to the writer takes a different shape. Make's keeps coming as long as the referred customer keeps paying within the year; Zapier's ends after one payment.

## No overlap in the tech stacks

In the mechanical comparison above, no technology is judged to be shared. Zapier has written on its official blog how it added RabbitMQ, Kafka and Go around a Django monolith that dates from 2012. Make publishes almost nothing about its source or internal structure, and only outer parts such as AWS, Cloudflare and Node.js can be seen. The absence of overlap is better read as one side saying very little than as the two being built in opposite ways.

## Why they split this way

:::guess
Zapier appears to leave checking and formatting uncounted so that users can think in terms of "so much per item." What someone asked to automate work at a company wants to know is how many orders come in each month and what they will cost, not the number of checks. The unit price is higher, but the bill is easier to foresee.
:::

:::guess
Make put a price on each move in the diagram. In return for a low unit price and the freedom to build branches and loops, how well a scenario is built shows up in the bill. It is presumed to be priced for people who can build well and for those who do so for a living, and the referral terms of 35% for 12 months appear to count on such people bringing in customers.
:::

## Which situation fits which

No ranking here.

:::guess
The situations that appear to match Make's design are these:

- You process thousands of items a month. The more items, the more the unit price matters.
- The flow is involved: writing one item to several apps, or splitting a list and handling each part.
- You have time to watch how credits are spent on the screen and rebuild accordingly.
- You want it to run in an EU zone.

The situations that appear to match Zapier's design are these:

- The app you want to connect is not on Make. Search both app lists first.
- You want to watch at short intervals for something that rarely happens.
- The person building it is not a specialist and wants to use it without thinking about how it counts.
- You use up to a few hundred tasks a month, and about $20 is worth the time saved.
:::

If you cannot decide, write your workflow down on paper and count three things: the steps that write to an app, the items per month, and the checking interval. Zapier's tasks are "writing steps × items." Make's credits are roughly "(writing steps + 1) × items" when notices arrive by themselves, and "writing steps × items + checks per month" when it has to watch. Neither price list can be read until you have those numbers.
