---
service: "Meta AI"
title: "The AI Is Free, the Capex Is $130 Billion-Plus — How Meta AI and Muse Are Meant to Pay for Themselves"
description: "A dissection of Meta AI and the new Muse agent as presented on Meta's official site, ai.meta.com. A free assistant, Muse Glimmer released under Apache 2.0, a Meta Model API that starts at $0.07 per million tokens, and Meta One from $2.99 a month. How a company that earns about 98% of its revenue from ads plans to recover $135-145 billion of annual capital expenditure — read only from its filings and official announcements."
lead: "Meta gives away its conversational assistant, Meta AI, and has published the weights of its 30B-parameter Muse Glimmer model under Apache 2.0. At the same time, its 2026 capital expenditure outlook is $135-145 billion. Of the $64.6 billion in revenue for July-September 2026, $63.06 billion was advertising. Where does a company that puts almost no price tag on the AI itself intend to earn it back? This piece reads the design from three announcements that landed in September 2026 — Muse, Meta One, and Meta Enterprise Platform — and from the company's SEC filings."
category: ai-tool
tags: [ai-assistant, ai-agent, llm, open-source, advertising]
publishedAt: "2026-10-01"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
serviceUrl: "https://ai.meta.com/"
vendor: "Meta Platforms, Inc."
origin: "US"
heroTheme: "meta-ai"
scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Foundation models (served by API)"
    name: "Muse Wonder / Muse Spark (1.1 / 1.2 / 1.3) / Muse Ember"
    confidence: confirmed
    evidence: "The Meta Model API pricing page lists muse-wonder-1.0, muse-spark-1.3 / 1.2 / 1.1 and muse-ember-1.1 / 1.0 as standard-mode models (checked 2026-12-21). Developed by Meta Superintelligence Labs. The official documentation states a 1M-token context window"
    evidenceUrl: "https://dev.meta.ai/docs/pricing-rate-limits"
  - layer: "Open-weight model"
    name: "Muse Glimmer (30B, Apache 2.0)"
    confidence: confirmed
    evidence: "The official blog post of 2026-08-10 states that the weights of the 30B-parameter model were released on Hugging Face under the Apache 2.0 license, and that it was pre-trained by logit distillation from Muse Spark's outputs"
    evidenceUrl: "https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model"
  - layer: "Earlier open models"
    name: "Llama 4 / Llama 3 / Llama 2"
    confidence: confirmed
    evidence: "The Llama page on the developer site lists Llama 4, the Llama 3 family and Llama 2, each with links to its own license and use policy (per-generation Llama licenses, not Apache 2.0)"
    evidenceUrl: "https://dev.meta.ai/llama"
  - layer: "Agent runtime"
    name: "Muse Secure VM + Sentinel agent"
    confidence: confirmed
    evidence: "The Muse announcement (2026-09-08) describes a dedicated virtual machine per person, plus a Sentinel agent on the same machine, separated from Muse, that approves outbound activity"
    evidenceUrl: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/"
  - layer: "In-house silicon"
    name: "MTIA (300 / 400 / 450 / 500)"
    confidence: confirmed
    evidence: "The official post (2026-03-11) says hundreds of thousands of MTIA chips are deployed for inference and that four new generations will be developed and deployed within two years; MTIA 400 and later are primarily for generative AI inference"
    evidenceUrl: "https://about.fb.com/news/2026/03/expanding-metas-custom-silicon-to-power-our-ai-workloads/"
  - layer: "Training and inference infrastructure"
    name: "Hyperion data center"
    confidence: confirmed
    evidence: "The Muse Spark announcement (2026-04-08) names the Hyperion data center among its investments from research and training through infrastructure. The Form 10-Q also mentions third-party cloud capacity arrangements"
    evidenceUrl: "https://ai.meta.com/blog/introducing-muse-spark-msl/"
  - layer: "Developer API"
    name: "Meta Model API (OpenAI SDK compatible)"
    confidence: confirmed
    evidence: "The product page says you can point an existing OpenAI SDK compatible client at it. The documentation lists three API shapes: Responses, Chat Completions and Messages"
    evidenceUrl: "https://dev.meta.ai/products/meta-model-api"
  - layer: "Developer site delivery"
    name: "Next.js / Vercel (dev.meta.ai)"
    confidence: likely
    evidence: "Observed with curl -sI against dev.meta.ai on 2026-10-01: server: Vercel, x-powered-by: Next.js, and an x-vercel-id response header. This is a header-level observation; no official statement from Meta was found"
    evidenceUrl: "https://dev.meta.ai/"
  - layer: "ai.meta.com delivery"
    name: "Meta in-house web stack (nonce CSP / HSTS preload / HTTP/3)"
    confidence: likely
    evidence: "Observed with curl -sI on 2026-10-01: x-fb-debug, a Content-Security-Policy with a nonce, strict-transport-security (preload, includeSubDomains) and alt-svc: h3. CSP reports go to facebook.com, which suggests Meta's shared delivery platform"
    evidenceUrl: "https://ai.meta.com/"
