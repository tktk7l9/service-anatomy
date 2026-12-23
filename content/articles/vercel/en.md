---
service: "Vercel"
title: "Give the Framework Away, Sell the Land It Runs Best On — Dissecting Vercel, Which Used to Host This Very Site"
description: "Vercel distributes Next.js as free open source and sells its optimal hosting. A dissection of the funnel behind a framework that topped 500 million downloads in twelve months, Fluid compute's bid to move past serverless, and the $9.3B pivot to an AI cloud — from official blogs and docs. Full disclosure: this site was served from Vercel until September 12, 2026 (it now runs on Cloudflare Workers)."
lead: "Until September 12, 2026, the pages of this site were delivered from Vercel's servers — this site is written in Next.js and was deployed on Vercel (it later moved to Cloudflare Workers, and on December 23, 2026 it was rewritten from Next.js to Astro). Give the framework away for free, sell the place where it runs best: we dissect a business model we were inside of as a customer, one step removed."
category: dev-tool
tags: [hosting, nextjs, serverless, rust, ai]
publishedAt: "2026-07-21"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://vercel.com/"
vendor: "Vercel Inc."
origin: "US"
heroTheme: "vercel"
scores: { product: 4.5, ux: 4.5, tech: 4.0, business: 4.0 }
techStack:
  - layer: "Framework"
    name: "Next.js"
    confidence: confirmed
    evidence: "Official Series F post (2025-09-30) states downloads exceeded 500 million in the past 12 months — 'more times in the past 12 months than from 2016 to 2024 combined' — and notes adoption in the frontends of Grok, Claude, and Cursor"
    evidenceUrl: "https://vercel.com/blog/series-f"
  - layer: "Compute platform"
    name: "Fluid compute"
    confidence: confirmed
    evidence: "Official blog (2025-02-04) announces a 'mini-server' execution model beyond single-invocation serverless, with many-to-one concurrency per instance and compute cost reductions of up to 85%"
    evidenceUrl: "https://vercel.com/blog/introducing-fluid-compute"
  - layer: "Bundler"
    name: "Turbopack (Rust)"
    confidence: confirmed
    evidence: "Next.js official docs state Turbopack is an incremental bundler written in Rust, the default since Next.js 16"
    evidenceUrl: "https://nextjs.org/docs/app/api-reference/turbopack"
  - layer: "Underlying cloud"
    name: "AWS"
    confidence: likely
    evidence: "Verified (re-checked 2026-09-28) that the internal names of the 19 compute regions in the official regions doc (eu-north-1, ap-northeast-1, etc.) match AWS region identifiers"
  - layer: "Implementation language"
    name: "Rust"
    confidence: confirmed
    evidence: "Next.js official docs state Turbopack is an incremental bundler written in Rust. The official Fluid compute announcement (2025-02-04) also mentions a Rust-based runtime"
    evidenceUrl: "https://nextjs.org/docs/app/api-reference/turbopack"
  - layer: "Website delivery"
    name: "Vercel"
    confidence: confirmed
    evidence: "HTTP header observation of vercel.com (server: Vercel; re-checked 2026-09-28). The company serves its own site on its own product"
    evidenceUrl: "https://vercel.com/"
