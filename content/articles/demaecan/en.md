---
service: "Demae-can"
title: "Free delivery and shop prices, but still read the last screen: an anatomy of Demae-can"
description: "Demae-can is a food delivery app in Japan that belongs to the LY Corporation group. We look at what is still added to the bill after free delivery and shop prices began in March 2026, what the \"delivered by Demae-can\" mark means, whom to contact and how long refunds take, the delivery details that leaked from a contractor, how the app was rebuilt, and eight years of losses (as of December 23, 2026)."
lead: "In March 2026 Demae-can dropped its delivery fee and matched the prices of dishes to those in the shop. It is a good time to be a customer. But the rate of the service fee is not published, and a contribution is added on rainy days. Here is where to check what you will pay, and whom to contact when something goes wrong."
category: consumer-app
tags: [marketplace, e-commerce, payments, kafka, flutter]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-31"
    claim: "The latest results are for the year to August 2026 (announced October 15). When those for September to November 2026 are out, check whether it made an operating profit and rewrite"
  - date: "2027-03-31"
    claim: "Written before the tax on delivered food falls to 1% on April 1. Also check whether free delivery (no end date set), the rider support contribution and the ¥250 cash fee continue"
serviceUrl: "https://demae-can.com/"
vendor: "Demae-can Co., Ltd."
origin: "JP"
heroTheme: "demaecan"
scores: { product: 3.5, ux: 3.5, tech: 4.0, business: 2.5 }
techStack:
  - layer: "Server"
    name: "Kotlin / Spring Boot"
    confidence: confirmed
    evidence: "The company's tech blog (2026-01-29) says the services described are written with Spring Boot and Kotlin"
    evidenceUrl: "https://techblog.demae-can.co.jp/entry/20260129/1769652000"
  - layer: "Customer app"
    name: "Flutter"
    confidence: confirmed
    evidence: "The tech blog says it moved from React Native in November 2023"
    evidenceUrl: "https://techblog.demae-can.co.jp/entry/20250826/1756184068"
  - layer: "Website"
    name: "Next.js / Express"
    confidence: confirmed
    evidence: "LY Corporation's engineering blog says the PHP site was rewritten in Next.js, with a layer for the screens built on Express"
    evidenceUrl: "https://engineering.linecorp.com/ja/blog/web-replace-demaecan"
  - layer: "Cloud"
    name: "Verda (Kubernetes) / Amazon Web Services"
    confidence: confirmed
    evidence: "The tech blog says it uses Verda, LY Corporation's internal cloud, and AWS"
    evidenceUrl: "https://techblog.demae-can.co.jp/entry/20250723/1753264507"
  - layer: "Messages between services"
    name: "Apache Kafka"
    confidence: confirmed
    evidence: "The same post says Kafka connects the services"
    evidenceUrl: "https://techblog.demae-can.co.jp/entry/20250723/1753264507"
  - layer: "Releases and monitoring"
    name: "GitHub Actions / Argo CD / New Relic"
    confidence: confirmed
    evidence: "The same post names GitHub Actions and Argo CD for releases and New Relic for monitoring"
    evidenceUrl: "https://techblog.demae-can.co.jp/entry/20250723/1753264507"
  - layer: "Data stores"
    name: "Oracle Database (Exadata)"
    confidence: confirmed
    evidence: "A case study by CTC, which did the installation (2023-04-05), says writes go to the company's own equipment and reads to Oracle's cloud, both on Exadata"
    evidenceUrl: "https://www.ctc-g.co.jp/report/case-study/demae-can/"
