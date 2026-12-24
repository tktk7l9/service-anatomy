---
service: "Perplexity"
title: "From a Search Company to One That Takes On the Work — Perplexity Dropped Ads, Made Half Its Revenue Usage-Based, and Has Yet to Settle a Lawsuit"
description: "Perplexity began as AI search that answers with citations. In 2026, by the company's own account, agents that do the work (Computer and Teammates) used 74% of its tokens, more than 50% of revenue became usage-based and 48% came from enterprises. A dissection of how it combines other companies' models, why it dropped ads, and where the lawsuits with the New York Times, CNN and Amazon stand."
lead: "Known for search that answers with sources, Perplexity changed a great deal within 2026. It dropped ads, released one agent after another that takes on work instead of answering questions, and, according to its CEO, grew revenue 4.5 times to reach a $35 billion valuation. It makes neither the foundation models nor the journalism it relies on, and not one of the lawsuits with the owners of those materials, from news organizations to Amazon, has been settled. This dissects a company that has grown on how it combines things."
category: ai-tool
tags: [ai-search, answer-engine, llm-routing, api, publisher-licensing]
publishedAt: "2026-07-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
serviceUrl: "https://www.perplexity.ai/"
vendor: "Perplexity AI, Inc."
origin: "US"
heroTheme: "perplexity"
scores: { product: 4.0, ux: 4.0, tech: 3.5, business: 3.0 }
techStack:
  - layer: "In-house search models"
    name: "Sonar (perplexity/sonar, served through the Agent API)"
    confidence: confirmed
    evidence: "The model list in Perplexity's official API documentation (late-October 2026 version, checked 2026-12-21) shows perplexity/sonar as its in-house model alongside third-party models. When checked on 2026-09-28, it listed four tiers (Sonar / Sonar Pro / Sonar Reasoning Pro / Sonar Deep Research) and a notice that Sonar Chat Completions is now the Agent API and that Sonar would be supported until September 27, 2026; the late-October version consolidates the list into the Agent API and the notice is gone"
    evidenceUrl: "https://docs.perplexity.ai/getting-started/models"
  - layer: "Third-party model routing"
    name: "OpenAI / Anthropic / Google / xAI (multi-LLM routing)"
    confidence: confirmed
    evidence: "Perplexity's official API documentation states the Agent API provides third-party models from OpenAI, Anthropic, Google, xAI, Z.AI, Moonshot AI, and NVIDIA with transparent, token-based pricing at each model's published rates (re-verified 2026-12-21)"
    evidenceUrl: "https://docs.perplexity.ai/getting-started/pricing"
  - layer: "Routed models (built by Google)"
    name: "Gemini (4 Argon / 3.8 Flash, etc.)"
    confidence: confirmed
    evidence: "The Agent API model list in Perplexity's official API documentation (checked 2026-12-22) lists eight Google Gemini models with per-token rates: google/gemini-4-argon, 4-carbon, 4-hydrogen, 4-neon, gemini-helium, gemini-3.8-flash, 3.7-flash, and 3.6-flash (also eight, including gemini-3.1-pro-preview, when checked on 2026-09-28)"
    evidenceUrl: "https://docs.perplexity.ai/docs/agent-api/models"
  - layer: "Cloud infrastructure"
    name: "AWS (Amazon Bedrock / Amazon SageMaker)"
    confidence: confirmed
    evidence: "AWS's official case study states that Perplexity chose to build on AWS and chose AWS for training and inference of its models, that it offers Claude through Amazon Bedrock, and that it trains with Amazon SageMaker HyperPod and Amazon EC2"
    evidenceUrl: "https://aws.amazon.com/solutions/case-studies/perplexity-bedrock-case-study/"
  - layer: "Cloud infrastructure (additional contract)"
    name: "Microsoft Azure"
    confidence: likely
    evidence: "Per aggregated Wikipedia reporting (press-based), Perplexity signed a three-year, $750 million agreement with Microsoft in January 2026 to use Azure and Foundry, with AWS remaining its main cloud provider. We found no official announcement, hence \"likely\""
  - layer: "In-house browser"
    name: "Comet (Chromium-based browser)"
    confidence: likely
    evidence: "Per aggregated Wikipedia reporting, a Chromium-based AI-integrated browser launched subscription-exclusive in July 2025 and was opened up for free in October the same year. We could not reach Perplexity's own page this time, hence \"likely\""
  - layer: "API billing model"
    name: "Search API ($5.00 per 1,000 requests, plus metered tool calls)"
    confidence: confirmed
    evidence: "Perplexity's official API documentation states the Search API is billed at $5.00 per 1,000 requests independent of tokens ($1.00 with Fast Search), and tool calls are billed per invocation: web_search $0.0025, fetch_url $0.0005, people_search and finance_search $0.005 (re-verified 2026-12-21). image_search ($0.0025 per call) and sandbox ($0.03 per session) have since been added"
    evidenceUrl: "https://docs.perplexity.ai/getting-started/pricing"
