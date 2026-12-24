---
service: "Midjourney"
title: "Profitable on a Borrowed Discord Server, Now Building a Full-Body Scanner With No Investors — The Freedom Midjourney Bought With Its Profits"
description: "Midjourney started AI image generation on nothing but a Discord server. It became profitable without outside money, and its own website is now the main entrance. A dissection, from official information and press reports, of pricing by GPU time, training on Google Cloud TPUs, where the lawsuits by Disney and Warner Bros. stand, and the medical scanner announced in June 2026."
lead: "Most startups build their own app. Midjourney did not: it turned a single Discord server into the product itself and became profitable with zero outside capital. A company without investors decides alone what to build next. In June 2026, the answer turned out to be an ultrasound scanner that lowers people into a pool and images the whole body. This dissects an image-generation company heading into medicine with lawsuits from film studios still open."
category: ai-tool
tags: [image-generation, ai, discord, bootstrapped, indie-dev]
publishedAt: "2026-07-20"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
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
    name: "Midjourney Web"
    confidence: likely
    evidence: "Multiple outlets report an alpha web release in December 2023 (limited to users with 10,000+ generated images), opening broadly in August 2024. Official documentation was inaccessible to our own fetch (bot-blocked), so this stays at likely"
  - layer: "CDN / edge"
    name: "Cloudflare"
    confidence: likely
    evidence: "Our HTTP header observation (server: cloudflare, 2026-07-20; a bot-mitigation challenge page was triggered); no official documentation found"
  - layer: "Image generation model"
    name: "Midjourney V9"
    confidence: confirmed
    evidence: "Published as an official update (Version 9); it became the default on December 9, 2026 (i-SCOOP). Its content was confirmed through The Decoder's report, which says V9 became the default for all users with V8.2 still selectable. V8.1 had become the default, replacing V7, on June 11, 2026 (official update)"
    evidenceUrl: "https://www.midjourney.com/updates/version-9"
sources:
  - label: "Midjourney official update: Version 9 (December 2026)"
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
  - label: "The Next Web: Midjourney says its new full-body scanner beats an MRI. It has never built hardware before. (2026-06-18)"
    url: "https://thenextweb.com/news/midjourney-scanner-midjourney-medical-ultrasound"
    accessedAt: "2026-12-22"
  - label: "i-SCOOP: Midjourney V9 (default since December 9; web and Discord differences)"
    url: "https://www.i-scoop.eu/midjourney-v9/"
    accessedAt: "2026-12-22"
  - label: "Lumeta: Midjourney V9: Long Text, Thinking Mode, 4K, Same Plans (prices and GPU time, checked 2026-12-12)"
    url: "https://lumeta.ai/news/midjourney-v9-text-thinking-4k-upscale"
    accessedAt: "2026-12-22"
  - label: "Datapacts: Disney, Universal and Warner Bros. v. Midjourney (docket summary as of 2026-11-16)"
    url: "https://datapacts.com/cases/disney-midjourney/"
    accessedAt: "2026-12-22"
  - label: "Midjourney: AB2013 Documentation (sources of training data, updated 2026-01-20)"
    url: "https://docs.midjourney.com/hc/en-us/articles/42829949256205-AB2013-Documentation"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Midjourney (checked 2026-12-13)"
    url: "https://isittrainingonme.com/app/midjourney/"
    accessedAt: "2026-12-22"
  - label: "PetaPixel: Midjourney arrives in the AI video space with V1 (2025-06-20)"
    url: "https://petapixel.com/2025/06/20/midjourney-arrives-in-the-ai-video-space-with-v1-model/"
    accessedAt: "2026-12-23"
  - label: "Midjourney docs: canceling your subscription"
    url: "https://docs.midjourney.com/hc/en-us/articles/25384024738573"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Prompts and other content you provide"
      use: always
  note: "There is no setting to decline. People in the EEA, the UK and Switzerland can object to the processing of their personal data. Stealth mode does not affect training."
  sourceUrls:
    - "https://docs.midjourney.com/hc/en-us/articles/42829949256205-AB2013-Documentation"
    - "https://isittrainingonme.com/app/midjourney/"
