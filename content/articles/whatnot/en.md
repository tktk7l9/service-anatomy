---
service: "Whatnot"
title: "Solving a Trust Problem Photos and Text Never Could — Why Whatnot Expanded Into Fresh Food"
description: "Whatnot, the livestream marketplace for trading cards, sneakers, and other collectibles. Founded in 2019, it passed $8 billion in gross merchandise value and roughly 60% market share of live commerce across North America and Europe in 2025, while its valuation jumped from $4.97 billion to $11.5 billion the same year, then reportedly reached $20 billion with a Series G in August 2026. In 2026 it also expanded into fresh food. A dissection, from public information, of how far a collectibles-first format can generalize."
lead: "The biggest weakness of secondhand e-commerce was that photos and text could never fully convey whether an item is genuine or in good condition. Whatnot, founded in 2019, solved this with a livestream format: sellers show items one at a time on a live broadcast, and viewers bid or buy instantly. It passed $8 billion in gross merchandise value in 2025, and by 2026 had expanded its categories from trading cards to fresh food. This dissects why a collectibles-focused app reached for groceries."
category: consumer-app
tags: [live-shopping, marketplace, collectibles, e-commerce, creator-economy]
publishedAt: "2026-07-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://www.whatnot.com/"
vendor: "Whatnot Inc."
origin: "US"
heroTheme: "whatnot"
scores: { product: 4.0, ux: 4.0, tech: 3.0, business: 3.5 }
techStack:
  - layer: "Streaming infrastructure"
    name: "Live-stream auctions (bids and instant buys)"
    confidence: likely
    evidence: "Per aggregated Wikipedia reporting, the core mechanism is sellers presenting items on a live stream while viewers bid or buy instantly. Whatnot's own site returned a 403 error during this research, hence \"likely\""
  - layer: "Cross-border operations"
    name: "Remote-first operations (hubs in the US, UK, Ireland, Poland, Germany)"
    confidence: likely
    evidence: "Per aggregated Wikipedia reporting, the company runs remote-first with hubs in the US, UK, Ireland, Poland, and Germany. Not confirmed via a primary source, hence \"likely\""
  - layer: "Commerce integration"
    name: "Shopify (inventory sync integration)"
    confidence: likely
    evidence: "Per aggregated Wikipedia reporting, a Shopify integration enabling inventory syncing was added in March 2026. Not confirmed via a primary source, hence \"likely\""
  - layer: "Category expansion infrastructure"
    name: "Fresh food category (added April 2026)"
    confidence: likely
    evidence: "Per aggregated Wikipedia reporting, shelf-stable food was added in summer 2025 and a fresh food category in April 2026. Not confirmed via a primary source, hence \"likely\""
sources:
  - label: "Wikipedia: Whatnot (founding history, funding trajectory, gross merchandise value, category expansion, market share aggregated)"
    url: "https://en.wikipedia.org/wiki/Whatnot"
    accessedAt: "2026-12-21"
  - label: "Press report, Fortune: Whatnot Series G ($545 million, $20 billion valuation, August 7, 2026)"
    url: "https://fortune.com/2026/08/07/ai-obsessed-silicon-valley-live-commerce-platform-whatnot-new-funding-round-20-billion/"
    accessedAt: "2026-09-28"
  - label: "Press report, Tubefilter: Whatnot Series G (lead investors, 2025 gross merchandise value)"
    url: "https://www.tubefilter.com/2026/08/07/whatnot-series-g-funding-round-545-million-live-shopping/"
    accessedAt: "2026-09-28"
  - label: "Whatnot official blog: Black Friday Weekend Live (2026-11-17; 0% commission and other offers)"
    url: "https://blog.teamwhatnot.com/unitedstates/blackfridayweekendlive"
    accessedAt: "2026-12-21"
  - label: "Baseball America: Arbitration claims over card breaks on Whatnot (2026-03-16, citing The Athletic)"
    url: "https://www.baseballamerica.com/stories/lawsuit-accuses-breaking-platform-whatnot-of-being-unregulated-online-casino-for-sports-cards-report/"
    accessedAt: "2026-12-22"
  - label: "Whatnot: seller fees"
    url: "https://www.whatnot.com/seller/fees"
    accessedAt: "2026-12-23"
---

## Service overview

Whatnot is the livestream marketplace founded in 2019 by Grant LaFontaine and Logan Head, headquartered in Marina Del Rey, California (incorporated in Delaware). It grew around trading cards, sports cards, Funko Pops, and other collectibles, with sellers presenting items live on stream as they sell.

:::fact
Per aggregated Wikipedia reporting, gross merchandise value moved through Whatnot's live sales reached $3 billion in 2024 and passed $8 billion in 2025. That year, new account creation exceeded 20 million and headcount reached roughly 800. As of June 2025 it reportedly ranked among the top 15 free iPhone apps in the US, and No. 1 in the shopping category. On funding, it raised a Series E in 2025 ($265 million, at a $4.97 billion valuation) and a Series F that October ($225 million, at an $11.5 billion valuation, co-led by DST Global and CapitalG). Per reporting by Fortune and Tubefilter, it raised a $545 million Series G on August 7, 2026, at a $20 billion valuation. The round was led by ICONIQ, Lightspeed, and Avra, and total funding since founding is put at about $1.5 billion.
:::

