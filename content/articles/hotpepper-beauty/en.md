---
service: "Hot Pepper Beauty"
title: "Why your usual salon vanished from search: an anatomy of Hot Pepper Beauty"
description: "Why a salon you know no longer comes up on Hot Pepper Beauty, Japan's widely used salon booking service, and how to open its page. We also look at the order of results, how to read reviews, points cut from 2% to 1% in January 2026, the rules for cancelling and Smart Payment, the new 1% charge to salons, and the rebuilding of the site, all from public information (as of December 28, 2026)."
lead: "Since the spring of 2026, a salon that pays no listing fee cannot be found on Hot Pepper Beauty even by name. In January of that year customers' points were halved, and salons began to pay 1% of what is spent through bookings. We first check how to reach your usual salon and how to book without losing out."
category: consumer-app
tags: [marketplace, search, points, advertising, payments]
publishedAt: "2026-12-28"
updatedAt: "2026-12-28"
lastVerified: "2026-12-28"
expires:
  - date: "2027-02-28"
    claim: "Check Recruit's third-quarter results for fiscal 2026 (expected in February) for beauty sales and any change to the 1% charge to salons. Also check the free plan and the point rate"
serviceUrl: "https://beauty.hotpepper.jp/"
vendor: "株式会社リクルート"
origin: "JP"
heroTheme: "hotpepper-beauty"
scores: { product: 4.0, ux: 3.5, tech: 4.0, business: 4.5 }
techStack:
  - layer: "Website"
    name: "Java 17 + Spring Boot"
    confidence: confirmed
    evidence: "Slides of 2025 describe the move since 2022 from Java 8 and an in-house framework"
    evidenceUrl: "https://speakerdeck.com/recruitengineers/techcon2025-nakazato"
  - layer: "API for the apps"
    name: "Kotlin"
    confidence: confirmed
    evidence: "The same slides say the layer that gathers answers for the apps (BFF) is written in Kotlin"
    evidenceUrl: "https://speakerdeck.com/recruitengineers/techcon2025-nakazato"
  - layer: "Checks when switching"
    name: "Karate, reg-cli"
    confidence: confirmed
    evidence: "The same slides describe comparing pictures of old and new screens, and their traffic, by machine"
    evidenceUrl: "https://speakerdeck.com/recruitengineers/techcon2025-nakazato"
  - layer: "Android app"
    name: "Kotlin + Dagger"
    confidence: confirmed
    evidence: "A tech blog post of 2018 explains the design and parts of the rebuild. No public statement on the present setup was found"
    evidenceUrl: "https://techblog.recruit.co.jp/article-1071/"
sources:
  - label: "&SOL hair salon: notice that it no longer appears in search (March 2026, in Japanese)"
    url: "https://hair-ansol.net/hotpepperbeauty-siyouhenkou-20260328"
    accessedAt: "2026-12-28"
  - label: "airchair: the end of the free listing plan and what follows (in Japanese)"
    url: "https://airchair.co.jp/hotpepper-beauty-free-plan-end/"
    accessedAt: "2026-12-28"
  - label: "Beauty Web: how search results are ordered (2024-02-08, in Japanese)"
    url: "https://beauty-web.jp.net/news/hotpepper-displayorder/"
    accessedAt: "2026-12-28"
  - label: "Rakuraku Blog: how reviews are checked and how long it takes (in Japanese)"
    url: "https://rakublog.i-media.jp/blog/hotpepper-review-rules.html"
    accessedAt: "2026-12-28"
  - label: "Recruit Points: earning and using points at Hot Pepper Beauty (in Japanese)"
    url: "https://point.recruit.co.jp/pontaweb/partner/beauty_hotpepper/"
    accessedAt: "2026-12-28"
  - label: "Michibito: the 1% charge on top of listing fees and the change of the point rate (in Japanese)"
    url: "https://michibito.io/column/hotpepper-gmv-renkou-kakin"
    accessedAt: "2026-12-28"
  - label: "Order Calendar: missed bookings and the deadline for cancelling (in Japanese)"
    url: "https://order-calendar.jp/guide/hotpepper-mudan-cancel/"
    accessedAt: "2026-12-28"
  - label: "Booking system comparison site: how Smart Payment works (2026, in Japanese)"
    url: "https://reservation-system-comparison.info/column/hotpepperbeauty-smartpayment/"
    accessedAt: "2026-12-28"
  - label: "Recruit: counselling questions before the visit (2026-11-18, in Japanese)"
    url: "https://www.recruit.co.jp/newsroom/pressrelease/2026/1118_149509.html"
    accessedAt: "2026-12-28"
  - label: "Recruit: rebuilding Hot Pepper Beauty (talk slides, 2025, in Japanese)"
    url: "https://speakerdeck.com/recruitengineers/techcon2025-nakazato"
    accessedAt: "2026-12-28"
  - label: "Recruit Tech Blog: rebuilding the Android app (2018-03-22, in Japanese)"
    url: "https://techblog.recruit.co.jp/article-1071/"
    accessedAt: "2026-12-28"
  - label: "Recruit Holdings: third-quarter results briefing for fiscal 2025 (2026-02-09, in Japanese)"
    url: "https://recruit-holdings.com/ja/ir/library/upload/recruit_202603Q3_call-transcript_jp/"
    accessedAt: "2026-12-28"
  - label: "Recruit Holdings: second-quarter results briefing for fiscal 2026 (in Japanese)"
    url: "https://recruit-holdings.com/ja/ir/library/upload/Recruit_202703Q2_call-transcript_jp.html"
    accessedAt: "2026-12-28"
  - label: "beautopia: about ¥1.1 trillion of payments, some 40% of the market (2026-02-10, in Japanese)"
    url: "https://www.beautopia.jp/198569/"
    accessedAt: "2026-12-28"
