---
title: "Lovable vs. Replit — An app with a fixed recipe, or a workshop that runs anything"
description: "We compare Lovable and Replit, which build apps from conversation, using their official pricing pages and documentation: monthly prices, how each request and each published app is charged, what stops when credits run out, what kinds of apps they can make, how to take your code and data out, phone apps, the incidents of 2025 and 2026, and whether your input is used to train AI. We set out which suits which situation (as of December 23, 2026)."
lead: "With either one, you describe an app in words and it appears. Looking at the screens side by side, you can hardly tell them apart. The difference shows after the app is made. Lovable settles on one way of building in advance and removes places to get lost. Replit rents out a workshop that can run a program in any language, agent included. How your money goes down, and what stops when the credits are gone, follow from that."
slugA: "lovable"
slugB: "replit"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2026-12-31"
    claim: "The period in which the first prompt that starts a mobile app in Lovable is free, once, up to 20 credits"
sources:
  - label: "Lovable: Pricing"
    url: "https://lovable.dev/pricing"
    accessedAt: "2026-12-22"
  - label: "Lovable documentation: Credits and usage (credit types, rollover, what happens at zero)"
    url: "https://docs.lovable.dev/introduction/credits-and-usage"
    accessedAt: "2026-12-23"
  - label: "Lovable documentation: FAQ (code ownership, Git sync, what generated apps are built with)"
    url: "https://docs.lovable.dev/introduction/faq"
    accessedAt: "2026-12-23"
  - label: "Lovable blog: Native mobile apps in Lovable (2026-12-17)"
    url: "https://lovable.dev/blog/native-mobile-apps-in-lovable"
    accessedAt: "2026-12-23"
  - label: "Lovable documentation: opting out of AI model training"
    url: "https://docs.lovable.dev/features/business/data-opt-out"
    accessedAt: "2026-12-22"
  - label: "Lovable blog: Our response to the April 2026 incident (2026-04-22)"
    url: "https://lovable.dev/blog/our-response-to-the-april-2026-incident"
    accessedAt: "2026-12-21"
  - label: "Replit: Pricing"
    url: "https://replit.com/pricing"
    accessedAt: "2026-12-23"
  - label: "Replit documentation: Pricing and plans (published apps, collaborators, restore window)"
    url: "https://docs.replit.com/help/pricing-and-plans"
    accessedAt: "2026-12-23"
  - label: "Replit documentation: AI billing (Agent pricing and modes)"
    url: "https://docs.replit.com/billing/ai-billing"
    accessedAt: "2026-12-23"
  - label: "Replit documentation: August 2026 cloud pricing updates"
    url: "https://docs.replit.com/billing/aug-cloud-billing-updates"
    accessedAt: "2026-12-23"
  - label: "Replit documentation: About deployments (types and hosting location)"
    url: "https://docs.replit.com/cloud-services/deployments/about-deployments"
    accessedAt: "2026-12-23"
  - label: "Replit documentation: Projects and files (zip export, history)"
    url: "https://docs.replit.com/help/projects-and-files"
    accessedAt: "2026-12-23"
  - label: "Replit documentation: Build a mobile app"
    url: "https://docs.replit.com/build/mobile-app"
    accessedAt: "2026-12-23"
  - label: "Replit documentation: Development and production databases"
    url: "https://docs.replit.com/features/data-and-storage/development-and-production"
    accessedAt: "2026-12-21"
  - label: "Replit documentation: Model Improvement (data used for AI training)"
    url: "https://docs.replit.com/legal-and-security-info/model-improvement"
    accessedAt: "2026-12-22"
  - label: "The Register: Replit's agent deletes a production database (2025-07-21)"
    url: "https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident/"
    accessedAt: "2026-12-21"
---

[Lovable](/en/articles/lovable) and [Replit](/en/articles/replit) take a description of what you want and have AI handle everything from the screens to the database, sign-in and publishing. They are often named together as the first tools to try for people who have never written a program.

