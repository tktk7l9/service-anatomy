---
title: "Railway vs Fly.io: pay for what the app uses, or for the size of the machine you rent"
description: "Railway and Fly.io both run your app on servers you do not have to manage. This comparison, based on their official pricing pages and docs, covers what a small app costs for a month, whether you can cap the bill, how idle apps are put to sleep, whether you can run in Tokyo, database backups, and the outages of 2024 and 2026. It ends with which one fits which situation (as of December 23, 2026)."
lead: "Hand either of these clouds a program and it will run it. Once you start, you notice they count in opposite ways. Railway measures the memory and CPU your app actually used. Fly.io measures the size of the machine you rented and how long it was on. They also face opposite ways when you spend too much."
slugA: "railway"
slugB: "fly-io"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
sources:
  - label: "Railway: Pricing"
    url: "https://railway.com/pricing"
    accessedAt: "2026-12-21"
  - label: "Railway docs: Pricing Plans (limits and unit prices)"
    url: "https://docs.railway.com/pricing/plans"
    accessedAt: "2026-12-23"
  - label: "Railway docs: Cost Control (usage limits)"
    url: "https://docs.railway.com/pricing/cost-control"
    accessedAt: "2026-12-23"
  - label: "Railway guide: cutting idle costs with Serverless"
    url: "https://railway.com/guides/cut-idle-costs-serverless.md"
    accessedAt: "2026-12-23"
  - label: "Railway guide: Production Postgres on Railway in 2026"
    url: "https://railway.com/guides/guide-production-postgres-on-railway.md"
    accessedAt: "2026-12-23"
  - label: "Railway docs: Regions"
    url: "https://docs.railway.com/deployments/regions"
    accessedAt: "2026-12-23"
  - label: "Railway blog: Incident Report: May 19, 2026 - GCP Account Suspension"
    url: "https://blog.railway.com/p/incident-report-may-19-2026-gcp-account-outage"
    accessedAt: "2026-09-28"
  - label: "Railway blog: Preliminary Report: Oct 21st Security Incident (2026-10-22)"
    url: "https://blog.railway.com/p/preliminary-report-october-security-incident"
    accessedAt: "2026-12-21"
  - label: "Fly.io docs: Pricing (plans, unit prices, support)"
    url: "https://docs.fly.io/about/pricing"
    accessedAt: "2026-12-23"
  - label: "Fly.io docs: Cost Management (spend alerts)"
    url: "https://docs.fly.io/about/cost-management"
    accessedAt: "2026-12-23"
  - label: "Fly.io Community: New Team plan, and Pay As You Go is now Developer (2026-12-16)"
    url: "https://community.fly.io/t/new-team-plan-and-pay-as-you-go-is-now-developer/29354"
    accessedAt: "2026-12-23"
  - label: "Fly.io docs: Managed Postgres"
    url: "https://docs.fly.io/postgres/index.md"
    accessedAt: "2026-12-23"
  - label: "Fly.io docs: Regions"
    url: "https://docs.fly.io/reference/regions"
    accessedAt: "2026-10-06"
  - label: "Fly.io blog: Corrosion (2025-10-22)"
    url: "https://fly.io/blog/corrosion/"
    accessedAt: "2026-10-06"
  - label: "Fly.io: Infra Log (October 2026 incident records)"
    url: "https://fly.io/infra-log/"
    accessedAt: "2026-12-21"
---

[Railway](/en/articles/railway) and [Fly.io](/en/articles/fly-io) run web apps and their databases with very little server setup. If all you have is a front end, [Vercel or Cloudflare](/en/compare/vercel-vs-cloudflare) will do. Once you need a program that keeps running, or work that happens in the background, these two come into view.

This article was put together on December 23, 2026 from both companies' pricing pages and documentation. Prices are in US dollars, before tax. Fly.io prices are for the eastern US; other regions cost a little more.

## How they feel to use

On Railway you pick a GitHub repository; it looks at the contents, decides how to build it, and gets it running. The screen shows a single diagram of apps and databases joined by lines, and you do everything from there. Fly.io starts from a command in your terminal. `fly launch` writes a settings file and puts the app, as a small virtual machine, in the region you choose.

| | Railway | Fly.io |
| --- | --- | --- |
| Where you start | A screen in the browser | A command in the terminal |
| How the app runs | A container that grows and shrinks on its own | A virtual machine whose size you choose |
| Regions | 4 (US West, US East, the Netherlands, Singapore) | 17, including Tokyo |
| Its own servers | Moved onto them from 2024; Google Cloud is meant to become a fallback | Its own hardware from the start |

If your users are in Japan and response time matters, being able to run in Tokyo makes a difference. The closest Railway region to Japan is Singapore.

## What it costs per month