---
You type in the name of your usual hair salon, and the screen says that no salon was found. It has not necessarily closed. Since the spring of 2026, salons that pay no listing fee no longer appear in Hot Pepper Beauty's search. Their pages still exist, and you can book if you know how to open them. This article first checks how to find a salon, the rules for points and payment, and what to watch for when you cancel. It then looks at the flow of money behind the change.

## Service overview

Hot Pepper Beauty is a Japanese service for finding and booking hair salons, nail and eyelash studios, beauty treatments and massage. Recruit runs it, and it is free for the people who book.

:::fact
It started in April 2007, and as of January 2025 it took 190 million bookings a year (a talk by Recruit). Payments made through the service came to about ¥1.1 trillion in fiscal 2024. That is some 40% of a beauty salon market of about ¥2.7 trillion (beautopia, February 10, 2026).
:::

Divide ¥1.1 trillion by 190 million, and one booking averages about ¥5,800. The figure is built from everyday visits: a haircut, a repair of eyelash extensions.

:::pull
The salons at the top of the results are not in order of reputation, but in order of the listing plan they pay for.
:::

::scorecard

## When your usual salon does not come up

:::fact
Since March 26, 2026, salons on the free listing plan no longer appear in searches inside the service, even if you type their exact name. The pages remain and can be opened from your booking history, your bookmarks or a link on the salon's own site (notice by the salon &SOL). For salons newly listed for free, the same had applied since April 2025 (airchair).
:::

If you cannot find a salon you know, try these in order.

1. Open your booking history in Hot Pepper Beauty. If you have booked there even once, you can get in from it.
2. Open the salon's website or Instagram and look for a booking link.
3. Call the salon. Some take bookings directly by phone or through their own LINE account.

When you find it, **bookmark it on the spot**. After that you need no search.

For the salon, staying on the free plan means that new customers cannot find it. The smaller the salon, the more it has to choose between a paid plan and taking bookings on its own site or social media.

## What decides who comes first

:::fact
When you search by area, the order is based on the listing plan, the most expensive first. "Standard" and "recommended" work the same way. The ranking by review scores ended in July 2023 (an agency that sells listings, February 2024).
:::

The salons at the top are the ones that pay more for advertising. That is not wrong in itself, but do not read it as "popular". To find one that suits you, narrow the list with words instead of reading an area from the top. Type what you want in the free search box, such as hair straightening, a private room or coming with a child, and salons on small plans rise more easily.

### How to read the reviews

:::fact
Only people who booked through Hot Pepper Beauty and went can write a review. Every review is checked before it appears, which takes 2 to 10 business days. Low scores are published too, and as a rule they are not removed at the salon's request. They stay for two years (Rakuraku Blog, based on the help pages for salons).
:::

As people who did not visit cannot write, pranks are rarer than in the reviews of a map service. Look less at the score than at **what people with your kind of hair or your kind of request wrote**, and at the salon's replies. The care taken in a reply shows how it deals with a problem.

## Points were halved in January 2026