sources:
  - label: "Perplexity official API documentation: Models (the Sonar model family lineup)"
    url: "https://docs.perplexity.ai/getting-started/models"
    accessedAt: "2026-12-21"
  - label: "Perplexity official API documentation: Pricing (Agent API/Search API/tool-call fee structure)"
    url: "https://docs.perplexity.ai/getting-started/pricing"
    accessedAt: "2026-12-21"
  - label: "Perplexity official API documentation: Agent API Models (routed models and their rates)"
    url: "https://docs.perplexity.ai/docs/agent-api/models"
    accessedAt: "2026-12-21"
  - label: "AWS official case study: Perplexity (built on AWS, Claude offered through Amazon Bedrock)"
    url: "https://aws.amazon.com/solutions/case-studies/perplexity-bedrock-case-study/"
    accessedAt: "2026-09-28"
  - label: "Google official: Gemini API pricing (used to cross-check the rates Perplexity lists)"
    url: "https://ai.google.dev/gemini-api/docs/pricing"
    accessedAt: "2026-09-28"
  - label: "TechCrunch: Perplexity raises at $35B valuation with participation from Nvidia (2026-12-14)"
    url: "https://techcrunch.com/2026/12/14/perplexity-raises-at-35-billion-valuation-with-participation-from-nvidia/"
    accessedAt: "2026-12-21"
  - label: "Wikipedia: Perplexity AI (founding history, funding trajectory, Comet browser, the Microsoft cloud agreement, publisher copyright disputes aggregated)"
    url: "https://en.wikipedia.org/wiki/Perplexity_AI"
    accessedAt: "2026-09-28"
  - label: "Anthropic docs: Pricing (per-million-token rates for each Claude model)"
    url: "https://platform.claude.com/docs/en/about-claude/pricing"
    accessedAt: "2026-12-21"
  - label: "SiliconANGLE: Perplexity AI reveals Nvidia backed it with fresh funding at a cool $35B valuation (2026-12-14)"
    url: "https://siliconangle.com/2026/12/14/perplexity-ai-reveals-nvidia-backed-it-with-fresh-funding-at-a-cool-35b-valuation/"
    accessedAt: "2026-12-22"
  - label: "MLQ.ai: Perplexity's Teammates Put Always-On AI Agents Behind a $200 Monthly Paywall (November 2026)"
    url: "https://mlq.ai/news/perplexitys-teammates-put-always-on-ai-agents-behind-a-200-monthly-paywall/"
    accessedAt: "2026-12-22"
  - label: "GIGAZINE: Perplexity drops ads (relaying a Financial Times report, 2026-02-19)"
    url: "https://gigazine.net/gsc_news/en/20260219-perplexity-drops-ads-hurt-trust-ai"
    accessedAt: "2026-12-22"
  - label: "Business Insider Japan: price table of eight generative AI services (December 2026, Japanese)"
    url: "https://www.businessinsider.jp/article/2612-how-much-did-major-generative-ai-service-fees/"
    accessedAt: "2026-12-22"
  - label: "Jones Day: Ninth Circuit Vacates CFAA Injunction Against Perplexity's Comet AI Agent (September 2026)"
    url: "https://www.jonesday.com/en/insights/2026/09/ninth-circuit-vacates-cfaa-injunction-against-perplexitys-comet-ai-agent"
    accessedAt: "2026-12-22"
  - label: "Malwarebytes: Comet users say their private searches went to Perplexity anyway (2026-12-02)"
    url: "https://www.malwarebytes.com/blog/privacy/2026/12/comet-users-say-their-private-searches-went-to-perplexity-anyway"
    accessedAt: "2026-12-22"
  - label: "NPR: CNN sues AI company Perplexity, alleging it violates copyright protections (2026-05-28)"
    url: "https://www.npr.org/2026/05/28/g-s1-124680/cnn-sues-ai-company-perplexity-alleging-it-violates-copyright-protections"
    accessedAt: "2026-12-22"
  - label: "Perplexity AI Magazine: Perplexity's Legal Battles in 2026 (a compiled list of the lawsuits; an outlet separate from Perplexity)"
    url: "https://perplexityaimagazine.com/perplexity-hub/perplexity-lawsuits-explained-2026/"
    accessedAt: "2026-12-22"
  - label: "MediaPost: Amazon's suit against Perplexity goes ahead in part (December 2026)"
    url: "https://www.mediapost.com/publications/article/419778/"
    accessedAt: "2026-12-22"
  - label: "Perplexity Help Center: Data Collection at Perplexity"
    url: "https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity"
    accessedAt: "2026-12-22"
  - label: "Perplexity Help Center: canceling a subscription"
    url: "https://www.perplexity.ai/help-center/en/articles/10354283-canceling-a-subscription.md"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Free, Pro, Max"
      use: on
    - name: "Enterprise"
      use: none
  note: "Turn off \"AI data retention\" under Preferences in the account settings. Training data already collected cannot be deleted."
  sourceUrls:
    - "https://www.perplexity.ai/help-center/en/articles/11564572-data-collection-at-perplexity"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Pro", monthly: 20 }
    - { name: "Max", monthly: 200 }
  note: "Max works out at $167 a month when you pay for a year."
  sourceUrls:
    - "https://www.businessinsider.jp/article/2612-how-much-did-major-generative-ai-service-fees/"