sources:
  - label: "Demae-can: the new pricing of items, service fee and delivery (2026-02-27, in Japanese)"
    url: "https://corporate.demae-can.co.jp/pr/info/20260227.html"
    accessedAt: "2026-12-23"
  - label: "Demae-can: shop prices at 21,000 shops (2026-06-01, in Japanese)"
    url: "https://corporate.demae-can.co.jp/pr/news/20260601_omisekakaku.html"
    accessedAt: "2026-12-23"
  - label: "Demae-can: the rider support contribution (2026-06-02, in Japanese)"
    url: "https://corporate.demae-can.co.jp/pr/info/20260602.html"
    accessedAt: "2026-12-23"
  - label: "Demae-can help: fees when you order (in Japanese)"
    url: "https://help.demae-can.com/%E3%81%94%E6%B3%A8%E6%96%87%E6%99%82%E3%81%AE%E6%89%8B%E6%95%B0%E6%96%99%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-657a66b7f4693f0027f2e3b6"
    accessedAt: "2026-12-23"
  - label: "Demae-can help: what \"delivered by Demae-can\" means (in Japanese)"
    url: "https://help.demae-can.com/%E3%80%8C%E5%87%BA%E5%89%8D%E9%A4%A8%E3%81%8C%E3%81%8A%E5%B1%8A%E3%81%91%E3%80%8D%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6-652f3e7fe250be001b4b70e1"
    accessedAt: "2026-12-23"
  - label: "Oishii Delivery: fees and the number of shop-price restaurants (October 2026, in Japanese)"
    url: "https://amo-web.co.jp/delivery/demaecan-price/"
    accessedAt: "2026-12-23"
  - label: "Food Door: whom to contact and how long refunds take (2026-10-14, in Japanese)"
    url: "https://food-door.jp/demaekan/demaekan-trouble"
    accessedAt: "2026-12-23"
  - label: "iid: Demae-can coupons and LYP Premium benefits (updated 2026-12-21, in Japanese)"
    url: "https://meals.iid.co.jp/demaecan-coupon"
    accessedAt: "2026-12-23"
  - label: "National Tax Agency: the lower consumption tax on food (December 2026, in Japanese)"
    url: "https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/0026008-127_pamphlet.pdf"
    accessedAt: "2026-12-23"
  - label: "Demae-can: unauthorized access at a delivery contractor and leaked data (2026-11-03, in Japanese)"
    url: "https://corporate.demae-can.co.jp/pr/info/20261103.html"
    accessedAt: "2026-12-23"
  - label: "PC Watch: the outage was caused by RedTail malware (2024-10-30, in Japanese)"
    url: "https://pc.watch.impress.co.jp/docs/news/1635414.html"
    accessedAt: "2026-12-23"
  - label: "Demae-can Tech Blog: an overview of the system (2025-07-23, in Japanese)"
    url: "https://techblog.demae-can.co.jp/entry/20250723/1753264507"
    accessedAt: "2026-12-23"
  - label: "Demae-can Tech Blog: moving the app to Flutter (2025-08-26, in Japanese)"
    url: "https://techblog.demae-can.co.jp/entry/20250826/1756184068"
    accessedAt: "2026-12-23"
  - label: "Demae-can Tech Blog: expressing failures as types in Kotlin (2026-01-29, in Japanese)"
    url: "https://techblog.demae-can.co.jp/entry/20260129/1769652000"
    accessedAt: "2026-12-23"
  - label: "LY Corporation engineering blog: rebuilding the Demae-can website (2023-04-25, in Japanese)"
    url: "https://engineering.linecorp.com/ja/blog/web-replace-demaecan"
    accessedAt: "2026-12-23"
  - label: "Demae-can announcement: more than 100,000 shops (2021-12-24, in Japanese)"
    url: "https://corporate.demae-can.co.jp/pr/news/demaecan/cm2_100000.html"
    accessedAt: "2026-12-24"
  - label: "CTC case study: the Demae-can database (updated 2023-04-05, in Japanese)"
    url: "https://www.ctc-g.co.jp/report/case-study/demae-can/"
    accessedAt: "2026-12-24"
  - label: "Biz Journal: results for the year to August 2026 and eight years of net losses (2026-10-20, in Japanese)"
    url: "https://biz-journal.jp/company/post_396329.html"
    accessedAt: "2026-12-23"
  - label: "BigGo Finance: key points of the earnings report for the year to August 2026 (2026-10-15, in Japanese)"
    url: "https://finance.biggo.jp/news/jpx_tdnet_140120261013550031"
    accessedAt: "2026-12-23"
  - label: "J-CAST: results and exits among food delivery services in Japan (2026-08-23, in Japanese)"
    url: "https://www.j-cast.com/2026/08/23517331.html?p=all"
    accessedAt: "2026-12-23"
  - label: "kabutec: shareholders and market position of Demae-can (December 2025, in Japanese)"
    url: "https://www.kabutec.jp/blog/?p=742"
    accessedAt: "2026-12-23"
  - label: "Wikipedia: Demae-can (history, in Japanese)"
    url: "https://ja.wikipedia.org/wiki/出前館"
    accessedAt: "2026-12-23"
incidents:
  - date: "2026-11-03"
    kind: "leaked"
    via: "PickGo, run by the delivery contractor CBcloud"
    summary: "Someone broke into the system of a company hired for some deliveries. 799 names, 794 addresses and 33 phone numbers and postal codes leaked, in some cases with the items ordered and notes to the rider. Card details and passwords are not included."
    advice: "Affected customers are contacted at their registered email address. Do not trust a caller just because they know what you ordered, and do not write door codes in notes to the rider."
    sourceUrls:
      - "https://corporate.demae-can.co.jp/pr/info/20261103.html"
---

Demae-can is an app that brings food from restaurants to your home in Japan. Born in Osaka in 1999, it is among the oldest services of its kind in the country. Today it belongs to the LY Corporation group, which runs LINE and Yahoo! JAPAN.

