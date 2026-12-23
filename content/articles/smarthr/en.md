---
service: "SmartHR"
title: "Paperwork as the Wedge — How SmartHR Grew From Year-End Tax Forms Into an HR Data Platform"
description: "SmartHR is Japan's leading cloud HR/labor software. We dissect how it wedged in through Japan's uniquely painful onboarding and year-end tax adjustment paperwork, expanded from #1 labor-management share into talent management, and runs on Rails + React + Cloud SQL — with ¥30B ARR (July 2026) and a ¥21.4B Series E."
lead: "Few chores are as universally hated as Japan's year-end tax adjustment. SmartHR used that misery as its entry point, built a structure where employee data accumulates naturally, and grew from labor-management software into an HR data platform. We dissect Japan's model B2B SaaS through its official tech blog and announcements."
category: saas
tags: [hr, saas, rails, react, b2b]
publishedAt: "2026-07-17"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://smarthr.jp/"
vendor: "SmartHR"
origin: "JP"
heroTheme: "smarthr"
scores: { product: 4.0, ux: 4.5, tech: 3.5, business: 4.5 }
techStack:
  - layer: "Backend"
    name: "Ruby on Rails"
    confidence: confirmed
    evidence: "Official tech blog: development is standardized on the Rails + React combination across 10+ products"
    evidenceUrl: "https://tech.smarthr.jp/entry/2023/12/25/120000"
  - layer: "Frontend"
    name: "React / TypeScript (adopting Next.js)"
    confidence: confirmed
    evidence: "Official tech blog documents the jQuery-to-React migration and recent Next.js adoption"
    evidenceUrl: "https://tech.smarthr.jp/entry/2023/12/25/120000"
  - layer: "Runtime"
    name: "Ruby 3.4 + YJIT"
    confidence: confirmed
    evidence: "Official tech blog (2025-08): the largest Rails app was updated to Ruby 3.4 with YJIT enabled"
    evidenceUrl: "https://tech.smarthr.jp/entry/2025/08/20/142858"
  - layer: "Database"
    name: "Google Cloud SQL (PostgreSQL)"
    confidence: confirmed
    evidence: "Official tech blog (2025-07) on read-replica adoption names Cloud SQL and the PostgreSQL hot_standby_feedback setting"
    evidenceUrl: "https://tech.smarthr.jp/entry/2025/07/11/081458"
  - layer: "Cloud platform"
    name: "Google Cloud"
    confidence: confirmed
    evidence: "Google Cloud's official customer story (2022-04) describes a full migration to Google Cloud; Cloud SQL usage is also confirmed via the official tech blog (2025-07)"
    evidenceUrl: "https://cloud.google.com/blog/ja/topics/customers/smarthr-full-migration-to-google-cloud?hl=ja"
  - layer: "Application runtime"
    name: "Google Cloud Run / Google App Engine"
    confidence: confirmed
    evidence: "Google Cloud's official customer story (2022-04) states web servers run on Cloud Run and long-running asynchronous jobs on App Engine (flexible environment). This is the architecture as of 2022; later changes are unverified"
    evidenceUrl: "https://cloud.google.com/blog/ja/topics/customers/smarthr-full-migration-to-google-cloud?hl=ja"
  - layer: "Design system"
    name: "SmartHR UI (OSS)"
    confidence: confirmed
    evidence: "Open-sourced React component library (kufu/smarthr-ui) unifying the UI across all products"
    evidenceUrl: "https://github.com/kufu/smarthr-ui"
  - layer: "CDN"
    name: "Cloudflare"
    confidence: likely
    evidence: "Our HTTP header observation (server: cloudflare on smarthr.jp, 2026-07-17); this covers the corporate site, not necessarily the app"
