---
title: "Bring the Editor, or Build the Backend — the Different Layers Cursor and Lovable Chose to Own"
description: "Cursor was born forking VS Code; Lovable started with a Supabase integration. Both are \"AI tools standing on borrowed foundations,\" but they later built out different layers themselves — Cursor its own model, Composer; Lovable its own built-in backend, Lovable Cloud & AI. In 2025 both grew on an oddly similar rhythm, roughly tripling in valuation in about five months. In August 2026 their paths split: Cursor was acquired by SpaceX (and renamed Grok Build in November), while Lovable kept raising outside capital. A dissection of what each chose to bring in-house, and where it led."
lead: "Cursor borrowed an editor, VS Code, and built an AI model on top of it. Lovable borrowed a backend, Supabase, and built its own cloud on top of it. Both companies ran the same playbook — stand on a borrowed foundation — yet they later brought completely different layers in-house. In 2025 both grew on an oddly similar rhythm: valuation roughly tripling in about five months. Then, in August 2026, Cursor became part of SpaceX, a parent that owns compute and models (renamed Grok Build in November), and Lovable announced its Series C the same month. This overlays the two dissections to compare what each chose to own, and where the two paths diverged."
slugA: "cursor"
slugB: "lovable"
publishedAt: "2026-07-23"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
sources:
  - label: "SpaceXSI official: Cursor is now Grok Build (2026-11-30, the renaming to Grok Build)"
    url: "https://grok.com/news/cursor-is-now-grok-build"
    accessedAt: "2026-12-22"
  - label: "Cursor official blog: Cursor is now a part of SpaceX (2026-08-14 — acquisition by SpaceX completed)"
    url: "https://cursor.com/blog/joining-spacex"
    accessedAt: "2026-10-02"
  - label: "Cursor official blog: Series D (2025-11, $29.3B valuation, NVIDIA and Google as new investors)"
    url: "https://cursor.com/blog/series-d"
    accessedAt: "2026-10-02"
  - label: "Cursor official blog: Series C (2025-06, $9.9B valuation)"
    url: "https://cursor.com/blog/series-c"
    accessedAt: "2026-10-02"
  - label: "Grok Build official docs: Models & Pricing (SpaceXSI's models and third-party models)"
    url: "https://docs.grok.com/build/agents-window/models-and-pricing"
    accessedAt: "2026-12-22"
  - label: "Cursor official blog: Introducing Composer 2.5 (2026-05-18 — built on Kimi K2.5)"
    url: "https://cursor.com/blog/composer-2-5"
    accessedAt: "2026-10-02"
  - label: "Anthropic official: Lovable customer story (use of Claude)"
    url: "https://claude.com/customers/lovable"
    accessedAt: "2026-10-02"
  - label: "Lovable official blog: Series C (2026-08-12 — $400M raised, $13.3B valuation)"
    url: "https://lovable.dev/blog/series-c"
    accessedAt: "2026-10-02"
  - label: "Lovable official blog: Series B (2025-12-18 — $330M raised, $6.6B valuation, investor list)"
    url: "https://lovable.dev/blog/series-b"
    accessedAt: "2026-10-02"
  - label: "Lovable official blog: Series A (2025-07-17 — $200M raised, $1.8B valuation)"
    url: "https://lovable.dev/blog/200m-series-a-fundraise"
    accessedAt: "2026-10-02"
  - label: "Lovable official blog: Lovable Cloud & AI (2025-09-29)"
    url: "https://lovable.dev/blog/lovable-cloud"
    accessedAt: "2026-10-02"
  - label: "Lovable official docs: Lovable Cloud (uses Supabase's open-source foundation; migration limits)"
    url: "https://docs.lovable.dev/integrations/cloud"
    accessedAt: "2026-12-22"
  - label: "Lovable official blog (funding history, ARR trajectory)"
    url: "https://lovable.dev/blog"
    accessedAt: "2026-10-02"
  - label: "OpenAI official: Our decision on Cursor following its acquisition by SpaceX (2026-08-28, with the update on the new agreement of 12-02)"
    url: "https://openai.com/index/our-decision-on-cursor-following-its-acquisition-by-spacex/"
    accessedAt: "2026-12-22"
  - label: "CNBC: OpenAI to end model access to Cursor (2026-08-29)"
    url: "https://www.cnbc.com/2026/08/29/openai-cursor-spacex-model-access.html"
    accessedAt: "2026-12-22"
  - label: "TIKR: OpenAI Reverses Its Cursor Cutoff After a New Deal With SpaceX (2026-12-04, Cursor revenue of $608 million)"
    url: "https://www.tikr.com/blog/openai-reverses-its-cursor-cutoff-after-a-new-deal-with-spacex-thats-good-news-for-grok-build"
    accessedAt: "2026-12-22"
  - label: "sec-api.io: analysis of SpaceX Q3 2026 results (Cursor revenue)"
    url: "https://sec-api.io/insights/financial-analysis-of-spacex-spcx-q3-2026-earnings"
    accessedAt: "2026-12-22"
  - label: "Lovable official blog: Two years of Lovable (2026-11-18, 70 million projects)"
    url: "https://lovable.dev/blog/two-years-of-lovable"
    accessedAt: "2026-12-22"
  - label: "Lovable official blog: first tender offer (2026-12-16)"
    url: "https://lovable.dev/blog/first-tender-offer"
    accessedAt: "2026-12-22"
  - label: "Lovable docs: data opt-out for AI model training (from 2026-09-09)"
    url: "https://docs.lovable.dev/features/business/data-opt-out"
    accessedAt: "2026-12-22"
  - label: "Cursor: Data Use & Privacy Overview (updated 2026-09-03)"
    url: "https://cursor.com/data-use"
    accessedAt: "2026-12-22"
  - label: "Grok Build (formerly Cursor) help: Privacy and data"
    url: "https://docs.grok.com/build/agents-window/help/security-and-privacy/privacy"
    accessedAt: "2026-12-22"
