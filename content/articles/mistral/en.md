---
service: "Mistral AI"
title: "Give Away the Weights, Sell Where They Run — How Mistral AI Earns From \"Sovereign AI\""
description: "Mistral AI, the French AI lab, publishes the weights of its main models under Apache 2.0 and a modified MIT license — and in September 2026 announced a €3 billion raise at a valuation above €21 billion. Vibe (the agent formerly called Le Chat), a pay-as-you-go API, region-pinned inference, and its own compute platform: a dissection, from public sources, of where a lab that gives its weights away actually makes money."
lead: "Mistral AI's pricing page answers one question plainly: yes, you can self-host its models anywhere. The top-end Large 4, released in October, and Mistral 5, previewed in December, both let anyone download the weights. The licenses of the new models do carry conditions: businesses that sell the model as an API, and companies with more than $1 billion in annual revenue, need a separate agreement. Even so, in September 2026 the company announced a €3 billion Series D at a valuation above €21 billion. What does a company sell when its core product can be downloaded? This dissects it from the official site, the documentation, and observed response headers."
category: ai-tool
tags: [ai-assistant, llm, api, open-source, sovereign-ai, coding-agent]
publishedAt: "2026-10-01"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
serviceUrl: "https://mistral.ai/"
vendor: "Mistral AI SAS"
origin: "FR"
heroTheme: "mistral"
scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 3.5 }
techStack:
  - layer: "Foundation models"
    name: "Mistral Large 4 / Small 4 / Mistral 5 Nano and Flash (open weights)"
    confidence: confirmed
    evidence: "The model list in the official docs shows Large 4 (v26.10), Small 4 (v26.03) and Mistral 5 Nano and Flash (v5.0) as current models. Medium 3.5 and Large 3 were deprecated on October 31, 2026 and are due to be retired on April 30, 2027, with Large 4 suggested as the replacement for both (checked 2026-12-22)"
    evidenceUrl: "https://docs.mistral.ai/models/overview"
  - layer: "Compute"
    name: "Mistral Compute (NVIDIA GB200 / GB300)"
    confidence: confirmed
    evidence: "The official AI Cloud page lists \"GB200, GB300, B300\" GPUs, \"GB200 serving production\" in February 2026, and a capacity target of 1 GW across the EU by 2030"
    evidenceUrl: "https://mistral.ai/cloud/compute/"
  - layer: "Inference API delivery"
    name: "Regional Endpoints (Europe / US) + Priority Tier"
    confidence: confirmed
    evidence: "The official announcement (2026-08-11) states Regional Endpoints, which let customers choose whether inference runs in Europe or the US, are generally available, and that Priority Tier with an uptime SLA is in public preview"
    evidenceUrl: "https://mistral.ai/news/regional-inference-open-models-new-compute/"
  - layer: "CDN / edge"
    name: "Cloudflare"
    confidence: likely
    evidence: "Responses from mistral.ai and api.mistral.ai carry server: cloudflare and cf-ray, and the nameservers resolve to ns.cloudflare.com (verified with curl -sI and dig). No official technical description found, hence \"likely\""
  - layer: "Marketing site (mistral.ai)"
    name: "Astro + Netlify"
    confidence: likely
    evidence: "The homepage HTML loads assets under /_astro/ and has data-astro- attributes; response headers include cache-status: \"Netlify Edge\" and x-nf-request-id (verified). No official mention found"
  - layer: "Documentation (docs.mistral.ai)"
    name: "Next.js + Vercel"
    confidence: likely
    evidence: "docs.mistral.ai responds with server: Vercel, x-nextjs-prerender, and x-vercel-cache (verified). It also returns a Link header pointing to llms.txt"
  - layer: "API gateway"
    name: "Kong"
    confidence: likely
    evidence: "Responses from api.mistral.ai and console.mistral.ai carry x-kong-request-id and x-kong-response-latency (verified). Details of the setup are not public"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Pro", monthly: 14.99 }
  note: "The price is before tax."
  sourceUrls:
    - "https://mistral.ai/pricing/"
