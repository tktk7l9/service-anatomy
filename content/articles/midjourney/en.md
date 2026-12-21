---
service: "Midjourney"
title: "No Company, Just a Discord — How Midjourney Built an Image-Generation Empire on Zero Outside Funding"
description: "Midjourney ran on nothing but a Discord server for years, never building its own app. We dissect its zero-outside-funding profitability within a year of launch, a lean team generating outsized revenue, and the choice to train its own model on Google Cloud TPUs — all from official sources."
lead: "Most startups build an app first. Midjourney skipped that step — it turned a single Discord server into the product itself and reached profitability without ever raising outside capital. Set against the company that built infrastructure to carry trillions of messages on that same platform, Midjourney stands out for the opposite strategy: building its business entirely on top of someone else's."
category: ai-tool
tags: [image-generation, ai, discord, bootstrapped, indie-dev]
publishedAt: "2026-07-20"
updatedAt: "2026-12-21"
lastVerified: "2026-12-21"
serviceUrl: "https://www.midjourney.com/"
vendor: "Midjourney, Inc."
origin: "US"
heroTheme: "midjourney"
scores: { product: 4.5, ux: 3.5, tech: 4.0, business: 4.5 }
techStack:
  - layer: "Distribution channel"
    name: "Discord Bot"
    confidence: confirmed
    evidence: "Founder David Holz stated directly in a Forbes interview (September 2022): 'Our Discord is over two million. It's the biggest active Discord server by far now.'"
    evidenceUrl: "https://www.forbes.com/sites/robsalkowitz/2022/09/16/midjourney-founder-david-holz-on-the-impact-of-ai-on-art-imagination-and-the-creative-economy/"
  - layer: "Model training infrastructure"
    name: "Google Cloud TPU"
    confidence: confirmed
    evidence: "Official Google Cloud press release (2023-03-14) states Midjourney used Google Cloud Tensor Processing Units to train its fourth-generation model"
    evidenceUrl: "https://www.googlecloudpresscorner.com/2023-03-14-Midjourney-Selects-Google-Cloud-to-Power-AI-Generated-Creative-Platform"
  - layer: "Inference / image rendering"
    name: "NVIDIA GPU (Google Cloud GPU VM)"
    confidence: confirmed
    evidence: "The same press release states generated images are rendered on GPU VMs equipped with NVIDIA GPUs"
    evidenceUrl: "https://www.googlecloudpresscorner.com/2023-03-14-Midjourney-Selects-Google-Cloud-to-Power-AI-Generated-Creative-Platform"
  - layer: "In-house web interface"
    name: "Midjourney Alpha (Web)"
    confidence: likely
    evidence: "Multiple outlets report an alpha web release in December 2023 (limited to users with 10,000+ generated images), opening broadly in August 2024. Official documentation was inaccessible to our own fetch (bot-blocked), so this stays at likely"
  - layer: "CDN / edge"
    name: "Cloudflare"
    confidence: likely
    evidence: "Our HTTP header observation (server: cloudflare, 2026-07-20; a bot-mitigation challenge page was triggered); no official documentation found"
  - layer: "Image generation model"
    name: "Midjourney V9"
    confidence: confirmed
    evidence: "Published as an official update (Version 9, December 11, 2026); its content was confirmed through The Decoder's report, which says V9 became the default for all users with V8.2 still selectable. V8.1 had become the default, replacing V7, on June 11, 2026 (official update)"
    evidenceUrl: "https://www.midjourney.com/updates/version-9"
sources:
  - label: "Midjourney official update: Version 9 (2026-12-11)"
    url: "https://www.midjourney.com/updates/version-9"
    accessedAt: "2026-12-21"
  - label: "The Decoder: Midjourney is back with a major V9 update (2026-12-11)"
    url: "https://the-decoder.com/midjourney-is-back-with-a-major-v9-update-to-its-ai-image-generator/"
    accessedAt: "2026-12-21"
  - label: "Midjourney official update: Version 8.2 (2026-07-24)"
    url: "https://updates.midjourney.com/version-8-2/"
    accessedAt: "2026-12-21"
  - label: "Forbes: interview with Midjourney founder David Holz (2022-09 — the 2M Discord figure)"
    url: "https://www.forbes.com/sites/robsalkowitz/2022/09/16/midjourney-founder-david-holz-on-the-impact-of-ai-on-art-imagination-and-the-creative-economy/"
    accessedAt: "2026-07-20"
  - label: "Google Cloud official press release: Midjourney selects Google Cloud (2023-03-14 — TPU/GPU stated)"
    url: "https://www.googlecloudpresscorner.com/2023-03-14-Midjourney-Selects-Google-Cloud-to-Power-AI-Generated-Creative-Platform"
    accessedAt: "2026-07-20"
  - label: "The Information: 'He Doesn't Need VC in His Life' — how Midjourney kept rejecting venture capital"
    url: "https://www.theinformation.com/articles/he-doesnt-need-vc-in-his-life-how-midjourneys-founder-built-an-ai-winner-while-rejecting-venture-capital"
    accessedAt: "2026-07-20"
  - label: "Midjourney official updates: V8.1 is now the default model (2026-06-11)"
    url: "https://updates.midjourney.com/v8-1-is-now-the-default-model/"
    accessedAt: "2026-09-28"
  - label: "Midjourney official updates: V8 Alpha (2026-03-17)"
    url: "https://updates.midjourney.com/v8-alpha/"
    accessedAt: "2026-09-28"
  - label: "Wikipedia: Midjourney (model version history; lawsuits by Disney/Universal and Warner Bros. Discovery, aggregated)"
    url: "https://en.wikipedia.org/wiki/Midjourney"
    accessedAt: "2026-09-28"
