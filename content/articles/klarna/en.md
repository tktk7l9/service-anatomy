---
service: "Klarna"
title: "A Year After Bragging About Replacing 700 Workers, It Called Them Back — What Klarna's AI Experiment Revealed"
description: "Klarna, the buy-now-pay-later fintech, dissected: in 2024 it officially announced an OpenAI-built AI assistant doing 'the work of 700 employees' in a month, then in 2025 its own CEO admitted the company 'went too far' and rehired humans — from the official press release and the CEO's own words. A real case study in the tension between quality and cost."
lead: "A year after proudly announcing AI could handle the work of 700 customer service employees, the same CEO admitted the company 'went too far' and quality suffered — and called humans back. What Klarna exposed isn't a failure story so much as rare, real measured data on exactly where AI adoption hits its limits."
category: saas
tags: [fintech, bnpl, ai, customer-service, ipo]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.klarna.com/"
vendor: "Klarna Group plc"
origin: "SE"
heroTheme: "klarna"
scores: { product: 4.0, ux: 3.5, tech: 3.5, business: 3.5 }
techStack:
  - layer: "AI customer support"
    name: "OpenAI (GPT models)"
    confidence: confirmed
    evidence: "Both Klarna's official press release (2024-02-27) and OpenAI's own official page state the AI assistant was built through a partnership with OpenAI"
    evidenceUrl: "https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/"
  - layer: "Delivery infrastructure"
    name: "Amazon CloudFront + Envoy"
    confidence: confirmed
    evidence: "Our own HTTP header observation (via: CloudFront, x-amz-cf-pop / server: envoy; 2026-09-28) confirmed delivery of the corporate site. The 2026-07-20 observation showed server: AmazonS3; this time Envoy answered behind CloudFront"
    evidenceUrl: "https://www.klarna.com/"
sources:
  - label: "Business Wire (via TT): Klarna reports third quarter 2026 results (2026-11-17)"
    url: "https://via.tt.se/pressmeddelande/4645698/klarna-reports-third-quarter-2026-results?publisherId=259167"
    accessedAt: "2026-12-21"
  - label: "Klarna official press release: AI assistant handles the work of 700 employees in one month (2024-02-27)"
    url: "https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/"
    accessedAt: "2026-09-28"
  - label: "OpenAI official: Klarna's AI assistant does the work of 700 full-time agents"
    url: "https://openai.com/index/klarna/"
    accessedAt: "2026-07-20"
  - label: "Klarna Group plc IR: full-year 2025 results (2026-02-26)"
    url: "https://investors.klarna.com/News--Events/news/news-details/2026/Klarna-Group-plc-Publishes-Full-Year-2025-Results/default.aspx"
    accessedAt: "2026-09-28"
  - label: "Klarna Group plc IR: second-quarter 2026 results (2026-08-18)"
    url: "https://investors.klarna.com/News--Events/news/news-details/2026/Klarna-Reports-Second-Quarter-2026-Results/default.aspx"
    accessedAt: "2026-09-28"
  - label: "CX Dive: Klarna changes its AI tune and again recruits humans for customer service (2025-05-09 — comments from a Klarna spokesperson)"
    url: "https://www.customerexperiencedive.com/news/klarna-reinvests-human-talent-customer-service-AI-chatbot/747586/"
    accessedAt: "2026-09-28"
  - label: "Forbes: Klarna Reverses AI Push, Says Customers Prefer Human Support (2025-05 — quoting the CEO's Bloomberg remarks)"
    url: "https://www.forbes.com/sites/quickerbettertech/2025/05/18/business-tech-news-klarna-reverses-on-ai-says-customers-like-talking-to-people/"
    accessedAt: "2026-07-20"
  - label: "Quartz: Sweden designates Klarna a systemically important bank (2026-12-18)"
    url: "https://qz.com/sweden-klarna-systemically-important-bank-regulation-121826"
    accessedAt: "2026-12-22"
  - label: "Crowdfund Insider: Klarna agrees to $16M settlement over FTC buyer protection claims (2026-12-17)"
    url: "https://www.crowdfundinsider.com/2026/12/330385-bnpl-fintech-klarna-agrees-to-16m-settlement-over-ftc-buyer-protection-claims/"
    accessedAt: "2026-12-22"
  - label: "Klarna press release: application for a U.S. banking license (2026-07-06)"
    url: "https://www.klarna.com/international/press/klarna-submits-application-for-u-s-banking-license/"
    accessedAt: "2026-12-23"
  - label: "Banking Dive: Google loses $2B Klarna antitrust case (July 2026)"
    url: "https://www.bankingdive.com/news/google-loses-2b-klarna-antitrust-case-online-shopping-consumer-spending-tech/824235/"
    accessedAt: "2026-12-23"
  - label: "Klarna: what does interest-free really mean? (US)"
    url: "https://www.klarna.com/us/articles/what-does-interest-free-really-mean/"
    accessedAt: "2026-12-23"