---

[Cursor](/en/articles/cursor) and [Lovable](/en/articles/lovable) both grew, at strikingly similar speed, in the same market — having AI build an app from conversation or code. Yet a mechanical comparison of their tech stacks finds just one shared entry: Anthropic, a provider of AI models. And where each chose to bring a layer in-house, on top of an otherwise borrowed foundation, points in completely different directions. In August 2026 that difference showed up in ownership too: Cursor was acquired by SpaceX. On November 30 it was merged with SpaceXSI's coding products and renamed **Grok Build**. This piece uses the old name, Cursor, for the period before that.

## Same strategy, different layer brought in-house

:::fact
Per the [Cursor](/en/articles/cursor) dissection, Cursor forked the VS Code codebase as its editor foundation, used a code-editing model called Fast Apply (a fine-tuned Llama-3-70B via a Fireworks AI partnership) as of 2024, and introduced its own in-house coding model, Composer, in October 2025. The Grok Build docs (checked December 22, 2026) split models into two groups. Grok 4.7, 4.6 and 4.5 and Composer 2.5 are included in the plans, all listed with SpaceXSI as the provider. Third-party models such as Claude, Gemini and the GPT-6 family are available from the Premium plan up and are paid for from prepaid credit at API list prices.

Per the official Composer 2.5 post, that model is built on an open-source checkpoint, Moonshot's Kimi K2.5. Per Lovable's official blog, it released its built-in backend, Lovable Cloud & AI (including data persistence and authentication), on September 29, 2025. Its official docs say that built-in backend uses Supabase's open-source foundation, and they still describe connecting a Supabase project of your own as an option.

Moving between the two is not simple, though: going from your own Supabase to the built-in backend is not supported, and the other direction means exporting and restoring the database and setting up authentication and secrets again. Anthropic's official customer story presents Lovable as a company building with Claude, and per the [Lovable](/en/articles/lovable) dissection, it assigns different models to different work and uses models it post-trained itself for part of it.
:::

:::pull
Cursor borrowed the editor and built the model. Lovable borrowed the backend and built the cloud. Same "borrow, then build" strategy — but which layer you pick defines the company.
:::

What Cursor brought in-house is the "intelligence" layer. It delegates the editor UI to a well-worn open-source project, VS Code, and concentrates its own differentiation on the model layer that determines editing precision and speed. Since the acquisition, though, that layer is no longer Cursor's alone: per the Cursor dissection, its parent SpaceX supplies GPU cluster compute, and Composer is now one of "SpaceXSI's models" alongside the parent's Grok. What Lovable brought in-house is the "foundation" layer. For the AI models that generate the app, it mainly draws on outside frontier models, Anthropic's Claude among them, while the backend — database, authentication — that lets the generated app actually run is assembled as Lovable's own service on top of Supabase's open-source foundation.

:::guess
This difference in choice likely reflects the two companies placing value on different parts of the same phenomenon: AI writing code. Cursor's users are already developers who can write code themselves, and what they judge the product on is the precision and speed of editing itself — so owning the model layer becomes a direct differentiator. Lovable's users include non-engineers who just want to build an app from conversation, and for them the value lies in "something functional comes out the other end" — the reliability of the backend that keeps the generated app running matters more to the experience than model sophistication.

Even within the same "AI developer tool" category, the assumed technical sophistication of the target user appears to determine which layer is worth owning. Note that Composer sits on an open-source checkpoint and Lovable Cloud on Supabase's open-source foundation, so both acts of in-housing look closer to reworking a borrowed base into the company's own product than to building from scratch.
:::

:::fact
The two also handle training on what you build in much the same way. According to Lovable's docs, since September 9, 2026 content from Free and Pro users may be used to train its own AI models unless they switch it off, while Business and Enterprise are excluded by default. Cursor's official overview says that when Privacy Mode is off, code and prompts may be used to train models; on teams, Privacy Mode is on for everyone from the start.
:::