sources:
  - label: "Mistral official: Models (model list and license labels)"
    url: "https://mistral.ai/models/"
    accessedAt: "2026-10-02"
  - label: "Hugging Face: mistralai/Mistral-Medium-3.5-128B LICENSE (Modified MIT License; excludes companies above $20 million in monthly revenue)"
    url: "https://huggingface.co/mistralai/Mistral-Medium-3.5-128B/blob/main/LICENSE"
    accessedAt: "2026-10-02"
  - label: "Mistral official: Pricing (Free / Pro / Team / Enterprise plans and FAQ)"
    url: "https://mistral.ai/pricing/"
    accessedAt: "2026-12-22"
  - label: "Mistral official docs: Pricing (per-model rates, third-party models)"
    url: "https://docs.mistral.ai/inference/pricing"
    accessedAt: "2026-12-22"
  - label: "Mistral official documentation: Regional inference (1.1x list pricing on input, output, cached reads and cache writes)"
    url: "https://docs.mistral.ai/inference/regional-inference"
    accessedAt: "2026-10-02"
  - label: "Mistral official: Series D announcement (€3B, valuation above €21B, led by Samsung Electronics)"
    url: "https://mistral.ai/news/mistral-makes-sovereign-open-weight-ai-to-frontier/"
    accessedAt: "2026-10-01"
  - label: "Mistral official: Series C announcement (2025-09-09, €1.7B at €11.7B post-money, led by ASML)"
    url: "https://mistral.ai/news/mistral-ai-raises-1-7-b-to-accelerate-technological-progress-with-ai/"
    accessedAt: "2026-10-01"
  - label: "Mistral official: Regional Endpoints, third-party open models, European Compute Units (2026-08-11)"
    url: "https://mistral.ai/news/regional-inference-open-models-new-compute/"
    accessedAt: "2026-10-01"
  - label: "Mistral official: AI Cloud / Mistral Compute (GPU generations, timeline, 1 GW target)"
    url: "https://mistral.ai/cloud/compute/"
    accessedAt: "2026-10-06"
  - label: "Mistral official: Mistral Compute announcement (2025-06-11)"
    url: "https://mistral.ai/news/mistral-compute/"
    accessedAt: "2026-10-01"
  - label: "Mistral official: Vibe gets to work (2026-05-28, Le Chat renamed Vibe)"
    url: "https://mistral.ai/news/vibe-agent/"
    accessedAt: "2026-10-01"
  - label: "Mistral official: Mistral Medium 3.5 announcement (2026-05-22, 128B, modified MIT; benchmarks are the company's own figures)"
    url: "https://mistral.ai/news/vibe-remote-agents-mistral-medium-3-5/"
    accessedAt: "2026-10-01"
  - label: "Mistral official: Introducing Mistral 3 (2025-12-02, Large 3 and Ministral 3 under Apache 2.0)"
    url: "https://mistral.ai/news/mistral-3/"
    accessedAt: "2026-10-01"
  - label: "Mistral official: About (founding story, key dates, co-founders)"
    url: "https://mistral.ai/about/"
    accessedAt: "2026-10-01"
  - label: "Mistral official: Privacy Policy (operating entity, training use and opt-out, retention, transfers outside the EU)"
    url: "https://legal.mistral.ai/terms/privacy-policy/"
    accessedAt: "2026-10-01"
  - label: "Mistral official: Commercial Terms of Service (14.10 governing law and venue, three regions by customer headquarters)"
    url: "https://legal.mistral.ai/terms/commercial-terms-of-service"
    accessedAt: "2026-10-02"
  - label: "Mistral official: Terms of Service for consumers outside the EEA (section 10: governing law, venue, agreement to arbitrate)"
    url: "https://legal.mistral.ai/terms/row-consumer-terms"
    accessedAt: "2026-10-02"
  - label: "Mistral official: Terms of Service for consumers in the EEA (section 12: governing law and venue)"
    url: "https://legal.mistral.ai/terms/eu-consumers-terms-of-service"
    accessedAt: "2026-10-02"
  - label: "Mistral official documentation: Zero data retention (covered endpoints and excluded products)"
    url: "https://docs.mistral.ai/admin/monitor-comply/zero-data-retention"
    accessedAt: "2026-10-01"
  - label: "Wikipedia: Mistral AI (seed through Series B amounts and valuations, partnership reporting aggregated)"
    url: "https://en.wikipedia.org/wiki/Mistral_AI"
    accessedAt: "2026-10-01"
  - label: "Mistral docs: Mistral Large (Large 4, parameters, license, API pricing)"
    url: "https://docs.mistral.ai/models/mistral-large/"
    accessedAt: "2026-12-22"
  - label: "Mistral: open weights for Le Chonk (Large 4)"
    url: "https://mistral.ai/news/mistral-large-4-oss/"
    accessedAt: "2026-12-22"
  - label: "SiliconANGLE: Mistral announces Nano and Flash, the first two Mistral 5 AI family models (2026-12-17)"
    url: "https://siliconangle.com/2026/12/17/mistral-announces-nano-and-flash-the-first-two-mistral-5-ai-family-models/"
    accessedAt: "2026-12-21"
  - label: "Mistral official docs: model list (current, deprecated, and retirement dates)"
    url: "https://docs.mistral.ai/models/overview"
    accessedAt: "2026-12-22"
  - label: "Mistral official: announcement of Mistral 5 Nano and Flash (2026-12-17)"
    url: "https://mistral.ai/news/mistral-5/"
    accessedAt: "2026-12-22"
  - label: "InfoWorld: license conditions of Mistral 5 (2026-12-18)"
    url: "https://www.infoworld.com/article/4263203/mistral-5-open-weight-models-put-a-1b-revenue-gate-on-enterprise-use.html"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Mistral 5 and €229 million in debt financing (2026-12-17)"
    url: "https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/"
    accessedAt: "2026-12-22"
  - label: "PYMNTS: annualized run rate above $400 million, from a Financial Times interview (2026-02-11)"
    url: "https://www.pymnts.com/artificial-intelligence-2/2026/mistral-pushes-eu-ai-freedom-as-revenues-top-400-million/"
    accessedAt: "2026-12-22"
  - label: "Mistral Help Center: Can I opt out of my input or output data being used for training?"
    url: "https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "Vibe (individuals)"
      use: on
    - name: "Vibe (Enterprise)"
      use: off
  note: "Turn it off in the settings or the Admin panel on the web, or under \"Data & Account Controls\" in the mobile apps. The API has a separate setting."
  sourceUrls:
    - "https://help.mistral.ai/en/articles/455207-can-i-opt-out-of-my-input-or-output-data-being-used-for-training"
