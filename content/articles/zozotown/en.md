---
service: "ZOZOTOWN"
title: "¥660 on top of a ¥3,000 shirt: buying wisely on ZOZOTOWN, and what to do about its two data leaks"
description: "ZOZOTOWN is the Japanese fashion mall where 13.55 million people buy each year. We look at why flat ¥330 shipping and the pay-later fee make cheap clothes expensive, the 60 minutes to cancel and 7 days to return, what leaked in the two incidents disclosed in November 2026 and what to do, and how selling clothes on behalf of brands makes money (as of December 23, 2026)."
lead: "Shipping and the pay-later fee are ¥330 each, however little you buy. One ¥3,000 garment on \"tsuke-barai\" ends up costing over 20% more. In November 2026 two data leaks were disclosed in a row, the first covering about 15.24 million people, including former members. Here is what to know first, so that you get only the good part: clothes that fit."
category: consumer-app
tags: [e-commerce, marketplace, payments, aws, advertising]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-02-28"
    claim: "The two leaks disclosed in November 2026 are still under investigation. Check follow-ups from ZOZO and Plaid for changes in the numbers or items"
  - date: "2027-03-31"
    claim: "Check that shipping (¥330), same-day dispatch (¥350), the tsuke-barai fee (¥330) and the 60-minute cancellation limit have not changed, and whether the AI feature has reached the app"
serviceUrl: "https://zozo.jp/"
vendor: "ZOZO, Inc."
origin: "JP"
heroTheme: "zozotown"
scores: { product: 4.0, ux: 4.0, tech: 3.5, business: 4.5 }
techStack:
  - layer: "Old system"
    name: "Classic ASP (VBScript) / IIS / SQL Server"
    confidence: confirmed
    evidence: "The talk shows it as the existing setup on Windows Server"
    evidenceUrl: "https://speakerdeck.com/zozotech/zozotown-cart-replace-modular-monolith-strategy"
  - layer: "New backend"
    name: "Java / Spring Boot"
    confidence: confirmed
    evidence: "The talk says the payment part of the cart was rewritten in Java and Spring Boot"
    evidenceUrl: "https://speakerdeck.com/zozotech/zozotown-cart-replace-modular-monolith-strategy"
  - layer: "Hosting"
    name: "AWS (EKS / Kinesis / S3)"
    confidence: confirmed
    evidence: "The official tech blog (2024-02-01) says the new cart runs on EKS and receives stock changes through Kinesis"
    evidenceUrl: "https://techblog.zozo.com/entry/zozotown-cart-and-payment-system-replacement-phase2"
  - layer: "Cloud database"
    name: "Amazon DynamoDB / Aurora MySQL"
    confidence: confirmed
    evidence: "The same post says cart stock moved to DynamoDB and the record of operations is kept in Aurora MySQL"
    evidenceUrl: "https://techblog.zozo.com/entry/zozotown-cart-and-payment-system-replacement-phase2"
  - layer: "CI/CD"
    name: "GitHub Actions"
    confidence: confirmed
    evidence: "The official tech blog (2020-06-16) says GitHub Actions releases both the apps and the infrastructure"
    evidenceUrl: "https://techblog.zozo.com/entry/zozotown-cicd-strategy"
  - layer: "Monitoring"
    name: "Datadog / Sentry / PagerDuty"
    confidence: confirmed
    evidence: "The official tech blog (2019-09-18) describes adding all three for monitoring"
    evidenceUrl: "https://techblog.zozo.com/entry/zozotown-backend-monitoring"