:::pull
Photos and text had a ceiling on how much trust they could convey. Whatnot replaced that with a livestream — showing the item in real time instead.
:::

::scorecard

## UX analysis

Whatnot's UX centers not on a static product page but on the shared-time experience of the livestream itself.

- **Show it live, sell it live.** Sellers present items one at a time during a broadcast while narrating condition and detail, and viewers can visually verify condition before bidding or buying. That's a fundamentally different way of building trust than a traditional marketplace relying on photos and a text description.
- **Bidding and one-click buying coexist.** The platform offers both the tension of an auction format and the convenience of an instant-buy option, letting the design flex with how strongly a viewer wants the item.
- **Streaming as community.** Per aggregated Wikipedia reporting, Whatnot holds roughly 60% of the live commerce market across North America and Europe — a structure where an engaged community forms around each niche's streams likely drives usage that goes beyond a single purchase.
- **Categories are expanding from collectibles into everyday goods and food.** With shelf-stable food added in summer 2025 and fresh food in April 2026, the platform is actively testing whether the "show it live, sell it live" format generalizes beyond collectibles.

## Tech stack

::techstack

:::fact
Per aggregated Wikipedia reporting, Whatnot's core mechanism is live-streamed auctions and instant purchases, run remote-first out of hubs in the US, UK, Ireland, Poland, and Germany. A Shopify integration added in March 2026 reportedly lets sellers sync inventory. Categories have expanded from a base of trading cards, sports cards, and Funko Pops through shelf-stable food in summer 2025 to fresh food in April 2026.
:::

:::guess
The Shopify integration looks aimed at connecting the livestream sales channel to inventory systems sellers already run, making Whatnot easier to bolt on as one channel for an existing e-commerce operation rather than a closed, standalone sales venue. Reusing the "show it live, sell it live" experience — refined in collectibles, a category where trust is especially hard to establish — for food, a category with its own distinct trust problem (freshness, quality), reads as confidence in the format itself. Expanding into fresh food, though, plausibly brings new operational challenges around logistics and freshness that the systems built for collectibles alone may not fully cover.
:::

## Business model

Whatnot's revenue is reported to rest on seller commissions and influencer/brand collaborations.

:::fact
According to the official fees page (rates as of September 2026), the commission starts at 8% of the item price and falls in six steps with sales over four weeks: 7.75% from $15,000, down to 6.5% from $500,000. Some large sellers get an individual rate, as low as 3%, by invitation. On top of that comes a payment processing fee of 2.9% of the whole order, including shipping and tax, plus $0.30 per order. Rates differ by country and product category.
:::

:::fact
Per aggregated Wikipedia reporting, Whatnot's revenue comes from seller fees and collaborations with influencers and brands. Gross merchandise value grew from $3 billion in 2024 to over $8 billion in 2025, while valuation more than doubled in the same window, from $4.97 billion (2025 Series E) to $11.5 billion (that October's Series F). Per press reports, the Series G in August 2026 took the valuation to $20 billion. It reportedly holds roughly 60% of the live commerce market across North America and Europe, establishing itself as the category leader. Per the same aggregated reporting, in September 2026 Whatnot revised its commission rates, lowering them for sellers who pass monthly sales thresholds starting at $15,000. For the Black Friday weekend of November 27–30, 2026, its official blog announced 0% commission on Black Friday, 0% for eligible small sellers on Saturday, and half-price commission on Sunday and Monday.
:::

:::guess
The valuation more than doubling from Series E to Series F within a few months, then nearly doubling again at Series G, likely reflects investor enthusiasm for the live commerce category itself, layered on top of the rapid GMV growth. A dominant roughly-60% share in collectibles plausibly provides a revenue base sturdy enough to absorb the experimentation cost of extending the same format into other categories, and the push into food looks like an attempt to reduce reliance on a single category while establishing live commerce as a format in its own right, rather than a collectibles company.
:::

:::fact
"Breaks," the livestreams in which participants split the contents of a box or pack of cards, are also the subject of a legal dispute. According to Baseball America (2026-03-16), citing The Athletic, about 30 users filed 15 arbitration claims in California, arguing that randomized breaks, in which a wheel or dice decide who gets which cards or teams, amount to a lottery prohibited by state law. They seek restitution, spending limits and warnings, among other things. Whatnot called the claims unfounded and said, "Gambling isn't allowed on Whatnot, and we strictly enforce this policy." We have not found any announcement of a ruling.
:::

A trust problem photos and text couldn't fully solve got solved by a livestream — showing the item in real time instead. What this dissection of Whatnot reveals is a company still mid-growth, reusing an experience design refined in the hardest-to-trust category (collectibles) to test how far the format itself can generalize, starting with a category carrying an entirely different kind of trust problem: food.