---

AI could do the work of 700 employees — that's what the company proudly announced. A little over a year later, the same CEO admitted the company "went too far" and quality suffered, and called human operators back. While most companies only ever publicize their AI adoption wins, Klarna has kept exposing real measured data to the world, failures included.

## What the service is

Klarna is a Swedish buy-now-pay-later (BNPL) and neobank service, founded in 2005 and listed on the NYSE in September 2025.

:::fact
Per Klarna Group plc's official investor relations release (February 2026), full-year 2025 gross merchandise volume (GMV) reached $127.9 billion (up 22% year over year), revenue was $3.5 billion (up 25%), and adjusted operating profit was $65 million (a 1.9% adjusted operating margin). Active consumers reached 118 million (up 28%) and merchants reached 966,000 (up 42%). The company is now listed on the NYSE as "KLAR."
:::

:::pull
The world is full of "AI adoption success stories." What makes Klarna valuable to the AI industry is that the same mouth that announced success admitted failure a year later.
:::

::scorecard

## UX analysis

Klarna's UX sits at the intersection of two stories: BNPL's core strength of reducing checkout friction, and a walked-back AI push.

- **Split-pay at checkout is the core invention.** Presenting a "buy now, pay later" option in a single click completes a credit decision without the heavy process of a credit card application. This shaped UX standards across the entire BNPL industry.
- **The AI assistant overwhelmed on speed.** Per the official press release (February 2024), resolution time dropped from 11 minutes to under 2, with customer satisfaction reported on par with human agents. The initial numbers showing speed and satisfaction together were real, measured results.
- **And still, the company chose to bring humans back.** CEO Sebastian Siemiatkowski told Bloomberg, "We focused too much on cost. The result was lower quality," and gradually reintroduced human operators through 2025. He effectively proved himself that numerical efficiency and the experience quality customers actually want don't necessarily align.
- **Redesigned into an "Uber-style" hybrid.** The CEO said Klarna would test an "Uber-type of setup" letting people work remotely and flexibly, and a Klarna spokesperson reportedly described the recruits as "highly educated students, professionals and entrepreneurs" (CX Dive, May 2025). Human operators are now paired with AI — redefining AI as an assist rather than a replacement.

Correction (September 28, 2026). The first version described the rehired human operators as "students, parents," which was incorrect. The Klarna spokesperson's description we could confirm in reporting was "highly educated students, professionals and entrepreneurs," with no mention of parents.

## Tech stack

::techstack

:::fact
Per Klarna's official press release (February 2024) and OpenAI's own official page, the AI assistant was built through a partnership with OpenAI, supporting 23 markets in over 35 languages, operating 24/7. In its first month it handled 2.3 million conversations (two-thirds of all customer service chats), reported as equivalent to the full-time work of 700 employees, with an estimated $40 million profit improvement projected for full-year 2024.
:::

:::fact
How Klarna describes its purchase protection became an issue in the United States. According to Crowdfund Insider (December 17, 2026), the Federal Trade Commission announced a proposed settlement on December 15 under which Klarna pays $16 million. The FTC alleges that Klarna said buyer protection was always included while excluding flights, hotels, event tickets and purchases made with its One-Time Card, and that it placed those exceptions behind links and nested menus or did not disclose them at all. A past missed payment could also bar someone from making a claim. Klarna neither admits nor denies the allegations and says it has already updated how it explains the protection. The settlement needs a federal judge's approval; if approved, Klarna must file compliance reports for ten years.
:::

