---
title: "Netlify vs Vercel — The Cheaper One Changes With How Many People Build and How Many People Look"
description: "A comparison of the website and app hosting services Netlify and Vercel based on their official pricing pages and documentation as of December 22, 2026. Both have a free plan and a $20-a-month Pro, but Netlify counts usage in credits with unlimited members, while Vercel charges $20 per developer and moved its delivery to a flat rate in September. The article estimates monthly costs at four sizes, then covers what happens when an allowance runs out, commercial use of the free plans, default settings for AI training, the relationship with Next.js, and the December attack on preview builds, as material for deciding which design fits you."
lead: "Connect a Git repository and the rest is delivered to the world. These two companies have competed to polish that experience since the middle of the 2010s. Side by side today, their price lists look the same: \"free\" and \"Pro at $20 a month.\" The difference is in what the $20 buys. Netlify's buys a team of any size and 3,000 credits. Vercel's buys one developer and delivery that costs almost the same however much it is viewed. Reading both companies' documentation and recalculating by size shows that the cheaper one changes along the way."
slugA: "netlify"
slugB: "vercel"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
expires:
  - date: "2027-01-03"
    claim: "Vercel's Holiday Bundle ($10 for the first month, until January 3, 2027 Pacific time)"
sources:
  - label: "Netlify: Pricing (text version)"
    url: "https://netlify.com/pricing.md"
    accessedAt: "2026-12-22"
  - label: "Netlify Docs: Billing FAQ for Credit-based pricing plans"
    url: "https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/billing-faq-for-credit-based-plans.md"
    accessedAt: "2026-12-22"
  - label: "Netlify: April 2026 pricing update (unlimited members on Pro, 2026-04-14)"
    url: "https://www.netlify.com/changelog/2026-04-14-pricing-updates-april-2026/"
    accessedAt: "2026-12-22"
  - label: "Netlify Support Forums: Can we use Netlify free plan for commercial purposes?"
    url: "https://answers.netlify.com/t/can-we-use-netlify-free-plan-for-commercial-purposes/41545"
    accessedAt: "2026-12-22"
  - label: "Netlify blog: The Next.js Adapter API just shipped"
    url: "https://www.netlify.com/blog/the-next-js-adapter-api-just-shipped-here-s-what-comes-next.md"
    accessedAt: "2026-12-22"
  - label: "Vercel: Pricing"
    url: "https://vercel.com/pricing"
    accessedAt: "2026-12-22"
  - label: "Vercel Docs: Flat Rate CDN (updated 2026-12-16)"
    url: "https://vercel.com/docs/pricing/flat-rate-cdn"
    accessedAt: "2026-12-22"
  - label: "Vercel Docs: Fair Use Guidelines (updated 2026-12-15)"
    url: "https://vercel.com/docs/limits/fair-use-guidelines"
    accessedAt: "2026-12-22"
  - label: "Vercel Docs: Holiday Bundle (updated 2026-12-21)"
    url: "https://vercel.com/docs/plans/pro-plan/holiday-bundle"
    accessedAt: "2026-12-22"
  - label: "Vercel: Terms of Service"
    url: "https://vercel.com/legal/terms"
    accessedAt: "2026-12-22"
---

[Netlify](/en/articles/netlify) and [Vercel](/en/articles/vercel) are hosting services that take over everything from the build to worldwide delivery once a Git repository is connected. Both give each change its own preview URL and both run functions, so a list of features shows little difference.

This article was written from both companies' pricing pages and documentation, read on December 22, 2026. Amounts are in US dollars and exclude tax. This site used Vercel until September 2026 and is now delivered from [Cloudflare](/en/articles/cloudflare) (see [Vercel vs Cloudflare](/en/compare/vercel-vs-cloudflare)). It has never used Netlify, and does not rank how the two feel to use.

## The prices side by side (as of December 22, 2026)

