---
service: "サイボウズ Kintone"
title: "Building Kubernetes on Your Own Racks in the Age of Cloud — Dissecting Cybozu's Self-Reliance"
description: "Cybozu, maker of the no-code business-app platform Kintone, runs its domestic services on neither AWS nor Google Cloud: thousands of servers in leased racks across east and west Japan, orchestrated by Neco, a home-built Kubernetes platform. A dissection of Japan's most unusual SaaS company from its engineering blog and IR filings — in a year its operating profit doubled."
lead: "Nearly every SaaS this site has dissected sits on AWS or Google Cloud. Cybozu does not. It leases racks in data centers across eastern and western Japan, runs a home-built Kubernetes platform called Neco across thousands of servers, and serves Kintone on top. This is a dissection of the rationale for staying on-premises in the cloud era — and of the fiscal year in which operating profit doubled."
category: saas
tags: [no-code, groupware, kubernetes, on-premises, b2b]
publishedAt: "2026-07-21"
updatedAt: "2026-12-22"
lastVerified: "2026-12-21"
serviceUrl: "https://kintone.cybozu.co.jp/"
vendor: "サイボウズ株式会社"
origin: "JP"
heroTheme: "cybozu-kintone"
scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 4.5 }
techStack:
  - layer: "Infrastructure platform"
    name: "Neco (in-house Kubernetes platform)"
    confidence: confirmed
    evidence: "Official engineering blog describes a Kubernetes cluster at the scale of thousands of servers supporting Kintone, Garoon, and Cybozu Office — with in-house tools Sabakan (server lifecycle) and CKE (cluster management), and automated failure detection and recovery via BMC diagnostics"
    evidenceUrl: "https://blog.cybozu.io/entry/2025/04/11/112000"
  - layer: "Data centers"
    name: "On-premises (data centers in eastern and western Japan)"
    confidence: confirmed
    evidence: "Official engineering blog states Cybozu leases racks in multiple domestic data centers, operated in an east/west split for disaster resilience"
    evidenceUrl: "https://blog.cybozu.io/entry/2025/06/16/080000"
  - layer: "Distributed storage"
    name: "Rook + Ceph"
    confidence: confirmed
    evidence: "Official engineering blog details Rook/Ceph distributed storage operations, including safe inter-rack data moves (2026-07)"
    evidenceUrl: "https://blog.cybozu.io/entry/2026/07/08/090000"
  - layer: "Full-text search"
    name: "Elasticsearch"
    confidence: confirmed
    evidence: "Elastic official case study states the cloud platform's full-text search was rebuilt on Elasticsearch"
    evidenceUrl: "https://www.elastic.co/jp/customers/cybozu"
  - layer: "Product site delivery"
    name: "Apache + Amazon CloudFront"
    confidence: confirmed
    evidence: "Our own HTTP header observation (server: Apache, x-cache: RefreshHit from cloudfront; 2026-07-21). The product runs on Cybozu's own platform, but the marketing site flows through CloudFront"
    evidenceUrl: "https://kintone.cybozu.co.jp/"
  - layer: "US service platform"
    name: "AWS"
    confidence: confirmed
    evidence: "Official announcement (2019-09) states Kintone for the US is served from AWS data centers in the US while the domestic business stays on Cybozu's own platform. The official engineering blog (2020-07) states the AWS migration of all US customers completed on June 21, 2020"
    evidenceUrl: "https://topics.cybozu.co.jp/news/2019/09/09-8487.html"
  - layer: "Generative AI inference"
    name: "Amazon Bedrock"
    confidence: confirmed
    evidence: "Official engineering blog (2025-01) states Cybozu set up an AWS footprint to use inference on Amazon Bedrock, with Kintone's application servers calling the LLM through servers running on AWS"
    evidenceUrl: "https://blog.cybozu.io/entry/2025/01/22/112000"
