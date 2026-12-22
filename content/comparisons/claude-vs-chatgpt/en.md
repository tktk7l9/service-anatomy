---
title: "1.2 Billion Users on One Side, the Higher Price on the Other — How Claude and ChatGPT Reached the Same Place by Different Roads"
description: "ChatGPT has 1.2 billion weekly users; Claude's maker publishes no consumer user count. Yet Anthropic has been valued higher since spring 2026, and the gap widened after its listing in November. A company born a nonprofit and one born a PBC converged on similar governance, and a mechanical comparison finds only one shared technology, a cloud, even though both also run on the same standard. We overlay the two dissections using the IPO prospectus and reported figures."
lead: "ChatGPT is used by 1.2 billion people a week. Claude has no official figure to set beside that. Yet on December 18, Anthropic's market value passed $2 trillion, well above OpenAI's latest reported valuation of $1.25 trillion. The side that loses on users wins on price. This piece overlays the two dissections and the IPO prospectus to find where that reversal comes from."
slugA: "claude"
slugB: "chatgpt"
publishedAt: "2026-07-23"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
sources:
  - label: "Anthropic official: Microsoft and NVIDIA partnership announcement (2025-11-18, $30 billion of Azure compute)"
    url: "https://www.anthropic.com/news/microsoft-nvidia-anthropic-announce-strategic-partnerships"
    accessedAt: "2026-09-28"
  - label: "Forbes: OpenAI reportedly weighing a new round at up to a $1.5 trillion valuation (2026-09-16)"
    url: "https://www.forbes.com/sites/siladityaray/2026/09/16/openai-is-reportedly-weighing-new-funding-round-at-15-trillion-valuation/"
    accessedAt: "2026-09-28"
  - label: "Anthropic official: Company (PBC mission and governance)"
    url: "https://www.anthropic.com/company"
    accessedAt: "2026-07-23"
  - label: "Anthropic official: Model Context Protocol announcement (2024-11-25, open standardization)"
    url: "https://www.anthropic.com/news/model-context-protocol"
    accessedAt: "2026-07-23"
  - label: "OpenAI Developers official: homepage (states Apps SDK is built on MCP)"
    url: "https://developers.openai.com"
    accessedAt: "2026-07-23"
  - label: "Wikipedia: Anthropic (PBC founding history, valuation trajectory, IPO reporting aggregated)"
    url: "https://en.wikipedia.org/wiki/Anthropic"
    accessedAt: "2026-09-28"
  - label: "Wikipedia: OpenAI (2025 restructuring, ownership structure, valuation trajectory aggregated)"
    url: "https://en.wikipedia.org/wiki/OpenAI"
    accessedAt: "2026-09-28"
  - label: "Wikipedia: ChatGPT (weekly active user trajectory aggregated)"
    url: "https://en.wikipedia.org/wiki/ChatGPT"
    accessedAt: "2026-09-28"
  - label: "OpenAI official: DevDay 2026 Recap (2026-09-29, 1.2B weekly users)"
    url: "https://openai.com/index/devday-2026-recap/"
    accessedAt: "2026-12-21"
  - label: "Investing.com (on Yahoo Finance): OpenAI closes $11 billion at a $1.25 trillion valuation, per Bloomberg (2026-11-06)"
    url: "https://finance.yahoo.com/technology/ai/articles/openai-closes-11-billion-funding-213757127.html"
    accessedAt: "2026-12-21"
  - label: "Anthropic official: Anthropic prices initial public offering (2026-11-18)"
    url: "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
    accessedAt: "2026-12-21"
  - label: "AP (via Korea JoongAng Daily): Anthropic prices its IPO at $83 per share, valuing it at $1.5 trillion (2026-11-19)"
    url: "https://www.koreajoongangdaily.com/business/anthropic-prices-its-ipo-at-83-per-share-valuing-the-ai-giant-at-15-trillion/12980374"
    accessedAt: "2026-12-21"
  - label: "Anthropic IPO prospectus (filed with the SEC, 424B4, 2026-11-19)"
    url: "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm"
    accessedAt: "2026-12-22"
  - label: "The AI Insider: summary of business performance in the filing (2026-11-26, secondary)"
    url: "https://theaiinsider.tech/2026/11/26/anthropics-s-1-dissected-part-3-business-performance-so-far/"
    accessedAt: "2026-12-22"
  - label: "AI Race Scoreboard: run-rate revenue in the prospectus (as of October 31, secondary)"
    url: "https://airacescoreboard.com/blog/anthropic-revenue-and-profit/"
    accessedAt: "2026-12-22"
  - label: "TechCrunch (on Yahoo Finance): OpenAI's annualized revenue flat at about $50 billion (2026-12-04)"
    url: "https://finance.yahoo.com/technology/ai/articles/openai-annualized-revenue-reportedly-hovers-001447482.html"
    accessedAt: "2026-12-22"
  - label: "Quartz: Anthropic market value closes above $2 trillion (2026-12-18)"
    url: "https://qz.com/anthropic-stock-2-trillion-market-cap-121826"
    accessedAt: "2026-12-22"
  - label: "Anthropic Privacy Center: How do I change my model improvement privacy settings?"
    url: "https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Claude (checked 2026-12-13)"
    url: "https://isittrainingonme.com/app/anthropic/"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: ChatGPT (checked 2026-12-20, quoting OpenAI help pages)"
    url: "https://isittrainingonme.com/app/openai/"
    accessedAt: "2026-12-22"
  - label: "MemX: Temporary Chat in Claude, ChatGPT and Gemini Explained"
    url: "https://memx.app/glossary/temporary-chat/"
    accessedAt: "2026-12-22"