| | Netlify | Vercel |
| --- | --- | --- |
| Free | Free: 300 credits a month, 1 person | Hobby: 100 GB of delivery, 1 million requests, 4 hours of function CPU time, 1 person |
| Paid, for individuals | Personal: $9 a month, 1,000 credits, 1 person | none |
| For teams | Pro: from $20 a month, 3,000 credits, unlimited members | Pro: $20 a month, with 1 developer and $20 of usage credit |
| Adding people | $0 | $20 a month per developer (people who only view are free) |
| Adding volume | $33 for 5,000 credits, $63 for 10,000, $95 for 15,000, $126 for 20,000 | flat steps for delivery (add $20, $100 or $300 a month). Functions and others are billed by use |

:::fact
According to Netlify's documentation, credits are used at 15 per production deploy, 20 per GB of bandwidth, 2 per 10,000 web requests, 10 per GB-hour of compute such as functions, and 180 per dollar of AI model cost. Form submissions are free. Deploy Previews never cost the 15 credits however many are made, and rolling back to an earlier version costs none. Pro has had unlimited members since April 14, 2026.
:::

:::fact
According to Vercel's documentation, Pro includes the first step of "Flat Rate CDN" at no extra cost, covering 1 million requests and 1 TB of delivery a month. The next steps are $20 a month for 10 million requests and 50 TB, $100 for 50 million requests, and $300 for 150 million requests. If a month's total goes over, the team moves up a step from the next month. A one-day spike does not change that month's bill. Uses centered on distributing video or files are out of scope.
:::

:::pull
For the same $20 a month, Netlify lets you stop thinking about how many people are on the team, and Vercel lets you stop thinking about how much is viewed. What you do have to think about is the other one.
:::

## Estimating four sizes

This is this site's own calculation, not an actual bill. It leaves out functions and AI and compares only delivery, requests and the number of deploys, with one developer.

| Size in one month | Netlify | Vercel |
| --- | --- | --- |
| A small blog (5 GB, 100,000 requests, 8 deploys) | 240 credits, free | free (personal, non-commercial) |
| A popular personal site (50 GB, 500,000 requests, 20 deploys) | 1,400 credits, $14 with Personal and a top-up | free (personal, non-commercial), or Pro at $20 for commercial use |
| A mid-sized site (200 GB, 1 million requests, 30 deploys) | 4,650 credits, $33 on Pro's 5,000 step | Pro at $20 |
| A large site (1 TB, 5 million requests, 40 deploys) | 21,600 credits, $146 with Pro's 20,000 step and top-ups | $40 with Pro and one delivery step up |

For example, the mid-sized site is 200 × 20 + 100 × 2 + 30 × 15 = 4,650 credits. Most of Netlify's credits go to the volume delivered. The 300 free credits are gone after 15 GB of delivery, even without a single deploy.

Change the number of people and the answer changes too. If five people build a small site, Netlify Pro stays at $20, while Vercel Pro is $100 for five developers.

:::guess
So sites with many builders and few viewers appear likely to be cheaper on Netlify, and sites with few builders and many viewers on Vercel. Internal tools and an agency's prototypes are close to the former; article and media sites to the latter. With Netlify dropping its per-person charge in April 2026 and Vercel making delivery flat in September, the two price lists can be read as having moved in opposite directions while still looking alike.
:::

## What happens when the allowance runs out

| | Netlify | Vercel |
| --- | --- | --- |
| Free plan | every project stops, until the next month or an upgrade | the feature that went over becomes unavailable, and the team can be paused. It does not resume by itself |
| Paid plan | everything stops unless automatic top-ups are turned on | it keeps running and billing. New teams start with a $200 budget, and can choose to stop when it is passed |

:::fact
According to Netlify's documentation, when credits run out all of a team's projects are paused and visitors see "Site not available." If one site uses them up, all of them stop. Automatic top-ups are off by default: 500 credits for $5 on Personal, 1,500 for $10 on Pro. Notices are sent at 50%, 75%, 90% and 100%. Unused credits roll over, for one month, only on Pro at 5,000 credits or more.
:::

:::fact
Vercel's documentation says that, unlike Hobby, Pro does not pause at usage limits, and charges beyond what is included apply automatically. According to the pricing page, a new Pro team starts with a $200 budget, is notified as it approaches, and can choose to pause all projects at 100%.
:::

Left at the defaults, with Netlify "the bill does not grow, but the site stops," and with Vercel "the site does not stop, but the bill grows." Decide first which would hurt more, then check the automatic top-up on Netlify or the stop-at-limit setting on Vercel.