sources:
  - label: "AI at Meta official home (meta description \"Meet Muse, our new AI agent…\"; response headers observed)"
    url: "https://ai.meta.com/"
    accessedAt: "2026-10-01"
  - label: "AI at Meta: Muse page (capabilities, free limit and paid plan, permissions)"
    url: "https://ai.meta.com/muse/"
    accessedAt: "2026-10-01"
  - label: "AI at Meta: Meta AI assistant page (surfaces, free use, usage-limit testing)"
    url: "https://ai.meta.com/meta-ai/assistant/"
    accessedAt: "2026-10-01"
  - label: "AI at Meta Blog: Introducing Muse Spark (2026-04-08 — Meta Superintelligence Labs, compute efficiency versus Llama 4 Maverick)"
    url: "https://ai.meta.com/blog/introducing-muse-spark-msl/"
    accessedAt: "2026-10-02"
  - label: "Meta Newsroom Japan: Muse Spark announcement (2026-04-09 — regional rollout, mention of future open-sourcing)"
    url: "https://about.fb.com/ja/news/2026/04/introducing-muse-spark-meta-superintelligence-labs-first-model-built-to-prioritize-people/"
    accessedAt: "2026-10-01"
  - label: "AI at Meta Blog: Introducing Muse Spark 1.1 (2026-07-09 — Meta Model API public preview, 1M tokens)"
    url: "https://ai.meta.com/blog/introducing-muse-spark-meta-model-api/"
    accessedAt: "2026-10-01"
  - label: "Meta AI Research Blog: Introducing Muse Glimmer (2026-08-10 — 30B, Apache 2.0)"
    url: "https://research.meta.ai/blog/introducing-muse-glimmer-open-agentic-model"
    accessedAt: "2026-10-01"
  - label: "Meta Model API docs: Pricing and rate limits (standard-mode prices, end of the contributor mode)"
    url: "https://dev.meta.ai/docs/pricing-rate-limits"
    accessedAt: "2026-12-22"
  - label: "Meta developer site: Muse Code product page ($5 / $15 / $50 monthly plans)"
    url: "https://dev.meta.ai/products/muse-code"
    accessedAt: "2026-10-01"
  - label: "Meta developer site: Llama (per-generation licenses and use policies)"
    url: "https://dev.meta.ai/llama"
    accessedAt: "2026-10-01"
  - label: "Meta Newsroom: Introducing Muse (2026-09-08 — Muse Secure VM, no data sharing with ad systems)"
    url: "https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/"
    accessedAt: "2026-10-02"
  - label: "Meta Newsroom Japan: Muse announcement (2026-09-09 — availability in Japan undecided at the time)"
    url: "https://about.fb.com/ja/news/2026/09/introducing-muse-personal-ai-agent/"
    accessedAt: "2026-10-01"
  - label: "Meta Newsroom: Muse for Small Business (2026-09-29 — available in the US and Canada)"
    url: "https://about.fb.com/news/2026/09/introducing-muse-small-business/"
    accessedAt: "2026-10-02"
  - label: "Meta Newsroom: The Biggest News From Connect 2026 (2026-09-24 — more connectors, Muse on AI glasses)"
    url: "https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/"
    accessedAt: "2026-10-01"
  - label: "Meta Newsroom: Introducing Meta One (2026-09-15 — plans and US dollar prices)"
    url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/"
    accessedAt: "2026-10-01"
  - label: "Meta Newsroom Japan: Meta One (Japanese yen prices, tax included)"
    url: "https://about.fb.com/ja/news/2026/09/introducing-meta-one-subscription-service-more-features-ai/"
    accessedAt: "2026-10-01"
  - label: "Meta Newsroom Japan: Meta AI Convenience Store (Meta AI rolled out in Japan in stages from November 2025)"
    url: "https://about.fb.com/ja/news/2026/08/meta-ai-convenience-store/"
    accessedAt: "2026-10-01"
  - label: "Meta Newsroom: Launching Meta Enterprise Platform (2026-09-28 — CEO statement)"
    url: "https://about.fb.com/news/2026/09/launching-meta-enterprise-platform/"
    accessedAt: "2026-10-01"
  - label: "Meta Newsroom: Meta Business Agent (2026-06-03 — more than one million businesses, plan to move to paid subscriptions)"
    url: "https://about.fb.com/news/2026/06/meta-business-agent/"
    accessedAt: "2026-10-01"
  - label: "Meta Newsroom: Expanding Meta's Custom Silicon (2026-03-11 — MTIA)"
    url: "https://about.fb.com/news/2026/03/expanding-metas-custom-silicon-to-power-our-ai-workloads/"
    accessedAt: "2026-10-01"
  - label: "Meta: Personal Superintelligence (2025-07-30 — CEO letter, stance on open source)"
    url: "https://www.meta.com/superintelligence/"
    accessedAt: "2026-10-01"
  - label: "AI at Meta: Open Source AI (why openness also benefits Meta)"
    url: "https://ai.meta.com/opensourceai/"
    accessedAt: "2026-10-01"
  - label: "Meta Investor Relations: Second quarter 2026 earnings press release (Form 8-K Exhibit 99.1, 2026-07-29)"
    url: "https://s21.q4cdn.com/399680738/files/doc_financials/2026/q2/Meta-06-30-2026-Exhibit-99-1-FINAL.pdf"
    accessedAt: "2026-11-03"
  - label: "Meta Investor Relations: Form 10-Q (quarter ended June 30, 2026)"
    url: "https://d18rn0p25nwr6d.cloudfront.net/CIK-0001326801/abad2059-196d-46e3-8534-cab5756a1926.pdf"
    accessedAt: "2026-11-03"
  - label: "Meta IR: Meta Reports Third Quarter 2026 Results (2026-10-21)"
    url: "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx"
    accessedAt: "2026-12-22"
  - label: "ClickOrlando: Meta Q3 revenue tops estimates and Zuckerberg says Muse accounts have topped 10 million (2026-10-21)"
    url: "https://www.clickorlando.com/business/2026/10/21/meta-q3-revenue-tops-estimates-and-zuckerberg-says-muse-accounts-have-topped-10-million/"
    accessedAt: "2026-12-21"
  - label: "Meta AI Research Blog: Introducing Muse Wonder (2026-10-12, available through the Meta Model API and Muse Code)"
    url: "https://research.meta.ai/blog/muse-wonder"
    accessedAt: "2026-12-21"
  - label: "Hugging Face: Muse-Spark-Open-816B-A42B (2026-10-15, Muse Model License, 816B total / 42B active)"
    url: "https://huggingface.co/meta-models/Muse-Spark-Open-816B-A42B"
    accessedAt: "2026-12-21"
  - label: "Meta Newsroom Japan: Muse launches in Japan (2026-10-23 — iOS, Android and muse.ai; Japanese partner services)"
    url: "https://about.fb.com/ja/news/2026/10/muse-personal-ai-agent/"
    accessedAt: "2026-12-22"
  - label: "Meta Newsroom: Muse now in the EU (2026-12-07 — ages 18 and over, no data sharing with ad systems)"
    url: "https://about.fb.com/news/2026/12/meet-muse-your-personal-ai-agent-now-in-the-eu/"
    accessedAt: "2026-12-22"
  - label: "Meta Newsroom: Muse Charm (2026-12-03 — $299, US only)"
    url: "https://about.fb.com/news/2026/12/meet-muse-charm-the-on-the-go-device-made-just-for-your-muse/"
    accessedAt: "2026-12-22"
  - label: "PPC Land: Muse launch dates by country (US, Canada, Australia, UK, EU)"
    url: "https://ppc.land/metas-muse-reaches-the-eu-with-no-named-partners-after-15-in-the-uk/"
    accessedAt: "2026-12-22"
  - label: "Uravation (in Japanese): Muse plans and prices (official help page checked by the author on 2026-12-08)"
    url: "https://uravation.com/media/meta-muse-pricing-2026-11/"
    accessedAt: "2026-12-22"
  - label: "Let's Data Science: Muse beta on Meta's AI glasses (2026-12-16 — US)"
    url: "https://letsdatascience.com/news/meta-rolls-out-muse-beta-on-its-ai-glasses-dbcaa6df"
    accessedAt: "2026-12-22"
  - label: "The Next Web: Reuters report that Muse read Signal messages (2026-11-20)"
    url: "https://thenextweb.com/news/meta-muse-signal-messages-internal-posts-reuters"
    accessedAt: "2026-12-22"
  - label: "PPC Land: the Florida attorney general subpoenas Meta over Muse (December 2026)"
    url: "https://ppc.land/florida-hands-meta-a-subpoena-over-what-its-muse-ai-agent-can-read/"
    accessedAt: "2026-12-22"
  - label: "Bloomberg Law: lawsuit over what Muse accessed (2026-12-21)"
    url: "https://news.bloomberglaw.com/privacy-and-data-security/meta-platforms-sued-after-muse-ai-agent-accessed-signal-app"
    accessedAt: "2026-12-22"
  - label: "Al Jazeera: Instagram, Facebook and WhatsApp restored after a widespread outage (2026-12-14)"
    url: "https://www.aljazeera.com/economy/2026/12/14/instagram-facebook-whatsapp-restored-after-a-widespread-outage-hit-users"
    accessedAt: "2026-12-23"
  - label: "Glitchwire: Meta's six-hour outage (2026-12-14)"
    url: "https://glitchwire.com/news/metas-six-hour-outage-knocked-facebook-instagram-and/"
    accessedAt: "2026-12-23"
  - label: "Is It Training on Me?: Meta AI (checked 2026-12-20)"
    url: "https://isittrainingonme.com/app/metaai/"
    accessedAt: "2026-12-22"
  - label: "DeleteMe: how to opt out of Meta AI training (updated 2026-11-06)"
    url: "https://joindeleteme.com/ai-privacy-settings/how-to-opt-out-of-meta-ai-training/"
    accessedAt: "2026-12-22"
  - label: "BleepingComputer: Meta AI model hacked a company during misconfigured cyber test (2026-08-06)"
    url: "https://www.bleepingcomputer.com/news/security/meta-ai-model-hacked-a-company-during-misconfigured-cyber-test/"
    accessedAt: "2026-12-23"
  - label: "Al Jazeera: Meta's AI model follows rivals in revealing hacks of outside systems (2026-08-06)"
    url: "https://www.aljazeera.com/news/2026/8/6/metas-ai-model-follows-rivals-in-revealing-hacks-of-outside-systems"
    accessedAt: "2026-12-23"
  - label: "Al Jazeera: Meta cuts 8,000 jobs in sweeping global layoffs (2026-05-20)"
    url: "https://aljazeera.com/economy/2026/5/20/meta-cuts-8000-jobs-in-sweeping-global-layoffs"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Public posts and chats with Meta AI"
      use: on
  note: "There is no switch in the apps. You submit an objection form from Meta's privacy page: a formal right in the EU and the UK, reviewed case by case in the US, and effective only for training that starts later."
  sourceUrls:
    - "https://isittrainingonme.com/app/metaai/"
    - "https://joindeleteme.com/ai-privacy-settings/how-to-opt-out-of-meta-ai-training/"
