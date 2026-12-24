---
service: "Rakuten Ichiba"
title: "Eighteen conditions, two that matter: an anatomy of who pays for Rakuten Ichiba's points"
description: "Which point conditions really count on Rakuten Ichiba, how the ¥3,980 free-shipping line is worked out, shop fees that rise by almost 40% in February 2027, and what to do about the unauthorized sign-ins and the leak of 4.37 million people's orders in November 2026."
lead: "\"Up to 18.5x\" comes with 18 conditions, but in everyday shopping only about two of them count. We look at the shops that pay for the points, and at the sign-ins and leaks of autumn 2026, to see how a street of 50,000 shops works."
category: consumer-app
tags: [e-commerce, marketplace, points, advertising, azure, ai]
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
lastVerified: "2026-12-24"
expires:
  - date: "2027-01-31"
    claim: "The monthly fees given as \"now\" are those before the rise in February 2027. Update the table and the text in February"
  - date: "2027-02-28"
    claim: "Figures are for 2025 and July to September 2026. Update them when the full-year results for 2026 come out (around mid-February)"
serviceUrl: "https://www.rakuten.co.jp/"
vendor: "Rakuten Group, Inc."
origin: "JP"
heroTheme: "rakuten-ichiba"
scores: { product: 4.0, ux: 3.0, tech: 4.0, business: 5.0 }
techStack:
  - layer: "Where the servers are"
    name: "On-premises / Public cloud"
    confidence: confirmed
    evidence: "A 2022 talk says it runs in Rakuten's own data centers and partly in public cloud"
    evidenceUrl: "https://codezine.jp/article/detail/15718?p=2"
  - layer: "Shopping cart"
    name: "JVM / KVS / CDN"
    confidence: confirmed
    evidence: "A 2019 staff presentation names them among the measures for the start of a sale"
    evidenceUrl: "https://speakerdeck.com/hashiyaman/rakuten-super-sale"
  - layer: "Product images"
    name: "Azure Blob Storage / Azure Kubernetes Service"
    confidence: confirmed
    evidence: "A 2020 article names them as the new home of about 1.5 billion images. A CDN answers about 90% of requests"
    evidenceUrl: "https://codezine.jp/article/detail/12021"
  - layer: "Records about the images"
    name: "MySQL"
    confidence: confirmed
    evidence: "The same article says this part stayed in Rakuten's own data center"
    evidenceUrl: "https://codezine.jp/article/detail/12021"
  - layer: "Ad delivery"
    name: "Couchbase"
    confidence: likely
    evidence: "Couchbase's case study says the group uses it to deliver ads. It does not name Rakuten Ichiba"
    evidenceUrl: "https://www.couchbase.com/customers/rakuten/"
  - layer: "AI model the group publishes"
    name: "Rakuten AI 3.0 (DeepSeek-V3-0324)"
    confidence: confirmed
    evidence: "The model card names the base. Whether the Rakuten Ichiba app uses it is not known"
    evidenceUrl: "https://huggingface.co/Rakuten/RakutenAI-3.0"