---

Most startups build an app first. Midjourney skipped that step — it rented a single [Discord](/en/articles/discord) server, turned one command, `/imagine`, into its entire product, and reached profitability without ever taking outside capital. Set next to Discord's own article, which covers infrastructure built to carry trillions of messages, Midjourney stands out for the opposite strategy: building entirely on top of someone else's platform.

## What the service is

Midjourney is a text-to-image AI tool. Founded by David Holz in 2021, it was initially available only as a Discord bot.

:::fact
In a September 2022 Forbes interview, Holz stated, "Our Discord is over two million. It's the biggest active Discord server by far now." Its own standalone web interface, "Midjourney Alpha," entered alpha in December 2023 (limited to users with 10,000+ generated images) per multiple reports, then opened broadly in August 2024. Holz frames the company as "an applied research lab that makes products," describing his own identity closer to researcher than investor-driven founder.
:::

:::pull
A company with no app of its own effectively created the AI image-generation product category. Midjourney's invention wasn't just the model — it was the choice of distribution channel itself.
:::

::scorecard

## UX analysis

Midjourney's UX is defined above all by being built atop a "borrowed UI" — Discord.

- **The simplicity of a single command.** Type `/imagine` and a prompt, and generation begins. There's no dedicated app onboarding at all, and for anyone already on Discord, the barrier to entry was effectively zero.
- **Public channels became an accidental gallery.** Other people's generations and prompts stream continuously through the same channel, inadvertently creating a public textbook of prompt engineering. That lowered the learning curve significantly, but the lack of privacy was a long-standing weakness — the paid Stealth Mode option exists to compensate for it.
- **Going to the web resolved a UX compromise.** Discord's chat format doesn't suit the bulk-generate-and-cull workflow specific to image generation, and the self-built web rollout from late 2023 onward reads as a belated answer to that structural inconvenience.
- **The free trial was killed in March 2023.** Ended due to a surge in abuse, it's one of the company's few decisions that prioritized sustainability over UX generosity.

## Tech stack

::techstack

:::fact
Per the official Google Cloud press release (March 2023), Midjourney trained its fourth-generation model on Google Cloud TPUs (Tensor Processing Units), while rendering generated images (inference) on GPU VMs equipped with NVIDIA GPUs — a two-tier infrastructure. Distribution has centered on a Discord bot since founding, at a scale Holz himself has publicly confirmed. The company's own web interface reportedly moved from a late-2023 alpha to general availability in August 2024, per multiple outlets. The model has kept advancing: per official updates, the V8 alpha shipped on March 17, 2026 (roughly 5x faster generation, with an HD mode rendering natively at 2K), and V8.1 became the default model, replacing V7, on June 11, 2026. V8.2 followed in July (official update), and on December 11 V9 became the default for all users. According to The Decoder, V9 handles longer, more complex prompts and can render paragraphs of text and simple diagrams, adds a "Thinking" mode for demanding instructions, an editing model that keeps faces and characters consistent, and a 4K upscaler replacing the 2K one, and users can switch back to V8.2 at any time.
:::

:::guess
Training on TPUs while running inference on GPUs looks like a rational split given the different nature of each workload — TPU clusters' parallelism suits training, while the broadly compatible NVIDIA GPU ecosystem suits inference. That said, reporting suggests Holz himself has said the choice of TPU set research progress back temporarily, suggesting the infrastructure decision wasn't purely optimal in hindsight. Going without its own app and depending entirely on Discord for years was likely a deliberate choice to concentrate development resources on model quality.
:::

## Business model

Midjourney's revenue structure is one of the more unusual in the AI industry — it has stayed profitable with zero outside capital.

:::fact
Per reporting from The Information and others, Midjourney has never raised venture capital since founding and reportedly became profitable within roughly a year. Paid plans are flat monthly subscriptions tiered by GPU time available for generation (Fast/Relax modes and similar). Companies with more than $1 million in annual revenue are officially required to hold a corporate license. Meanwhile, per aggregated Wikipedia reporting, Disney and Universal sued Midjourney in June 2025, and Warner Bros. Discovery in September 2025, alleging copyright infringement. Per press reports, the cases were consolidated and remain ongoing.
:::

:::guess
The company's reported efficiency — high revenue from a small team — likely traces back to having no outside capital: without shareholder accountability or growth-at-all-costs pressure, investment can concentrate on model quality and infrastructure efficiency rather than feature sprawl. The GPU-time billing model ties cost (cloud compute) directly to revenue, giving it an unusually transparent cost-to-price relationship for a generative AI service. This combination of no investment and high profitability is likely the biggest reason Midjourney has been able to stay off the treadmill of price and feature competition.
:::

No app of its own, no investors, and still consistently profitable. Midjourney is one of the few counterexamples to the AI industry's assumed order of operations — raise enormous capital first, monetize later.