pricing:
  currency: USD
  free: false
  plans:
    - { name: "Basic", monthly: 10, yearly: 96 }
    - { name: "Standard", monthly: 30, yearly: 288 }
    - { name: "Pro", monthly: 60, yearly: 576 }
  note: "Above these is Mega at $120 a month. Yearly prices are the monthly ones less 20%."
  sourceUrls:
    - "https://lumeta.ai/news/midjourney-v9-text-thinking-4k-upscale"
cancellation:
  plan: "Paid plans"
  ends: period-end
  refund: unstated
  note: "Everything, including fast time you have left, works to the end of the billing cycle. Your images and history stay."
  sourceUrls:
    - "https://docs.midjourney.com/hc/en-us/articles/25384024738573"
---

Most startups build an app first. Midjourney skipped that step: it rented a single [Discord](/en/articles/discord) server, turned one command, `/imagine`, into its entire product, and reached profitability without ever taking outside capital. Today its own website is the main entrance, and in 2026 it even announced an ultrasound scanner for the whole body. This looks at what a company that started in a borrowed place did with the freedom its profits bought.

## What the service is

Midjourney is a text-to-image AI tool. Founded by David Holz in 2021, it was initially available only as a Discord bot.

:::fact
In a September 2022 Forbes interview, Holz stated, "Our Discord is over two million. It's the biggest active Discord server by far now." Its own web version entered alpha in December 2023 (limited to users with 10,000+ generated images) per multiple reports, then opened broadly in August 2024. V9, the default since December 2026, works both on the web and in Discord, but the live preview, which changes the picture as you type, exists only on the redesigned website (i-SCOOP). Holz frames the company as "an applied research lab that makes products."
:::

:::fact
Midjourney makes more than still images. According to PetaPixel (June 20, 2025), its first video model, V1, was released on June 18, 2025. It turns an image into a five-second clip that can be extended four seconds at a time, up to four times, for a maximum of 21 seconds. A video job costs about eight times as much as generating an image, and is available from the $10-a-month plan. The review placed it behind OpenAI, Google and Adobe in making video directly from text, while Holz called it a stepping stone toward simulating open worlds in real time.
:::

:::fact
On June 17, 2026, in San Francisco, Midjourney announced a division called Midjourney Medical and a full-body ultrasound scanner, its first hardware product. According to The Next Web (2026-06-18), a platform slowly lowers a person standing in a shallow pool while a ring of sensors images the whole body in about 60 seconds. It was built with ultrasound-chip technology licensed from Butterfly Network in November 2025. It does not have the FDA clearance needed for diagnosis, and for now it can only produce maps of body composition. The company plans to open a spa in San Francisco with nine or ten scanners around the end of 2027. Holz's claim that it surpasses MRI has not been verified by a third party.
:::

:::fact
The prompts you type also go into training Midjourney's models. An official document under a California law, AB 2013 (updated January 20, 2026), lists "data our users provide through use of the Midjourney service" among the sources of its training data, and says it has been collecting that data since 2022. According to Is It Training on Me? (checked December 13, 2026), there is no setting to decline. The privacy policy gives people in the European Economic Area, the UK and Switzerland a right to object to the processing of their personal data. Stealth mode changes who can see your images, not whether they are used for training.
:::

:::pull
The company that began without an app never had investors either. So when it decided that a full-body scanner comes after image generation, there was no one to stop it.
:::

::scorecard

## UX analysis

Midjourney's UX began on a "borrowed UI," Discord, and has moved step by step to a place of its own.