---

[Claude](/en/articles/claude) and [ChatGPT](/en/articles/chatgpt) compete most directly of any two companies in this corpus, both in the same "conversational AI" market. But dissect them and their corporate origins and governance histories run in opposite directions, and a mechanical comparison of their techStacks finds a single overlap: Microsoft Azure, on the compute side. Read the prose side by side, though, and a closer relationship than expected emerges: one built a standard the other runs on top of.

## Opposite origins, the same governance shape

Anthropic was born in 2021 as a public benefit corporation (PBC) — a safety mission written into its charter from day one. OpenAI began in 2015 as a pure nonprofit lab, moved through an unusual "capped-profit" structure in 2019, and only on October 28, 2025 finally restructured into a two-tier arrangement: the nonprofit "OpenAI Foundation" (holding 26%) alongside the public benefit corporation "OpenAI Group PBC."

:::fact
Per Anthropic's official site, the company has been a Public Benefit Corporation since founding, with its charter purpose stated as "the responsible development and maintenance of advanced AI for the long-term benefit of humanity." Per aggregated Wikipedia reporting, OpenAI moved from its 2015 nonprofit founding through a 2019 capped-profit transition to completing, on October 28, 2025, a restructuring into "OpenAI Group PBC," with ownership split between the nonprofit OpenAI Foundation (26%), Microsoft (27%), and employees/investors (47%).
:::

:::pull
Anthropic was a PBC from day one. OpenAI spent ten years unwinding its nonprofit origins to arrive at something similar. Same destination, very different length of road.
:::

That two companies starting from opposite points landed, a decade apart, in roughly the same vessel — a minority nonprofit/quasi-nonprofit stake plus a PBC — suggests this kind of governance apparatus may be structurally necessary for running a conversational-AI business at the capital scale required.

:::guess
Anthropic likely could choose PBC from the start because its founders, having watched OpenAI's internal conflict between its nonprofit mission and its for-profit business up close, designed around that exact failure mode in advance. OpenAI, by contrast, spent years pulling against the tension between its founding nonprofit ideal and the extraordinary capital demands of frontier model development, only institutionalizing a compromise in the 2025 restructuring. That both companies converged on the same shape looks less like there being only one right answer and more like two different attempts at solving the same constraint — raising enormous capital while claiming a safety/public-benefit mission — landing near the same solution.
:::

## One overlap the mechanical comparison sees, and one it cannot

Cross-referencing techStacks mechanically finds exactly one shared technology token: Microsoft Azure. Anthropic's primary contract is AWS (Trainium and Inferentia), followed by Google Cloud TPU; OpenAI runs on Microsoft Azure and Oracle. The overlap comes from the Azure commitment Anthropic made in November 2025.

:::fact
Per Anthropic's official announcement (November 18, 2025), the company committed to purchase $30 billion of Azure compute capacity, and Microsoft and NVIDIA committed to invest up to $5 billion and up to $10 billion respectively.
:::

:::fact
Per the [Claude](/en/articles/claude) dissection, Anthropic open-sourced the Model Context Protocol (MCP) — an open standard for securely connecting AI to data sources — in November 2024, free of charge. Per the [ChatGPT](/en/articles/chatgpt) dissection, OpenAI's official developer site states that the Apps SDK, used to extend ChatGPT with apps, is built on that same MCP.
:::

The MCP convergence, by contrast, doesn't show up in this site's mechanical comparison (techOverlap). ChatGPT's own techStack entry records it as a single line, "Apps SDK（Model Context Protocol準拠）," with MCP treated as a parenthetical annotation — so only the token "Apps SDK" gets extracted, and it never becomes the shared token "Model Context Protocol." The same granularity limit, where a parenthetical note never reaches the comparison, also shows up in the [TikTok vs CapCut](/en/compare/tiktok-vs-capcut) dissection, where the parent company ByteDance never appears as a shared token.