:::fact
The basic rate went from 2% to 1% for bookings from January 29, 2026 (Michibito). Points are counted on the price before consumption tax and arrive on the seventh day, counting the day of the visit, or later. You can use them only while booking, in units of 100. You cannot add them once the booking is fixed, and if the bill turns out lower on the day, the difference is not returned (Recruit's guide to its points).
:::

A treatment of ¥8,000 earns about 72 points. As you can only use them from 100, one visit is not enough. They are no longer a reason to choose a salon.

Coupons make a bigger difference. The same salon has different prices for first-time and returning customers. Look at the price of the coupon for the second visit onwards before you book, and you know what it will cost to keep going.

## When you cancel

| When | What to do |
| --- | --- |
| Up to the day before | Cancel on My Page |
| On the day, or after the salon's deadline | Call the salon |
| You did not go and did not say so | A cancellation fee by the salon's rules |

:::fact
Each salon sets its own deadline, and some close earlier than the day before. If you fail to appear without notice twice in a year at the same salon, you can no longer book it online. For the service as a whole, the rules only say "several times" (Order Calendar, based on the official help and terms).
:::

If you feel ill or the trains stop, **make one call before the time of the booking**. Whether you gave notice changes how you are treated afterwards.

### If you booked with Smart Payment

:::fact
You register a card when you book and leave without stopping at the till. It began in January 2023. If you do not appear and gave no notice, the salon can charge its cancellation fee to the card. After booking, you cannot change the way you pay on the site (a comparison site for booking systems).
:::

For salons it is protection against people who do not come. For you, it means reading the cancellation rules on the salon's page before you register a card. If you would rather pay in cash, ask at the salon on the day.

## UX analysis

:::fact
On November 18, 2026 it added a way to answer the salon's questions on your phone before the visit. The salon decides the questions. In the surveys behind it, 88.4% of hair salons that use such a form did so on paper, and 63.0% of customers wanted to fill it in online (Recruit).
:::

It is hard to put the hair you want into words after you sit down. If you can write at home while looking at photos, the talk on the day is shorter. You can also mention things that are awkward to say, such as a past skin reaction to chemicals, or that you would rather not chat.

:::guess
If people have to write the same answers for every booking, it will become a chore. Whether it lasts probably depends on whether past answers are kept and can be used at other salons.
:::

## Tech stack

::techstack

:::fact
The website was built with Java 8 and a framework used only inside the company. Since 2022 it has been moving to Java 17 and Spring Boot, screen by screen. The coupon screen went first, in August 2024, and changes to its filters now take about 30% less work. The apps were rebuilt between 2016 and 2018, and the API for the apps was split into two layers by 2021 (a talk by Recruit).
:::

The point of this approach is not to rebuild everything at once but to start with the screens that change most often. Pictures of the old and new screens are compared by machine, and even the targets of links are checked before a switch. It is a careful way to replace the inside of a service without stopping 190 million bookings a year.

## Business model

Booking is free, and the salons pay. For a long time that meant a monthly listing fee.

:::fact
Since January 2026 Recruit has also received 1% of the payments made through the service, on top of the listing plan. It expects this to add about ¥12 billion to beauty sales in the next fiscal year. Sales had fallen from nearly 20% of those payments in fiscal 2016 to a little over 10%. It says it does not charge only by results because whether customers return also depends on the stylist's skill and manner (Recruit Holdings results briefing, February 9, 2026).
:::

With one booking of ¥8,000, the salon pays ¥80 more. It is small each time, but it grows for salons with many bookings.

:::fact
Growth in beauty lifted sales of Recruit's lifestyle area by 10.1% in July to September 2026 (the company's second-quarter briefing). Meanwhile 235 hair salons went bankrupt in 2025, a record for the second year running (Michibito, citing Teikoku Databank).
:::

:::guess
The 1% charge to salons and the halving of customers' points both began in January 2026. We found no statement by the company about a link. Even so, both point the same way: less goes back to customers, and more comes in from salons.

Taking free salons out of the search also adds a reason to move to a paid plan. With 40% of the market in hand, the weight appears to be moving from gathering people to collecting from them. Recruit says that raising the rate is not the aim, but also that it will keep exploring it while watching what salons need.
:::

## Verdict

- **You have a usual salon**: open its page from your booking history and bookmark it. Try its own site or the phone too.
- **You are looking for a new one**: type what you want and narrow the list, rather than reading from the top.
- **Price decides**: look at the coupon for the second visit onwards, not at the points.
- **You cannot go**: always say so before the time of the booking.

If you also book hotels with Recruit, see the kinds of points and their expiry in the [Jalan article](/en/articles/jalan). How restaurants are ordered in search is covered in the [Tabelog article](/en/articles/tabelog).