:::guess
The initial numbers (resolution time dropping from 11 minutes to under 2, satisfaction on par with humans) were likely real, measured achievements. But a metric like "satisfaction on par with humans" may not capture the specific wear of AI-handled support — resolving issues in the same polished phrasing every time while failing to register complex circumstances or emotional appeals, accumulating quietly as dissatisfaction. The CEO's own words, "quality suffered," read as a real-world case where qualitative experience can degrade even while quantitative metrics still look healthy.
:::

## Business model

Klarna's revenue combines merchant payment processing fees with consumer financial services (interest on installment plans and similar).

:::fact
According to Klarna's explanation for US customers, Pay in 4, Pay in 30 days and paying in full carry no interest. A late fee is capped at $7 or 25% of the missed payment, whichever is lower. Longer monthly plans are loans issued by WebBank with an APR of 0% to 35.99%. Paying later at a store that is not a partner requires a paid membership. The page does not say what merchants pay.
:::

:::fact
Per its official IR release (February 2026), full-year 2025 revenue was $3.5 billion (up 25% year over year), but adjusted operating profit was only $65 million, for an adjusted operating margin of just 1.9%. The company listed on the NYSE in September 2025.
:::

:::fact
Per its later official IR release (August 18, 2026), second-quarter 2026 (three months) revenue was $1.042 billion (up 27% year over year), adjusted operating income was $91 million (up 214%), and IFRS net income was $9 million (versus a $53 million loss a year earlier). Adjusted operating income for the first half of 2026 was $159 million, already above the $65 million for all of 2025. At the same time, the company guided third-quarter 2026 adjusted operating income to $5–15 million, calling Q3 its "investment quarter."

The actual third quarter of 2026 (announced November 17, 2026) brought GMV of $36.1 billion (up 10% year over year; up 24% in the US) and revenue of $1,009 million (up 12%). Adjusted operating income came in at $21 million, above that guidance, while IFRS showed a net loss of $65 million (a $30 million improvement on a year earlier). Active consumers reached 122 million (up 7%) and merchants 1.35 million (up 59%), and provisions for credit losses were 0.56% of GMV (versus 0.72% a year earlier). Full-year 2026 adjusted operating income guidance was reiterated at $280–$300 million.
:::

:::fact
In December 2026 its weight as a bank grew too. According to Quartz (2026-12-18), the Swedish National Debt Office designated Klarna Bank a systemically important bank, one whose failure could disrupt the wider financial system. Three banks were added, bringing the total to 11. Klarna's minimum level of own funds and eligible liabilities, held in case of failure, is set at 21.04% of risk-weighted exposure and applies from December 31, 2029. Klarna said the designation stems from its growing deposit base in Sweden and that nothing changes for its customers.
:::

:::fact
Klarna wants a bank of its own in the United States as well. In an official release on July 6, 2026, it said it had applied to Utah's regulator and the Federal Deposit Insurance Corporation (FDIC) to establish Klarna Bank USA. It has been a licensed bank in Europe since 2017 but has served US customers, 30 million a year by its count, through partner banks. Another large figure moved that same month. According to Banking Dive, on July 1 a Swedish court ordered Google to pay nearly $2 billion. The case was brought by PriceRunner, the price comparison site Klarna acquired in 2022, which argued that Google had favored its own comparison service in search results. The ruling is not final, and Google disputes it.
:::

:::guess
Strong revenue growth (25%) alongside an extremely thin operating margin (1.9%) reflects the fact that BNPL is fundamentally a credit business, caught between expanding credit to fuel growth and managing default risk. The AI cost-cutting experiment was likely a genuine attempt to protect that thin margin, and the fact that it still had to be walked back on quality grounds shows just how little room the BNPL industry has to pursue cost reduction and customer experience simultaneously. Now answerable to quarterly margin scrutiny as a public company, that tension is only likely to sharpen.
:::

A year after announcing AI could handle 700 employees' worth of work, the same CEO admitted the company went too far and called humans back. What Klarna revealed isn't a record of failure — it's some of the industry's rare, real measured data on exactly where AI adoption crosses the line on quality.
