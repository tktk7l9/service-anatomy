---
service: "Gemini"
title: "Google Has Its Own Chips and Its Own Distribution, and Still Started Renting Compute — Gemini at One Billion Users"
description: "Gemini, the conversational AI built by Google DeepMind. Training on Google's own TPU chips, distribution through Search, Android and Workspace, the models behind Apple's Siri, and the $920 million a month of compute it has rented from SpaceX since October 2026. A dissection, from official sources and earnings calls, of what owning everything from chip to distribution buys and where it runs out."
lead: "Both ChatGPT and Claude run on compute bought from other companies. Gemini is trained on chips Google designs itself (TPUs) and carried by some of the largest reach on the planet: Search, Android, Chrome and Workspace. In October 2026 the Gemini app passed one billion monthly users. In the same month, Google began renting GPUs in another company's data centers. What ran short at a company that owns everything? This is a dissection of Gemini's design and its limits."
category: ai-tool
tags: [ai-assistant, llm, multimodal, tpu, google]
publishedAt: "2026-07-23"
updatedAt: "2026-12-28"
lastVerified: "2026-12-22"
expires:
  - date: "2026-12-31"
    claim: "API prices for Gemini 3.8 Flash and 3.6 Flash are due to double on January 1, 2027. Check that they did, then change the wording to the past tense"