upcoming:
  - date: "2027-04-30"
    kind: "ending"
    title: "Medium 3.5 and Large 3 leave the API"
    summary: "Both models were deprecated on October 31, 2026 and are withdrawn on this day."
    advice: "If your code names one of them, switch to a current model and test it."
    sourceUrls:
      - "https://docs.mistral.ai/models/overview"
---

## Service overview

Mistral AI is an AI lab headquartered in Paris. Per its official About page, the co-founders looked at 2022 — when large tech companies were starting to close off their technology — and set out to build an open, European AI company, founding it in April 2023. The three co-founders are Arthur Mensch (CEO), Guillaume Lample (Chief Science Officer), and Timothée Lacroix (CTO). The privacy policy states that the operating entity is a French company incorporated in Paris.

The official site currently organizes the lineup into five products: the agent "Vibe," "Vibe for code" for coding, "Studio" for developers, "Forge" for training models on a company's own data, and the compute platform "AI Cloud." The homepage headline reads "Frontier AI. In your hands.," followed by a line about helping organizations build tailored AI systems. It is a site that addresses enterprises and governments as its primary customers, more than individual chat users.

:::fact
What the official site confirms: in an announcement dated May 28, 2026, the chat assistant "Le Chat" was renamed "Vibe," with conversations, settings, and plans carried over (we verified that the old URL /products/le-chat redirects to /products/vibe). On models, the weights of Small 4 are published under Apache 2.0, and those of Large 4 and Mistral 5 under modified MIT licenses of Mistral's own. In an announcement dated September 8, 2026, the company said it raised €3 billion in a Series D led by Samsung Electronics at a post-money valuation of more than €21 billion, and that it operates across 20 countries and supports more than 125 enterprises.
:::