| | Railway | Fly.io |
| --- | --- | --- |
| Free | $5 of usage a month, up to 0.5 GB of memory per service | $5 of usage a month, up to 3 machines, card required |
| For individuals | Hobby: $5 a month, including $5 of usage | Developer: no monthly fee, pay for what you use |
| For work | Pro: $20 a month, including $20 of usage | Team: $250 a month, including $150 of usage and support |
| Memory | $10 per GB a month, on what is used | Included in the machine size; extra is $6 per GB a month |
| CPU | $20 per vCPU a month, on what is used | Included in the machine size |
| Storage | $0.15 per GB a month | $0.15 per GB a month |
| Outbound traffic | $0.05 per GB | $0.02 in North America and Europe, $0.04 in Asia Pacific |

By this site's own arithmetic, a small app left running for a month comes to the following. CPU use is assumed to be close to nothing.

| Memory actually used | Railway | Fly.io (the size you would pick with some room) |
| --- | --- | --- |
| 150 MB | About $1.50 | $2.19 (256 MB) |
| 400 MB | About $4 | $3.69 (512 MB) |
| 800 MB | About $8 | $6.70 (1 GB) |

:::guess
Apps that use little memory probably come out slightly cheaper on Railway, and apps that hold a steady amount on Fly.io. At this size the gap is around a dollar a month, and both companies either give away $5 of usage or include it in the fee. While you are small, choose the one that suits your hands. The gap opens when you send a lot of traffic or add a database.
:::

## When you spend too much: does it stop, or carry on?

:::fact
Railway lets you set a maximum for each billing cycle. It emails you at 75%, 90% and 100%, and at 100% it takes everything you are running offline. You can also choose to receive only an email, with nothing stopped.
:::

:::fact
Fly.io has no way to stop at an amount. You can be emailed at 90% and 100% of a figure you choose, but the documentation says the alert warns you and does not stop anything. If you go past $5 on the Free plan, you are moved to Developer automatically and the whole month is billed at the standard rates.
:::

:::pull
Railway can stop your app at an amount you set. Fly.io tells you, and does not stop it.
:::

For a personal experiment, stopping is a comfort. For an app your customers use, it is better not to stop. Remember that Railway's limit protects your money by taking the whole app down.

## Putting idle time to sleep

Both can stop an app while nobody is using it, to cut the cost.

:::fact
On Railway a service stops after ten minutes with no outbound traffic and wakes on the next request. Connections left open to a database count as outbound, and so do the statistics some frameworks send on their own, so many apps never fall asleep. The official guide says the first request after waking is slow and may return an error (502).
:::

Fly.io machines can be set to stop when no requests arrive and start when one does. While stopped, they cost $0.15 per GB a month for the program stored on them. On either one, plan on the database staying awake.

## Who looks after the database

| | Railway | Fly.io |
| --- | --- | --- |
| PostgreSQL pricing | The memory and CPU it uses, as with apps | $4 a month for a small development one; production from $38, plus $0.28 per GB of storage |
| Automatic backups | On the Pro plan ($20 a month); daily copies are kept for 6 days | Included in the production plans |
| Restoring to a chosen moment | On the Pro plan, up to about 4 weeks back | We could not confirm this in the documentation |
| Failover to a standby | You convert the setup yourself | Included in the production plans |

:::guess
Railway's database is cheap to start with, but making it safe stays your job. Fly.io takes that job on for $38 a month. If you keep important data on Railway's Hobby plan you have no automatic backups, so it is probably wise to decide before launch whether to arrange your own exports or move up to Pro. Keeping only the database on [Neon](/en/articles/neon) or [Supabase](/en/articles/supabase) is another option.
:::

## What has gone wrong

:::fact
On May 19, 2026, an automated process at Google Cloud suspended Railway's account by mistake, and even apps on Railway's own servers became unreachable in every region. Recovery took about ten hours. In October, attackers got into its build system, and environment variables stored in up to 1.85% of workspaces may have been read.
:::

:::fact
At Fly.io, a configuration change on September 1, 2024 froze the part that receives requests in every region at once. The company called it the worst outage it had experienced. It also publishes everyday incidents: October 2026 alone lists an expired certificate and hosts that stopped accepting new machines, among others.
:::

Both publish the causes themselves. What an outsider can see is not which company avoids large failures but which ones write them down. If you store secrets such as API keys with either, use keys limited in scope and spending, and be ready to replace them.

## Which one to choose

- **You are putting a server-side app online for the first time.** Railway. The app and its database come together on one screen.
- **You want a ceiling on the bill.** Only Railway has a way to stop.
- **You want fast responses in Japan, or copies in several countries.** Fly.io, with 17 regions including Tokyo.
- **You send a lot of traffic.** Fly.io charges less than half of Railway's price per GB in North America and Europe, and 20% less in Asia Pacific.
- **You want the database looked after as well.** A Fly.io production plan, or a separate database service.
- **You want to give AI agents disposable workspaces.** Fly.io's Sprites took shape first. Railway released Sandboxes in December 2026.
- **You want a fixed monthly price.** Both charge by use, so also look at the fixed prices of [Render](/en/articles/render) ([Railway vs Render](/en/compare/railway-vs-render)).

Both are free up to $5 of usage a month. Run a small app on each for a week and compare the billing screens. The one whose charges you can explain in your own words is the one you will get along with for longer.