sources:
  - label: "ZOZOTOWN: guide for new customers (in Japanese)"
    url: "https://zozo.jp/welcome/"
    accessedAt: "2026-12-23"
  - label: "ZOZOTOWN: fees and due dates of tsuke-barai (in Japanese)"
    url: "https://zozo.jp/later-payment/"
    accessedAt: "2026-12-23"
  - label: "ZOZOTOWN: privacy policy (revised 2025-11-06, in Japanese)"
    url: "https://zozo.jp/info/pp.html"
    accessedAt: "2026-12-23"
  - label: "App Store: ZOZOTOWN (brands, items and size features, in Japanese)"
    url: "https://apps.apple.com/jp/app/id404529222"
    accessedAt: "2026-12-23"
  - label: "ZOZO: leak through the intrusion at KARTE (2026-11-20, in Japanese)"
    url: "https://corp.zozo.com/information/20261120-482917/"
    accessedAt: "2026-12-23"
  - label: "aevus: 212 companies and organisations that disclosed leaks through KARTE (as of 2026-12-11, in Japanese)"
    url: "https://aevus.jp/blog/karte-plaid-unauthorized-access-affected-companies-2026.html"
    accessedAt: "2026-12-23"
  - label: "ZOZO: intrusion and possible leak (2026-11-27, in Japanese)"
    url: "https://corp.zozo.com/information/20261127-029115/"
    accessedAt: "2026-12-23"
  - label: "WWDJAPAN: ZOZO results for April to September 2026 (2026-10-29, in Japanese)"
    url: "https://www.wwdjapan.com/?p=2539471"
    accessedAt: "2026-12-23"
  - label: "Netshop Tantosha Forum: ZOZO results for fiscal 2025 (2026-05-07, in Japanese)"
    url: "https://netshop.impress.co.jp/n/2026/05/07/16024"
    accessedAt: "2026-12-23"
  - label: "Netshop Tantosha Forum: effect of free shipping (2026-02-04, in Japanese)"
    url: "https://netshop.impress.co.jp/n/2026/02/04/15539"
    accessedAt: "2026-12-23"
  - label: "Netshop Tantosha Forum: new shipping fee and cancellation limits (April 2024, in Japanese)"
    url: "https://netshop.impress.co.jp/node/12054"
    accessedAt: "2026-12-23"
  - label: "Netshop Tantosha Forum: same-day dispatch in 41 prefectures (2025-11-04, in Japanese)"
    url: "https://netshop.impress.co.jp/node/15047"
    accessedAt: "2026-12-23"
  - label: "Netshop Tantosha Forum: AI help with choosing items (2026-12-03, in Japanese)"
    url: "https://netshop.impress.co.jp/n/2026/12/03/17133"
    accessedAt: "2026-12-23"
  - label: "EC no Mikata: the AI feature of ZOZOTOWN (December 2026, in Japanese)"
    url: "https://ecnomikata.com/ecnews/52601/"
    accessedAt: "2026-12-23"
  - label: "EC no Mikata: commission for shops (updated 2025-03-26, in Japanese)"
    url: "https://ecnomikata.com/ecnews/36523/"
    accessedAt: "2026-12-23"
  - label: "Puchisuta: payment methods and the cash-on-delivery fee (updated 2026-12-23, in Japanese)"
    url: "https://puchisuta.jp/zozotown-paymentmethods/"
    accessedAt: "2026-12-24"
  - label: "Business Insider Japan: ZOZOTOWN and the margins of its brands (2025-06-12, in Japanese)"
    url: "https://www.businessinsider.jp/article/what-makes-zozotown-remarkable/?page=2"
    accessedAt: "2026-12-23"
  - label: "Business+IT: history and results of ZOZO (2026-12-11, in Japanese)"
    url: "https://www.sbbit.jp/article/cont1/189031"
    accessedAt: "2026-12-23"
  - label: "Business+IT: the intrusion at ZOZO explained (December 2026, in Japanese)"
    url: "https://www.sbbit.jp/article/cont1/188880"
    accessedAt: "2026-12-23"
  - label: "LNEWS: logistics and its cost at ZOZO (2026, in Japanese)"
    url: "https://www.lnews.jp/company/zozo"
    accessedAt: "2026-12-23"
  - label: "ZOZO talk: rebuilding the cart as a modular monolith (2025-11-15, in Japanese)"
    url: "https://speakerdeck.com/zozotech/zozotown-cart-replace-modular-monolith-strategy"
    accessedAt: "2026-12-23"
  - label: "ZOZO talk: splitting and moving the core business system (2025-11-20, in Japanese)"
    url: "https://speakerdeck.com/zozotech/from-monolith-to-hybrid-architecture"
    accessedAt: "2026-12-23"
  - label: "ZOZO TECH BLOG: rebuilding the cart and moving its stock to the cloud (2024-02-01, in Japanese)"
    url: "https://techblog.zozo.com/entry/zozotown-cart-and-payment-system-replacement-phase2"
    accessedAt: "2026-12-24"