:::pull
Anyone can take the weights home. What is for sale is the choice of where the model runs, and under whose control.
:::

::scorecard

## UX analysis

This section is based on observing public pages and documentation, not on hands-on use of paid features. The app itself (chat.mistral.ai) answered our command-line request with a Cloudflare challenge (HTTP 403, cf-mitigated: challenge), so we did not inspect any logged-in screen.

- **One name instead of two.** The chat product "Le Chat" and the coding agent "Vibe" used to carry separate names; in May 2026 they were unified as "Vibe." The official announcement describes it as "one agent and one licence," with Work Mode (research, deliverables, recurring processes) and Code Mode (remote coding agents) under the same plan.
- **A four-tier price list with the numbers stated.** Free, Pro ($14.99 per month, excluding taxes), Team ($24.99 per user per month, excluding taxes), and Enterprise (contact sales). In October, switching the display to euros showed the same figures, 14.99 and 24.99. The page then also offered verified students Pro for $5.99 per month; on December 22 we could not find that offer.
- **Past the limit, billing switches to usage.** Usage beyond a plan's limit can continue on pay-as-you-go credits at API rates. In October the Free plan was also listed as including $10 per month in API credits; on December 22 we found no mention of credits included in the plans.
- **Many entry points.** The pricing page lists the web, a CLI, IDE extensions (VS Code and JetBrains), and mobile (iOS and Android). The CLI documentation says it supports any model served behind an OpenAI-compatible API, so it can connect to self-hosted models as well.
- **Usage limits are mostly relative.** Many rows are expressed against the free plan — "up to 6x" messages, "up to 40x" image generations — rather than as absolute counts. The FAQ gives one concrete example (Flash answers: 150 per day on Pro, 200 per day on Team), but it is hard to see the full set of limits in numbers before subscribing.

On training use of data, the "Model training" row of the pricing table shows "Opt-out." The privacy policy states that inputs and outputs are used to train models and that users can object from their account settings. According to the help center (checked December 22, 2026), individuals using Vibe are included from the start and can switch it off in the settings or the Admin panel; in the mobile apps it is under "Data & Account Controls" in "Settings." Enterprise is excluded from the start. The API has a setting of its own, which has to be turned off separately.

## Tech stack

::techstack

:::fact
On models, from the official docs and announcements: the top-end Mistral Large 4 (nicknamed Le Chonk) arrived as a public preview on October 6, 2026, and its weights were released later that month. It is a mixture-of-experts model with 1,050B total and 52B active parameters and a one-million-token context. On December 17 the next generation, "Mistral 5," joined as a preview with Nano (95B total, 7B active) and Flash (422B total, 24B active). Both were built with NVIDIA from pre-training onward, and Mistral says Nano runs on a single GPU of NVIDIA's Hopper generation. The smaller Small 4 (March 2026, 119B total) stays current. Medium 3.5, the spring flagship, and Large 3 from December 2025 were deprecated on October 31 and will be retired on April 30, 2027.
:::

:::fact
The license on the weights changes with each generation of models. Large 3 and Small 4 are under Apache 2.0. Medium 3.5 is under a modified MIT license that companies with more than $20 million in monthly revenue may not use (LICENSE file on Hugging Face, checked 2026-10-02). Large 4 uses a modified MIT license called the "Mistral Ecosystem Open-Weight License," which drops the revenue condition and requires a separate commercial license only from businesses offering the model as an API. The Mistral 5 license keeps that condition and also requires a separate agreement from companies whose group revenue exceeds $1 billion a year. According to InfoWorld (2026-12-18), this applies even to companies that only self-host for internal use. Testing and benchmarking are allowed. Some models, such as OCR 4.1 and Codestral, are "Premier" models whose weights are not released.
:::

