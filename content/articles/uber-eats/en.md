---
service: "Uber Eats"
title: "Who pays for delivery \"at the shop's price\"? An anatomy of Uber Eats"
description: "Uber Eats is a delivery and shopping app used by about 140,000 shops in Japan. From public information, we look at the four things added to the price, how to spot same-price items, how many orders pay for Uber One at ¥698, how to choose after Wolt and menu left, the 1% food tax from April 2027, order data and AI training, the search technology and the Delivery Hero takeover (as of December 23, 2026)."
lead: "Delivery is expensive. In 2026 Uber Eats set out to break that belief itself, matching the shop's prices at about 24,000 places. In the same year Wolt left Japan and menu closed. Now that the survivors compete on \"free\", what is inside the total on your screen, and who carries the difference? We follow it from the wallet's side."
category: consumer-app
tags: [marketplace, subscription, ai, payments, search]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2026-12-31"
    claim: "Check the plan to expand to about 350 municipalities by year-end and the number of same-price shops (October 2026)"
  - date: "2027-03-31"
    claim: "Written before the tax on delivered food falls to 1% on April 1; rewrite once it starts. Also check whether Demae-can still delivers free"
  - date: "2027-12-31"
    claim: "The Delivery Hero takeover is said to close in the second half of 2027"
serviceUrl: "https://www.ubereats.com/jp"
vendor: "Uber Technologies, Inc."
origin: "US"
heroTheme: "uber-eats"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Model that reads the meaning of a search"
    name: "Qwen (two-tower embedding)"
    confidence: confirmed
    evidence: "The official engineering blog (2026-04-14) describes a model built on Qwen and tuned on Uber Eats data"
    evidenceUrl: "https://www.uber.com/ca/en/blog/evolution-and-scale-of-ubers-delivery-search-platform/"
  - layer: "Search index"
    name: "Apache Lucene (HNSW)"
    confidence: confirmed
    evidence: "The same post describes HNSW graphs on Lucene, with separate indexes for restaurants and shopping"
    evidenceUrl: "https://www.uber.com/ca/en/blog/evolution-and-scale-of-ubers-delivery-search-platform/"
  - layer: "Model training"
    name: "PyTorch + Ray + DeepSpeed"
    confidence: confirmed
    evidence: "The same post names them as the tools used for training"
    evidenceUrl: "https://www.uber.com/ca/en/blog/evolution-and-scale-of-ubers-delivery-search-platform/"
  - layer: "Generative AI features"
    name: "Google / OpenAI / Meta"
    confidence: likely
    evidence: "An official page names them as possible providers that input may be shared with; which are used in Japan is not confirmed"
    evidenceUrl: "https://www.uber.com/au/en/legal/generative-ai-features-at-uber/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Uber One", monthly: 698, yearly: 5598 }
  note: "Students pay ¥298 a month. The price rose from ¥498 to ¥698 on July 28, 2026. You can also order without it and pay the fees each time."
  sourceUrls:
    - "https://www.uber.com/jp/ja/u/uber-one/"
    - "https://www.watch.impress.co.jp/docs/news/2128620.html"