sources:
  - label: "Rakuten Ichiba: SPU conditions and caps (official, checked December 2026, in Japanese)"
    url: "https://event.rakuten.co.jp/campaign/point-up/everyday/point/"
    accessedAt: "2026-12-24"
  - label: "Rakuten Ichiba: the 39 Shop free-shipping line (official, in Japanese)"
    url: "https://event.rakuten.co.jp/guide/freeshippingline/"
    accessedAt: "2026-12-24"
  - label: "Rakuten Ichiba: Rakuten Anshin Shopping Service (official, in Japanese)"
    url: "https://event.rakuten.co.jp/anshin/anshinshopping/"
    accessedAt: "2026-12-24"
  - label: "Appllio: the cap on Shopping Marathon points (2026-12-12, in Japanese)"
    url: "https://appllio.com/rakuten-ichiba-shopping-marathon-point-upper-limit"
    accessedAt: "2026-12-24"
  - label: "Rakuten no Junin: how shops are counted, and whether the order matters (in Japanese)"
    url: "https://www.r-zyunin.com/rakuten-sale-campaign/marathon-order-to-buy"
    accessedAt: "2026-12-24"
  - label: "Rakuten no Junin: how to stop the newsletters (2026-11-07, in Japanese)"
    url: "https://www.r-zyunin.com/rakuten-ichiba-guide/rakuten-ichiba-merumaga-kaijo"
    accessedAt: "2026-12-24"
  - label: "Rakuten no Junin: preparing for and dealing with account takeovers (2026-11-06, in Japanese)"
    url: "https://www.r-zyunin.com/rakuten-ichiba-guide/rakuten-ichiba-noottori"
    accessedAt: "2026-12-24"
  - label: "Rakuten Ichiba help: measures against unauthorized sign-ins (official, in Japanese)"
    url: "https://ichiba.faq.rakuten.net/detail/000006728"
    accessedAt: "2026-12-24"
  - label: "Rakuten no Junin: how the guarantees of Rakuten Ichiba and Amazon differ (in Japanese)"
    url: "https://www.r-zyunin.com/rakuten-ichiba-guide/rakuten-amazon-safety"
    accessedAt: "2026-12-24"
  - label: "Smart Trimming AI: how many search ads there are and how they are labelled (2026-10-04, in Japanese)"
    url: "https://www.smatri-ai.com/blog/rakuten-rpp-ads"
    accessedAt: "2026-12-24"
  - label: "Keitai Watch: Rakuten AI in the app (2026-01-05, in Japanese)"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2075590.html"
    accessedAt: "2026-12-24"
  - label: "LINK: what shops pay, and the rise in February 2027 (December 2026, in Japanese)"
    url: "https://link-ecconsulting.co.jp/column/rakuten-store-fee-guide/"
    accessedAt: "2026-12-24"
  - label: "Japan Fair Trade Commission: its examination of the free-shipping scheme (2021-12-06, in Japanese)"
    url: "https://www.jftc.go.jp/houdou/pressrelease/2021/dec/211206.html"
    accessedAt: "2026-12-24"
  - label: "Realtime News Navi: reports of unauthorized sign-ins and the company's explanation (updated 2026-12-16, in Japanese)"
    url: "https://reaitimenews.com/entry/rakuten-market-login-leak-2fa"
    accessedAt: "2026-12-24"
  - label: "INTERNET Watch: the GoQSystem leak (November 2026, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/news/2156617.html"
    accessedAt: "2026-12-24"
  - label: "Example of a notice from a shop on Rakuten Ichiba (November 2026, in Japanese)"
    url: "https://www.rakuten.co.jp/wansuku/contents/securitynotice/"
    accessedAt: "2026-12-24"
  - label: "SATIMO: summary of the GoQSystem leak (November 2026, in Japanese)"
    url: "https://satimo.org/2026/11/goqsystem-data-leak-2026/"
    accessedAt: "2026-12-24"
  - label: "Rakuten Group: results for 2025 (PDF, in Japanese)"
    url: "https://corp.rakuten.co.jp/investors/assets/doc/documents/25Q4PPT_J.pdf"
    accessedAt: "2026-12-24"
  - label: "Rakuten Group: results for July to September 2026 (PDF, in Japanese)"
    url: "https://corp.rakuten.co.jp/investors/assets/doc/documents/26Q3PPT_J.pdf"
    accessedAt: "2026-12-24"
  - label: "Netshop Tantosha Forum: domestic e-commerce sales (2026-02-13, in Japanese)"
    url: "https://netshop.impress.co.jp/e/2026/02/13/15586"
    accessedAt: "2026-12-24"
  - label: "Rakuten: numbers of shops and members (February 2026, in Japanese)"
    url: "https://maker-showroom.rakuten.co.jp/solution/about-us/"
    accessedAt: "2026-12-24"
  - label: "Netshop Tantosha Forum: the opening in 1997 (in Japanese)"
    url: "https://netshop.impress.co.jp/node/4478"
    accessedAt: "2026-12-24"
  - label: "Staff presentation: preparing the shopping cart for sales (2019-05-31, in Japanese)"
    url: "https://speakerdeck.com/hashiyaman/rakuten-super-sale"
    accessedAt: "2026-12-24"
  - label: "CodeZine: preparing for large sales (2022-05-31, in Japanese)"
    url: "https://codezine.jp/article/detail/15718?p=2"
    accessedAt: "2026-12-24"
  - label: "CodeZine: moving the image store (2020-03-25, in Japanese)"
    url: "https://codezine.jp/article/detail/12021"
    accessedAt: "2026-12-24"
  - label: "Couchbase: case study on Rakuten's ad delivery"
    url: "https://www.couchbase.com/customers/rakuten/"
    accessedAt: "2026-12-24"
  - label: "Hugging Face: model card for Rakuten AI 3.0"
    url: "https://huggingface.co/Rakuten/RakutenAI-3.0"
    accessedAt: "2026-12-24"
  - label: "AI Kakumei: how the base of Rakuten AI 3.0 came to be stated (November 2026, in Japanese)"
    url: "https://ai-revolution.co.jp/media/rakuten-ai-3-deepseek-scandal/"
    accessedAt: "2026-12-24"