- **The simplicity of a single command.** Type `/imagine` and a prompt, and generation begins. There's no dedicated app onboarding at all, and for anyone already on Discord, the barrier to entry was effectively zero.
- **Public channels became an accidental gallery.** Other people's generations and prompts stream continuously through the same channel, inadvertently creating a public textbook of prompt engineering. That lowered the learning curve significantly, but the lack of privacy was a long-standing weakness — the paid Stealth Mode option exists to compensate for it.
- **Going to the web resolved a UX compromise.** Discord's chat format doesn't suit the bulk-generate-and-cull workflow specific to image generation, and the self-built web rollout from late 2023 onward reads as a belated answer to that structural inconvenience. Some features, like V9's live preview, now exist only on the web.
- **There is no free way in.** The free trial was ended in March 2023 because of a surge in abuse. There are four plans, from Basic at $10 a month to Mega at $120, and no free plan.

## Tech stack

::techstack

:::fact
Per the official Google Cloud press release (March 2023), Midjourney trained its fourth-generation model on Google Cloud TPUs (Tensor Processing Units), while rendering generated images (inference) on GPU VMs equipped with NVIDIA GPUs — a two-tier infrastructure. The model has kept advancing: per official updates, the V8 alpha shipped on March 17, 2026 (roughly 5x faster generation, with an HD mode rendering natively at 2K), and V8.1 became the default model, replacing V7, on June 11, 2026. V8.2 followed in July (official update), and on December 9 V9 became the default for all users. According to The Decoder, V9 handles longer, more complex prompts and can render paragraphs of text and simple diagrams, adds a "Thinking" mode for demanding instructions, an editing model that keeps faces and characters consistent, and a 4K upscaler replacing the 2K one, and users can switch back to V8.2 at any time.
:::

:::guess
Training on TPUs while running inference on GPUs looks like a rational split given the different nature of each workload — TPU clusters' parallelism suits training, while the broadly compatible NVIDIA GPU ecosystem suits inference. That said, reporting suggests Holz himself has said the choice of TPU set research progress back temporarily, suggesting the infrastructure decision wasn't purely optimal in hindsight. Going without its own app and depending on Discord for years was likely a deliberate choice to concentrate development resources on model quality.
:::

## Business model

Midjourney's revenue structure is one of the more unusual in the AI industry — it has reportedly stayed profitable with zero outside capital.

:::fact
Per reporting from The Information and others, Midjourney has never raised venture capital since founding and reportedly became profitable within roughly a year. Paid plans are flat monthly subscriptions tiered by GPU time available for generation. According to Lumeta (checked 2026-12-12), Basic is $10 a month (about 3.3 hours of fast GPU time), Standard $30 (15 hours), Pro $60 (30 hours) and Mega $120 (60 hours), with 20% off for paying yearly. Standard and above can use Relax mode, which is slower but has no limit on the number of images. Companies with more than $1 million in annual revenue are required to be on a higher plan. Revenue and headcount are not disclosed.
:::

:::fact
The lawsuits over training data are in the evidence-gathering stage. Disney and Universal sued on June 11, 2025, and Warner Bros. Discovery on September 4, in federal court in the Central District of California, alleging copyright infringement, and the two cases were consolidated in November. Midjourney is defending itself on fair use and other grounds. According to Datapacts, which tracks the docket, as of November 16, 2026 there was no ruling on infringement or fair use and no trial date. The parties are disputing disclosure of the source code used to train V8, and the last day to file motions is April 26, 2027.
:::

:::guess
The company's reported efficiency — high revenue from a small team — likely traces back to having no outside capital: without shareholders to answer to or growth-at-all-costs pressure, investment could concentrate on model quality and infrastructure efficiency rather than feature sprawl. The GPU-time billing model ties cost (cloud compute) directly to revenue, and together with the absence of a free plan it avoids the generative-AI trap in which more use means bigger losses.

The move into medical devices presumably comes from the same structure. With investors on board, it would be hard to get approval for spending on unproven hardware just as competition in image generation is intensifying. It is a bet only a company running on its own profits could choose. For the same reason, though, there is little in place to apply the brakes from outside. If the image-generation lawsuits went against it, the funds behind that freedom would be shaken.
:::

It started without an app of its own, took no investors, and bought freedom with profits. Midjourney turned around the AI industry's assumed order of operations — raise enormous capital first, monetize later. That it spent that freedom on a full-body scanner shows, more clearly than anything, that the company sees itself not as an image-generation company but as a research lab.