cancellation:
  plan: "Pro"
  ends: period-end
  refund: unstated
  note: "The account goes back to the free version when the billing cycle ends. If you joined through the App Store or Google Play, Perplexity's settings do not show a cancel option; use the store's own screen."
  sourceUrls:
    - "https://www.perplexity.ai/help-center/en/articles/10354283-canceling-a-subscription.md"
---

## Service overview

Perplexity is the AI search engine founded in August 2022 by Aravind Srinivas and three co-founders, launching its search service on December 7 that year. Rather than returning a list of links like a traditional search engine, it became known as an "answer engine" that generates a cited summary answer on the spot. In 2026 it moved the center of its business from search that answers questions to agents that carry out work on the user's behalf.

:::fact
According to aggregated Wikipedia reporting and MLQ.ai, the agent products arrived in this order: "Computer," which handles multi-step tasks using several models and subagents, in February 2026; "Personal Computer," which runs it on the user's own device, in April; and "Teammates," which are given a role, connected to tools such as Slack, GitHub and Gmail, and put in charge of ongoing work, on November 5. Teammates started as a research preview for subscribers to Max, the top individual plan ($200 a month, or $167 a month when billed annually).
:::

:::fact
According to SiliconANGLE (2026-12-14), CEO Aravind Srinivas said in a post on December 14 that the company had closed a round at a $35 billion valuation with "substantial backing from Nvidia" (the amount was not disclosed). He added that revenue is up 4.5 times year over year, burn is down 47% and gross margin is up 19 points; that more than 50% of revenue is usage-based and 48% comes from enterprises, including 52 of the Fortune 100; and that it processed more than one quadrillion tokens this year, 74% of them used by Computer and Teammates. These are the company's own figures, and it did not give revenue in dollars.
:::

:::fact
Whether what you search for is used to train AI differs between individuals and companies. According to the help center, "AI data retention" starts out on for Free, Pro and Max, and while it is on, queries and other data are collected for AI training. You can switch it off under Preferences in the account settings, but that covers only later data; training data already collected cannot be deleted. Enterprise queries are never used for training, and files uploaded there are kept for only seven days.
:::

:::pull
74% of the tokens it used this year went not to search but to doing work for people. Perplexity is moving from a company that returns answers to one that takes on jobs.
:::

::scorecard

## UX analysis

Perplexity's UX started from a design that puts a cited answer, not a list of search results, at the center.

- **Answer and citation share the same screen.** A summarized answer to a query is always shown alongside links to the sources it drew from, letting a user check the citations rather than take the answer on faith.
- **Model choice is handed to the user.** Perplexity Pro lets users choose which model generates the answer — its own Sonar, or a third-party model like GPT, Claude, or Gemini. Since an update on November 24, 2026, the very top models (such as GPT-6.2 Astra and Claude Fable 5.2) can be chosen only on Max.
- **No ads on the page.** It began testing ads labeled "sponsored" in November 2024 and phased them out by the end of 2025. According to a Financial Times report relayed by GIGAZINE (2026-02-19), an executive said ads make users start to doubt everything.
- **Extension into a browser reaches beyond the search box.** The Chromium-based Comet browser, released in July 2025, became free in October 2025. It summarizes pages and helps write email, and it can also operate the screen for the user, up to doing the shopping.
- **A wide free entry point, but citation quality depends on the source.** A no-registration free tier is available, but the quality of any answer depends directly on the quality of the underlying search results and news content — the foundation of the UX isn't something the company produces itself.

## Tech stack

::techstack

