---
service: "Zenn"
title: "Where Knowledge Earns Its Keep — How Zenn Was Acquired in 4.5 Months and Became Japan's Tech Blogging Standard"
description: "Zenn is Japan's community platform for engineers. We dissect its Markdown×CLI×GitHub writing experience, the C2C model that pays authors through books and badges, the Classmethod acquisition just 4.5 months after launch, and the Next.js + Rails + Cloud Run stack."
lead: "A solo developer's tech-article platform was acquired by a company just four and a half months after launch — and has sat at the center of Japan's engineering culture ever since. We dissect Zenn, the origin and biggest product of catnose, the developer behind Nani Translation and Shizuka na Internet."
category: media
tags: [tech-blog, markdown, nextjs, google-cloud, indie-dev]
publishedAt: "2026-07-17"
updatedAt: "2026-12-22"
lastVerified: "2026-12-21"
serviceUrl: "https://zenn.dev/"
vendor: "Classmethod"
origin: "JP"
heroTheme: "zenn"
scores: { product: 4.5, ux: 4.5, tech: 4.0, business: 3.5 }
techStack:
  - layer: "Frontend"
    name: "Next.js"
    confidence: confirmed
    evidence: "Our HTTP header observation (x-powered-by: Next.js, 2026-07-17), also stated in the official Zenn team's engineering article"
    evidenceUrl: "https://zenn.dev/team_zenn/articles/migrate-appengine-to-cloudrun"
  - layer: "Backend API"
    name: "Ruby on Rails (API mode)"
    confidence: confirmed
    evidence: "The official team's Cloud Run migration article (2022-03) states the stack as 'Next.js + Rails (API mode)'"
    evidenceUrl: "https://zenn.dev/team_zenn/articles/migrate-appengine-to-cloudrun"
  - layer: "Compute"
    name: "Google Cloud Run"
    confidence: confirmed
    evidence: "Zero-downtime migration from App Engine documented by the official team (2022-03); also stated in Classmethod's case study"
    evidenceUrl: "https://classmethod.jp/cases/zenn/"
  - layer: "Database"
    name: "Cloud SQL"
    confidence: confirmed
    evidence: "Listed with architecture diagrams in the official team's Cloud Run migration article"
    evidenceUrl: "https://zenn.dev/team_zenn/articles/migrate-appengine-to-cloudrun"
  - layer: "Async jobs"
    name: "Cloud Tasks / Cloud Scheduler / Cloud Run Jobs"
    confidence: confirmed
    evidence: "Stated in the official team's engineering articles (Cloud Run migration, Cloud Run Jobs migration)"
    evidenceUrl: "https://zenn.dev/team_zenn/articles/we-use-cloud-run-jobs"
  - layer: "IaC / Analytics"
    name: "Terraform / BigQuery + Looker Studio"
    confidence: confirmed
    evidence: "Classmethod's Google Cloud case study (2023-03) describes Terraform-managed infrastructure, BigQuery log aggregation, and Looker Studio dashboards"
    evidenceUrl: "https://classmethod.jp/cases/zenn/"
  - layer: "Load balancer"
    name: "Cloud Load Balancing"
    confidence: confirmed
    evidence: "The official team's Cloud Run migration article states the zero-downtime cutover was done by switching the load balancer's backend service to Cloud Run via a Serverless NEG; consistent with our observation (via: 1.1 google, 2026-09-28)"
    evidenceUrl: "https://zenn.dev/team_zenn/articles/migrate-appengine-to-cloudrun"
  - layer: "CSP violation reporting"
    name: "Cloud Functions"
    confidence: likely
    evidence: "Our HTTP header observation (the CSP report-uri points to cloudfunctions.net in asia-northeast1, 2026-09-28); no official documentation found"
  - layer: "CDN"
    name: "Cloudflare"
    confidence: likely
    evidence: "Our HTTP header observation (server: cloudflare / cf-ray / cf-cache-status: HIT, 2026-09-28); no official documentation found naming the CDN"