sources:
  - label: "Cybozu official IR: fiscal 2025 business digest (revenue ¥37.43B, +26.1% YoY; operating profit ¥10.1B)"
    url: "https://cybozu.co.jp/company/ir/meeting/pdf/2512_02.pdf"
    accessedAt: "2026-09-28"
  - label: "Cybozu official IR: IR group meeting deck (2026-08-27; H1 FY2026 revenue ¥20.78B, 42,000 kintone contracts)"
    url: "https://cybozu.co.jp/assets_2026/pdf/ir/event/2608_01.pdf"
    accessedAt: "2026-12-21"
  - label: "Cybozu Inside Out: introducing Neco, Cybozu's Kubernetes platform (2025-04-11)"
    url: "https://blog.cybozu.io/entry/2025/04/11/112000"
    accessedAt: "2026-07-21"
  - label: "Cybozu Inside Out: the data centers where Cybozu.com runs (2025-06-16)"
    url: "https://blog.cybozu.io/entry/2025/06/16/080000"
    accessedAt: "2026-07-21"
  - label: "Mynavi News: Cybozu fiscal 2025 earnings briefing (kintone revenue ¥21.69B; 39,000 customers; 2026-02-25)"
    url: "https://news.mynavi.jp/techplus/article/20260225-4165084/"
    accessedAt: "2026-07-21"
  - label: "Cybozu official announcement: kintone on AWS launched for the US (2019-09-09)"
    url: "https://topics.cybozu.co.jp/news/2019/09/09-8487.html"
    accessedAt: "2026-09-28"
  - label: "Cybozu Inside Out: US kintone after completing its AWS migration (2020-07-02)"
    url: "https://blog.cybozu.io/entry/2020/07/02/000000"
    accessedAt: "2026-09-28"
  - label: "Cybozu Inside Out: kintone's generative AI features and system overview (2025-01-22; Amazon Bedrock)"
    url: "https://blog.cybozu.io/entry/2025/01/22/112000"
    accessedAt: "2026-09-28"
  - label: "Kintone (US) official: Security (states it uses AWS hosting infrastructure)"
    url: "https://www.kintone.com/en-us/security/"
    accessedAt: "2026-09-28"
  - label: "Cybozu: 'Kintone' brand logo renewal and unified English spelling (2026-12-17, in Japanese)"
    url: "https://topics.cybozu.co.jp/news/2026/12/17-19609.html"
    accessedAt: "2026-12-22"
  - label: "Cybozu: 'kintone Touch' app for non-desk workers released (2026-12-14, in Japanese)"
    url: "https://topics.cybozu.co.jp/news/2026/12/14-19603.html"
    accessedAt: "2026-12-22"
  - label: "Kabutan News (Yahoo! Finance Japan): Cybozu ordinary profit up 12% for January–September, down 3% for July–September (2026-11-12, in Japanese)"
    url: "https://finance.yahoo.co.jp/news/detail/57d1013572a0fe6f4c138e8f5a6e4b76107dc436"
    accessedAt: "2026-12-22"
  - label: "Kintone: pricing (Japan, in Japanese)"
    url: "https://kintone.cybozu.co.jp/price/"
    accessedAt: "2026-12-22"
  - label: "Cybozu: cloud service price revision and the new Kintone Wide course (2024-05-30, in Japanese)"
    url: "https://topics.cybozu.co.jp/news/2024/05/30-18782.html"
    accessedAt: "2026-12-22"
  - label: "Aurant Technologies: under 10 users, Kintone bills for 10 from November 2026 (in Japanese)"
    url: "https://aurant-technologies.com/blog/kintone-minimum-10-users/"
    accessedAt: "2026-12-22"
  - label: "kintone Help: Security and privacy of AI features"
    url: "https://jp.kintone.help/k/en/ai/ai_security"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "kintone AI"
      use: none
  note: "The help page says input data is neither saved nor used for the purpose of training AI models."
  sourceUrls:
    - "https://jp.kintone.help/k/en/ai/ai_security"
---

## Service overview

Cybozu, founded in 1997, is a groupware company whose flagship is now Kintone — a no-code platform for building business applications. Forms, databases, and approval workflows assemble without programming, on the premise that non-engineers in the field build apps for their own departments. The company is equally known for its philosophy ("a society brimming with teamwork") and its HR stance that a hundred employees should have a hundred ways of working.

:::fact
Per official IR materials, consolidated revenue for the fiscal year ending December 2025 was ¥37.43 billion (up 26.1% year over year), with operating profit of ¥10.1 billion — up 106.4%, nearly doubling. Per coverage of the earnings briefing, Kintone revenue reached ¥21.69 billion (up 33.9%) with contracts surpassing 39,000 companies (the official IR business highlights put contracts at 41,000 as of the end of December 2025, combining Japan and overseas). The MRR mix by customer size — 39.1% under 100 employees, 33.7% from 100–999, 27.2% at 1,000+ — shows a base no longer dependent on any single segment.

Per the IR group meeting deck of August 27, 2026, consolidated revenue for the first half of fiscal 2026 (January–June) was ¥20.78 billion (up 16.1% year over year) with operating profit of ¥5.96 billion (up 15.5%). Kintone's first-half revenue was ¥12.24 billion (up 19.1%), contracts reached 42,000 companies across Japan and overseas (Japan alone passed 40,000 in June 2026), and "kintone AI" became generally available in June 2026.

According to Kabutan News, ordinary profit for January to September, announced on November 12, was ¥8.88 billion, up 12.1% year over year, but for July to September alone it was ¥2.81 billion, down 3.4%, and the operating margin fell from 29.9% to 27.1%.

On December 14, 2026 the company announced "kintone Touch," an iPad input app for workplaces that still record on paper. It reads QR codes, reads text through the camera and takes handwritten signatures. From December 17 it unified the logos that had differed between Japan and overseas, and changed the English spelling from "kintone" to "Kintone." This article follows the new spelling.
:::

:::fact
Because kintone AI works on business data, its training policy is worth checking before adoption. The official help page (checked December 22, 2026) states that "kintone AI does not save or use input data for the purpose of AI model training." It runs on Amazon Bedrock, mainly with Anthropic's Claude, and its process AI agent also uses OpenAI's GPT and Amazon Nova.
:::