aiTraining:
  plans:
    - name: "ZOZOTOWN (members)"
      use: unstated
  note: "The privacy policy (revised 2025-11-06) does not mention training AI. Its purposes include analysing information for product development and research. In the AI feature that began in December 2026, what you say about your build and taste is used in later answers"
  sourceUrls:
    - "https://zozo.jp/info/pp.html"
incidents:
  - date: "2026-11-20"
    kind: "leaked"
    via: "KARTE, a customer engagement tool by PLAID (Japan)"
    summary: "Member IDs, ages, genders and postal codes of about 15.18 million people (about 15.24 million in the follow-up of December 9) leaked, including former members. For about 47,000 of them the login name, email address and phone number leaked too. ZOZO says passwords were not included and no leak of card details has been confirmed."
    advice: "Watch for fake emails aimed at users of this service. Do not open links; go to the official app or site yourself."
    sourceUrls:
      - "https://corp.zozo.com/information/20261120-482917/"
      - "https://aevus.jp/blog/karte-plaid-unauthorized-access-affected-companies-2026.html"
  - date: "2026-11-27"
    kind: "possible"
    summary: "Someone broke into the development environment of ZOZO. Orders, points, postal codes, shoe sizes and other data of up to about 5.94 million people may have leaked, without names or contact details, as well as images attached to gift cards for up to about 456,000 people. A leak from the live database was confirmed for one person."
    advice: "If you attached a photo to a gift card, check the notice you receive to see whether you are affected."
    sourceUrls:
      - "https://corp.zozo.com/information/20261127-029115/"
---
ZOZOTOWN is Japan's big online mall for fashion, selling clothes and shoes from more than 8,500 brands in one place. In the past year 13.55 million people bought something there. Tools that take the guesswork out of sizes, and "tsuke-barai", which lets you pay two months later, have drawn more and more people into buying clothes without visiting a shop.

Two things are worth knowing before you enjoy the convenience. First, shipping and fees are flat amounts that do not depend on the order, so small purchases become expensive. Second, in November 2026 two data leaks were disclosed one after the other, and one of them covers people who had already closed their accounts. This article uses public information to look at how to buy without losing money and what to do about the leaks.

## Service overview

:::fact
It goes back to Start Today, set up by Yusaku Maezawa in 1998. ZOZOTOWN itself opened in 2004. Since 2019 the company has been a subsidiary of Z Holdings, now LY Corporation (Business+IT). It carries more than 8,500 brands and over 900,000 items (App Store). In the year to September 2026, 13.55 million people bought something, 1.02 million more than a year earlier (WWDJAPAN).
:::

There is no monthly fee and there are no paid membership tiers. You pay the price of the item and these costs.

| Cost | Amount (tax included) | When it applies |
| --- | --- | --- |
| Shipping | ¥330 | Flat, whatever you spend |
| Same-day dispatch | ¥350 | When in a hurry. Arrives the next day at the earliest |
| Tsuke-barai fee | ¥330 | When you pay two months later |
| Cash-on-delivery fee | ¥330 | When you pay at the door |

:::fact
Shipping rose from ¥250 to ¥330 on April 1, 2024 (Netshop Tantosha Forum). Same-day dispatch reached 41 prefectures when Okinawa was added on October 30, 2025 (same source). The tsuke-barai fee is from ZOZOTOWN's own page, and the cash-on-delivery fee from Puchisuta (updated December 23, 2026).
:::

::scorecard

## What a ¥1,000 item really costs

Flat fees weigh most on cheap purchases. With tsuke-barai, ¥660 is added in total, shipping included.

| Item price | Paid by card | Paid by tsuke-barai | Added with tsuke-barai |
| --- | --- | --- | --- |
| ¥1,000 | ¥1,330 | ¥1,660 | 66% |
| ¥3,000 | ¥3,330 | ¥3,660 | 22% |
| ¥10,000 | ¥10,330 | ¥10,660 | 6.6% |