sources:
  - label: "Zenn About (official — features and the compensation model)"
    url: "https://zenn.dev/about"
    accessedAt: "2026-10-06"
  - label: "Classmethod: press release on the Zenn acquisition (2021-02-01)"
    url: "https://classmethod.jp/news/20210201-zenn/"
    accessedAt: "2026-10-06"
  - label: "team_zenn: migrating Zenn's backend from App Engine to Cloud Run (2022-03)"
    url: "https://zenn.dev/team_zenn/articles/migrate-appengine-to-cloudrun"
    accessedAt: "2026-09-28"
  - label: "Classmethod: Zenn's Google Cloud case study (2023-03)"
    url: "https://classmethod.jp/cases/zenn/"
    accessedAt: "2026-09-28"
  - label: "ITmedia: Classmethod acquires tech community Zenn (2021-02)"
    url: "https://www.itmedia.co.jp/news/articles/2102/01/news092.html"
    accessedAt: "2026-07-17"
  - label: "What's New in Zenn: Publication officially launches and the Pro plan becomes available (2024-01-22)"
    url: "https://info.zenn.dev/2024-01-22-publication-pro-release"
    accessedAt: "2026-09-28"
  - label: "What's New in Zenn: Publication Pro passes 100 publications (2026-07)"
    url: "https://info.zenn.dev/2026-07-22-publication-pro-100"
    accessedAt: "2026-10-06"
  - label: "Zenn FAQ: What are the sales and payout fees?"
    url: "https://zenn.dev/faq/sales"
    accessedAt: "2026-10-06"
  - label: "Zenn: Publication (plans and pricing)"
    url: "https://zenn.dev/publications"
    accessedAt: "2026-12-22"
  - label: "Zenn: Page for businesses (sponsorship, ads, Publication prices and audience size)"
    url: "https://zenn.dev/biz-lp"
    accessedAt: "2026-12-22"
  - label: "Zenn: Hackathon service for companies"
    url: "https://zenn.dev/hackathon-lp"
    accessedAt: "2026-12-22"
  - label: "What's New in Zenn: Revising the Publication terms of use (2026-09-16)"
    url: "https://info.zenn.dev/2026-09-16-update-publication-terms"
    accessedAt: "2026-10-06"
  - label: "What's New in Zenn (announcements, Japanese)"
    url: "https://info.zenn.dev/"
    accessedAt: "2026-12-21"
  - label: "What's New in Zenn: Changes to the terms of use and privacy policy (2026-12-08)"
    url: "https://info.zenn.dev/2026-12-08-update-terms-and-privacy-policy"
    accessedAt: "2026-12-22"
  - label: "Zenn: our policy on writing content with AI (2026-03-10, in Japanese)"
    url: "https://info.zenn.dev/2026-03-10-ai-contents-guideline"
    accessedAt: "2026-12-22"
upcoming:
  - date: "2027-01-12"
    kind: "terms"
    title: "Machine translation of articles enters the terms"
    summary: "Articles are translated only if the author turns it on. The privacy policy now says that Zenn uses outside AI services for translation, summaries and search, limited to ones that do not train on the content."
    sourceUrls:
      - "https://info.zenn.dev/2026-12-08-update-terms-and-privacy-policy"
---

For years, [Qiita](/en/articles/qiita) was practically the only answer to where Japanese engineers publish technical articles. In September 2020, a solo-built service appeared — and within a few years created a new default: "just write it on Zenn." This is the origin story and still the biggest product of catnose, the developer we covered in [Nani Translation](/en/articles/nani-translation) and [Shizuka na Internet](/en/articles/sizu-me).

## What the service is

Zenn officially describes itself as "an information-sharing community for engineers." Knowledge is shared in three formats: articles, books, and "scraps" (lightweight discussion threads).

:::fact
According to the official About page, authors write in a Markdown editor, can compile knowledge into books sold for ¥0–5,000, and readers can gift paid badges to authors, which convert to cash or Amazon gift cards. The service is operated by Classmethod. Solo developer catnose launched Zenn in September 2020, and on February 1, 2021 the business was transferred from CodeBrew to Classmethod — roughly four and a half months after launch.
:::

:::pull
"Engineers who share knowledge should be properly compensated" — Zenn's design philosophy fits in that single sentence, not in a feature list.
:::

::scorecard

## UX analysis

Zenn's strength comes from going all-in on the writer's experience, not the reader's.

- **Writing feels like an editor, not a form.** The Markdown editor is smooth — completion, image upload, preview — built as an editor rather than a blog submission form. That signature writing feel carries over to the later [Shizuka na Internet](/en/articles/sizu-me).
- **Zenn CLI and GitHub integration won over power users.** You can manage articles as Markdown in your own repository and publish by pushing. Your writing is never locked inside the platform — a deep read on what engineer-readers actually fear.
- **The compensation loop creates a reason to write.** Books and badges matter less for the amounts involved than as a signal that good knowledge gets recognized, which pulls average article quality upward.
- **The weak side is reader-facing discovery.** Trends and topics dominate; there are few paths to older, excellent articles. Heavy reliance on search and social traffic is a challenge shared with most UGC platforms.

:::fact
According to the official announcements page (checked December 21, 2026), Zenn kept adding features for both writers and readers after October 2026. It added an "Overview" tab to profiles on October 7, user blocking on October 14, an "Ask the Author" question box for Publications on October 16, the Zenn Public API with scrap posting and image upload from Zenn CLI on October 20, embedding diagrams drawn in HTML and CSS into articles (beta) on November 11, and a redesigned Following page called "Timeline" on November 30.

On December 9 it introduced a system that detects automated posting and asks for confirmation that a person is operating the account before an article or book suspected of being posted automatically is published.