incidents:
  - date: "2026-11-12"
    kind: "leaked"
    via: "GoQSystem, an order system used by the shops"
    summary: "Someone broke into a system many shops use to manage orders on November 10 and 11. Data on about 4.98 million orders at 1,694 companies was taken: names, addresses, phone numbers, email addresses and order contents for about 4.37 million people. Some shops on Rakuten Ichiba use it. Card numbers are not included."
    advice: "Affected customers are contacted by the shop they bought from. Do not trust a call or an email just because the person knows what you ordered."
    sourceUrls:
      - "https://internet.watch.impress.co.jp/docs/news/2156617.html"
      - "https://satimo.org/2026/11/goqsystem-data-leak-2026/"
upcoming:
  - date: "2027-02"
    kind: "price"
    title: "The monthly fee shops pay goes up by almost 40%"
    summary: "The Ganbare! plan goes from ¥25,000 to ¥34,000, Standard from ¥65,000 to ¥90,000 and Mega Shop from ¥130,000 to ¥181,000 (before tax). Shoppers do not pay this directly."
    advice: "Prices or shipping fees may change at some shops. For shops you use often, compare with the price on their own site."
    sourceUrls:
      - "https://link-ecconsulting.co.jp/column/rakuten-store-fee-guide/"
---
Rakuten Ichiba is an online shopping street of more than 50,000 shops. It opened in May 1997 with 13. The goods are sold by the shops, not by Rakuten: Rakuten lends the space, brings the customers and hands out points.

On price alone, [Amazon](/en/articles/amazon) is often cheaper. People still choose Rakuten Ichiba because of the points, but those come with 18 separate conditions. From public information, this article works out **which of them matter to you**, **who pays for the points**, and **what to do about the unauthorized logins and leaks of autumn 2026**.

## Service overview

:::fact
As of February 2026 there are over 50,000 shops and over 100 million Rakuten IDs. Rakuten's domestic e-commerce, which includes Rakuten Travel, handled ¥6.3452 trillion of sales in 2025, up 3.9% (Rakuten Group).
:::

The biggest difference from Amazon is that **the shops are the main characters**.

| | Rakuten Ichiba | Amazon |
| --- | --- | --- |
| Who sells | Individual shops | Amazon and other sellers |
| Product page | One per shop | One per product |
| Shipping fee | Set by each shop | The same for goods Amazon ships |
| Membership fee | None | Prime is ¥5,900 a year (you can buy without it) |
| How to save | Stack up points | Free delivery for members |

If ten shops sell the same thing, it appears ten times in the search results, each with its own price, shipping fee, delivery date and rating.

### For shipping, look for the "39 Shop" mark

:::fact
At shops with the "39 Shop" mark, orders of ¥3,980 or more (tax included) from the same shop ship free (¥9,800 or more to Okinawa and remote islands). The amount is judged before points and coupons. Alcohol, bulky goods and some others are excluded (Rakuten Ichiba).
:::

The count is **per shop**. Buying ¥2,000 at each of two shops does not make ¥4,000. The more you hop between cheap shops, the more you pay for shipping.

:::pull
A price on Rakuten Ichiba is "goods plus shipping minus points". Until you have worked out all three, you cannot tell which shop is cheapest.
:::

::scorecard

## UX analysis

- **Each shop's character shows on the screen.** Shops build their own pages. Long pages full of photos and stories are fun to read, but it is hard to find the size or the shipping fee.
- **The top of the search results is advertising.** The product name starts with "[PR]". A site for sellers counted ten search terms and found five ads above the normal results on a computer and seven on a phone (October 4, 2026).
- **There is a newsletter box at the end of the order.** It is ticked from the start, so ordering without unticking it signs you up. Changing the delivery address and coming back can tick it again.
- **You have to work out the benefit yourself.** "Up to 18.5 times" is a big number, but hardly anyone meets every condition.
- **You can ask the shop.** Many shops answer detailed questions about gift wrapping or engraving, which is the good side of a shopping street.

:::guess
The pages probably differ from shop to shop because the service began as a shopping street. That is inconvenient for buyers, but it gives shops a way to be chosen for something other than price.
:::

### Stopping the emails

Newsletters that have piled up can be stopped together. Sign in to Rakuten's newsletter unsubscribe page, choose "untick all" in the section for shops, and follow the steps to the end. It takes three to five days. Closing your Rakuten account alone does not stop them.

### An AI to ask