:::pull
Tsuke-barai is not free credit. On a ¥3,000 item, you pay a little over 10% of the price to wait two months.
:::

:::fact
Tsuke-barai can be used for orders under ¥100,000 including tax, and payment is due within two months of the purchase. If you miss the date, further use is restricted. From 15 days after the first due date, a collection fee of up to ¥297 is charged, up to four times (ZOZOTOWN).
:::

There are three ways to avoid losing money.

- **Order everything at once.** Three separate deliveries cost ¥990 in shipping. One costs ¥330.
- **Wait for a period of free shipping over ¥12,000.** It is a limited campaign and not always on. If you are not in a hurry, leave the items in the cart.
- **Do not use tsuke-barai to bridge the days until payday.** It tends only to make the bill two months from now bigger. Choose it when there is a reason, such as wanting to try the clothes on before paying.

:::fact
Free shipping on orders of ¥12,000 or more was offered several times in fiscal 2025. The company said it did little to raise the number of items people bought (Netshop Tantosha Forum, February and May 2026).
:::

## The 60 minutes and the 7 days after you order

You cannot know clothes until they arrive. Learn the time limits first, and a mistake costs less.

:::fact
You can cancel within 60 minutes of ordering, and only while the order is being prepared. Pre-orders and made-to-order items also have 60 minutes now. Second-hand items on ZOZOUSED, lucky bags and orders paid at a convenience store cannot be cancelled (Netshop Tantosha Forum, on the April 2024 change). Unused items can be returned within 7 days of arrival. Some items, such as underwear, swimwear and cosmetics, cannot (ZOZOTOWN).
:::

- Try things on the day they arrive. Do not cut off the tags, and keep the box and bag.
- If you are unsure about a size, check on the product page that the item can be returned before you put it in the cart.

## UX analysis

- **You can compare with clothes you bought before.** The measurements of something you already own appear next to those of the item on screen. One garment from your own wardrobe is a better ruler than the letter M.
- **Some items let you find a size from your height and weight.** They are called "multi-size" and come in finer steps than S, M and L.
- **You can now ask an AI.** On a product page it answers questions about the fabric or how the item differs from similar ones, and it sums up the reviews.
- **There are many discounts, and they hurry you.** News of coupons and limited-time sales arrives one after another. Save the item as a favourite and look again a day later, and you will buy less on impulse.

:::fact
The AI feature started on December 2, 2026 in the browser version. You need to log in. The app will follow later. What you tell it about your build, size and taste is used in later answers, and conversations are saved for each product (Netshop Tantosha Forum, EC no Mikata). The size comparison and multi-size are described in the App Store listing.
:::

Your build and weight are also things you may not want others to know. Telling the AI "I like a loose fit" or "my shoulders are broad" is enough to get a useful answer.

## November 2026: two data leaks

The two incidents have different causes and different contents. ZOZO says neither includes passwords or credit card details.