sources:
  - label: "SmartHR official press release: approx. ¥21.4B Series E round (2024-07)"
    url: "https://smarthr.co.jp/news/press/27110/"
    accessedAt: "2026-07-17"
  - label: "SmartHR official: ARR exceeds ¥15B, growing 150% year over year (2024-02)"
    url: "https://smarthr.co.jp/news/info/26682/"
    accessedAt: "2026-07-17"
  - label: "SmartHR Tech Blog: engineering roles briefing (2023-12 — the unified Rails + React stack)"
    url: "https://tech.smarthr.jp/entry/2023/12/25/120000"
    accessedAt: "2026-07-17"
  - label: "SmartHR Tech Blog: adding a read replica to the largest Rails app (2025-07 — Cloud SQL)"
    url: "https://tech.smarthr.jp/entry/2025/07/11/081458"
    accessedAt: "2026-07-17"
  - label: "ITmedia: just how exceptional is unicorn SmartHR? (2021-06)"
    url: "https://www.itmedia.co.jp/business/articles/2106/09/news056.html"
    accessedAt: "2026-07-17"
  - label: "SmartHR official press release: ARR passes ¥30B (2026-07-07; ¥10B in Feb 2023, ¥20B in Apr 2025)"
    url: "https://smarthr.co.jp/news/press/20260707/"
    accessedAt: "2026-09-28"
  - label: "SmartHR official: #1 share for seven consecutive years, registered companies pass 80,000 (2026-04-28)"
    url: "https://smarthr.jp/release/20260428/"
    accessedAt: "2026-09-28"
  - label: "Google Cloud official blog: SmartHR's full migration to Google Cloud (2022-04-27; Cloud Run / App Engine / Cloud SQL)"
    url: "https://cloud.google.com/blog/ja/topics/customers/smarthr-full-migration-to-google-cloud?hl=ja"
    accessedAt: "2026-09-28"
  - label: "SmartHR (PR TIMES): launch of \"Talent Management AI\" (2026-12-17, Japanese)"
    url: "https://prtimes.com/main/html/rd/p/000000479.000015987.html"
    accessedAt: "2026-12-21"
  - label: "SmartHR (PR TIMES): smartphone app passes 3 million installs (2026-12-16, Japanese)"
    url: "https://prtimes.com/main/html/rd/p/000000480.000015987.html"
    accessedAt: "2026-12-21"
  - label: "Toyo Keizai Online: SmartHR to hold off on the Tokyo listing it had aimed for this year (Bloomberg report, July 2026, in Japanese)"
    url: "https://toyokeizai.net/articles/-/950800"
    accessedAt: "2026-12-22"
  - label: "SmartHR: Apology for mistakenly sharing a management sheet containing personal information of business contacts (2026-12-21, in Japanese)"
    url: "https://smarthr.co.jp/news/info/20261221/"
    accessedAt: "2026-12-22"
  - label: "SmartHR: Notice on the unauthorized access to a vendor of the AI features of Notion (second report, 2026-12-14, in Japanese)"
    url: "https://smarthr.co.jp/news/info/20261214/"
    accessedAt: "2026-12-22"
  - label: "SmartHR: Notice on a leak through unauthorized access to the CX platform KARTE (2026-11-26, in Japanese)"
    url: "https://smarthr.co.jp/news/info/20261126/"
    accessedAt: "2026-12-22"
  - label: "SmartHR: pricing plans (in Japanese)"
    url: "https://smarthr.jp/pricing/"
    accessedAt: "2026-12-22"
  - label: "SmartHR: Terms of use (revised 2026-05-26, in Japanese)"
    url: "https://smarthr.jp/terms/terms-smarthr/"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "Features built on other companies' AI"
      use: none
  note: "It says it applies settings that keep providers from training on the data. The terms let SmartHR itself use the data for development and quality after turning it into statistics or removing what identifies people."
  sourceUrls:
    - "https://smarthr.jp/terms/terms-smarthr/"
incidents:
  - date: "2026-11-26"
    kind: "possible"
    via: "KARTE, a customer engagement tool by PLAID (Japan)"
    summary: "561 email addresses and 60,000 hashed ones in data from May to July 2023 may have leaked. The company had ended its contract with the tool in February."
    sourceUrls:
      - "https://smarthr.co.jp/news/info/20261126/"
  - date: "2026-12-21"
    kind: "possible"
    summary: "By mistake, a sheet with the names, companies and email addresses of 1,137 business contacts could be seen by one person at a client. Access was withdrawn, and the logs show nothing was taken, the company says."
    sourceUrls:
      - "https://smarthr.co.jp/news/info/20261221/"
---

Every B2B SaaS textbook says to enter through a narrow workflow with acute pain. SmartHR chose the paperwork every Japanese company suffers through annually: employee onboarding and the year-end tax adjustment. As our first article in the SaaS category, we dissect Japan's flagship example of wedging in through labor management — where it holds the #1 share — and expanding into an HR data platform.

## What the service is

SmartHR is cloud HR/labor-management software. It moves procedures like onboarding, employment contracts, and year-end tax adjustments online, then puts the employee data gathered along the way to work in talent management.

:::fact
Per official announcements, SmartHR's ARR (annual recurring revenue) passed ¥15 billion in February 2024, growing 150% year over year, and the company raised an approximately ¥21.4 billion Series E in July 2024. ARR has since passed ¥20 billion in April 2025 and ¥30 billion in July 2026, and registered companies exceeded 80,000 in April 2026. The official site claims seven consecutive years as the #1 labor-management cloud by share (as of September 2026), and the company's 2024 releases state that over 30% of existing customers use its talent-management features. Its June 2021 Series D valued the company at ¥170 billion, making it a unicorn.
:::

:::fact
Since the service holds employee records, its terms also cover how AI handles them. The terms revised on May 26, 2026 say that when it uses other companies' AI, SmartHR applies controls such as settings that keep user data from being used to train the provider's models. For its own purposes, it may use the data to develop services and improve quality, after turning it into statistics or processing it so that individuals cannot be identified.
:::