:::fact
On compute: Mistral Compute is the company's own AI infrastructure, announced June 11, 2025. The timeline on the official page reads: concept greenlit in April 2025, GB200 racks landing that July, GB200 serving production in February 2026 with a Sweden site (EcoDataCenter) in motion, and first external customers in March 2026. The stated capacity target is 1 GW across the EU by 2030.

On August 11, 2026, the company announced general availability of Regional Endpoints (choosing whether inference runs in Europe or the US), a public preview of Priority Tier with an uptime SLA, and support for third-party open models, starting with Z.ai's GLM-5.2. The price list on December 22 shows GLM 5.3, 5.3 Flash and 5.4, and even V4.1 Flash 1017 from its competitor [DeepSeek](/en/articles/deepseek).

To pay for equipment, the company announced €229 million in debt financing in December to expand its data centers in France (TechCrunch, 2026-12-17). The company notes that Regional Endpoints remain subject to limited transfers to sub-processors that may be located outside the selected region.
:::

Our web observations, for the record: mistral.ai sits behind Cloudflare, its HTML loads assets under /_astro/, and its response headers show a Netlify Edge cache status. docs.mistral.ai returns server: Vercel and headers indicating Next.js prerendering, and advertises llms.txt in a Link header. api.mistral.ai answers unauthenticated requests with 401 and attaches a Kong request id. The homepage CSP lists origins for the consent manager Axeptio, HubSpot's EU region (js-eu1), and Google Analytics.

:::guess
A company that champions European sovereignty serving its official site through Cloudflare, Netlify, and Vercel — all US companies — looks less like a contradiction than a sign of where it draws the line. What the company calls sovereignty appears to be control over customers' input data, where inference executes, and the model weights; delivery of a marketing site and documentation that anyone can read is presumably treated as outside that scope. Separately, folding three model lines (instruct, reasoning, coding) into single sets of weights with Small 4 and Medium 3.5 may be aimed at reducing how many models a self-hosting customer has to operate. For a model meant to be handed over, "how many GPUs it runs on" becomes part of the product spec alongside raw performance.
:::

## Business model

From what the official pages show, a company that publishes its weights earns in at least five ways.

:::fact
First, pay-as-you-go API usage. The price list (checked 2026-12-22) shows, per million tokens, Large 4 at $0.70 input and $2.10 output, Mistral 5 Flash at $0.21 and $0.60, Mistral 5 Nano at $0.105 and $0.30, and Small 4 at $0.15 and $0.60. On the newer models, cached input costs roughly 90% less. Second, premiums on top of that: "Regional inference," which pins inference to Europe or the US, is billed at 1.1 times list pricing for input, output, cached reads, and cache writes.

In October the pricing page also offered "Enterprise APIs," bundling regional controls, SLAs, and premium support at 75% above list pricing. Third, Vibe subscriptions (Pro at $14.99 per month, Team at $24.99 per user per month). Fourth, Enterprise contracts: the pricing table lists "Custom deployments" — self-hosted, in a private cloud, or on-premises — along with custom models, audit logs, SAML SSO, and white labeling, priced on request.

Commercial licenses for businesses that sell the models as an API, and for companies above $1 billion in annual revenue that use Mistral 5, are individual agreements too. Fifth, compute itself: in August 2026 the company announced "European Compute Units (ECUs)," which convert multi-year commitments into access to Mistral-built infrastructure.
:::

:::fact
Funding, as announced and as reported. Per aggregated Wikipedia reporting, the June 2023 seed was €105 million (valuation estimated by the Financial Times at €240 million), December 2023 brought €385 million, and June 2024 brought €600 million at a €5.8 billion valuation.

Per Mistral's own announcements, the Series C on September 9, 2025 was €1.7 billion at an €11.7 billion post-money valuation, led by ASML, and the Series D in September 2026 was €3 billion at a post-money valuation of more than €21 billion, led by Samsung Electronics. The company describes the Series D as the largest equity fundraising round ever completed by a European technology company.