sources:
  - label: "Wikipedia: Uber Eats (history, events of 2025 and 2026)"
    url: "https://en.wikipedia.org/wiki/Uber_Eats"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: Uber Eats marks 10 years in Japan (2026-10-13, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2147675.html"
    accessedAt: "2026-12-23"
  - label: "Keitai Watch: the anniversary event and the number of same-price shops (2026-10-13, in Japanese)"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2147807.html"
    accessedAt: "2026-12-23"
  - label: "Mynavi News: ten years in numbers (2026-10-20, in Japanese)"
    url: "https://news.mynavi.jp/article/20261020-uber_eats/"
    accessedAt: "2026-12-23"
  - label: "Uber: Uber One in Japan (price, terms, cancellation, in Japanese)"
    url: "https://www.uber.com/jp/ja/u/uber-one/"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: changes to the price and benefits of Uber One (2026-07-28, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2128620.html"
    accessedAt: "2026-12-23"
  - label: "aumo: how Uber Eats fees work (updated 2026-12-01, in Japanese)"
    url: "https://aumo.jp/articles/646619"
    accessedAt: "2026-12-23"
  - label: "aumo: the commission shops pay (in Japanese)"
    url: "https://business.aumo.jp/column/ubereats-commission-store"
    accessedAt: "2026-12-24"
  - label: "Uber: same price as the shop, scope and conditions (in Japanese)"
    url: "https://www.uber.com/jp/ja/blog/ue-isp-2026"
    accessedAt: "2026-12-23"
  - label: "Gourmet Watch: same prices at about 18,000 shops (2026-03-20, in Japanese)"
    url: "https://gourmet.watch.impress.co.jp/docs/news/2094952.html"
    accessedAt: "2026-12-23"
  - label: "Business Insider Japan: what is behind the same-price plan (March 2026, in Japanese)"
    url: "https://www.businessinsider.jp/article/2603-uber-eats-same-price-strategy-and-food-delivery-market-in-japan/"
    accessedAt: "2026-12-23"
  - label: "J-CAST: results and exits in Japanese food delivery (2026-08-23, in Japanese)"
    url: "https://www.j-cast.com/2026/08/23517331.html?p=all"
    accessedAt: "2026-12-23"
  - label: "BigGo Finance: key points of Demae-can's earnings report for the year to August 2026 (2026-10-15, in Japanese)"
    url: "https://finance.biggo.jp/news/jpx_tdnet_140120261013550031"
    accessedAt: "2026-12-23"
  - label: "GFS: Wolt leaves, menu ends, and who remains (August 2026, in Japanese)"
    url: "https://official.gfs.tokyo/blog/hayashi-wolt-withdraws-menu-to-shut-down-where-is-japans-food-delivery-market-headed"
    accessedAt: "2026-12-23"
  - label: "US Federal Trade Commission: case page, FTC v. Uber (Uber One)"
    url: "https://ftc.gov/legal-library/browse/cases-proceedings/2423092-uber-ftc-v"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: what the FTC alleges and how Uber answered (2025-04-22)"
    url: "https://gigazine.net/gsc_news/en/20250422-ftc-sues-uber-deceptive-subscriptions/"
    accessedAt: "2026-12-23"
  - label: "Uber results for Q3 2026, via Seeking Alpha"
    url: "https://seekingalpha.com/pr/20712391"
    accessedAt: "2026-12-23"
  - label: "TNW: Uber agrees to take over Delivery Hero (2026-07-16)"
    url: "https://thenextweb.com/news/uber-delivery-hero-agreed-takeover-41-50"
    accessedAt: "2026-12-23"
  - label: "NeoTeo: 87.13% acceptance, closing still pending (November 2026)"
    url: "https://www.neoteo.com/en/uber-reports-8713-acceptance-in-delivery-hero-takeover-bid-closing-still-pending"
    accessedAt: "2026-12-23"
  - label: "Uber Engineering: evolution and scale of the delivery search platform (2026-04-14)"
    url: "https://www.uber.com/ca/en/blog/evolution-and-scale-of-ubers-delivery-search-platform/"
    accessedAt: "2026-12-23"
  - label: "Uber: privacy notice for riders and order recipients (Japanese page, updated 2026-09-01)"
    url: "https://www.uber.com/global/ja/privacy-notice-riders-order-recipients"
    accessedAt: "2026-12-23"
  - label: "Uber: privacy notice (English page, updated 2026-12-04)"
    url: "https://uber.com/legal/privacy/"
    accessedAt: "2026-12-23"
  - label: "Uber: generative AI features at Uber (Australian page)"
    url: "https://www.uber.com/au/en/legal/generative-ai-features-at-uber/"
    accessedAt: "2026-12-23"
  - label: "Labour Relations Commission order database: the Uber Japan case (2022-10-04, in Japanese)"
    url: "https://www.mhlw.go.jp/churoi/meirei_db/mei/m12324.html"
    accessedAt: "2026-12-23"
  - label: "National Tax Agency: the cut in consumption tax on food (December 2026, in Japanese)"
    url: "https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/0026008-127_pamphlet.pdf"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Uber Eats (people who order)"
      use: always
  note: "The notice says data is used to train machine learning models, and no setting that stops training alone is described. The English notice (2026-12-04) says recordings of support calls may be sold to AI developers, except in the EEA, the UK and Switzerland; whether Japan is covered is not confirmed"
  sourceUrls:
    - "https://www.uber.com/global/ja/privacy-notice-riders-order-recipients"
    - "https://uber.com/legal/privacy/"
    - "https://www.uber.com/au/en/legal/generative-ai-features-at-uber/"
upcoming:
  - date: "2027-04-01"
    kind: "price"
    title: "Sales tax on takeout and delivered food drops from 8% to 1%"
    summary: "The consumption tax on food falls to 1% for two years. Eating in stays at 10%. Each restaurant decides how far its prices come down."
    sourceUrls:
      - "https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/0026008-127_pamphlet.pdf"
---

Uber Eats is an app that has couriers bring you food and everyday goods from nearby shops: on a day in bed, on a night when you cannot leave a small child, on a rainy lunch break. When you cannot get to the shop, the shop comes to you.

In 2026 food delivery in Japan changed shape. Wolt left, menu closed, and those that remain compete on "same price as the shop" and "free delivery". From public information, this article concentrates on what affects your wallet.

## Service overview

It began in Santa Monica, California, in August 2014, when Uber, a company that moves people by car, delivered lunches under the name UberFRESH. In Japan it started in September 2016 with about 150 restaurants in eight wards of Tokyo.

:::fact
Ten years later, in October 2026, about 140,000 shops in Japan had received an order in the past month and about 130,000 people had made a delivery. It covers all 47 prefectures and has passed one billion orders in total. The average user went from about three orders a month to about five (Impress Watch, Mynavi News).
:::

It no longer carries only meals. Convenience stores joined in 2019, supermarkets in 2020 and drugstores in 2022. The best sellers at drugstores are water, Pocari Sweat and the rehydration drink OS-1: shopping on a day with a fever, visible in the rankings.

:::pull
What Uber Eats sells is not food. It is half an hour in which you need not leave home.
:::

::scorecard

## UX analysis

- **You can see the wait**. A map shows whether the shop has started cooking and where the courier is. The screen took over the worry behind "is it coming yet?"
- **You do not know the total until the end**. A delivery fee, a service fee and a small-order fee are added to the price of the food. Even for the same shop, they change with time, weather and distance, so what you pay can differ from the impression you had when choosing.
- **A badge marks "same price as the shop"**. Items that qualify carry it, and there is a separate list. It is the first on-screen answer to distrust of the prices.
- **Membership saves you comparing**. At eligible shops the delivery fee and the service fee become zero. The minimum order differs by shop, though.
- **Talking to an AI is not visible in Japan yet**. A feature that builds a grocery cart with AI started in the US in February 2026. We found no statement that it works in Japan.

## How much more does it really cost?

What makes delivery look expensive comes in four parts.

| What is added | Guide | How to make it smaller |
| --- | --- | --- |
| Prices above those in the shop | Depends on the shop | Choose items with the same-price badge |
| Delivery fee | Changes with distance, demand and weather | Pick a nearby shop and avoid peak lunch and dinner |
| Service fee | About 10% of the order | Not charged at shops whose own staff deliver |
| Small-order fee | ¥150 under ¥780 | Order for two at once |

(From an aumo article of December 2026 and Uber's own pages)

:::fact
"Same price as the shop" started on March 20, 2026 at about 18,000 shops and passed 24,000 by October, including Gusto, Matsuya, Pizza Hut, Lawson and Seijo Ishii. That is about one sixth of some 140,000. The price it is compared with is normally the one for eating in; some shops charge less for takeout (Uber, Gourmet Watch, Keitai Watch).
:::

:::guess
Fees still come on top of items at the shop's price. If one person orders a ¥500 dish, the small-order, service and delivery fees together can add about as much as the dish itself. If a family of four orders ¥4,000, the fixed part thins out. Delivery is a purchase that becomes less overpriced the more people share it.
:::

In spring 2027 another condition changes: the consumption tax on food.

:::fact
For two years from April 1, 2027, the tax on takeout and delivered food falls from 8% to 1%. Eating in a restaurant stays at 10% (National Tax Agency).
:::

:::guess
The tax gap with eating in widens from 2 points to 9. On a ¥1,000 dish that is ¥90. Fees are not food, so they are probably not covered. Whether to lower the price tag is up to each shop.
:::

## How many orders pay for Uber One?

:::fact
On July 28, 2026, Uber One in Japan went from ¥498 to ¥698 a month. A year costs ¥5,598. You can add one family member at no extra cost. For students it fell from ¥349 to ¥298 a month (Impress Watch).
:::

:::guess
On a ¥1,500 order, the service fee of about 10% is ¥150. With a delivery fee of ¥200, you save ¥350 each time, so two orders a month roughly bring back the ¥698. If you order once a month or less, it is cheaper not to join.
:::

Uber says members save about ¥2,432 a month on average. That average covers only people who used a benefit at least once a month, and the membership fee is not subtracted (Uber).

Look at how to leave before you join. In the app, go to Uber One, manage membership, end membership. There is no penalty. It renews automatically, so if you only mean to try it, put a note in your calendar on the day you join.

:::fact
In April 2025 the US Federal Trade Commission sued Uber, alleging that it signed people up without consent and made it hard to cancel. The complaint was amended in May 2026 and the case continues (FTC). Uber answered that it "will never sign you up or charge you without your consent" (GIGAZINE).
:::

## Which app to use

In 2026 the choice narrowed.

:::fact
Wolt ended its service in Japan on March 4. In August, menu, run by a KDDI subsidiary, announced that it would close on September 30. The large ones left are Uber Eats, Demae-can and Rocket Now, which belongs to South Korea's Coupang (GFS, J-CAST).
:::

| | Uber Eats | [Demae-can](/en/articles/demaecan) | Rocket Now |
| --- | --- | --- | --- |
| Same price as the shop | Over 24,000 shops (October) | About 25,000 shops (August) | Participating shops |
| Delivery fee | Changes by shop and time | Free where Demae-can delivers | Free |
| Service fee | About 10% | Charged (rate not published) | Free |
| Coverage | 47 prefectures | 47 prefectures | 46 prefectures, 420 cities (August) |

:::guess
If you order only now and then, it probably pays to look for the shop on the two apps without delivery fees first, and then on Uber Eats. Free may not last, though. Demae-can made an operating loss of ¥8.288 billion in the year to August 2026. For now, the companies are paying for the free part.
:::

## Who employs the people who deliver?

Couriers are not employees of the company. They open the app when it suits them and accept jobs one at a time.

:::fact
On October 4, 2022, the Tokyo Labour Relations Commission found that couriers are "workers" under the Labour Union Act and ordered the companies to bargain with their union in good faith. Our sources do not say how any later review ended.
:::

At the tenth anniversary event, a person who had delivered in all 47 prefectures received an award. The risks of rain and night do not show on the screen. Users can help each job end sooner: choose to have the order left at the door, enter the right room number, switch on a light in a dark building.

## Tech stack

::techstack

Search for "something spicy" or "gentle on the stomach", words that are not the name of any shop, and plausible shops appear. That is because it looks for meanings that are close rather than words that match.

:::fact
According to the official engineering blog, the words you search for and the items are each turned into a row of numbers, and the closest ones are chosen. The base is Qwen, a publicly available model, tuned on hundreds of millions of pieces of Uber Eats data. One model handles restaurants and shopping in every country.
:::

:::fact
It searches billions of items. Cutting the candidates compared in one place from 1,200 to about 200 reduced the time by 34% and computing by 17%, with almost no change in the results. Storing the numbers less finely cut the time by more than half (same post).
:::

## Business model

Money comes in from three directions: shops, people who order, and monthly fees from members.

:::fact
Shops are reported to pay 35% of sales on delivery orders, 15% when they deliver the food themselves and 12% on pickup orders (aumo, checked in December 2026). Worldwide, members order about 2.5 times as often as others and account for more than half of sales (Impress Watch).
:::

:::guess
Prices are often higher than in the shop probably because shops add this 35% to them. One view is that "same price as the shop" works because the company in effect lowers its fee (Business Insider Japan). If so, it chose more orders over a larger cut of each.
:::

:::fact
The business in Japan made a profit for three years in a row up to 2025 (J-CAST). Worldwide, delivery bookings in July to September 2026 were $28.5 billion, up 22% from a year earlier, and delivery revenue was $5.5 billion (Uber's results).
:::

The next step is an acquisition. In July 2026 Uber agreed to buy Delivery Hero, a global delivery group, at €41.50 a share, which values the company at $14.8 billion. By November it had secured about 87% of the shares, but regulators in several countries still have to decide, and it expects to finish in the second half of 2027.

## Is your order data used to train AI?

It can be. The notices do not mention a setting that stops training alone.

:::fact
Uber's notice in Japanese (updated September 1, 2026) says it uses data for "analysis, research and product development, including training machine learning models". The data it collects includes orders, chat logs and call recordings.
:::

The English notice has gained a line that goes further.

:::fact
The English notice updated on December 4, 2026 says Uber may sell recordings of calls with customer support to AI developers, who use them to train their own models. A note says this is not done in the European Economic Area, the UK or Switzerland. The Japanese notice we checked did not contain this line.
:::

:::guess
These two notices do not settle whether calls from users in Japan are covered. If it worries you, it is safer to contact support inside the app rather than by phone, and not to mention things like your address or health unless needed. Whether your order history is used for ads can be chosen in the privacy centre. You can compare other services in the [list of whether input trains AI](/en/ai-training).
:::

## Summary

First look for the same-price badge. Then look at the total on the payment screen. These two steps alone remove much of the "it cost more than I thought".

If you order twice a month or more, try Uber One for a month and count what you saved. If less, comparing with the apps that charge no delivery fee will do more for your budget.