:::pull
Labor paperwork is hated work — but it is also the checkpoint every employee's data must pass through. SmartHR's design is entirely about holding that checkpoint.
:::

::scorecard

## UX analysis

The core of SmartHR's UX is that it is built as software every employee touches, not software for the HR department.

- **Input is distributed to the employees themselves.** For tax adjustments and onboarding alike, employees answer a smartphone form and the paperwork assembles itself. The design doesn't reduce the administrator's transcription work — it prevents it from existing.
- **Forms that translate bureaucracy.** Opaque questions about dependents and insurance are replaced with plain language and branching logic. This "UX translation of government paperwork" is likely the invisible asset behind the #1 share.
- **A design system published as OSS.** All products share SmartHR UI, an open-source React component library, keeping 10+ products consistent. Design-system investment is a precondition of the multi-product strategy.
- **The weakness is multi-product complexity.** Companies that only want labor management increasingly see feature excess; the plan structure and screen density drift steadily away from the simplicity that was the original selling point.

## Tech stack

::techstack

:::fact
Per the official tech blog, SmartHR develops its 10+ products on a standardized Rails + React stack; the frontend has migrated from jQuery to React, with Next.js adopted in recent projects. Its largest Rails application (the core-features product) moved from a single Cloud SQL instance to a read-replica configuration — reads were 82% of traffic on the targeted endpoints — and has been updated to Ruby 3.4 with YJIT. Per Google Cloud's official customer story (April 2022), SmartHR migrated fully to Google Cloud, running web servers on Cloud Run and long-running asynchronous jobs on App Engine. UI components are open-sourced as SmartHR UI.
:::

:::guess
The publicly described runtime architecture dates from 2022, and whether it is unchanged today could not be confirmed. Choosing managed Cloud Run over operating Kubernetes appears to sit on the same line as the philosophy below. The engineering philosophy is consistently "a standard stack that hires well and shares knowledge" over adventurous choices — Rails + React + a design system reads as a deliberate optimization for the throughput of an organization shipping many products in parallel. The shared authentication and data foundation underneath 10+ products is the technical story to watch next.
:::

## Business model

SmartHR charges a monthly subscription scaled by employee count. Its real value, though, lies less in the pricing model than in where the data sits.

:::fact
The official pricing page (checked December 22, 2026) shows no prices. Quotes are given after hearing about the company's size and needs. The plans listed are HR Strategy, which covers everything from labor paperwork to evaluation and placement; Essential, centered on labor paperwork; and Talent Management, centered on evaluation and placement; plus a labor-only plan for companies with 50 or fewer employees and a free "¥0 plan" that can register up to 30 people. There is also a 15-day free trial.
:::

:::fact
From the labor-management wedge, SmartHR has expanded into talent management (evaluations, staffing, skills), then HR analytics, learning management (LMS), and applicant tracking (ATS), alongside the SmartHR Plus app store for integrations. The Series E announcement explicitly named accelerating multi-product expansion as the use of funds. On December 17, 2026, SmartHR announced "Talent Management AI," a paid add-on AI agent that uses stored employee and organizational data to help, through chat, with goal setting, evaluations and drafting development plans, and with finding candidates for placement and promotion. What employees and fields it can see follows the existing permission settings, and the company says customer data is not used to train the AI. A day earlier it said its employee-facing smartphone app had passed 3 million installs (accounts that have logged in from the app) in October 2026.
:::

:::fact
According to a Bloomberg report carried by Toyo Keizai Online (July 2026), SmartHR held off on the Tokyo Stock Exchange listing it had aimed for in 2026 because it and investors did not agree on the market value. On November 26 it announced that 561 email addresses and 60,000 hashed email addresses in data from May to July 2023 may have leaked through unauthorized access to [KARTE](/en/articles/karte), an outside tool whose contract it had ended in February.

In December it published two notices about personal information. One, a second report on December 14, concerns unauthorized access to a vendor behind the AI features of Notion, which the company uses internally. The other, on December 21, says that through a mistake in a work procedure, a management sheet with the names, companies and email addresses of 1,137 business contacts became visible to one person at a business partner. SmartHR says it removed the access at once and confirmed from logs that the data had not been exported. None of the three notices describes the employee data that customer companies entrust to it as affected.
:::

:::guess
Labor management churns rarely (statutory procedures recur every year) but has a visible price ceiling. SmartHR's growth story appears to be the compound model: accurate employee data accumulated through labor workflows feeds adjacent products, compounding revenue per customer. Choosing a large late-stage round in 2024 suggests an intent to prove multi-product price expansion before listing. The listing itself has since been put off for want of an agreed price. The entire Japanese SaaS industry watches this company's numbers as the test of the domestic valuation ceiling.
:::

Start from the most universal pain in Japanese working life — tedious paperwork — and end up as the custodian of the most politically sensitive asset in any company: HR data. SmartHR's trajectory is Japan's most polished example of a humble entrance concealing a large ambition.