Wikipedia also records that Mistral raised $830 million in March 2026 to build data centers near Paris and in Sweden, and that Le Figaro reported an agreement with Microsoft in July 2026 concerning AI infrastructure in Europe. The company does not publish revenue as part of financial results, but CEO Mensch told the Financial Times in February 2026 that the annualized run rate had passed $400 million, up from $20 million a year earlier (PYMNTS, 2026-02-11).
:::

The "sovereign AI" positioning is defined in the company's own words. The Series D announcement describes sovereignty as retaining control across four dimensions: data that stays inside the organization's boundaries, models that are controllable and customizable, compute that is private and predictable, and systems in production that are controllable and auditable. The August 2026 announcement says most customers already run Mistral's models inside their own data centers and cloud environments, and the Mistral Compute announcement addresses regions that have been waiting for an alternative to cloud and AI providers based in the US or China.

Data handling is documented along the same lines. The privacy policy says the company prioritizes providers within the European Union and, where it exceptionally uses providers outside it, applies safeguards under GDPR Article 46 together with the Standard Contractual Clauses. Inputs and outputs are kept for the time needed to generate the output plus thirty rolling days to monitor abuse; on paid plans, organizations can request zero data retention, which applies only to stateless API endpoints. Vibe Work and Chat, which store conversation history, are explicitly outside its scope.

Governing law depends on where the user is. Section 14.10 of the Commercial Terms of Service (effective September 25, 2026) goes by where the customer is headquartered: California law and the federal or state courts of Santa Clara County for North and South America, the laws and courts of Singapore for the Asia-Pacific region including Japan, and French law and the courts of Paris for everyone else.

Section 10 of the terms for consumers outside the EEA (effective the same day) sets the same three regions by place of residence. Those terms also contain an agreement to resolve disputes by arbitration in Santa Clara County under the American Arbitration Association's Consumer Arbitration Rules, and let a user opt out of that agreement by giving notice within 30 days of first accepting the terms.

Section 12 of the terms for EEA consumers (effective August 7, 2026) says they may bring claims before the courts of their country of residence under that country's law, or before the courts of Paris under French law. The operating entity is a French company, but under these documents the governing law for business customers and consumers in Japan is Singapore law.

:::guess
Publishing weights appears to work less as giving up revenue than as the front door to a sale. With the weights in hand, a customer can test in its own environment before procurement, and the argument that it is not locked into one vendor holds up.

What Mistral then charges for seems to be mainly everything other than the weights — region selection, SLAs, customization, operational support — as the 75% premium on Enterprise APIs and the quote-based Enterprise tier suggest. That the license conditions move with each generation suggests the company is still looking for the line that balances reach and income: Medium 3.5 shut out even mid-sized companies, Large 4 narrowed the condition to businesses selling an API, and Mistral 5 brought large companies back in.

Permission to use the weights itself appears to be turning into something sold to large enterprises. Carrying a competitor's model, DeepSeek's, in its own API can also be read as a sign that what it sells is shifting from "our models" to "running them on equipment in Europe." ECUs and the 1 GW target can be read as extending that structure further toward compute: the more models are handed out and become hard to differentiate, the more that reserved compute capacity inside Europe, a scarce asset, could serve as the basis for holding prices.

At the same time, data centers require money to go out first, and with no published results there is limited material for an outsider to judge whether income matches the capital raised. That the Series C was led by ASML and the Series D by Samsung Electronics — both manufacturing companies — suggests the company is gathering industrial customer-shareholders rather than purely financial investors.
:::

Renaming the chat product, merging the model lines, and owning the compute underneath: Mistral's past year reads as a move from "a lab that publishes good models" to "an operator that also takes responsibility for where the models run." In its design, giving the weights away and earning from them are not in conflict. It hands out what can be handed out, and puts a price on what cannot — location, guarantees, and capacity — and on usage rights for large enterprises.
