---
title: "Opposite Answers to the Same Question — Where X and Bluesky Split on 'Who Owns a Platform'"
description: "X, the successor to Twitter, and Bluesky, the decentralized social network. Both claim 'transparency,' yet arrived at entirely different answers — down to zero shared technology. We compare what each one publishes, who owns it, how many people use it, and how it earns."
lead: "X publishes its own algorithm on GitHub. Bluesky publishes the platform itself as a spec you can switch out of. Both companies claim the same word — transparency — yet arrived at entirely different answers, in both technology and ownership. Following DeepL vs. Nani Translation, this is the second comparison where shared technology comes up zero."
slugA: "x"
slugB: "bluesky"
publishedAt: "2026-07-20"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
sources:
  - label: "Elon Musk (official X post): announcing xAI's acquisition of X (2025-03-28)"
    url: "https://x.com/elonmusk/status/1905731750275510312?lang=en"
    accessedAt: "2026-07-20"
  - label: "Bluesky official blog: disclosing the $100M Series B (2026-03 — notes the PBC structure and CEO transition)"
    url: "https://bsky.social/about/blog/03-19-2026-series-b"
    accessedAt: "2026-09-28"
  - label: "Bluesky official docs: Federation Architecture (PDS / Relay / AppView) (Internet Archive)"
    url: "https://web.archive.org/web/20260806102822/https://docs.bsky.app/docs/advanced-guides/federation-architecture"
    accessedAt: "2026-10-03"
  - label: "AT Protocol official: Protocol Overview (DIDs and signed repositories — migrating without the server's involvement)"
    url: "https://atproto.com/guides/overview"
    accessedAt: "2026-10-03"
  - label: "Official GitHub: xai-org/x-algorithm (the current public code for the For You feed, since 2026-01)"
    url: "https://github.com/xai-org/x-algorithm"
    accessedAt: "2026-09-28"
  - label: "SpaceX Investor Relations: Form 10-Q (Space Exploration Technologies Corp., Q2 2026 — the xAI acquisition and the AI segment)"
    url: "https://s21.q4cdn.com/184289198/files/doc_financials/2026/q2/dc41a8f3-2234-40ec-95e3-3867336ae181.pdf"
    accessedAt: "2026-09-28"
  - label: "Stock Titan: SpaceX Q3 2026 earnings (summary of results reported 2026-10-20)"
    url: "https://www.stocktitan.net/articles/spacex-q3-2026-earnings-ai-revenue-passes-starlink"
    accessedAt: "2026-12-21"
  - label: "TechCrunch: active user estimates for X and Bluesky (Similarweb, 2026-08-11)"
    url: "https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/"
    accessedAt: "2026-12-22"
  - label: "Skyscraper: Bluesky registered users over time (third-party counter, December 2026)"
    url: "https://getskyscraper.com/blog/how-many-people-use-bluesky-2026-user-growth"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Bluesky plans payments (2026-10-15)"
    url: "https://techcrunch.com/2026/10/15/bluesky-wants-to-make-it-easier-to-buy-sell-and-fundraise-on-the-network/"
    accessedAt: "2026-12-22"
  - label: "AT Protocol official blog: the ATP working group at the IETF (2026-04-02)"
    url: "https://atproto.com/blog/kicking-off-the-atp-working-group"
    accessedAt: "2026-12-22"
  - label: "Public Ledger of Credentials Organization: formation announcement (2026-09-28)"
    url: "https://blog.plcred.org/3mwlphq42d227"
    accessedAt: "2026-12-22"
---

[X](/en/articles/x) and [Bluesky](/en/articles/bluesky) both grew out of the same complaint about social media — that operators hold the platform, and users are only tenants. But cross-referencing both articles' techStack mechanically turns up not a single shared technology. Starting from the same grievance, the two companies arrived at entirely different answers at the infrastructure level.

:::fact
X publishes two components on GitHub — the recommendation algorithm ("The Algorithm" from 2023, and "x-algorithm" since January 2026) and the Community Notes scoring code — and it also publishes Finagle (service-to-service RPC) as a library. The foundation underneath is a different matter: Manhattan (distributed database) is described in a blog post, and the production infrastructure is run in-house. Bluesky does the opposite: it open-sources the foundational protocol itself (AT Protocol) and the server implementation (PDS), designed so anyone can run their own PDS and join. Cross-referencing both tech stacks turned up zero overlapping technology tokens.
:::

:::pull
X talks about transparency through "showing you the algorithm." Bluesky talks about transparency through "letting you leave the operator." The same word has become the banner for two entirely different design philosophies.
:::

## What "publishing" actually means differs

X's openness is a window mounted on a centralized architecture. You can read the recommendation algorithm's code, but the production foundation it runs on, Manhattan included, sits inside the company's own operations. The repository published in 2023 stopped updating in September 2025, but publication has continued since January 2026 in "x-algorithm," a repository under xAI's name, with updates confirmed in September 2026. The operator is still a single company: X sits under SpaceX, together with xAI (now called SpaceXSI).