In March 2026 it changed how it charges. Dishes went to the same price as in the shop, and the delivery fee disappeared. That is good news for customers, and the company's accounts show who is paying for it. This article reads public information with two questions in mind: **what you pay in the end**, and **whom to contact when something goes wrong**.

## Service overview

Enter an address in the app or on the site, and the shops that can deliver there appear. Choose dishes, choose how to pay, and wait. Besides meals, some shops deliver groceries and household goods.

There are two kinds of shop on Demae-can. Knowing the difference tells you both the fee and whom to call.

| Kind of shop | Who delivers | Delivery fee | Whom to contact |
| --- | --- | --- | --- |
| Marked "delivered by Demae-can" (出前館がお届け) | Demae-can's riders | Free since March 2026, with no end date set | Demae-can, from the order history |
| Without the mark | The shop's own staff | Set by the shop | Phone the shop first |

:::fact
The company was founded in September 1999 as Yume no Machi Souzou Iinkai and opened its site in October 2000. It took its present name in November 2019. It passed 20,000 shops in September 2019 and 60,000 in March 2021 (Wikipedia), and announced in December of that year that it had more than 100,000. LY Corporation holds 35.86% of the shares (kabutec, a stock information site, December 2025).
:::

:::pull
Look for the "delivered by Demae-can" mark. It decides both the fee and the phone number.
:::

::scorecard

## UX analysis

- **One mark decides a lot**. "Delivered by Demae-can" tells you both that delivery is free and who handles problems. The screen alone does not make that clear, so read the official explanation once before you order.
- **The gap with shop prices has narrowed**. Dishes used to cost more than in the restaurant. At shops marked "shop price" (お店価格), they no longer do.
- **You learn the total only on the last screen**. A service fee is added to the price of the food and, on some days, a contribution for riders. The official explanation does not state the rate of the service fee.
- **Once ordered, there is no way back**. Neither the address nor the payment method can be changed afterwards. An address you used earlier may still be selected, so look at it again before confirming.
- **You can pay in cash**. That helps when ordering for relatives who do not use cards, but it costs extra at shops marked "delivered by Demae-can".

## What you pay in the end

Since March 2026 the total is the price of the items, plus a service fee, plus delivery. At shops with the mark, delivery is ¥0.

| What is added | When and how much |
| --- | --- |
| Service fee | Depends on the total of the items. The rate is not published. None if you pay cash at a shop without the mark |
| Delivery fee | Free at shops marked "delivered by Demae-can". Elsewhere the shop decides |
| Rider support contribution | Only in rain, snow, strong wind or extreme heat, when riders are short, or for distant addresses. About ¥150 per order |
| Cash fee | ¥250 if you pay cash on delivery at a shop marked "delivered by Demae-can" |