sources:
  - label: "Vercel official blog: Towards the AI Cloud — Series F ($300M at a $9.3B valuation, 2025-09-30)"
    url: "https://vercel.com/blog/series-f"
    accessedAt: "2026-09-28"
  - label: "Vercel official blog: Introducing Fluid compute (2025-02-04)"
    url: "https://vercel.com/blog/introducing-fluid-compute"
    accessedAt: "2026-09-28"
  - label: "Next.js official docs: Turbopack (Rust-based, default bundler since Next.js 16)"
    url: "https://nextjs.org/docs/app/api-reference/turbopack"
    accessedAt: "2026-09-28"
  - label: "Vercel official docs: Global network and regions (126 PoPs, 19 regions)"
    url: "https://vercel.com/docs/regions"
    accessedAt: "2026-12-21"
  - label: "Vercel official blog: Fluid compute takes any shape (2026-09-01, a trillion requests a month)"
    url: "https://vercel.com/blog/fluid-compute-takes-any-shape"
    accessedAt: "2026-09-28"
  - label: "Vercel official blog (post index: November–December 2026 posts on faster builds, a Japan country manager and more)"
    url: "https://vercel.com/blog"
    accessedAt: "2026-12-21"
  - label: "AICoder: Vercel Launches $5 and $20 Token Pass Tiers Alongside $10 Pro Holiday Bundle (2026-12-19, summary of the official changelog)"
    url: "https://aicoder.com/news/news-20261219-vercel-token-pass-5-20-tiers-holiday-bundle"
    accessedAt: "2026-12-22"
  - label: "Vercel: Vercel April 2026 security incident (closed 2026-10-16)"
    url: "https://vercel.com/kb/bulletin/vercel-april-2026-security-incident"
    accessedAt: "2026-12-22"
  - label: "SafeDep: Fork pull requests stole secrets from CI and preview builds (2026-12-19, updated 2026-12-20)"
    url: "https://safedep.io/blog/fork-pull-request-secret-theft-gemini-cli-supabase"
    accessedAt: "2026-12-22"
  - label: "OpenSourceMalware: Vercel and Netlify preview builds ran attacker code without a merge (2026-12-21)"
    url: "https://opensourcemalware.com/blog/github-attack-google-supabase"
    accessedAt: "2026-12-22"
  - label: "The Hacker News: Attackers run malicious code in Gemini CLI and other builds via unmerged pull requests (2026-12-21)"
    url: "https://thehackernews.com/2026/12/attackers-run-malicious-code-in-gemini.html"
    accessedAt: "2026-12-22"
  - label: "Vercel changelog: Updates to Terms of Service (AI training, 2026-03-17)"
    url: "https://vercel.com/changelog/updates-to-terms-of-service-march-2026"
    accessedAt: "2026-12-22"
  - label: "Vercel: Pricing"
    url: "https://vercel.com/pricing"
    accessedAt: "2026-12-22"
  - label: "Vercel documentation: Flat Rate CDN (updated 2026-12-16)"
    url: "https://vercel.com/docs/pricing/flat-rate-cdn"
    accessedAt: "2026-12-22"
  - label: "Vercel: React2Shell security bulletin (updated 2025-12-11)"
    url: "https://vercel.com/kb/bulletin/react2shell"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Hobby, Pro trials"
      use: on
    - name: "Pro"
      use: off
    - name: "Enterprise"
      use: none
  note: "Turn it off under Data Preferences in the team settings or per project. What has already been shared cannot be taken back."
  sourceUrls:
    - "https://vercel.com/changelog/updates-to-terms-of-service-march-2026"
incidents:
  - date: "2026-04-19"
    kind: "leaked"
    via: "Context.ai, an AI tool used by an employee"
    summary: "An employee's account was taken over, and environment variables of some customers that were not marked \"sensitive\" were read. The company says the npm packages it publishes were not tampered with."
    advice: "If you were notified, create new versions of the keys in your environment variables. Mark keys as \"sensitive\"."
    sourceUrls:
      - "https://vercel.com/kb/bulletin/vercel-april-2026-security-incident"
---

## Service overview

