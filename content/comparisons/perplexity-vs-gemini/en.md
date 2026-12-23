---
title: "The Company Trying to Break Search Also Sells the Model of the Company It's Breaking — Perplexity and Gemini's Complicity"
description: "Perplexity, the AI answer engine challenging Google Search, and Gemini, Google's own AI. They look like rivals, but Perplexity's Agent API actually routes to Google's Gemini, among other models, at each model's published rates. Perplexity is building a distribution channel from scratch (the Comet browser) while Gemini already owns one — Search, Android, Workspace. A dissection of an asymmetric fight."
lead: "Perplexity is an \"answer engine\" challenging the very reason Google Search exists. And yet Perplexity's own API documentation lists Google as one of its routing destinations. It sells the model of the company it's trying to break, as part of its own product. Perplexity is building a distribution channel from zero with its own Chromium-based browser, Comet, while Gemini already owns some of the largest distribution on the planet — Search, Android, Workspace. This dissects two companies whose stated rivalry and actual dependency don't line up."
slugA: "perplexity"
slugB: "gemini"
publishedAt: "2026-07-23"
updatedAt: "2026-12-22"
lastVerified: "2026-12-21"
sources:
  - label: "Perplexity official API documentation: Pricing (Agent API provides models from Google and others at each model's published rates)"
    url: "https://docs.perplexity.ai/getting-started/pricing"
    accessedAt: "2026-12-21"
  - label: "Perplexity official API documentation: Agent API Models (eight Gemini models listed)"
    url: "https://docs.perplexity.ai/docs/agent-api/models"
    accessedAt: "2026-12-21"
  - label: "Google DeepMind official: Gemini model page"
    url: "https://deepmind.google/models/gemini/"
    accessedAt: "2026-12-21"
  - label: "Google One official: AI Plans (Google AI Plus/Pro/Ultra)"
    url: "https://one.google.com/about/google-ai-plans/"
    accessedAt: "2026-12-21"
  - label: "Wikipedia: Perplexity AI (Comet browser, funding trajectory aggregated)"
    url: "https://en.wikipedia.org/wiki/Perplexity_AI"
    accessedAt: "2026-12-21"
  - label: "TechCrunch: Perplexity raises at $35B valuation with participation from Nvidia (2026-12-14)"
    url: "https://techcrunch.com/2026/12/14/perplexity-raises-at-35-billion-valuation-with-participation-from-nvidia/"
    accessedAt: "2026-12-21"
  - label: "SiliconANGLE: Perplexity AI reveals Nvidia backed it with fresh funding at a cool $35B valuation (2026-12-14)"
    url: "https://siliconangle.com/2026/12/14/perplexity-ai-reveals-nvidia-backed-it-with-fresh-funding-at-a-cool-35b-valuation/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Google will pay SpaceX $920M per month for compute (2026-06-05)"
    url: "https://techcrunch.com/2026/06/05/google-will-pay-spacex-920m-per-month-for-compute/"
    accessedAt: "2026-12-22"
  - label: "Google official blog: Q3 2026 earnings call: Remarks from our CEO (2026-10-28)"
    url: "https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/"
    accessedAt: "2026-12-22"
---

[Perplexity](/en/articles/perplexity) challenges the very reason Google Search exists — an "answer engine" that returns a cited answer instead of a list of links. And yet Perplexity's own API documentation lists, among its routing destinations, the name of the giant it's challenging: Google.

## Selling the model of the company you're trying to break

:::fact
Per the [Perplexity](/en/articles/perplexity) dissection, its official API documentation states the Agent API provides third-party models from OpenAI, Anthropic, Google, xAI, and others at each model's listed rates (on December 21, 2026 the pricing page says it bills per token "at each model's rates, plus tool fees"). Its model list included eight Google models, such as Gemini 3.1 Pro and Gemini 3.8 Flash (verified September 28, 2026). The list on December 21, 2026 still has eight, now Gemini 4 Argon, Carbon, Hydrogen and Neon, Gemini Helium, and Gemini 3.8, 3.7 and 3.6 Flash. Per the [Gemini](/en/articles/gemini) dissection, Google publishes its own model lineup — Gemini 4 Carbon, Neon, Hydrogen, and more — on Google DeepMind's official page (checked December 21, 2026; on September 28 it listed Gemini 3.8 Flash, Gemini 3.1 Pro, and more).
:::