:::fact
Since January 5, 2026 the Rakuten Ichiba app has included "Rakuten AI". Tell it your budget or purpose by text, voice or picture and it suggests products. It also uses price-comparison data and web search results (Keitai Watch).
:::

## Which points are worth having

The more Rakuten services you use, the more points your shopping earns. The scheme is called SPU. It has 18 conditions, but for most people only the first two count.

| Condition | Extra points | Monthly cap |
| --- | --- | --- |
| Any member | 1x | None |
| Pay with Rakuten Card | +2x | None on half, 1,000 points on the rest |
| Have a Rakuten Mobile line | +4x | 2,000 points |
| Book ¥5,000 or more on Rakuten Travel | +1x | 1,000 points |
| Pay the card bill from, and receive salary at, Rakuten Bank | Up to +0.5x | 1,000 points |
| Rakuten Books, Kobo, Rakuma, Fashion and others | +0.5x each | 500 to 2,000 points |

:::fact
From the official SPU page (checked in December 2026). The maximum is 18.5x. The Rakuten Mobile part needs you to enter. Most of the extra points expire at the end of the month after you receive them.
:::

For a purchase of ¥10,000 (tax included), it comes to this.

| What you use | Points you get |
| --- | --- |
| Nothing | About 90 |
| Rakuten Card | About 280 |
| Rakuten Card and Rakuten Mobile | About 640 |

Buying ¥3,000 of books you do not need for +0.5x does not pay. Even someone who spends ¥50,000 a month gains only about 230 points.

Rakuten Mobile is not something to switch to for the points alone either. The plan costs ¥1,078 for up to 3 GB, so to earn that back from the extra points you would have to spend about ¥27,000 (before tax) every month. The details are in [our article on Rakuten Mobile](/en/articles/rakuten-mobile).

### "Shop around" sales top out at about ¥78,000

In the Shopping Marathon and Rakuten Super Sale, the multiplier rises with the number of shops you buy from, reaching 10x at ten shops.

:::fact
The extra points from a Shopping Marathon are normally capped at 7,000. If you buy from ten shops, spending beyond about ¥77,800 in total (before tax) earns none of them (Appllio, December 2026).
:::

A shop counts once you spend ¥1,000 or more there, tax included. The multiplier is worked out for the whole period after it ends, so the order in which you buy does not matter. What does matter is whether you are paying for shipping, or for things you do not need, just to add another shop.

Furusato nozei (hometown tax donations) stopped earning points like these in October 2025. That is a national rule and applies to every site.

## Who pays for those points?

The points in the basic "1x" are paid for by **the shop**, not by Rakuten. Shops also pay a range of other costs.

| What the shop pays | Size |
| --- | --- |
| Monthly fee | Three plans: ¥25,000, ¥65,000 and ¥130,000 (before tax) |
| System fee | 2.0 to 7.0% of sales |
| Cost of points | 1.0% of the price before tax |
| Reward for people who refer buyers | 2.3 to 5.2% of the sales they bring |
| Payment fee | 2.5 to 3.5% |
| Safety fee | 0.1% |

:::fact
In one estimate, a shop selling ¥1 million a month pays about ¥158,000 in total, or some 16% of its sales. Ads, shipping and the goods themselves are extra (LINK, December 2026, using the monthly fee after the rise).
:::

And the monthly fee goes **up by almost 40% in February 2027**.

| Plan | Now | From February 2027 |
| --- | --- | --- |
| Ganbare! | ¥25,000 | ¥34,000 |
| Standard | ¥65,000 | ¥90,000 |
| Mega Shop | ¥130,000 | ¥181,000 |

:::guess
The rise will probably find its way, little by little, into prices and shipping fees. Some shops also run their own site and sell for less there. When you find a shop you like, it is worth searching for its name.
:::

The balance of power between the shops and Rakuten has been an issue before. In 2020 the Japan Fair Trade Commission looked into whether Rakuten had pressed shops too hard to join its free-shipping scheme. Rakuten promised not to put shops that stay out at a disadvantage, and in December 2021 the commission said it would close the case once that was done. That is why some shops still do not carry the "39 Shop" mark.

## What happened in autumn 2026

### 1. Orders nobody remembers placing

In November 2026 many people said that someone had signed in to their Rakuten Ichiba account, or ordered with it, without permission.

:::fact
Rakuten Group said it had not confirmed any leak of email addresses or passwords from the company. Its explanation is that third parties signed in with combinations obtained elsewhere. It gave the same answer about a post in October that claimed to sell about 100 million Rakuten member records (Realtime News Navi, updated December 16).
:::

Note that **setting up a passkey does not switch off password sign-in**. If you reuse a password, the risk remains.