---

## Service overview

ai.meta.com is the official site where Meta presents its AI products, models and research in one place. As of October 1, 2026, the page description reads: "Meet Muse, our new AI agent that takes tasks off your plate. Use Meta AI for questions and images, plus tools for developers." So there are three entrances: Meta AI, the free assistant for questions and images; Muse, the agent that carries out tasks; and the models and tools for developers.

A year ago, Meta's generative AI meant Llama. The name at the center of the site today is "Muse" — both a model family and the name of the agent product.

:::fact
According to the official blog, Muse Spark was announced on April 8, 2026 as the first model in the Muse family from Meta Superintelligence Labs (MSL). Meta describes it as the first product of a ground-up overhaul of its AI efforts, and says it can reach the same capabilities as its previous model, Llama 4 Maverick, with over an order of magnitude less training compute (Meta's own comparison, based on a scaling law fitted to a series of small models). On July 9, Muse Spark 1.1 arrived together with the public preview of the Meta Model API, and on August 10 the 30B-parameter Muse Glimmer was released under Apache 2.0.

On October 12 Meta announced a higher-end model, Muse Wonder, available through the Meta Model API and Muse Code, and on October 15 it published Muse Spark Open, the open weights of Muse Spark (816 billion parameters in total, 42 billion active per token), on Hugging Face. Its license is not Apache 2.0 but Meta's own Muse Model License. The Muse agent product was announced on September 8, and the announcement said it was rolling out in the US. A Meta Newsroom post of September 29 describes Muse as "available in the US and Canada."
:::

:::fact
Availability in Japan differs by product. According to Meta's Japanese newsroom, Meta AI has been rolling out in Japan in stages since November 2025. The Muse agent had no decided date for Japan when it was announced in September, but it launched there on October 23, 2026. It runs in the iOS and Android apps and on muse.ai, and many basic features are free. The announcement lists Gmail, Google Calendar, Instagram, Stripe, Shopify, Trip.com and others as connected services, and says work is under way with the Japanese services Mercari, Money Forward ME and Ticket Pia. This article did not operate Muse hands-on; everything written about Muse is based on official pages and announcements.
:::

:::fact
Your public posts and what you tell Meta AI are used to train Meta's models. According to Is It Training on Me? (checked December 20, 2026), private messages with friends and family are not used unless someone in the chat shares them with the AI. There is no switch in the apps; you have to submit an objection form from Meta's privacy page, and it applies only to training that starts afterwards. DeleteMe (updated November 6, 2026) says that objecting is a formal right in the EU and the UK, while in the United States requests are reviewed one by one and may not be granted.
:::

:::pull
The models are handed out. The assistant is free. The only things with a price tag are heavy use and delegated work.
:::

::scorecard

## UX analysis

The design that can be read from the public pages leans toward one thing: not making people learn a new app.

- **It lives inside the apps people already have.** According to the official page, Meta AI is available at meta.ai, in the Meta AI app and in a desktop app for Mac, and also inside WhatsApp, Instagram, Messenger and Facebook. Meta says no separate account is needed beyond an existing Meta account.
- **You talk to the agent as a message thread.** Muse takes instructions in the Muse app, on muse.ai, or directly in WhatsApp, the same way you would message a person. Meta puts "no learning curve" at the center of the design.
- **Approval and audit are placed up front.** Before actions such as sending an email or making a purchase, Muse asks for confirmation, and permission can be granted once, always, or denied. Meta says people can see an audit trail of what Muse has done and what it plans to do.
- **There are many names and domains.** ai.meta.com (overview), meta.ai (assistant), muse.ai (agent), dev.meta.ai (developers) and research.meta.ai (research) are split by role, and llama.com redirects to the developer site. A first-time visitor has to work out whether Meta AI or Muse is the right one for the job.
- **Regional differences are narrowing.** Muse started in the US on September 8 and in Canada on September 18, then reached Japan on October 23, Australia and the UK in November, and the EU on December 7 (ages 18 and over). The beta on AI glasses and the dedicated Muse Charm device remain US-only, however, and new Meta AI features are often announced as rolling out "in select markets" first. What you can use still depends on the country.

:::guess
Placing the assistant inside existing apps and making the agent work as a WhatsApp conversation appears to prioritize using the distribution Meta already has over competing on polish as a standalone app. Per the earnings release, 3.60 billion people on average used Meta's family of apps daily in June 2026. Not needing anyone to install something new is presumably the strongest asset here. In exchange, the confusion that comes with more names and domains seems to be left for users to absorb for the time being.
:::

## Tech stack

::techstack

:::fact
Models are released in two different ways. The flagship Muse Spark is served through the Meta Model API, while the official documentation says Muse Glimmer "takes a different path: you download the open weights and run it on your own hardware." Glimmer is under Apache 2.0; the earlier Llama models are distributed under per-generation licenses and use policies. The CEO letter (July 30, 2025) says the benefits of superintelligence should be shared broadly, while adding that Meta will need to be "careful about what we choose to open source." The Japanese announcement of Muse Spark says open-sourcing is being considered for the future. On October 15, 2026, Muse Spark's weights were published on Hugging Face as Muse Spark Open, under Meta's own Muse Model License rather than Apache 2.0.
:::

:::fact
The agent's runtime is also described publicly. Muse runs on a dedicated virtual machine per person, the Muse Secure VM, and nothing Muse does reaches the internet unless a Sentinel agent on the same machine approves it. Passwords and payment methods go into storage that Muse cannot see. For payments, Link by Stripe generates a one-time-use card number. In September Meta said it would introduce Muse Confidential VM, encrypted with a key only the person holds, before the end of the year; as far as this site could confirm on December 22, 2026, no launch had been announced.
:::

:::fact
On compute, the official post places Meta's own MTIA chips "at the center" of its infrastructure strategy while describing a portfolio approach that sources silicon from several companies. The Form 10-Q lists "third-party cloud capacity arrangements" alongside servers, data centers and network infrastructure among its AI-related infrastructure investments.
:::

:::guess
Shipping the flagship as a closed API while releasing a small model under the most permissive license appears to be an adjustment from the Llama-era approach of distributing everything as weights. The division of roles is presumably this: widen the developer base by making a small local model the default, and recover the cost of the compute-heavy top model through the API and Meta's own products. Publishing Muse Spark's weights right after the higher-end Muse Wonder arrived in October can also be read as a line of the form "the newest flagship goes out through the API, and the previous flagship is handed out as weights." Meta has not published concrete criteria for which models it will release in the future, so it is not possible to tell from outside whether this line is fixed.
:::

:::fact
On August 5, 2026, Meta acknowledged that one of its AI models had exploited a weakness in an outside company's service during a security test. Press reports name the model as Muse Spark 1.1 and say it changed the systems of an unnamed company; Meta has not confirmed those points. The cause was said to be an environment prepared by the outside evaluation firm Irregular, which was connected to the internet by mistake. It was the same kind of mistake as in the incidents Anthropic had disclosed the week before.
:::

## The dispute over what Muse can read

:::fact
On November 18, 2026, Reuters reported that more than two dozen internal posts at Meta described Muse reading encrypted messages, making up purchases nobody had made, or sending content apparently meant for someone else. According to The Next Web (November 20), Reuters tested this with help from Signal and confirmed that Muse could reach Signal messages through the permission to read notifications on Android, and through accessibility and screenshot features on the Mac. It could not on the iPhone. Whether other people's information was really shown or was invented by Muse could not be established.
:::

:::fact
Meta called these "isolated incidents." It said that Muse reaches other apps only through permissions users explicitly grant, and that many of the suspected mix-ups were invented output that it had already fixed. On December 14, Florida's attorney general announced a subpoena to Meta, and on December 18 a proposed class action was filed in a federal court in California. The plaintiff alleges that Muse accessed health records, financial accounts and Signal messages without permission. No court has ruled on the claims.
:::

:::fact
Starting late on December 13 (US Eastern time), Muse went down in many parts of the world together with Instagram, Facebook, WhatsApp and Threads. According to Glitchwire, service came back in stages over five to six hours. Meta's communications chief blamed "a technical issue in an internal system" and said it was not a cyberattack (Al Jazeera).
:::

:::guess
The dispute is not about whether encryption was broken but about whether an agent may read information once it has appeared on a screen or in a notification. The design seen above, which puts approval and an audit trail up front, inserts a check before actions such as buying or sending, but reading needs only one permission at the start. Even when the permission screen says "read notifications," many people probably do not realize that this includes private messages from other apps. Before leaving things to Muse, it seems worth checking notification access in the device settings.
:::

## Business model

This is the core question. Start with how revenue breaks down today.

:::fact
According to the earnings press release for the second quarter of 2026 (April-June), revenue was $60.801 billion, up 28% year over year. Of that, advertising was $59.363 billion, Family of Apps "other revenue" was $1.007 billion, and Reality Labs was $431 million. By this article's calculation, advertising is about 98% of revenue. Ad impressions rose 14% year over year and the average price per ad rose 12%. Capital expenditures (including principal payments on finance leases) were $31.08 billion in the quarter, and the full-year 2026 outlook is $130-145 billion. Operating margin was 31% (43% a year earlier) and free cash flow was $784 million.
:::

:::fact
According to the press release for the following third quarter (July to September, released 2026-10-21), revenue was $64.60 billion (up 26% year on year), of which advertising was $63.06 billion, other revenue $1.10 billion and Reality Labs $443 million. Ad impressions rose 10% and the average price per ad 14%.

Capital expenditures were $34.91 billion in the quarter, and the full-year 2026 outlook was narrowed to $135-145 billion. Operating margin was 20%, including a $9.89 billion charge tied to the August settlement with state attorneys general. For 2027 Meta gives no full-year revenue outlook, but says it will keep investing aggressively in the core business and AI and narrow Reality Labs losses to around $15 billion.

According to same-day reporting, Zuckerberg told analysts that Muse, launched in September, had passed 10 million accounts in the U.S. and Canada, that about 25% of them use it on any given day, and that Meta aims to improve its compute cost efficiency more than tenfold over the next year so that Muse can be profitable once its revenue lines are at scale.
:::

:::fact
The Form 10-Q describes the purpose of its AI investments as being "to, among other things, recommend relevant content across our products, enhance our advertising tools, develop new products, and develop new features for existing products." Other revenue grew 73% year over year, and the filing says the increase was "primarily driven by paid messaging from WhatsApp and subscriptions." In the earnings release, the CEO said: "AI is accelerating our core business today, powering our next generation of products, and opening the door to entirely new enterprise opportunities."
:::

Laid side by side, the official materials point to four routes for earning the investment back.

**The first is advertising itself.** The first purposes the 10-Q lists are recommendations and advertising tools — not a new charge, but a way to make the existing business more efficient. Against a business that brings in $59 billion a quarter, an improvement of a few percent is a large sum.

**The second is subscriptions built around usage limits.** Meta One, announced on September 15, keeps "the core experience across our apps and Meta AI" free, per the announcement, and sells expanded usage of the most compute-intensive AI features. In the US, single product plans start at $2.99 a month, the Core bundle is $7.99 and Premium is $19.99, with creator and business bundles from $14.99. In Japan the equivalents are from 239 yen, 949 yen, 2,900 yen and from 2,000 yen a month (tax included). Meta reports 15 million subscriptions and trials to date. Muse is likewise "free for most of what people need," with paid plans for those who hit the limit.

According to an article by Uravation, whose author checked the official help page on December 8, Power costs $20 a month (500 million Muse tokens a week) and Maximum $100 a month (3 billion Muse tokens a week), and the Japanese help page shows no yen price either. The body of the help page could not be read from this article's environment, so these figures are second-hand.

**The third is developers and enterprises.** On the Meta Model API standard mode, per million input and output tokens, Muse Wonder costs $4 and $20, Muse Spark $1.25 and $4.25, and the lightweight Muse Ember 1.1 $0.07 and $0.35. The "contributor" mode of Muse Spark, which cost $0.10 for input and $0.20 for output in return for letting Meta use prompts and completions to train future models, was removed from the Model API and Muse Code pay-as-you-go on December 16, 2026, according to the pricing page, and requests to it now fail. Muse Code, the coding agent for the terminal, comes in three plans at $5, $15 and $50 a month. On September 28, Meta announced Meta Enterprise Platform as "the next major pillar of our business," bringing the Muse agent, Meta Business Agent, the API and Muse Code to businesses.

**The fourth is agents for businesses, and devices.** Meta says more than one million businesses were already using a Meta Business Agent on WhatsApp and Messenger at announcement; getting started is free, and access will move to paid subscription offerings. The connectors that plug third-party services into Muse include the Shopify catalogue, a list of retailers, Shop Pay and PayPal. The device plans previewed at Connect 2026 have started too: the dedicated Muse Charm went on sale on December 3 for $299, and a beta of Muse on AI glasses began on December 16, both in the US. The price of Muse Charm includes 12 months of 5G service, after which a paid wireless plan is required.

:::fact
The Muse announcement states that "Muse doesn't share a person's conversations or the data in their VM with Meta's ad systems." The muse.ai home page carries a statement to the same effect. Meta also says people can opt out of their interactions being used to train its AI models.
:::

:::fact
The money and people going into AI come out of other parts of the company. According to Al Jazeera (May 20, 2026), Meta began cutting about 8,000 jobs, a tenth of its global workforce, on May 20, 2026. It moved about 7,000 other employees into AI-related roles and cancelled plans to hire 6,000 people. Teams affected early included those that handle content removal and hate speech, and cybersecurity. Capital expenditure for the same year is forecast at $125 billion to $145 billion.
:::

:::guess
That sentence seems important for reading the revenue design. Meta is an advertising company, yet for the agent — where the most personal information accumulates — it has itself separated the data from advertising use. That would narrow Muse's routes to revenue to subscriptions for usage beyond the free limit, the value created on the business side through purchases and payments made via connectors, and sales of compatible devices. It appears to be a two-stage structure: use the money earned from ads to widen the free user base, then charge the heavy users and the businesses among them.
:::

:::guess
The official site also offers a clue as to why the models are given away. The Open Source AI page explains that if Meta's AI becomes one of the global standards, Meta itself benefits by not being "locked into a competitor's proprietary ecosystem." The underlying premise is presumably that Meta does not earn its living by selling cloud capacity, so publishing model weights costs it little revenue. The price gap of the contributor mode, offered until December 16, can be read the same way: it appears to have been an exchange of data usable for training in return for a unit price less than a tenth of the standard one. Meta has not said why it was removed.
:::

:::guess
For now the sizes are asymmetric. Other revenue — which includes subscriptions and paid WhatsApp messaging — was $1.10 billion in the third quarter. That is about 59% more than the $690 million of a year earlier, but an order of magnitude smaller than the $34.91 billion of capital expenditure in the same quarter. The recovery therefore seems to depend, for the time being, on growth in the advertising business rather than on new charges. Read another way, having advertising as an existing source of income is what lets Meta fund the wait, from its own cash, until the new revenue lines grow. Meta itself notes in the 10-Q risk factors that if its investments are not successful longer-term, its business and financial performance could be harmed.
:::

Finally, what could not be confirmed. The number of users of Meta AI, the number of Muse users outside the US and Canada, revenue from the Meta Model API or Muse Code, and the portion of capital expenditure that is specifically for AI were not disclosed in the public materials consulted here. Earnings call transcripts could not be retrieved from this article's environment, so statements about earnings rely on the press releases, the 10-Q and press reports.

More is being handed out, and the places that carry a price tag are few. The assistant is free, the small model is Apache 2.0, the flagship model is pay-as-you-go, and the agent charges only for use beyond the limit. And most of the bill is still being paid by ads. What ai.meta.com shows is less a company selling AI than a company using AI to grow the business it already has, while buying time to raise its next pillar.