:::fact
**Disclosed on November 20: through KARTE, an outside tool.** [KARTE](/en/articles/karte), made by PLAID, shows each visitor messages chosen for them. It was broken into on November 13. For ZOZOTOWN, member IDs, ages, genders and postal codes of about 15.18 million people leaked, including people who had closed their accounts. A follow-up on December 9 raised the number to about 15.24 million (list by aevus). For about 47,000 of them the login name, email address and phone number leaked too. At WEAR, an app for posting outfits, it was the member IDs, ages and genders of about 13.93 million people, and among brand staff the member IDs, company names and names of about 24,000 (ZOZO's notice).
:::

:::fact
**Disclosed on November 27: from ZOZO's own development environment.** The company noticed the intrusion on October 21. Orders, points, gender, postal code, shoe size and other data of up to about 5.94 million people, kept in the development environment, may have leaked. Names, addresses, phone numbers and email addresses are not included. Images attached to gift message cards may have leaked for up to about 456,000 people (August 22, 2018 to October 21, 2026). It was confirmed that one person's login name, email address, phone number and other details leaked from the live database (ZOZO's notice).
:::

Looking only at the list of items, this may feel minor. But a message from someone who knows what you bought and for how much looks real.

- **Do not open links in emails, texts or calls that claim to be from ZOZO.** ZOZO says it never asks for passwords or card numbers this way. To check an order, open the app yourself.
- **If you use the same password elsewhere, change it.** Passwords did not leak this time, but assume that people whose login names and email addresses leaked are more likely to be targets of login attempts.
- **If you attached a photo of a face or a child to a gift card**, read the notice you receive to see whether you are affected.
- **Former members should read the notices too.** The first incident includes people who had left. You can ask ZOZO to stop using your data by post, with proof of identity (privacy policy).

:::guess
In the second case, 37 days passed between noticing and disclosing. Waiting until the investigation is finished makes a notice more accurate, but people who received fake emails in the meantime could not know why. For a company that holds the shopping history of so many people, telling them step by step what is known would probably protect trust better.
:::

## Tech stack

::techstack

Parts of ZOZOTOWN built in the 2000s are still running.

:::fact
The old system uses Microsoft's Classic ASP (VBScript) and SQL Server on the company's own servers. Microsoft announced the end of VBScript in May 2024. The payment part of the cart was rewritten in Java and Spring Boot, while the database stayed as it was. The team put leaving VBScript for certain within three years first, and chose a "modular monolith", which divides the inside of one application, over many small services (ZOZO talk, November 15, 2025).
:::

:::guess
They chose a form that would be finished by the deadline over the ideal one. What companies with old systems can learn seems to be this: do not rebuild everything at once, keep the database, and move first the parts that cannot be allowed to stop.
:::

## Business model

Most of the clothes on ZOZOTOWN do not belong to ZOZO.

:::fact
Brands hand over their goods, and ZOZO takes the photos, stores and ships them, deals with customers and takes a commission on what is sold (Business Insider Japan). In fiscal 2025 such consignment sales came to ¥492.7 billion, 95% of ZOZOTOWN's ¥516.6 billion (Netshop Tantosha Forum). The commission has been described as 20 to 40% of the selling price (EC no Mikata, March 2025). ZOZO does not publish the rate.
:::

Brands carry the risk of unsold stock, and ZOZO is paid only for what sells. In return the brands pay a high commission.

:::fact
For April to September 2026, revenue was ¥110.6 billion, up 5.1% from a year earlier, and operating profit ¥32.8 billion, up 5.6%. More people bought, but spending per person per year fell 3.4% to ¥40,951. An average shipment is worth ¥8,388 (WWDJAPAN). Advertising sold to brands brought in ¥11.8 billion in fiscal 2025 (Netshop Tantosha Forum).
:::

Operating profit is about 30% of revenue.

:::fact
Packing and delivery cost ¥37.86 billion in fiscal 2025 (LNEWS).
:::

:::guess
Divided by the value of goods sold, leaving out Lyst abroad, that is about 6%. For a shipment worth ¥8,388 it comes to roughly ¥500. The flat ¥330 does not cover it, and the rest is paid out of the commission from brands. When the company encourages you to order together, it is probably not only for your sake.
:::

:::guess
There are more buyers, and each spends less. In other words, people who buy only now and then are increasing. Getting them to buy more often is the company's next job, and coupons and AI advice are likely to grow. It is a good idea to turn notifications off on your side.
:::

It is growing abroad and outside clothing.

:::fact
In 2025 it bought Lyst, a British fashion search service, whose sales value for April to September 2026 rose 16.0% to ¥21.6 billion. Sales through its shops on LY Corporation's malls rose 11.7% to ¥38.4 billion (WWDJAPAN).
:::

## Summary

ZOZOTOWN pays off most when you buy several things at once in sizes you know. Compare the measurements with clothes you own, order once, pay by card, and try everything on the day it arrives.

If all you want is one ¥1,000 T-shirt on tsuke-barai, a shop nearby is cheaper. And if an urgent message arrives from ZOZO, do not tap the link; open the app. Remember these two things, and you can keep only the convenient part.