Vercel is a hosting platform for web applications. It sells an experience where a git push covers build, deploy, and global delivery — and as the entrance to that experience, it develops and gives away [Next.js](https://nextjs.org/), the de facto React framework, as free open source. This site itself was written in Next.js and served from Vercel until September 12, 2026 (it is now written in Astro and runs on Cloudflare Workers) — this article is an attempt to dissect the ground under our own feet.

:::fact
Per the official Series F announcement (September 30, 2025), Vercel raised $300 million co-led by Accel and GIC at a $9.3 billion valuation, alongside a roughly $300 million tender offer for employees and early investors. Next.js downloads exceeded 500 million in the past twelve months — described as more than from 2016 through 2024 combined. Weekly downloads of the AI SDK grew from 446,000 to 3.2 million in a year, and the post notes that the frontends of Grok, Claude, and Cursor run on Next.js.
:::

:::fact
Whether your code is used to train AI depends, by default, on the plan. According to the official changelog (March 17, 2026), on the free Hobby plan and on Pro trials a setting now starts out on that lets code, chats with Vercel's agent, build and deployment records and aggregate traffic figures be used to train AI models. It can be switched off under Data Preferences in the team settings, or project by project, but what has already been shared cannot be taken back. On paid Pro it starts out off, and Enterprise is excluded. Vercel says personal information, environment variables and API keys are anonymized and removed.
:::

:::pull
The framework is free and runs anywhere. But there is only one place where it runs best. That asymmetry is the center of gravity of Vercel's business.
:::

::scorecard

## UX analysis

Vercel's UX aims to make deployment disappear as a concept. Its audience is developers, and its designs have repeatedly raised the industry's expectations.

- **A git push becomes a deploy.** Push a branch and a preview URL sprouts; merge to main and it ships to production. The product absorbs the entire concept of building CI/CD, giving individual developers the same delivery pipeline as large companies.
- **Preview URLs became the unit of collaboration.** A unique, globally served URL per change collapsed the friction of review, design checks, and sharing — an invention every rival host now imitates.
- **Zero-config has a cage of optimization inside it.** New Next.js features are designed to run most smoothly on Vercel; elsewhere they may need custom setup or arrive with gaps. The price of ease is a de facto lock-in that works quietly.
- **The dashboard doubles as an observatory.** Analytics, Speed Insights, and logs share one screen, laying a measure-and-fix path by default rather than deploy-and-forget. This site's own web analytics ran on that machinery while it was served from Vercel.

## Tech stack

::techstack

:::fact
Vercel's infrastructure consists of 126 PoPs and 19 compute regions (official docs, rechecked December 21, 2026; the figure when this article first ran in July 2026 was 20), and the internal names in the official region list match AWS region identifiers. The execution platform is Fluid compute, announced February 2025: in place of single-invocation serverless billing, one instance handles many requests concurrently — a "mini-server" model the company says cuts compute costs by up to 85%. Per the official blog (September 1, 2026), Fluid compute now runs over 15 million builds a day, 25 million sandboxes a week, and a trillion requests a month. On the build side, Rust-based Turbopack became the default bundler with Next.js 16. A December 16, 2026 blog post reports that patching the Linux kernel made build cache initialization 99% faster, so builds start 2.3 seconds sooner on average.
:::

:::guess
Fluid compute reads as a response to AI workloads breaking the serverless billing model. A function awaiting an LLM response spends most of its life billed for doing nothing; an execution model that serves other requests during the wait looks like a precondition for calling yourself an AI cloud. Keeping AWS underneath while building only the layers that define the experience — CDN, execution model, build — is one more answer to the question our Canva and Netflix dissections kept raising: at what abstraction do you build, and what do you buy? Vercel's split is consistent: build everything the developer touches, rent everything they don't.
:::

:::fact
Vercel has also had to close a hole in its own framework at its own front door. "React2Shell" (CVE-2025-55182, and CVE-2025-66478 for Next.js), made public in December 2025, is a critical flaw in React Server Components that lets a crafted request run arbitrary code on the server. According to the official bulletin, Next.js 15.0.0 through 16.0.6 was affected, and exploit code was public on December 4. Vercel deployed firewall rules before the disclosure, blocked new deployments of vulnerable versions, and offered up to $50,000 for reports of ways around its protections. It also said that the rules alone could not guarantee full protection, and asked customers to upgrade and rotate their secrets.
:::

## The unauthorized access of April 2026

:::fact
On April 19, 2026, Vercel disclosed unauthorized access to its internal systems. According to its official bulletin, the attacker first compromised Context.ai, a third-party AI tool used by a Vercel employee, and from there took over the employee's Google Workspace account and then their Vercel account. Moving through internal systems, the attacker decrypted environment variables that were not marked "sensitive," in other words values stored so that they can be turned back into plain text. A limited subset of customers was affected and advised to rotate credentials, and a small number of accounts found later were notified as well. Vercel confirmed that the npm packages it publishes were not tampered with. Remediation was completed on October 16, with changes to the defaults for environment variables, team-wide management and the activity log.
:::

:::guess
That the way in was not Vercel's own product but an outside AI tool an employee had connected marks this as an incident of a period when giving AI tools access to work accounts became common. From a user's side, whether an environment variable carried the "sensitive" mark appears to have decided whether it leaked. A service that makes deployment easy is also a place that holds a great many of its customers' secrets.
:::

:::fact
In December 2026, the preview mechanism itself was used as a way in. According to SafeDep and OpenSourceMalware, from December 18 to 20 throwaway GitHub accounts sent a stream of pull requests to public projects, each changing one line of a build command. None was merged, but where preview builds ran automatically even for pull requests from forks, the attacker's code ran in Vercel's build environment. Supabase, tRPC, Chakra UI, Excalidraw, nodejs.org and Strapi were among the targets, and the scripts tried to read environment variables and the memory of the process that manages the build. The Hacker News reports that no stolen secret has been confirmed. Vercel's Git Fork Protection, which asks for approval before building a fork, held the build of svelte.dev.
:::

## Business model

Vercel's revenue is hosting subscriptions plus usage-based billing, climbing from the free Hobby tier through Pro to enterprise contracts.

:::fact
According to the official pricing page and documentation (checked on December 22, 2026), Hobby is free and covers 100 GB of delivery, 1 million requests and 4 hours of function CPU time a month, for one person and non-commercial use only. Pro costs $20 a month and includes one developer and $20 of usage; each additional developer is another $20 a month, and people who only view are free. Delivery comes in flat steps called "Flat Rate CDN": Pro includes 1 million requests and 1 TB a month, and the next steps are $20 a month for 10 million requests and 50 TB, $100 for 50 million requests, and $300 for 150 million requests. A month with a sudden spike does not change that month's bill; going over moves the team up a step from the next month.
:::

:::guess
A bill that jumps with traffic was presumably a worry for people using Vercel. The flat steps take part of that worry out of the pricing itself. Functions and AI are still billed by use, though, so bills have not become fully predictable.
:::

Our [comparison with Netlify](/en/compare/netlify-vs-vercel) estimates both companies' prices at four sizes.

:::fact
The Series F post names the uses of the new capital: scaling v0 (UI generation from natural language), the AI Gateway, the AI SDK, and AI Sandbox — an official repositioning from "the company for web pages" to "the platform for AI applications," with the AI SDK's 3.2 million weekly downloads and Next.js's 500 million annual downloads presented as its footing. In Japan, the official blog announced on November 23, 2026 that Kazunari Hanao had joined as Country Manager.
:::

:::fact
Vercel has also begun selling AI usage as a monthly fee. According to AICoder (December 19, 2026), which summarized the official changelog, the Token Pass revised on December 18 costs $5 a month and covers up to $100 of model usage through the AI Gateway. The amount differs by model: $100 for GLM 5.3, for example, and $25 for Kimi K3, and it applies only to a selection made up mainly of open-weight models. There is also a cap of 20% of the monthly allowance in each five-hour window. Token Pass Plus, at $20 a month, doubles the allowance and has no five-hour cap.
:::

:::guess
Next.js, the free OSS, functions as a device that drives the acquisition cost of the paid product toward zero. A developer learning the framework naturally picks Vercel for their first deploy, and prospects flow in worldwide without a sales motion. The same structure permanently carries a tension — steward of the OSS versus seller of its hosting — and whether Next.js runs truly equally outside Vercel will remain a point the community keeps watching. The $9.3 billion valuation is aggressive against estimated revenue, and looks like a price paid in advance for the AI-cloud transition — for whether v0 and the AI SDK can become the second Next.js.
:::

A framework given away for free was downloaded five hundred million times in twelve months, and its makers' cloud is where it lands. This site is one of those five hundred million, and until September 12, 2026 this article was served from inside the structure it describes. It then moved to Cloudflare Workers while still on Next.js, and on December 23 it swapped the framework for Astro as well: first it left the place, then the framework. The completed form of the OSS-as-funnel strategy, and the conflict-of-interest homework that comes with it — Vercel's dissection is a textbook of the modern developer business.