On December 8 it announced revisions to its terms of use and privacy policy. The terms add machine translation of posts, used only when the writer turns it on (effective January 12, 2027), and the privacy policy now says outside AI services are used for translation, summaries, search and abuse detection, limited to services that do not use the content to train AI models. No announcement in this period mentions a change to prices or fees.
:::
:::fact
An official notice of March 10, 2026 set out how Zenn treats articles written with AI. It does not ban using AI to write, but asks that "people take the lead in sharing information," which it describes as checking the accuracy before publishing and putting your own experience and thinking into the text. Machine-generated text and repeated posts of the same content can count as spam under the terms, with measures up to freezing the account. Articles and books have posting limits per period, and the limits differ by user. For people who want to keep a running log of AI output, it points to "Scraps," where the limit is far looser.
:::

## Tech stack

::techstack

:::fact
Per the official Zenn team's engineering article (March 2022), the stack consists of two application servers — Next.js and Rails (API mode) — both running on Google Cloud Run. Zenn originally ran on App Engine, but scaling delays when articles went viral (instances took minutes to boot) prompted a zero-downtime migration to Cloud Run, cutting spike scale-out to roughly 10 seconds. The cutover was done by switching the backend service behind Cloud Load Balancing. Infrastructure is managed with Terraform; logs aggregate into BigQuery and are visualized in Looker Studio. Our own observation on September 28, 2026 confirmed x-powered-by: Next.js, Google's load balancer (via: 1.1 google), and CSP violation reports sent to a Cloud Functions endpoint in asia-northeast1.
:::

:::guess
Cloudflare sits at the front of delivery (we observed server: cloudflare and cf-cache-status: HIT). Since no official documentation names the CDN, the table keeps this at "likely" — but the observable cache hits suggest most article pages are served from CDN cache, sharply reducing Cloud Run load. That two-tier approach — serving a dynamic app statically — is likely a big part of how such a small team operates traffic at this scale.
:::

## Business model

Zenn's revenue comes from three places: fees on what writers sell, paid plans for organizations, and sponsorship and advertising sold to companies.

:::fact
In our own check, we found no conventional ad slots in the service. Monetization for individuals consists of book sales (¥0–5,000) and reader-gifted badges — both C2C transactions where money flows to authors. Separately, "Publication Pro," a paid plan for companies and organizations, launched on January 22, 2024, offering a stats dashboard, review features, and banners tailored to the organization's goals; as of July 22, 2026 more than 100 Publications were on Pro (out of more than 1,800 Publications overall). The operator is Classmethod, an AWS consulting company, which stated in its acquisition press release that Zenn would be run independently from its own tech blog, Developers.IO.
:::

:::fact
Zenn also sells companies ways to reach its readers. According to its official page for businesses (checked December 22, 2026), sponsoring the "Zennfes" article contest starts at ¥400,000, running a hackathon at ¥3 million, a hands-on session or seminar at ¥1 million, and an email ad to registered users at ¥300,000 per mailing. The same page gives its scale as of July 2026: 200,000 registered users, 16 million page views a month and 3.3 million unique users a month. According to the hackathon page, six have been held so far, with more than 690 published projects.
:::

:::fact
According to Zenn's FAQ "What are the sales and payout fees?" (checked October 6, 2026), a book sale incurs a payment fee of 3.6% of the price (matching Stripe's fee) and a platform fee of 10% of the amount left after it, and each cash withdrawal request costs ¥350; in the FAQ's example a ¥1,000 book leaves the seller ¥868. According to the official Publication page checked the same day, Publication Pro costs ¥9,980 a month or ¥99,800 a year (first 30 days free), and a new plan above it, "Publication Connect" (¥360,000 for six months, ¥60,000 a month; shown as ¥396,000 and ¥66,000 when checked in December, a difference equal to the 10% consumption tax), adds a Q&A box on articles, newsletters to followers, repeat-reader analytics, executive reports and priority speaking slots. Zenn revised its Publication terms so it can offer multiple paid plans, effective October 16, 2026 (announced September 16, 2026).
:::

:::guess
Whether book and badge fees, paid Publication plans and sponsorship cover a platform of this scale is not disclosed. One hackathon at ¥3 million equals the fees (¥132 each) on more than 20,000 sales of a ¥1,000 book, so the company side presumably weighs more in money terms. For Classmethod, Zenn is also a brand asset that occupies the center of Japan's engineering community, with spillover value in hiring and awareness. The reason catnose gave for the transfer — the weight of an individual holding C2C money — is precisely the kind of model that only stabilizes under a company, making Zenn a textbook case of an exit strategy for solo developers.
:::

A culture built by one person in four and a half months became sustainable on corporate capital — and still runs on the founder's original values: writing feel, fair compensation, and data you can take with you. Zenn remains one of Japan's rare examples where a solo-dev success and an acquisition success turned out to be the same story.

Correction (September 28, 2026). The first version of this article described Zenn's monetization as consisting only of book sales and reader-gifted badges, which was wrong. Since January 22, 2024, Zenn has offered "Publication Pro," a paid plan for companies and organizations, and we have added it. We also narrowed the statement that "no ads are displayed" to what we could confirm ourselves.

Correction (December 22, 2026). This article described Zenn's revenue structure as "C2C fees and strategic value to its parent company, not ads," which was wrong. Zenn also sells contest sponsorship, hackathons and email ads to companies, and we have added that.