Bluesky's openness is the architecture's own design principle. Because PDS (personal data server) accounts are verifiable via DIDs and signed repositories, if a user grows unhappy with the operator, Bluesky Social, PBC, they can take their data and follow graph to a different PDS. The official documentation's stated design — migrating without the old server's cooperation — is a different order of transparency from X's "transparency you can view." It's "transparency you can exit."

In 2026 the specification itself also began moving outside the company.

:::fact
Per the official AT Protocol blog (April 2, 2026), the standards body IETF created a working group for the protocol. The PLC directory, which manages account identifiers, is headed the same way: a registered Swiss association, the Public Ledger of Credentials Organization, announced its formation on September 28 and plans to take over the directory's assets and operations from Bluesky.
:::

:::guess
This split likely comes down to whether each company accepts the premise that "anyone should be able to run this." X's openness is designed as part of the current operator's (SpaceX's) accountability, without building in any notion that the operator itself could be replaced. Bluesky, conversely, puts operator replaceability at the center of the spec — even as its own documentation projects a future where Relays converge on a few large providers, it never surrenders PDS-level autonomy. The same word, transparency, points to "the right to view" at X and "the right to leave" at Bluesky.
:::

Correction (September 28, 2026). The first version said of X's recommendation algorithm that "the code itself hasn't been updated since September 2025" and that "the publication is a symbolic gesture." That was wrong. The repository that stopped updating is the one published in 2023; since January 19, 2026, publication has continued in a separate repository, "x-algorithm." We also revised the description of the operator to reflect SpaceX's acquisition of xAI in February 2026. Addendum (October 2, 2026): the passages that called Finagle closed, proprietary infrastructure were also corrected, since it is a library published in an official repository.

## Ownership structure is the other fork in the road

X was taken private in 2022, merged with xAI in March 2025, and in February 2026 was acquired by SpaceX together with xAI. SpaceX listed on Nasdaq in June 2026, so X now sits under a public company. SpaceX's Form 10-Q reports X inside the AI segment: advertising revenue was $367 million in Q2 2026. For the third quarter (July–September), reported on October 20, 2026, advertising revenue in the Super Intelligence segment was $538 million, about 47% more than the previous quarter (per a results summary by Stock Titan). In neither quarter are X's standalone results presented separately. Its ownership structure is decided through capital transactions — acquisitions, mergers — within the traditional corporate framework.

Bluesky is operated by a public benefit corporation (PBC) that states a policy of avoiding dependence on surveillance advertising. Even so, Bluesky is also a venture-backed company that has raised over $100 million; it doesn't run on unpaid idealism alone. No revenue has been disclosed, but at TechCrunch Disrupt on October 15, 2026, CEO Toni Schneider and colleagues said payments would arrive "in the coming months," as a first step toward earning without ads. No fees or launch date were given.

:::guess
The difference in capital structure likely shows up as a difference in priorities — who each company is really building for. As X's owner changed from a private holding to xAI and then SpaceX, its ownership structure appears to have moved in step with Musk's management decisions. Bluesky, by choosing the PBC structure, takes a stance — at least on paper — of prioritizing user interest over advertisers and investors. But Bluesky's monetization is still at the planning stage, and whether that principle survives if the funding runs out is an open question. Just as X's "transparency you can view" coexists with standalone results that are hard to see from outside, Bluesky's commitment to "transparency you can exit" carries its own most opaque area: how it will ever make money.
:::

## By usage estimates, the gap is about fortyfold

Which design is better and which one people use are separate questions.

:::fact
Similarweb estimates reported by TechCrunch (August 11, 2026) put daily mobile app users in July 2026 at 123.7 million for X (down 7% year over year) and about 3 million for Bluesky (down 25.6%). Bluesky's monthly users fell from an average of about 22.1 million in Q4 2024 to 10.7 million in Q2 2026. Cumulative registrations keep rising and passed 48 million in December 2026, per a third-party counter. The estimates cover mobile apps only, not web versions or third-party clients. Bluesky does not publish daily or monthly active users.
:::

:::guess
Both are shrinking, but it likely means different things. At X, fewer users hit advertising revenue directly. At Bluesky, which has no disclosed revenue yet, it shrinks the base for the payments it is about to launch. At the same time, apps by other developers are growing on the AT Protocol, so the Bluesky app's usage alone does not measure how far the specification has spread. TechCrunch also reports that Schneider puts more weight on the protocol than on the app itself.
:::

X and Bluesky started from the same grievance about social media and split over whether to translate transparency into "the right to view" or "the right to leave." That their tech stacks share zero technology shows this divergence is etched not just into philosophy, but into the infrastructure choices themselves. The real takeaway from this head-to-head isn't which answer is correct — it's that the same question could produce implementations this different.

Correction (September 28, 2026). The first version said "X is a private company (now part of xAI Holdings Corp) that discloses no financial statements." That did not match the facts even at publication. SpaceX acquired xAI on February 2, 2026 and went public in June 2026. X's advertising revenue is disclosed in SpaceX's filings as part of the AI segment. The result of the mechanical techStack cross-reference (zero shared technology) is unchanged.