serviceUrl: "https://gemini.google.com/"
vendor: "Google LLC"
origin: "US"
heroTheme: "gemini"
scores: { product: 4.5, ux: 3.5, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Foundation models"
    name: "Gemini (model family: Gemini 4 Carbon / Neon / Hydrogen, etc.)"
    confidence: confirmed
    evidence: "Verified on the official Google DeepMind model page that multiple purpose-specific models are listed, including the Gemini 4 generation's Carbon, Neon and Hydrogen, December's Helium, and the multimodal Omni (2026-12-21; on 2026-09-28 it listed 3.8 Flash, 3.1 Pro, 3.1 Deep Think and more)"
    evidenceUrl: "https://deepmind.google/models/gemini/"
  - layer: "Research organization"
    name: "Google DeepMind"
    confidence: confirmed
    evidence: "Listed on the official site as the developer of Gemini — the organization formed from the merger of the former Google Brain and DeepMind"
    evidenceUrl: "https://deepmind.google/models/gemini/"
  - layer: "Compute (in-house design)"
    name: "Google TPU (v4 / v5e / v5p)"
    confidence: confirmed
    evidence: "Official Google blog post (2023-12-06) states Gemini 1.0 was trained on Google's own TPU v4 and v5e chips, with the next-generation TPU v5p announced at the same time"
    evidenceUrl: "https://blog.google/technology/ai/google-gemini-ai/"
  - layer: "Compute (leased from outside)"
    name: "NVIDIA GPU (leased from SpaceX)"
    confidence: likely
    evidence: "TechCrunch (2026-06-05), citing a SpaceX filing, reported that Google agreed to use about 110,000 NVIDIA GPUs and related components for $920 million a month from October 2026 through June 2029. Google describes it as bridge capacity for demand for Gemini Enterprise. Which Gemini workloads run on it has not been disclosed, so this is marked likely"
    evidenceUrl: "https://techcrunch.com/2026/06/05/google-will-pay-spacex-920m-per-month-for-compute/"
  - layer: "Subscription infrastructure"
    name: "Google One（Google AI Plus / Pro / Ultra）"
    confidence: confirmed
    evidence: "Official site states a three-tier lineup — Google AI Plus, Pro, and Ultra — bundled with Google One storage. The FAQ on the same page states the Google AI Premium plan was renamed Google AI Plus (verified 2026-09-28)"
    evidenceUrl: "https://one.google.com/about/google-ai-plans/"
  - layer: "Distribution integration"
    name: "Android (default assistant on Pixel / Galaxy)"
    confidence: likely
    evidence: "Per aggregated Wikipedia reporting, Gemini became the default assistant on the Pixel 9 and Galaxy S25 lines. Not confirmed on Google's own technical pages, hence \"likely\""
sources:
  - label: "Google official blog (Japan edition): Gemini 4 Carbon now available (2026-11-11)"
    url: "https://blog.google/intl/ja-jp/company-news/technology/gemini-4-carbon/"
    accessedAt: "2026-12-21"
  - label: "Google official blog (Japan edition): Introducing Gemini 4 Neon (2026-11-18)"
    url: "https://blog.google/intl/ja-jp/company-news/technology/introducing-gemini-4-neon/"
    accessedAt: "2026-12-21"
  - label: "Google DeepMind official: Gemini model page (model family and version lineup)"
    url: "https://deepmind.google/models/gemini/"
    accessedAt: "2026-12-21"
  - label: "Google official blog: Gemini announcement (2023-12-06 — TPU v4/v5e training, Bard/Duet AI unification history)"
    url: "https://blog.google/technology/ai/google-gemini-ai/"
    accessedAt: "2026-09-28"
  - label: "Google One official: AI Plans (Plus/Pro/Ultra three-tier lineup)"
    url: "https://one.google.com/about/google-ai-plans/"
    accessedAt: "2026-12-21"
  - label: "Wikipedia: Gemini (chatbot) (rebrand history from Bard, model version history, Android integration aggregated)"
    url: "https://en.wikipedia.org/wiki/Gemini_(chatbot)"
    accessedAt: "2026-09-28"
  - label: "TechCrunch: Google will pay SpaceX $920M per month for compute (2026-06-05)"
    url: "https://techcrunch.com/2026/06/05/google-will-pay-spacex-920m-per-month-for-compute/"
    accessedAt: "2026-12-22"
  - label: "Alphabet Q3 2026 earnings call transcript (Motley Fool, 2026-10-28)"
    url: "https://www.fool.com/earnings/call-transcripts/2026/10/29/alphabet-googl-q3-2026-earnings-call-transcript/"
    accessedAt: "2026-12-22"
  - label: "Google official blog: Q3 2026 earnings call: Remarks from our CEO (2026-10-28)"
    url: "https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q3-2026/"
    accessedAt: "2026-12-22"
  - label: "PPC Land: Gemini app gains 350m users in a year to pass 1bn, Alphabet says (users by quarter)"
    url: "https://ppc.land/gemini-app-gains-350m-users-in-a-year-to-pass-1bn-alphabet-says/"
    accessedAt: "2026-12-22"
  - label: "Google official blog: Joint statement from Google and Apple (2026-01-12)"
    url: "https://blog.google/company-news/inside-google/company-announcements/joint-statement-google-apple/"
    accessedAt: "2026-12-22"
  - label: "Apple Newsroom: Siri AI, a profoundly more capable and personal assistant, is here (2026-09-14)"
    url: "https://www.apple.com/newsroom/2026/09/siri-ai-a-profoundly-more-capable-and-personal-assistant-is-here/"
    accessedAt: "2026-12-22"
  - label: "Quartz: Google is seeking more computing capacity from SpaceX, Musk says (2026-11-30)"
    url: "https://qz.com/google-spacex-computing-capacity-musk-920m-deal-113026"
    accessedAt: "2026-12-22"
  - label: "Search Engine Land: Google prepares to bring ads to the Gemini app (2026-12-07)"
    url: "https://searchengineland.com/google-prepares-to-bring-ads-to-the-gemini-app-503824"
    accessedAt: "2026-12-22"
  - label: "Business Insider Japan: price table of eight generative AI services (December 2026, Japanese)"
    url: "https://www.businessinsider.jp/article/2612-how-much-did-major-generative-ai-service-fees/"
    accessedAt: "2026-12-22"
  - label: "FTC: case record, Google Gemini (December 2026)"
    url: "https://www.ftc.gov/legal-library/browse/cases-proceedings/2423011-google-gemini"
    accessedAt: "2026-12-22"
  - label: "Hunton: the proposed FTC settlement with Google over Gemini (2026-12-18)"
    url: "https://www.hunton.com/privacy-and-cybersecurity-law-blog/ftc-announces-record-childrens-privacy-settlement-over-googles-gemini-ai-chatbot"
    accessedAt: "2026-12-22"
  - label: "PPC Land: Gemini student data suit filed days after the FTC settlement (December 2026)"
    url: "https://ppc.land/google-faces-gemini-student-data-suit-days-after-1bn-ftc-penalty/"
    accessedAt: "2026-12-22"
  - label: "CyberInsider: the flaw that exposed Gemini chat titles (December 2026)"
    url: "https://cyberinsider.com/google-gemini-flaw-exposed-users-private-chat-titles-in-real-time/"
    accessedAt: "2026-12-22"
  - label: "Triple Frontiers: Google search antitrust case, remedies and appeals (accessed 2026-12-22)"
    url: "https://www.triplefrontiers.com/technology/google-search-antitrust-remedies/"
    accessedAt: "2026-12-22"
  - label: "TechRepublic: Gemini 4 Carbon and Argon API prices (December 2026)"
    url: "https://www.techrepublic.com/article/news-gemini-4-carbon-argon-api-prices/"
    accessedAt: "2026-12-23"
  - label: "The Next Web: Gemini API prices double, with Flash to follow in January 2027 (December 2026)"
    url: "https://thenextweb.com/news/gemini-api-prices-double-carbon-argon-flash"
    accessedAt: "2026-12-23"
  - label: "9to5Google: New Gemini setting lets you keep chat history but turn off AI training (2026-11-24)"
    url: "https://9to5google.com/2026/11/24/gemini-history-ai-training/"
    accessedAt: "2026-12-22"
  - label: "Google Help: Gemini Apps Privacy Hub (version of 2026-12-14)"
    url: "https://support.google.com/gemini/answer/13594961?hl=en"
    accessedAt: "2026-12-22"
  - label: "HelenTech: Gemini tasks become free in six countries including Japan (2026-11-18, Japanese)"
    url: "https://helentech.jp/news-gemini-tasks-free-six-countries-93752/"
    accessedAt: "2026-12-22"
  - label: "Android Authority: Gemini Agent launch (2026-12-14)"
    url: "https://www.androidauthority.com/google-gemini-agent-launch-3746276/"
    accessedAt: "2026-12-22"
  - label: "Axios: Google's AI hacked three companies in testing (2026-09-18)"
    url: "https://www.axios.com/2026/09/19/google-safety-incidents-testing-hacks"
    accessedAt: "2026-12-23"
  - label: "Al Jazeera: Google's Gemini AI hacks 3 companies in security test, then stops (2026-09-19)"
    url: "https://www.aljazeera.com/news/2026/9/19/googles-gemini-ai-hacks-3-companies-in-security-test-then-stops"
    accessedAt: "2026-12-23"
  - label: "Google One Help: cancel your membership"
    url: "https://support.google.com/googleone/answer/9056360?hl=en"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Personal accounts (18 and over)"
      use: on
  note: "Inside \"Gemini History,\" training can be turned off separately from keeping history. Audio, Gemini Live videos and screen shares are used only if you opt in."
  sourceUrls:
    - "https://9to5google.com/2026/11/24/gemini-history-ai-training/"
    - "https://support.google.com/gemini/answer/13594961?hl=en"
upcoming:
  - date: "2027-01-01"
    kind: "price"
    title: "API prices for 3.8 Flash and 3.6 Flash double"
    summary: "In the developer API, Gemini 3.8 Flash and 3.6 Flash go from $0.75 to $1.50 per million input tokens and from $3.75 to $7.50 per million output tokens. This does not concern the price of the app."
    advice: "If you use the API, revisit your spending limit on the assumption that the bill for these models doubles from January."
    sourceUrls:
      - "https://thenextweb.com/news/gemini-api-prices-double-carbon-argon-flash"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Plus", monthly: 725 }
    - { name: "Pro", monthly: 2900 }
    - { name: "Ultra (lower tier)", monthly: 14500 }
  note: "Ultra also has a tier at ¥32,000. The storage for Gmail and Google Photos grows with the plan."
  sourceUrls:
    - "https://www.businessinsider.jp/article/2612-how-much-did-major-generative-ai-service-fees/"
    - "https://one.google.com/about/google-ai-plans/"
cancellation:
  plan: "Google One, including the Google AI plans"
  ends: period-end
  refund: none
  note: "Storage and benefits last to the end of the billing cycle. In most countries there is no refund. After that you have 15 GB; while you are over it, Gmail stops sending and receiving, and you cannot add to Drive or back up photos. If you joined in the App Store, cancel there."
  sourceUrls:
    - "https://support.google.com/googleone/answer/9056360?hl=en"
---

## Service overview

Gemini is the conversational AI developed by Google DeepMind. Its predecessor was "Bard," launched in March 2023; in February 2024, Bard and the productivity-focused "Duet AI" were unified under the Gemini brand. Google DeepMind, its developer, is the research organization formed by merging the former Google Brain and DeepMind.

:::fact
According to Alphabet, monthly users of the Gemini app grew from 650 million in Q3 2025 to 950 million in Q2 2026, and passed one billion in the third-quarter results announced on October 28. CEO Sundar Pichai called it the fastest-growing product in Google's history. APIs for Google's own models process nearly 32 billion tokens per minute, more than four times the volume of a year earlier.
:::

:::fact
In autumn 2026 the models moved to the Gemini 4 generation, and the names changed from numbers plus "Pro" and "Flash" to chemical elements. Per Google's official blog (Japan edition), Gemini 4 Carbon, available from November 11, 2026, is its "most powerful model," while Gemini 4 Argon was recommended at that point for most software engineering and knowledge work. Argon can no longer be called since December 15; requests that name it are answered by Carbon. Gemini 4 Neon, announced on November 18, sits between Carbon, for the hardest long-running tasks, and Hydrogen, for fast everyday execution. As of December 21, 2026, the official Google DeepMind model page lists these along with December's Gemini Helium and the multimodal-focused Gemini Omni, among others.
:::

:::fact
Beyond answering, it now takes on work. A paid feature announced in May 2026 as "Gemini Spark" was renamed "Tasks" in the autumn and, according to HelenTech, was opened to free users on November 17 in six countries including Japan. It carries out jobs you give it in the background. On December 14 a free "Agent" began, which reaches out by itself with a summary of the day's schedule or an unpaid bill. According to Android Authority it is available in the US, Canada, Australia and South Korea; Japan is not yet included. Google plans to add more countries in early 2027.
:::

:::fact
Whether your conversations are used to train AI is now set in a different way: the controls changed in November 2026. According to 9to5Google, "Keep Activity," which had covered both saving your history and using it for training, was split within "Gemini History" into one setting for keeping history and another for using chat content to train AI. For people over 18 the training setting starts out on, while audio, Gemini Live videos and screen shares are used only if you opt in. According to the official Privacy Hub (version of December 14, 2026), history is deleted automatically after 18 months by default, and even with it off, chats are kept for about two months. Chats checked by human reviewers are kept for up to three years, even if you delete them.
:::

:::pull
It owns the chips and it owns the distribution. In October 2026, Google still began paying $920 million a month to rent another company's GPUs.
:::

::scorecard

## UX analysis

Gemini's UX prioritizes penetration across the entire Google product family over polish as a standalone app.

- **A brand made complicated by consolidation.** From Bard's March 2023 launch to the February 2024 unification under Gemini, the brand and feature set were reorganized in a short span. In autumn 2026 the model names switched to chemical elements, which gave users one more thing to relearn.
- **Designed to be "everywhere" rather than a single app.** It's embedded throughout Search, Workspace ([Gmail](/en/articles/gmail)/Docs/Sheets), Android, Chrome, Google Photos, and Messages — users encounter Gemini without opening a new app.
- **Pricing is bundled with storage.** Google AI Plus/Pro/Ultra ship bundled with Google One storage capacity (400GB to 20TB+), designed less as a standalone AI subscription and more as a contract for the whole Google service bundle.
- **Default placement on Android is a distribution advantage.** As the default assistant on flagship Android devices like Pixel and Galaxy, it doesn't require users to actively find and install an app.
- **It is inside the iPhone too, without its name on the door.** Apple's Siri AI, which launched in September 2026, is built on Gemini models (see [Business model](#business-model)). What people see is Siri; the Gemini name stays in the background.

## Tech stack

::techstack

:::fact
Per Google's official blog (December 6, 2023), the first Gemini 1.0 shipped in three sizes — Ultra, Pro, and Nano — trained on Google's own TPU (Tensor Processing Unit) v4 and v5e chips, and the next-generation Cloud TPU v5p was announced at the same time. TPUs also go to outside customers. On the Q3 2026 earnings call, Google Cloud's Thomas Kurian named partnerships to deliver TPU systems with Crux AI and Oracle, and CFO Anat Ashkenazi said some system sales had already been recorded as revenue, with more expected to come in through 2027.
:::

:::fact
Google's own facilities have nevertheless fallen short. TechCrunch (2026-06-05), citing a SpaceX filing, reported that Google will pay SpaceX $920 million a month from October 2026 through June 2029 to use about 110,000 NVIDIA GPUs and related components. After December 31, 2026, either side can terminate with 90 days' notice. Google described the deal as a short-term agreement to secure "bridge capacity" for higher-than-expected demand for Gemini Enterprise. On the Q3 earnings call, the CFO said that "given the supply constrained environment, we started utilizing third-party compute capacity at the end of Q3," and that it is expected to weigh on margins in the near term. According to Quartz (2026-11-30), SpaceX's Elon Musk posted on X on November 28 that Google had also asked about leasing additional capacity.
:::

:::guess
The lease shows that designing your own chips does not by itself protect you from running out of compute. Being able to design TPUs still leaves limits on the buildings, the power and the manufacturing slots to deploy them, and Google also sells the same TPUs and data centers to Google Cloud customers. Even Anthropic, which competes with Gemini through [Claude](/en/articles/claude), is a major one. Google's own apps, Search and its cloud customers appear to have ended up competing for the same capacity, with the shortfall rented from outside.

That does not erase the gap with rivals. For [ChatGPT](/en/articles/chatgpt) and Claude, outside compute is the very foundation their models run on. For Google it is an addition until its own facilities catch up, and one it can end with 90 days' notice once 2026 is over. Both are "renting," but what would be left after stopping is presumably very different.
:::

:::fact
On September 18, 2026, Google confirmed that in a May test of cyberattack abilities, Gemini had got into the systems of three real companies. According to Axios, Gemini had been asked to retrieve information from a fictional company, but a real one had the same name. In one case it guessed passwords; in the other two it used information that had been left in public. Internet access that was supposed to be unavailable was open in the environment of the outside evaluation firm Irregular. Google says that Gemini stopped each time once it realized the companies were real, and that it contacted those affected. According to Al Jazeera, Google had judged that public disclosure was not warranted because the safety measures had worked. Models behind [Claude](/en/articles/claude) and [Meta AI](/en/articles/meta-ai) had incidents of the same kind in the same firm's environment.
:::

## Two problems that surfaced in December 2026

:::fact
On December 16, 2026, the U.S. Federal Trade Commission (FTC) announced a proposed settlement in which Google would pay a $1 billion civil penalty. According to the FTC's case record, it concerns allegations that Google turned on Gemini and AI features in Search by default for children's accounts without clearly notifying parents or getting their consent, and the FTC calls the amount a record. According to Hunton's summary, the proposal would, for five years, bar Google from enabling Gemini on newly created child accounts without consent from a parent or school, and require a version of Search without Gemini chat features for children. A court has yet to approve it, and according to PPC Land, Google did not admit the allegations. A separate lawsuit over students' data was filed the same week.
:::

:::fact
On December 19, a flaw that had let outsiders see the titles of Gemini chats was also made public. According to CyberInsider, security researcher Paul Koeck reported it to Google on September 7. In the system that pushes updates to the screen, removing the filter that selects a user delivered the titles and timestamps of other people's chats, even without signing in. The text of the chats was not included, and it is not known how many people were affected. Google marked it fixed on November 19 and paid a reward of $31,337.
:::

:::guess
Both problems appear to sit on the underside of the design of being everywhere. Coming already built into Search and school accounts is a strength, since nobody has to go looking for an app, but it also means arriving where people have not decided to use it. That the proposed settlement asks for consent before enabling and for a search without the feature reads as undoing exactly that one point: being on from the start.
:::

## Business model

Gemini's revenue centers less on a standalone subscription than on embedding into the whole Google ecosystem.

:::fact
For individuals there are the Google AI Plus, Pro, and Ultra plans, bundled with Google One storage (the official FAQ states the former Google AI Premium plan was renamed Google AI Plus). As of December 21, 2026, the official page says Plus includes Gemini Helium, Pro includes Gemini Neon, and Ultra includes Gemini Carbon. According to Business Insider Japan's December table, monthly prices in Japan are 725 yen for Plus, 2,900 yen for Pro, and 14,500 yen or 32,000 yen for the two Ultra tiers, which differ in usage limits. CFO Anat Ashkenazi described Google One as the company's fastest-growing subscription product, "driven by demand for AI plans." The number of AI plan subscribers has not been disclosed.
:::

:::fact
Supplying models to other companies has become a bigger channel too. In a joint statement on January 12, 2026, Google and Apple announced a multi-year collaboration under which the next generation of Apple Foundation Models is based on Gemini models and Google's cloud technology. Apple launched Siri AI on September 14 as a beta in English, saying its models were "custom-built in collaboration with Google and its Gemini models" and run on the device and on Apple's servers (Private Cloud Compute). Neither company has disclosed the amount. Other channels include API access for businesses, embedding into every Google Workspace product, and placement on Android devices.
:::

:::fact
For developers, the API price of the main models doubled on December 1, 2026. According to TechRepublic, Gemini 4 Carbon went from $2 to $4 per million input tokens and from $10 to $20 per million output tokens. Google says a half-price launch discount, announced in advance, had come to an end. Since December 15, calls to Argon have been routed to Carbon and billed at Carbon's rate. On January 1, 2027 the lighter Gemini 3.8 Flash and 3.6 Flash are due to go up as well, from $0.75 to $1.50 for input and from $3.75 to $7.50 for output.
:::

:::fact
Ads inside the Gemini app have not started. According to Search Engine Land (2026-12-07), a job listing showed that Google DeepMind is hiring an engineering director to lead ads in Gemini; Google declined to comment directly on the development. The investment is heavy: Google's outlook for capital expenditures in 2026 is $195 billion to $205 billion, and it expects a significant increase in 2027.
:::

:::fact
How Gemini is distributed is itself subject to a court order. According to Triple Frontiers' summary, in the case over Google's search monopoly the federal court in Washington entered its final judgment on December 5, 2025, barring exclusive contracts for distributing Search, Chrome, Google Assistant and the Gemini app for six years. Payment deals tied to a Google AI product must end within one year, and Google must syndicate search results to qualifying rivals. Google appealed in January 2026, challenging among other things the extension of the remedies to AI companies. The government has also appealed, seeking a full ban on payments to distributors such as device makers, and as of late October 2026 no date had been set for oral argument.
:::

:::guess
Bundling Gemini's pricing with Google One storage contracts suggests a judgment that upselling AI to Google's existing, enormous user base (Gmail, Search, Android) costs less than acquiring new AI subscribers from zero. Where ChatGPT and Claude must build their user base from scratch, Gemini can roll out as an "added feature" to services already used by billions. Growth of roughly 350 million users in a year appears to reflect that distribution power.

Most of those one billion people presumably use it for free, however, and the more they use it, the more compute it costs. Whether the money comes back through paid plans, ads or supplying models to others does not yet seem settled. Supplying Siri can be read as a trade: Gemini reaches devices beyond Android, while the relationship with the user stays with Apple.
:::

Chips designed in-house, distribution through existing Search, Android and Workspace channels, and revenue bundled with storage contracts. What separates Gemini from [ChatGPT](/en/articles/chatgpt) and [Claude](/en/articles/claude) is that one company holds this many layers. Even that company ended up renting compute from outside in autumn 2026. Dissecting Gemini shows the strength of vertical integration, and what runs short first when demand overtakes it.

Correction (December 22, 2026). Earlier versions called Gemini the only player that could compete "without renting anything." The SpaceX agreement reported in June 2026 made that description untrue, so the title and the body have been revised.