:::pull
Nearly every SaaS this site has dissected sits on AWS or Google Cloud. Only Cybozu sits on its own racks.
:::

::scorecard

## UX analysis

Kintone's UX is optimized for not waiting on the IT department. It prioritizes something over beauty: that a non-engineer in the field can finish the job alone.

- **Apps assemble by drag and drop.** Arrange form parts and a database appears with list views, search, and aggregation; approval workflows bolt on through the same UI. It is the shortest path for replacing the workload currently running on Excel.
- **Expert escape hatches are built in.** JavaScript customization, plugins, and a partner ecosystem catch the organizations that outgrow no-code's ceiling.
- **The look is clerical — and that is part of the trust.** A UI that resembles a business system rather than a polished consumer app reassures both approvers and the field that this is a tool.
- **The learning design assumes builders in the field.** Help, certifications, and user communities (kintone hive and others) are machinery for growing non-engineer app builders. It is an adoption strategy that invests in people rather than just the tool.

## Tech stack

::techstack

:::fact
Cybozu leases racks in data centers across eastern and western Japan and operates Neco, a home-built Kubernetes platform, across thousands of servers. Per the official engineering blog, the company built its own tooling end to end: Sabakan for physical server inventory and OS provisioning, CKE (Cybozu Kubernetes Engine) for declarative cluster construction and upgrades, with failure detection via BMC diagnostics and automated recovery before human escalation. Storage is distributed on Rook/Ceph; full-text search runs on Elasticsearch. Kintone, Garoon, and Cybozu Office all run on this platform. What runs on Cybozu's own platform, however, is the domestic service. Per official announcements, kintone.com for the US has been served from AWS since September 2019, and the migration of all US customers completed on June 21, 2020. The official engineering blog (January 2025) also discloses that generative AI inference uses Amazon Bedrock, for which Cybozu set up an AWS footprint.
:::

:::guess
Staying on-premises through the cloud era appears to come down to SaaS cost structure. A multi-tenant product serving tens of thousands of companies has predictable load, and over the long run depreciating your own hardware beats paying for cloud elasticity you don't need. The investment in full-stack automation — Sabakan, CKE — is what lets a small team run thousands of servers: effectively an in-house implementation of what cloud providers do internally. The east/west domestic footprint also plausibly doubles as a sales asset for government agencies and enterprises that care about data sovereignty.
:::

## Business model

Cybozu's revenue is subscription-based, anchored by Kintone alongside Garoon, Office, and Mailwise, with partner-led distribution and an ecosystem driving expansion.

In Japan, the price depends on the number of users and the course (official pricing page, checked 2026-12-22, excluding tax).

| | Light | Standard | Wide |
|---|---|---|---|
| Per user per month | ¥1,000 | ¥1,800 | ¥3,000 |
| Per user per year | ¥12,000 | ¥21,600 | ¥36,000 |
| Minimum users | 10 | 10 | 1,000 |
| Number of apps | 200 | 1,000 | 3,000 (negotiable) |
| API for outside integrations | Not available | 10,000 calls per app per day | 100,000 calls per app per day (negotiable) |
| AI credits | None | 500 per user | 1,000 per user |

:::fact
The current prices date from the revision of November 1, 2024. According to the official announcement, Light went from ¥780 to ¥1,000 a month and Standard from ¥1,500 to ¥1,800, and the minimum number of users rose from 5 to 10. According to an explanation by Aurant Technologies, companies with fewer than 10 users that were already on a monthly contract could keep their old number until the end of October 2026, and from November they were switched automatically to billing for 10. A company with five Standard users would go from ¥9,000 to ¥18,000 a month.
:::

:::guess
Kintone used to be a tool a small team could start on as a trial. With a floor of 10 people, it appears to have moved toward being a tool used by whole departments or companies. For a company with five users, this amounts to a doubling of the price. Whether it stays probably depends on how many apps it has grown there, in other words on how much work it would be to move.
:::

:::fact
Fiscal 2025 delivered ¥37.43 billion in revenue against ¥10.1 billion in operating profit — a 27% operating margin, roughly double the prior year. Kintone's customer mix is split nearly in thirds across small, mid-size, and large companies, and the earnings briefing highlighted accelerated development for large-scale, company-wide deployments.
:::

:::guess
The doubling of profit looks like subscription revenue finally out-scaling the up-front investments — the in-house platform, overseas expansion, advertising — classic subscription operating leverage. Having started from "no-code built by the field" for small businesses and grown to 27% of MRR from large enterprises, Kintone's competitor is no longer domestic groupware but enterprise internal-development budgets themselves. Against SmartHR, which digs one workflow (HR and labor) deep, Kintone takes the wide surface of business apps in general — a contrast that maps the two winning paths of Japanese SaaS.
:::

Thousands of servers on its own racks, Kubernetes tooling written in-house — the company that chose the opposite of every other service this site has dissected posts a healthy 27% operating margin. Cybozu's dissection is a reminder of something easily forgotten: the cloud is an option, not a premise. Self-reliance here isn't ideology. It's the answer to a cost calculation.