:::fact
The rider support contribution began on June 2, 2026. The company says all of it goes to riders, and that the amount appears on the screen before you confirm. The ¥330 fee on orders under ¥800 is gone. Each shop sets its own minimum order (Demae-can's announcements and help pages, Food Door).
:::

The official help page still also says that the delivery fee is set for each order by distance and demand, so check on the screen that it really is ¥0 every time. People outside the company have worked out the service fee from examples, but their figures disagree. Rather than remembering a rate, **look at the total on the last screen**. Open the same shop in [Uber Eats](/en/articles/uber-eats) too, compare the two totals, and you will know within a minute which is cheaper.

:::fact
More than 10,000 shops offered shop prices when the scheme went nationwide in March 2026, and 21,000 did on June 1. At just over 16,000 of those, every item costs the same as in the shop (Demae-can). A guide puts the number above 25,000 in October (Oishii Delivery).
:::

At the other 5,000 or so, only some items match. Even when the shop has the mark, check item by item.

There are discounts too. Members of LYP Premium, LY Corporation's paid plan, choose one of two: ten coupons for ¥300 off at some shop-price restaurants, or ¥150 off every order of ¥1,200 or more, with no limit. The second suits people who order several times a month. Newcomers get coupons worth ¥4,000 in total (iid, December 2026).

From April 1, 2027 the consumption tax on delivered food falls from 8% to 1%. How far the price on the menu falls is up to each shop.

## Late, missing or wrong: whom to tell

After an order is fixed, it normally cannot be cancelled or changed. That is a good reason to know the steps in advance.

1. **Open the order history and look for the mark**. If it says "delivered by Demae-can", contact Demae-can. If not, phone the shop.
2. **Take photos**. The wrong dish, the spilled soup, the bag with something missing. Do it before you eat or throw anything away.
3. **Say everything at once**. You can send only one inquiry per order from the history screen. Anything you forget goes in a reply to the email you receive.
4. **Do not wait for a second delivery**. Missing or wrong items are not sent again. Ask in the same message how it will be settled.

:::fact
When an order is cancelled, money returns the same day for a PayPay balance or a credit card. Carrier billing and Apple Pay take until the third day, and a debit card can take up to about two months depending on the bank (Food Door, October 2026).
:::

:::guess
Waiting two months for a debit card refund is hard on a household budget. If the speed of refunds matters to you, a [PayPay](/en/articles/paypay) balance or a credit card is probably the safer choice.
:::

## Order data leaked from a contractor

In November 2026 delivery details got out. The system that was entered was not Demae-can's own but that of a company it hires for some deliveries.

:::fact
On November 3 Demae-can announced that PickGo, run by its delivery contractor CBcloud, had been accessed without permission. The data covers 799 names, 794 addresses, and 33 phone numbers and postal codes, and in some cases the items ordered and notes to the rider. Card details and passwords are not included. The company says it is contacting those affected at their registered email addresses.
:::

The number is small. Still, a name and address together with what you ordered and when make a fake call or visit sound real. **Do not write door codes, or things like "I am alone at night", in the note to the rider**. That holds for every delivery app. Other cases are in our [list of leaks](/en/incidents).

:::fact
In October 2024 the service was down for more than three days. Server load jumped on the evening of the 25th, and from early afternoon on the 26th until the evening of the 29th no orders could be placed. The cause was RedTail, malware that uses other people's servers to mine cryptocurrency. The company said there was no risk that personal information had leaked (PC Watch).
:::

When the service stops, shops and riders lose that day's income as well.

## Tech stack

::techstack

The company has rebuilt much of its software in recent years. Rather than discarding the old system at once, it has replaced one part at a time while the service kept running.

:::fact
The website was rewritten from PHP to Next.js. The customer app moved from React Native to Flutter in November 2023. It has many screens and complicated rules, and was switched over while in use (LY Corporation's engineering blog, Demae-can Tech Blog).
:::

Behind the screens, the system is split into small parts by role.

:::fact
Services split by role, such as orders and shops, run on both Verda, LY Corporation's internal cloud, and AWS. For each kind of screen there is a layer that gathers the information it needs, and services talk to each other through Kafka (Demae-can Tech Blog, July 2025).
:::

:::guess
Orders bunch up at lunch and dinner, and rain adds more. With the parts separated, only the busy ones need to grow. Being able to use the parent group's cloud probably helps with costs as well.
:::

The team also shares how it writes code. In Kotlin, it expresses expected failures in the type a function returns, so that a forgotten case is found before the program runs. The aim is not to miss everyday failures such as "the shop has closed" or "sold out".

## Business model

Income comes from fees paid by shops and from the service fee and other charges paid by customers. A large part of the spending goes to riders. Making delivery free does not make the riders' pay go away.

:::fact
Sales for the year to August 2026 were ¥39.057 billion, down 1.7%. The operating loss was ¥8.288 billion and the net loss ¥8.246 billion, the eighth annual net loss in a row. What was left of sales after direct costs fell from about ¥4.6 billion to about ¥0.6 billion. Cash went from ¥28.5 billion to ¥19.6 billion in a year (Biz Journal, earnings report).
:::

By that arithmetic, less than ¥2 of every ¥100 in sales remains, and advertising, development and staff still have to be paid from it.

:::fact
Orders did grow. There were about 16.05 million in June to August 2026, 8% more than a year earlier. For September to November 2026 the company is aiming for sales of ¥11.0 to 11.5 billion and an operating profit. It has not given a forecast for the full year (Biz Journal, earnings report).
:::

:::guess
Free delivery and shop prices look like an investment to win orders back. If the profit arrives as planned they are easier to keep, and if it does not, nobody should be surprised to see the free area or the service fee change. "No end date set" is not a promise that it will last.
:::

Competition is hard. One estimate gives [Uber Eats](/en/articles/uber-eats) about 60% of the Japanese market and Demae-can about 30% (kabutec, December 2025). Rocket Now, owned by South Korea's Coupang, has entered with no delivery fee and no service fee. In 2026 Wolt left Japan and menu closed.

:::fact
The research company Circana Japan expected the Japanese delivery market to reach ¥824 billion in 2025, almost twice its size in 2019 (J-CAST).
:::

The market is growing while the number of companies shrinks. As long as they compete on free delivery, customers gain. Whether someone can keep paying for it will decide which choices are left in a few years.

## Summary

Check three things before you order: the "delivered by Demae-can" mark, the "shop price" mark, and the total before you confirm.

A contribution is added on rainy days, and cash costs ¥250 at shops marked "delivered by Demae-can". Paying by card or PayPay on a day with good weather keeps the total down.

Every app has shops it is strong in and areas it covers poorly. For now it makes sense not to settle on one: keep both Demae-can and Uber Eats installed, and choose by the total.