## Can the free plan be used for work?

:::fact
Vercel's terms of service say that services under a Hobby plan may be used only "for your personal or non-commercial use," and that it may shut down such projects without notice for any reason. In its official support forum, Netlify has answered that the free plan may be used for commercial projects (the first answer was in 2021, and a reply in May 2025 said it was still correct).
:::

If you want to place a shop's site, a blog with ads, or client work for free, Vercel's free plan is not an option. Netlify's is, but it stops when the 300 credits are gone, so for a site customers visit it is safer to plan on a paid plan.

## Is your code used to train AI?

:::fact
Since March 2026, Vercel has turned on by default, for Hobby and trial Pro teams, a setting that uses code, conversations with its agent and other data to train AI models. It can be turned off under Data Preferences in the team settings, but what has already been shared cannot be withdrawn. Paid Pro is off by default, and Enterprise is excluded. This site has not yet been able to confirm the same point for Netlify.
:::

If you use Vercel for free, this setting is worth a look. The defaults of other services are collected in [Is what you enter used to train AI?](/en/ai-training).

## If you use Next.js, does it have to be Vercel?

Vercel develops Next.js, and new features run most smoothly there. Is something missing, then, when it runs on Netlify?

:::fact
According to Netlify's official blog, the official mechanism for fitting Next.js to each host (the Deployment Adapter API) became stable in Next.js 16.2. Netlify is developing an adapter for it, says projects on compatible versions will be moved over automatically, and says that support for the current OpenNext adapter will continue. The same article notes that returning part of a page first and streaming in the rest (PPR), and rebuilding related cache entries together, need dedicated machinery on the delivery network's side.
:::

:::guess
If you want to use new Next.js features on the day they come out, Vercel is the shorter road. If you mix in other tools such as Astro, SvelteKit or TanStack Start, there appears to be little difference between the two. This site itself left Vercel while staying on Next.js.
:::

## In December, preview builds were used in an attack

:::fact
From December 18 to 20, 2026, pull requests that rewrote the build commands of public projects were sent, and ran inside preview builds on Vercel and Netlify without being merged. Supabase and tRPC were among the targets on Vercel, and MUI and Mermaid on Netlify. It is reported that no stolen secret has been confirmed.
:::

It happened on both, so it is no reason to pick one. If you connect a public repository, set it not to build outsiders' pull requests automatically, and keep production keys out of the preview environment. On either service, that is something you can decide yourself.

## The only overlap in the tech stacks is AWS

The mechanical comparison above judges one technology to be shared: AWS. Both rent the underlying cloud and build the layers developers touch. Vercel built Next.js, the build tool Turbopack, and a way of running functions that does other work while waiting (Fluid compute). Netlify rebuilt the MicroVM platform that runs functions at the edge, and a place to keep Git repositories for people who do not use GitHub.

:::guess
This difference appears to come from where customers arrive from. Vercel gets developers who learned Next.js. Netlify has no framework of its own, and in recent years has received what AI generation tools and agents make. Its published figure that "93% of new projects" do not come through Git shows that difference in entrances well. A price that does not count people can also be read as the pricing of a company whose builders are no longer always people.
:::

## Which situation fits which

No ranking here.

:::guess
The situations that appear to match Netlify's design are these:

- Many people build. You want designers, editors and the client's staff on the same team.
- You want to put a work site online for free first and try it.
- You want to receive form submissions at no extra cost.
- You would rather it stopped than have the bill grow.

The situations that appear to match Vercel's design are these:

- Many people view. You host image-heavy articles or a site that can suddenly become a topic.
- You use Next.js and want to try new features early.
- There are one or two developers, and everyone else only reviews.
- You would rather the bill grew than have it stop.
:::

:::fact
Until January 3, 2027 Pacific time, Vercel offers a Holiday Bundle that covers the first month of Pro and "Token Pass," its AI usage subscription, for $10 in total. From the next month the two cost $25 a month together and renew automatically until cancelled.
:::

If you are unsure, write down your current site's monthly delivery volume, the number of deploys, and the number of people who build it. 20 credits per GB, 15 credits per deploy, $20 per developer: multiply those three, and which price list suits you is mostly decided.