- Change your password to one you use nowhere else
- Change your user ID to something other than your email address
- Look at the sign-in history for the past two months for anything you do not recognize
- If there is an order you did not place, ask the shop to cancel it and contact your card company too

### 2. A leak from the order system the shops use

:::fact
On November 10 and 11 someone broke into GoQSystem, an order-management system used by many shops. Data on about 4.98 million orders at 1,694 companies was taken: names, addresses, phone numbers, email addresses and order contents for about 4.37 million people. Card numbers were not included (INTERNET Watch).
:::

Some shops on Rakuten Ichiba use it and have posted their own notices. How many of the orders came from which site has not been published. If you are affected, the shop you bought from contacts you, not GoQSystem. Do not trust a call or an email straight away, even if the person knows what you ordered.

Rakuten Ichiba itself was not broken into. But because it is a gathering of shops, **a weakness in a tool a shop chose comes back to the buyer**. The [KARTE](/en/articles/karte) case has the same shape.

The leak announced in November at [Rakuten Securities](/en/articles/rakuten-securities) is a separate event.

## Protection when something goes wrong

:::fact
Under the "Rakuten Anshin Shopping Service" you get back up to ¥300,000 per claim if goods do not arrive, differ greatly from the description, or are counterfeits of a brand. You must apply within 90 days of ordering, up to five times a year. For parcels stolen from your doorstep, it is within 14 days of delivery (Rakuten Ichiba).
:::

There is nothing to sign up for or pay. Contact the shop first, and use this when that does not solve it. Unlike Amazon's guarantee, the deadline counts from **the day you ordered**, so check early with pre-orders and anything else that takes a long time to arrive.

Returns that are not the shop's fault follow each shop's own rules. Read the return conditions on its "company information" page before you buy.

## Tech stack

::techstack

The hard part of running Rakuten Ichiba is the start of a sale, when far more people than usual arrive at once.

:::fact
At the start of a sale, traffic reaches about 20 times the normal peak (2019), or more than 50 times normal at the most (2022). Load built from the records of past sales is run against the live system at night, and more than 100 people watch it on the day (staff presentation; CodeZine).
:::

Popular products are moved to a separate group of servers, and stock counts are updated slightly later. If it comes to it, less important functions are switched off so that **people can go on shopping**.

It runs mainly in Rakuten's own data centers, with some public cloud. In 2020 the company described moving its image store, about 1.5 billion records and 260 TB, to Microsoft's cloud.

In AI, the group publishes a large model under its own name.

:::fact
Rakuten AI 3.0 builds on a model released by China's DeepSeek and improves its Japanese. The announcement on March 17, 2026 did not name the base model; the company confirmed it on March 27 and wrote it into the model's documentation in November (AI Kakumei).
:::

It has not said whether the AI in the Rakuten Ichiba app runs on this model.

## Business model

The pillars are what shops pay and advertising.

:::fact
In 2025 domestic e-commerce brought in ¥1.0232 trillion of revenue and ¥122.4 billion of profit (by the company's own measure). The group's advertising revenue in Japan was ¥239.2 billion, up 8.3% (Rakuten Group).
:::

Divided by the total value of sales, that revenue is about 16%. It includes logistics and goods Rakuten sells itself, so it is not a pure commission rate, but it is close to the share shops pay.

That money supports the group's other businesses.

| 2025 | Amount |
| --- | --- |
| Profit from domestic e-commerce | ¥122.4 billion |
| Loss from the mobile phone business | ¥161.8 billion |

People with a Rakuten Mobile line spend 48.8% more a year on Rakuten Ichiba than those without (December 2025). The generous 4x is what Rakuten pays to win phone customers and to keep shoppers.

:::guess
People who already buy a lot are more likely to choose Rakuten Mobile for the points. So the figure does not show that a line makes people spend half as much again. It is best read as cause and effect mixed together.
:::

From July to September 2026 the total value of sales was ¥1.6873 trillion, up only 0.6%. A year earlier, furusato nozei donations had piled up in September, just before they stopped earning points. Without them it grew 9.0%.

## Summary

People choose Rakuten Ichiba for the points. In everyday shopping, though, only two things really count, Rakuten Card and Rakuten Mobile, and there is no need to chase the rest. Compare prices with Amazon as "goods plus shipping minus points".

Some of those points are paid for by the shops, whose monthly fee goes up by almost 40% in February 2027. If you want a shop to last, buying from its own site is one way to help.

Stop reusing passwords today. The convenience of 50,000 shops in one place also means handing your address to 50,000 shops.