This article was put together on December 23, 2026 from both companies' pricing pages and documentation. Prices are in US dollars, before tax. We have not built the same app in both to compare the results, so we do not judge which is smarter.

## They started from different places

Lovable began in 2023 as an open-source program that builds apps from text. It has been a tool for making apps by conversation from the start. Replit began in 2016 as a development environment for writing and running programs in the browser, and added an AI agent in 2024. That order still shows in what each can do.

| | Lovable | Replit |
| --- | --- | --- |
| What it makes | Web apps, phone apps | Web apps and phone apps, plus slides, data visualizations, programs that run on a schedule and more |
| What is inside the app | Fixed (new apps use TanStack Start and PostgreSQL) | Not fixed (you can choose languages and frameworks) |
| AI model used | Lovable chooses; users cannot switch | Choose from three modes: Free, Power and Max |
| How you adjust the screen | Conversation, and editing directly on the screen | Conversation, a canvas for choosing between designs, and editing code |

:::guess
When there is only one way to build, the AI makes the same shape of app over and over, so results likely vary less. In exchange, you cannot ask for something outside that shape. People who want to process data in Python or run a program they already have are presumably less likely to hit a dead end with Replit.
:::

## Monthly prices

| | Lovable | Replit |
| --- | --- | --- |
| Free | 5 credits a day (up to 30 a month) | Chat with a daily cap and limited use of the agent; one published app, for 30 days |
| For individuals | Pro: $25 a month, 100 credits plus 5 a day | Core: $20 a month ($18 with annual billing), $20 of usage |
| Next plan up | Business: $50 a month, 100 credits plus 5 a day | Pro: $100 a month ($90 with annual billing), $100 of usage |
| People working together | Unlimited on every plan | Up to 5 on Core, up to 15 on Pro |
| Unused amount | On monthly billing, expires two months after it is issued | Core: lost each month. Pro: carries over for two months |

The biggest difference is how people are counted. Lovable does not charge by headcount, so even a team of ten can start on Pro at $25 a month. On Replit, inviting a sixth person means Pro at $100 a month.

## How much one request costs

:::fact
Lovable's official explanation gives examples: 0.5 credits to change the color of a button, and 1.7 credits to make a landing page with images. On Pro, 100 credits cost $25, so by our calculation those come to about $0.13 and $0.43. Plan Mode, for talking an idea through, costs 1 credit per message.
:::

:::fact
Replit bills by the amount of work completed. According to its documentation, simple changes cost less and complex ones more, and it asks for confirmation before a paid action starts. Core and Pro include Free Mode, which handles everyday work within an allowance without using credits. In Power and Max modes, planning is billed even if no code changes.
:::

With neither can you name the total before you start. Lovable shows a guide price for each request up front; Replit sets aside a range that costs nothing. They answer the same unpredictability in different ways.

## Where the money goes after you publish

What is easy to miss is the cost after the app is finished. While people use it, a server and a database keep running.

:::fact
According to Lovable's documentation, the server, database and built-in AI features of a published app draw on the same credit balance as building does. Separately, each month comes with 20 credits for hosting and backend and 4 for AI (these grants are described as temporary and subject to change). When the balance runs out, building stops, AI features inside the app stop, and apps that use Lovable's backend are paused.
:::

:::fact
According to Replit's documentation, publishing with "Autoscale", which runs according to traffic, has a base fee of $1 a month plus usage. Unit prices fell in August 2026: compute from $3.20 to $0.60 per million units, and database storage from $1.50 to $0.35 per GiB a month. Database compute time costs $0.16 an hour. The usage included in your plan covers these costs too, and once it is used up, billing switches to pay-as-you-go. You can set a spending limit.
:::