A Perplexity user comes to Perplexity precisely to reach information without going through Google Search. And yet, underneath the answer it generates, that same user can choose to run the query on a model Google itself built. Rivalry and dependency coexist inside the same product.

:::pull
The company trying to break the reason search exists stocks the model of the company it's breaking on its own shelf. Less a rivalry than two companies occupying different layers of the same arena.
:::

:::guess
This suggests that for Perplexity, "which AI model to use" and "how to deliver information" are two separate contests. On raw model capability, folding in the best available third-party models alongside its own Sonar makes for a stronger product, and there's no reason to exclude Google from that list. What Perplexity is actually fighting Google over is the delivery layer — cited answers, on pages that dropped ads by the end of 2025. That double structure, cooperating technically while competing experientially, shows that rivalry between AI companies doesn't reduce to simple hostility.
:::

## Building distribution from zero, versus already owning it

In the fight over where information gets delivered, the two companies' positions are asymmetric.

:::fact
Per the [Perplexity](/en/articles/perplexity) dissection, its Chromium-based browser, Comet, launched subscription-exclusive in July 2025 and opened up for free that October. Per the [Gemini](/en/articles/gemini) dissection, Gemini is already embedded across Google Search, Workspace (Gmail/Docs/Sheets), Android, Chrome, Google Photos, and Messages, and serves as the default assistant on Pixel and Galaxy devices. Monthly users of the Gemini app passed one billion in Q3 2026.
:::

:::guess
Perplexity having to build a browser — an entry point — from scratch likely reflects being an independent company with no search engine, OS, or device to serve as distribution. Comet plausibly represents the only realistic path for a later entrant to claim the asset Google already owns: the screen a user opens first. Gemini, by contrast, as part of the "owns its own chips and distribution" structure described in the [Gemini dissection](/en/articles/gemini), reaches billions of people just by adding features to existing products, with no need to build a new app at all.

Perplexity is trying to close that gap through capital raised as an independent company — a $21.2 billion valuation as of early 2026, and $35 billion in December 2026 (per TechCrunch, reporting the CEO's LinkedIn post; the amount raised was not disclosed) — while Gemini can draw on parent Alphabet's existing distribution and balance sheet. Within the same AI race, the kind of investment each side needs is fundamentally different.
:::

## Two assumptions that moved in 2026

:::fact
Per the [Perplexity](/en/articles/perplexity) dissection, its CEO said in December 2026 that agents that carry out work (Computer and Teammates) used 74% of the tokens it processed this year, and that more than 50% of revenue is usage-based and 48% comes from enterprises. Per the [Gemini](/en/articles/gemini) dissection, Google has been renting GPUs in SpaceX's data centers for $920 million a month since October 2026.
:::

:::guess
The original lines of conflict were search and distribution. Within a year, Perplexity's main battleground moved from search to work inside companies, and on Google's side the compute that was supposed to be sufficient in-house ran short. Rather than taking distribution head-on, Perplexity appears to have shifted its effort to finding a place inside companies' work, while Google is being asked which compute will serve the one billion users its distribution has gathered. The fight over the seat of search seems to be becoming only one part of the competition between the two.
:::

Perplexity uses the model of the company it's trying to break as part of its own product, while having to build, entirely on its own, the one thing that company already owns: distribution. The mechanical comparison overlaps on exactly one item — the Gemini models Perplexity routes to — while the remaining layers (chips, distribution, billing) don't overlap at all. That reflects the two companies occupying different positions on different layers, models and distribution, within the same market. What this dissection of Perplexity and Gemini reveals is a rivalry between AI companies that carries technical cooperation and experiential competition at the same time — something too complicated for simple hostility to explain.

Correction (September 28, 2026). The first edition said the mechanical comparison found "zero shared technology." That was wrong. The Perplexity article's techStack was missing the Gemini models it routes to, which its body text already described, as well as its cloud infrastructure (AWS, Microsoft Azure). With those entries added and the comparison re-run, the shared technology is one item: Gemini.