:::guess
Building your own app-extension mechanism on a rival's open standard suggests a pragmatic judgment on OpenAI's side: in the fight over agent-interoperability standards, riding one that already has adoption beats locking developers into a proprietary one. For Anthropic, the fact that its biggest rival adopted a standard it authored doesn't generate revenue, but it plausibly functions as proof of technical leadership. The mechanical comparison can catch the cloud overlap but not the standard. That both companies are nonetheless aligned on these two points shows that surface-level rivalry and infrastructure-layer cooperation can coexist.
:::

Correction (September 28, 2026). The first version (July 23, 2026) said that the compute sourcing "doesn't overlap at all" and that the mechanical comparison found zero overlap. That was wrong: the techStack in the [Claude](/en/articles/claude) dissection did not record the Microsoft Azure contract. We added the record and revised the text.

## 1.2 billion users on one side, the higher price on the other

As a conversational AI, ChatGPT's reach is far larger. Yet Anthropic has been valued higher since spring 2026.

:::fact
Users first. OpenAI's DevDay 2026 recap (September 29, 2026) puts ChatGPT at 1.2 billion weekly users. Anthropic has published no official count of consumer Claude users. Valuations have moved as follows.

| When | Anthropic | OpenAI |
| --- | --- | --- |
| Spring 2026 | $965 billion (May round) | $852 billion (April round) |
| November 2026 | About $1.5 trillion (at the $83 IPO price set on the 18th) | $1.25 trillion (reported, round still open) |
| December 2026 | Above $2 trillion (market value at the close on the 18th) | No newer figure found |

The spring figures are from Wikipedia's summaries; for November, Anthropic's is from the AP and OpenAI's from Bloomberg as relayed by Investing.com; December is from Quartz. The market value of a listed company and a valuation set in a private round are not the same yardstick.
:::

:::fact
Figures have also appeared suggesting that the two have traded places on revenue. According to Anthropic's IPO prospectus, revenue for January to September 2026 was $33,242 million, and the annualized run rate on October 31 was about $81 billion (the prospectus as quoted by AI Race Scoreboard). OpenAI's annualized revenue was reported at about $50 billion at the end of November, roughly flat from two months earlier (TechCrunch, citing the Wall Street Journal). Anthropic's figures come from a document filed with regulators and OpenAI's from reporting based on people familiar with the matter, and the two may not annualize revenue in the same way.
:::

:::pull
ChatGPT is used by 1.2 billion people a week. Yet investors put the higher price on Anthropic. Scale and valuation don't necessarily point the same direction.
:::

:::guess
In spring, the valuation gap was narrow enough to be explained by the timing of funding rounds alone. The figures since then favor another explanation. According to a summary of the prospectus, 79% of Anthropic's revenue is usage-based, and more than 11,900 customers pay $100,000 or more. It is a business in which paying and using are tied together. Most of ChatGPT's 1.2 billion people use it for free, and OpenAI started ads in 2026 to earn from them. Investors appear to be pricing payment per person or per company, and its growth, more than the number of users.

The same figures can be read the other way, though. Anthropic has committed to about $900.9 billion in payments, which would weigh heavily if usage slowed. OpenAI has the habits of 1.2 billion people, and its ads and agents have only just begun. Today's prices do not settle which path lasts longer.
:::

## What you type is split along the same line

Is it a person using the product, or a company with a contract? At both companies, that line decides whether what you type is used to train AI.

:::fact
From Anthropic's help center and two sites that quote the vendors' own documents, Is It Training on Me? (checked in December 2026) and MemX's glossary:

| Item | Claude | ChatGPT |
| --- | --- | --- |
| Personal plans (Free, Pro, Max / Plus and others) | Used unless you switch it off | Used unless you switch it off |
| Name of the setting | Help Improve our AI models | Improve the model for everyone |
| Chats not used whatever the setting | Incognito chats | Temporary chats |
| Exceptions | Conversations flagged for safety review, and what you send with the rating buttons | What you send with the rating buttons |
| Business products | Not used for training, by contract | Not used for training by default |
:::

Two companies with opposite origins landed on the same governance shape; a mechanical comparison sees only one shared cloud even though both also stand on the same open standard; and the side with far fewer users came out ahead on valuation. Overlaying the [Claude](/en/articles/claude) and [ChatGPT](/en/articles/chatgpt) dissections reveals two companies competing head-on in the same market for conversational AI while, in places neither seems eager to advertise, sharing the same foundation underneath.