:::fact
The model list in the official Agent API documentation shows Perplexity's own perplexity/sonar ($0.25 input / $2.50 output per million tokens) next to models from OpenAI, Anthropic, Google, xAI, Z.AI, Moonshot AI, NVIDIA and others. As of September 28, 2026, Sonar was split into four tiers by use (Sonar, Sonar Pro, Sonar Reasoning Pro and Sonar Deep Research); the late-October version merged them into one. In the list we checked on December 22, 2026, there were eight Google models: Gemini 4 Argon, Carbon, Hydrogen and Neon, Gemini Helium, and Gemini 3.8, 3.7 and 3.6 Flash.

Rates for third-party models are published per model, with a note that they "may differ from provider list prices." On December 21, 2026, we checked four of the Anthropic models in the list (Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5) against Anthropic's official pricing page, and all four matched (for example, Opus 5.5 at $4 input and $20 output). We did not check the models of other providers.
:::

:::fact
Beyond models, the use of tools has a price as well. The Search API costs $5.00 per 1,000 requests regardless of tokens. Tool calls cost $0.0025 for a web search (web_search), $0.0005 for a URL fetch (fetch_url), $0.005 for a people or finance search, $0.0025 for an image search (image_search), and $0.03 per session for a code sandbox (sandbox). On compute, AWS's official case study states that Perplexity is built on AWS and offers Claude through Amazon Bedrock. Per aggregated Wikipedia reporting (press-based), Perplexity also signed a three-year, $750 million agreement with Microsoft in January 2026 to use Azure, with AWS remaining its main cloud provider.
:::

:::guess
Perplexity does not build foundation models from scratch; it picks the best models from other companies for each piece of work and combines them. When it was only search, this looked like a well-stocked shelf. In the age of agents, it appears to have become the core of the product. In multi-step work, handing only the hard decisions to an expensive model and the rest to cheap ones lowers the cost, and that kind of routing presumably contributes to the improved gross margin. On the other hand, as long as the hardest part depends on models from companies that are also competitors, any price increase or change in terms lands directly on Perplexity's own costs.
:::

## Business model

Perplexity's revenue is made up of individual subscriptions (Pro and Max), enterprise contracts, and the API for developers. Pro is $20 a month and Max is $200 a month, and Max comes with credits for running agents.

:::fact
In the Financial Times report (February 2026, via GIGAZINE), annual revenue was about $200 million, mostly from subscriptions. By Srinivas's account in December, more than 50% of revenue had become usage-based. The program started in July 2024 to share advertising revenue with news organizations lost the thing it was meant to share: the ads themselves are gone.
:::

:::fact
Lawsuits have increased since autumn 2025. Among news organizations, Dow Jones, publisher of the Wall Street Journal, and the New York Post (October 2024) and the Yomiuri Shimbun, Nikkei and Asahi Shimbun (all August 2025, in Tokyo District Court) were followed by the New York Times and the Chicago Tribune in December 2025 and CNN on May 28, 2026, all over alleged unauthorized use of their articles. Encyclopaedia Britannica and Merriam-Webster have sued as well. Responding to CNN's suit, Perplexity's communications chief told NPR, "You can't copyright facts." None of these cases has reached a final judgment.
:::

:::fact
The fight over Comet is becoming a precedent for AI agents in general. In November 2025, [Amazon](/en/articles/amazon) sued, arguing that Comet shopping on Amazon on a user's behalf amounts to unauthorized access, and in March 2026 a federal district court granted a preliminary injunction. On August 4, the Ninth Circuit vacated it. According to Jones Day's commentary, the court held that on the current record it is the user, not Perplexity, who "accesses" Amazon's computers. The ruling is limited to the current record, and the case continues.

According to MediaPost, Amazon reworked its claims, and in December the district court dismissed some over the desktop version of Comet while letting Amazon pursue the claim that the iOS version connected to Amazon directly from Perplexity's servers. Perplexity says it turned that feature off in May. Separately, two Comet users filed a proposed class action in federal court in San Francisco, alleging that URLs were sent to the company even when sharing of browsing history was turned off (Malwarebytes, 2026-12-02).
:::

:::guess
The way the business has moved also seems to put some distance between it and the courtroom. Search that summarizes news articles is more exposed, the more it earns, to the argument that it keeps people from reading the originals. For agents that work with a company's files and Slack, much of the material belongs to the customer. With enterprises close to half of revenue, an unfavorable result in the copyright cases would not take the whole business with it.

It has taken on a different question in exchange. Software that operates screens for people and keeps running is asked, far more than search is, about the consent of the sites it visits and the handling of its users' data. The Amazon case and the users' case look like the first examples.
:::

A company that earned trust by showing its sources dropped ads, turned half of its revenue into usage-based billing, and moved to the side that takes on the work. What this dissection of Perplexity reveals is a design that reached a $35 billion valuation on how it combines things, without making foundation models or journalism of its own, and a present in which not one dispute with the owners of those materials has been settled.