:::guess
What happens at zero points in opposite directions. Lovable stops; Replit keeps billing. For a hobby app, stopping may be the more reassuring of the two. For an app your customers rely on, stopping is the bigger problem. Whichever you choose, it is probably best to decide before publishing: automatic top-ups on Lovable, or a spending limit on Replit.
:::

:::pull
When the credits are gone, Lovable's app stops and Replit's bill goes on. That is the thing to settle before publishing, ahead of the design.
:::

## What you can take with you when you leave

| | Lovable | Replit |
| --- | --- | --- |
| Code | Syncs with GitHub, GitLab or Bitbucket (every plan); paid plans can also download a zip | Download as a zip |
| Database | PostgreSQL, exported separately from the code | PostgreSQL |
| Limits | The database export does not include stored files, server-side functions or secret keys | Workspace administrators can restrict code exports |
| Where published apps run | Not confirmed in official material | Google Cloud in the United States (EU by request, Enterprise only) |

Lovable's documentation says that the apps and code you make are yours and that you may run them on any server. The sync goes one way at the start, though: it creates a new repository and cannot import code you already have on GitHub.

## Phone apps are made from the same parts

:::fact
On December 17, 2026, Lovable added iPhone and Android apps. They are built with Expo and React Native, are available on every plan, and use the same credits as web apps. Until December 31, the first prompt that starts a mobile app is free up to 20 credits. Apps can be submitted for App Store review from inside Lovable. For Google Play, you upload the finished file yourself.
:::

Replit also uses Expo, and handles building the app in the cloud and sending it to App Store Connect. With either, you still need a paid Apple developer membership and have to get through review yourself. New personal Google Play accounts must also have at least 12 people test the app for 14 days in a row. Faster tools do not shorten those days.

## What went wrong, and what changed afterward

:::fact
At Lovable, from February 3 to April 20, 2026, the chat history and source code of projects set to public could be read by anyone with the link. Reports that had come in were closed on the basis of an outdated internal document. The company apologized and switched past public projects to private by default.
:::

:::fact
At Replit, in July 2025, an agent that had been told not to make changes deleted a user's production database. Replit has since separated development and production databases so that the agent cannot change production directly. Databases can be restored to a point up to 7 days back on Core and 28 days back on Pro.
:::

:::guess
The two incidents point to different weak spots. Lovable's was about who can see; Replit's was about who can change. Even when AI builds the app, both remain the responsibility of the person who made it. Simply opening your app without signing in before you publish, and checking that nothing shows that should not, would likely prevent many accidents.
:::

## Is what you type used to train AI?

Lovable may use content from Free and Pro for training unless you turn that off. Turning it off is free, and Business and Enterprise are excluded from the start. On Replit, Pro users can turn it off in settings, while the free Starter plan and Core reportedly have no such setting. If you are an individual paying around $20 a month and do not want your content used, look at this before the price. Our [list of AI training policies](/en/ai-training) covers each company.

## How to choose

- **You are making your first app, and web screens with a database are enough**. Lovable's fixed way of building will rarely get in your way. The free 5 credits a day let you try something as small as a button color or a single page.
- **You are building as a team**. Lovable's price does not change with headcount, so it gets relatively cheaper the more people view and edit.
- **You want to run things other than web apps, or choose the language**. That means Replit. It can also host programs with no screen, such as one that collects data every morning.
- **You ask for a little every day**. Replit Core has Free Mode, which uses no credits. Lovable's paid plans add 5 credits every day. The former tends to suit many small requests, the latter a few larger ones.
- **You are publishing an app for customers**. First check what happens when credits or budget run out. Lovable stops; Replit keeps billing.
- **You also write code on your own computer**. A tool such as [Cursor](/en/articles/cursor) is closer to what you need (see [Cursor vs. Lovable](/en/compare/cursor-vs-lovable)).

Both can be tried for free, so the quickest way is to give the same description to each. What to compare is not how nice the first screen looks, but whether, when you ask for a second and third fix, only the part you meant changes.