Correction (October 2, 2026). Until now this piece said a mechanical comparison of the two tech stacks found zero shared technology, which was wrong. The Cursor dissection's techStack was missing its third-party model providers, and the Lovable dissection's techStack was missing its generative AI model provider. With both confirmed against primary sources and added, the mechanical comparison returns Anthropic as shared technology. We also replaced the passage that guessed at which AI models Lovable uses with a statement based on Anthropic's official customer story, and added that Composer and Lovable Cloud each sit on an open-source base.

## Whose roof you are under decided which models you could use

Both companies rely on other companies' frontier models. In the second half of 2026, that supply wavered for only one of them.

:::fact
On August 28, 2026, OpenAI announced it would stop supplying its models to Cursor, citing the acquisition by SpaceX. The cutoff was set for November 12; on that day OpenAI extended access temporarily, and on December 2 it added that it had reached a new agreement with SpaceX. Under it, OpenAI's models stay available in Grok Build and access to the Astra models widens, with stronger protections around how the models and their outputs can be used. An Anthropic co-founder posted that it would keep supplying Claude after the acquisition (CNBC, August 29). For Lovable, we found no announcement by a model provider that it would cut off supply.
:::

:::guess
For Cursor, being acquired also meant joining a company that builds models. Seen from a competing provider, its models would then run inside a rival's product, and their outputs might be used to train the rival's models. The three-odd months of negotiation appear to have been about how to bind that risk. Lovable does not sell a frontier model of its own, so it can stay a plain customer to every provider. The difference between owning the intelligence layer and owning the foundation layer seems to have surfaced here as the difference between competing with your suppliers and not.
:::

## The same valuation rhythm, then different destinations

The layers they chose to own diverge, yet their funding pace in 2025 was strangely similar. The difference came in 2026.

:::fact
Per Cursor's official blog, Cursor's valuation grew roughly threefold in about five months, from Series C ($9.9 billion, June 2025) to Series D ($29.3 billion, November 2025), and NVIDIA and Google joined as new investors in the Series D. Per the [Cursor](/en/articles/cursor) dissection, those were the last rounds officially announced before the acquisition; SpaceX then obtained the right to acquire Cursor on terms based on an implied equity value of $60 billion, and the official Cursor blog announced the completion of the acquisition on August 14, 2026. Per Lovable's official blog, Lovable's valuation grew roughly 3.7-fold in about five months, from Series A ($1.8 billion, July 2025 — "just eight months after launch," in the blog's words) to Series B ($6.6 billion, December 2025), and reached $13.3 billion with a $400 million Series C announced on August 12, 2026. The Series B was led by CapitalG and Menlo Ventures' Anthology fund, with NVentures among the participants.
:::

:::fact
After the split, the two also report numbers differently. Cursor's revenue became part of the results of SpaceX, a listed company. According to TIKR (December 4, 2026) and sec-api.io's analysis of the results, Cursor added $608 million in revenue between the closing on August 14 and September 30. Lovable's official blog says that by November 18, two years after launch, 70 million projects had been built, 1.2 million more were being added each week, and apps built with Lovable received over 1 billion visits a month. On December 16 it announced its first completed tender offer, which let current and former team members sell part of their shares at the Series C price. It did not disclose the amount sold.
:::

:::guess
That the two companies grew valuation at a similar pace in 2025 suggests investors were deploying capital on a shared time horizon across the AI coding / AI development tool space as a whole. At Cursor back then, NVIDIA and Google — major providers of the compute these tools consume — joined the Series D, so suppliers of compute were also becoming shareholders in a company that consumes it. Lovable's Series B likewise lists NVIDIA's venture arm and an Alphabet-affiliated growth fund, so a similar pattern can be read at both.

In 2026 the destinations diverged. Cursor moved past having compute suppliers on its cap table and became part of a parent that owns compute and models. Lovable raised a Series C from outside investors in August 2026, and in December gave its staff a way to cash in shares without waiting for a listing. It appears to be continuing to scale as an independent company. From Series B to Series C its valuation roughly doubled in about eight months — a gentler pace than in 2025.
:::

Cursor borrowed the editor and built the model; Lovable borrowed the backend and built the cloud. The layers they chose to own diverge completely, yet in 2025 the rhythm of their growth — valuation multiplying within a few months — lined up almost exactly. Overlaying the two dissections reveals a market — AI writing code — that has tolerated multiple winning patterns depending on the target user's technical sophistication, and in which the shape of ownership that follows is not settled on a single answer either. Cursor, which built the model, moved inside a parent that vertically integrates compute and models. Its name changed to Grok Build, and other companies' models became something it carries by negotiation. Lovable, which built the cloud, is scaling on outside capital while still buying its models from several providers. The choice of which layer to own also shapes whom you join and whom you compete with.
