---
service: "Tabelog"
title: "3.2 is not a low score: dissecting the scores and search order of Tabelog"
description: "Tabelog, with 91.53 million monthly users, is where Japan reads restaurant reviews and books tables. We look at why 97% of scores are below 3.5, how paid services affect the \"standard\" search order, what restaurants pay each month and per guest, what to do about two data leaks disclosed in the autumn of 2026, and the takeover battle between EQT and LINE Yahoo (as of December 23, 2026)."
lead: "The score is not the average of the reviews, and the first search results are not in order of taste. Use it without knowing this, and you throw away 97% of restaurants and read ads from the top down. In the autumn of 2026 two data leaks were disclosed, and the takeover battle for its owner is running to the end of the year. It pays to know how it works before you rely on its 93 million reviews."
category: consumer-app
tags: [restaurant, search, marketplace, advertising, mobile-app]
publishedAt: "2026-12-23"
updatedAt: "2026-12-28"
lastVerified: "2026-12-23"
expires:
  - date: "2027-01-15"
    claim: "EQT's tender offer for Kakaku.com is written as open until December 28, 2026, and LY Corporation's side as newly proposing ¥3,850 a share. Check whether either succeeded or was extended, and rewrite the takeover section and the lead"
  - date: "2027-03-31"
    claim: "Check that the restaurant plans and per-guest fees, the Premium price (¥400 a month in the app) and the ¥440 fee for foreign guests have not changed"
serviceUrl: "https://tabelog.com/"
vendor: "Kakaku.com, Inc."
origin: "JP"
heroTheme: "tabelog"
scores: { product: 4.0, ux: 3.5, tech: 3.5, business: 4.5 }
techStack:
  - layer: "Web framework"
    name: "Ruby on Rails"
    confidence: confirmed
    evidence: "The official tech blog (2025-12-24) says it moved from ASP and SQL Server to Rails and MySQL in October 2007"
    evidenceUrl: "https://tech-blog.tabelog.com/entry/advent-calendar-20251224"
  - layer: "Database and messaging"
    name: "MySQL / Apache Kafka / Debezium"
    confidence: confirmed
    evidence: "The official tech blog (2022-10-31) says Debezium picks up changes in MySQL and Kafka carries them to search and other systems"
    evidenceUrl: "https://tech-blog.tabelog.com/entry/debezium-usecases-in-tabelog"
  - layer: "API"
    name: "GraphQL"
    confidence: confirmed
    evidence: "The official tech blog (2025-06-25) says Tabelog Note, a tool for restaurants, uses GraphQL"
    evidenceUrl: "https://tech-blog.tabelog.com/entry/graphql-schema-as-shared-language"
  - layer: "Hosting"
    name: "Kubernetes / on-premises / Google Cloud"
    confidence: confirmed
    evidence: "The official tech blog (2024-11-26) describes a move to Kubernetes inside its data centre, with logs collected in Google Cloud"
    evidenceUrl: "https://tech-blog.tabelog.com/entry/tabelog-kubernetes-migration"
  - layer: "Monitoring"
    name: "New Relic / Prometheus"
    confidence: confirmed
    evidence: "The official tech blog (2023-10-19) says metrics gathered with Prometheus are kept and watched in New Relic"
    evidenceUrl: "https://tech-blog.tabelog.com/entry/monitoring-on-premise-kubernetes"
sources:
  - label: "Tabelog: how scores and rankings work (in Japanese)"
    url: "https://tabelog.com/help/score/"
    accessedAt: "2026-12-23"
  - label: "App Store: Tabelog (numbers of restaurants and reviews, Premium price)"
    url: "https://apps.apple.com/jp/app/%E9%A3%9F%E3%81%B9%E3%83%AD%E3%82%B0-%E3%81%8A%E3%81%84%E3%81%97%E3%81%84%E3%81%8A%E5%BA%97-%E3%81%8C%E8%A6%8B%E3%81%A4%E3%81%8B%E3%82%8B%E3%82%B0%E3%83%AB%E3%83%A1%E3%82%A2%E3%83%97%E3%83%AA/id763377066?l=en"
    accessedAt: "2026-12-23"
  - label: "Kakaku.com half-year report (April to September 2026, PDF, in Japanese)"
    url: "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100ZBT9.pdf"
    accessedAt: "2026-12-23"
  - label: "Tabelog: paid plans for restaurants (in Japanese)"
    url: "https://owner.tabelog.com/home/pr/"
    accessedAt: "2026-12-23"
  - label: "Tabelog: special terms for the PR service (in Japanese)"
    url: "https://tabelog.com/help/special_instructions_for_pr_service/"
    accessedAt: "2026-12-23"
  - label: "Money Forward: Tabelog plans and reservation fees (updated 2026-04-01, in Japanese)"
    url: "https://biz.moneyforward.com/restaurant/basic/2208/"
    accessedAt: "2026-12-23"
  - label: "ITmedia NEWS: the \"standard\" search order is an ad slot (2016-09-08, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/1609/08/1160908116/"
    accessedAt: "2026-12-23"
  - label: "Tabelog: terms of use (revised 2026-02-17, in Japanese)"
    url: "https://tabelog.com/help/rules/"
    accessedAt: "2026-12-23"
  - label: "ScanNetSecurity: intrusion into the development and staging environments (2026-12-15, in Japanese)"
    url: "https://scan.netsecurity.ne.jp/article/2026/12/15/57048.html"
    accessedAt: "2026-12-23"
  - label: "ScanNetSecurity: intrusion at Kakaku.com, follow-up (2026-12-22, in Japanese)"
    url: "https://scan.netsecurity.ne.jp/article/2026/12/22/57122.html"
    accessedAt: "2026-12-23"
  - label: "EnterpriseZine: leak at the email delivery contractor (2026-11-06, in Japanese)"
    url: "https://enterprisezine.jp/news/detail/25435"
    accessedAt: "2026-12-23"
  - label: "Keiyaku Watch: the appeal ruling in the Tabelog case (in Japanese)"
    url: "https://keiyaku-watch.jp/?p=34460"
    accessedAt: "2026-12-23"
  - label: "Timeline of the Hanryumura v. Kakaku.com case (in Japanese)"
    url: "https://scrapbox.io/jcomp/%E9%9F%93%E6%B5%81%E6%9D%91%E5%AF%BE%E3%82%AB%E3%82%AB%E3%82%AF%E3%82%B3%E3%83%A0%E9%A3%9F%E3%81%B9%E3%83%AD%E3%82%B0"
    accessedAt: "2026-12-23"
  - label: "Tabelog Tech Blog: the early rebuild, and AI (2025-12-24, in Japanese)"
    url: "https://tech-blog.tabelog.com/entry/advent-calendar-20251224"
    accessedAt: "2026-12-24"
  - label: "Tabelog Tech Blog: the move to Kubernetes (2024-11-26, in Japanese)"
    url: "https://tech-blog.tabelog.com/entry/tabelog-kubernetes-migration"
    accessedAt: "2026-12-24"
  - label: "Tabelog Tech Blog: how it uses Debezium (2022-10-31, in Japanese)"
    url: "https://tech-blog.tabelog.com/entry/debezium-usecases-in-tabelog"
    accessedAt: "2026-12-24"
  - label: "The Shashi: history and results of Tabelog (in Japanese)"
    url: "https://the-shashi.com/tse/2371/decisions/tabelog-2005/"
    accessedAt: "2026-12-23"
  - label: "The Shashi: the takeover battle for Kakaku.com (2026, in Japanese)"
    url: "https://the-shashi.com/tse/2371/decisions/buyout-battle-2026/"
    accessedAt: "2026-12-23"
  - label: "Business+IT: the board recommends the EQT offer (2026-12-12, in Japanese)"
    url: "https://www.sbbit.jp/article/cont1/189232"
    accessedAt: "2026-12-23"
  - label: "Terms and period of the tender offer for Kakaku.com (December 2026, in Japanese)"
    url: "https://kabukiso.com/apply/tob/2026/kakaku.html"
    accessedAt: "2026-12-23"
  - label: "Business Wire: 2 million downloads of the multilingual app (2026-05-07)"
    url: "https://www.businesswire.com/news/home/20260507560248/en/2-Million-Downloads-in-Six-Months-Tabelogs-Multilingual-App-Solves-Critical-Dining-Pain-Points-for-Travelers-to-Japan"
    accessedAt: "2026-12-23"
  - label: "Real Japan Guide: fees and cancellations in the English version (checked October 2026)"
    url: "https://real-japan-guide.com/tabelog-english-reservations-fees-cancellation-2026/"
    accessedAt: "2026-12-23"
  - label: "Tabelog: reservation terms for inbound tourists"
    url: "https://tabelog.com/en/help/reservation_rules"
    accessedAt: "2026-12-23"
  - label: "Tabelog Help: cancelling a card payment (in Japanese)"
    url: "https://help.tabelog.com/%E3%82%AF%E3%83%AC%E3%82%B8%E3%83%83%E3%83%88%E3%82%AB%E3%83%BC%E3%83%89%E6%B1%BA%E6%B8%88%E3%81%AE%E5%A0%B4%E5%90%88%EF%BC%88%E8%A7%A3%E7%B4%84%EF%BC%89-664d9a9d52bdca001d1d37fa"
    accessedAt: "2026-12-23"
  - label: "coki: LY Corporation's side offers ¥3,850 a share for Kakaku.com (2026-12-25, in Japanese)"
    url: "https://coki.jp/article/column/104358/"
    accessedAt: "2026-12-28"
aiTraining:
  plans:
    - name: "Tabelog (members)"
      use: unstated
  note: "The terms of use (revised 2026-02-17) do not say whether posted reviews and photos are used to train AI. They do give Kakaku.com a free licence to copy and adapt them"
  sourceUrls:
    - "https://tabelog.com/help/rules/"
incidents:
  - date: "2026-11-05"
    kind: "leaked"
    via: "Arara, an email delivery contractor"
    summary: "About 5.7 million records with email addresses of people using Tabelog, Kakaku.com, Sumaity, Kyujin Box and icotto leaked. The text of emails was not included."
    advice: "Watch for fake emails aimed at users of this service. Do not open links; go to the official app or site yourself."
    sourceUrls:
      - "https://enterprisezine.jp/news/detail/25435"
  - date: "2026-12-10"
    kind: "leaked"
    summary: "A development and test environment was broken into and part of a database was taken. About 85,000 records hold a name, email address or phone number, about 61,000 of them users'. Card details were not included."
    advice: "Watch for fake emails aimed at users of this service. Do not open links; go to the official app or site yourself."
    sourceUrls:
      - "https://scan.netsecurity.ne.jp/article/2026/12/15/57048.html"
      - "https://scan.netsecurity.ne.jp/article/2026/12/22/57122.html"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Tabelog Premium", monthly: 400 }
  note: "This is the price inside the app. Finding and booking restaurants is free."
  sourceUrls:
    - "https://apps.apple.com/jp/app/%E9%A3%9F%E3%81%B9%E3%83%AD%E3%82%B0-%E3%81%8A%E3%81%84%E3%81%97%E3%81%84%E3%81%8A%E5%BA%97-%E3%81%8C%E8%A6%8B%E3%81%A4%E3%81%8B%E3%82%8B%E3%82%B0%E3%83%AB%E3%83%A1%E3%82%A2%E3%83%97%E3%83%AA/id763377066?l=en"
cancellation:
  plan: "Tabelog Premium (paid by card)"
  ends: period-end
  refund: unstated
  note: "It works to the end of the month you cancel in. If you cancel during the free trial, it stops at once, so if you are only trying it, cancel near the end of the trial."
  sourceUrls:
    - "https://help.tabelog.com/%E3%82%AF%E3%83%AC%E3%82%B8%E3%83%83%E3%83%88%E3%82%AB%E3%83%BC%E3%83%89%E6%B1%BA%E6%B8%88%E3%81%AE%E5%A0%B4%E5%90%88%EF%BC%88%E8%A7%A3%E7%B4%84%EF%BC%89-664d9a9d52bdca001d1d37fa"
---
Tabelog is where people in Japan read reviews and scores of restaurants and then book a table. For a business dinner, a child's birthday or lunch on a trip, many people look at the score before they decide.

But are they reading the score correctly? A 3.2 is not a low mark. And the order in which results first appear is not the order of taste. This article uses public information to look at how scores and order work, what restaurants pay, and what to do about two data leaks disclosed in the autumn of 2026.

## Service overview

:::fact
Tabelog began in March 2005 and added a paid service for restaurants in April 2009 (The Shashi). It lists more than 900,000 restaurants, of which over 84,000 can be booked online. It holds over 93 million reviews and 240 million photos (App Store, version of November 30, 2026). In September 2026 it had 91.53 million monthly users (Kakaku.com half-year report).
:::

Diners can do almost everything for free. It is mainly the restaurants that pay.

| | Free | Tabelog Premium (¥400 a month in the app) |
| --- | --- | --- |
| Searching, reviews, online booking | Yes | Yes |
| Ranking view in the app | No | Yes |
| Discount coupons | Some | Premium-only ones too |
| Ads | Shown | Not shown |

:::fact
Premium can be tried free for the first month (30 days). The price includes tax and may change (App Store).
:::

If you do not look for a restaurant even once a month, the free version is enough. If you want to try Premium, start in a month with a trip or several dinners, so that the free month is used in full.

::scorecard

## How to read the score

A Tabelog score is not the average of its reviews.

:::fact
Each reviewer carries a weight, called influence, which is set per type of cuisine from things such as how much they eat out. Ratings from people suspected of paid reviews, from restaurant staff, from Tabelog employees and from food celebrities do not count towards the score. A restaurant with only two or three reviews rarely gets a high one. Scores are recalculated twice a month, on the first and third Tuesday. The details of the calculation are not public (Tabelog).
:::

:::fact
Counted by restaurants, scores are spread like this (Tabelog).

| Score | Share of restaurants |
| --- | --- |
| 4.00 or higher | About the top 0.07% |
| 3.50 to 3.99 | About the top 3% |
| Below 3.50 | About 97% |
:::

A 3.2 out of 5 sounds like 64 out of 100. In fact 97% of restaurants do not reach 3.5. If you rule out everything below that, you throw nearly all of them away.

- **3.5 and above** is a restaurant that seldom disappoints. Use it for business dinners and anniversaries.
- **3.0 to 3.4** is a normal restaurant. Choose here by what the reviews say and by the photos, not by the number.
- **A restaurant with only a few reviews** may simply have a score that has not moved yet. Do not judge a new place by a low number.

:::pull
A 3.2 does not mean a bad restaurant. It means the score has not said much about it yet.
:::

## The order is not the order of taste

The order selected when you first search is called "standard".

:::fact
Paying does not change a restaurant's score. The standard order, however, is affected by paid services, as Tabelog itself explains (Tabelog). The terms of its PR service also say that member restaurants are placed higher in standard search results. In 2016 the company described this order as an ad slot, and it was pointed out that the screen did not say so (ITmedia NEWS).
:::

The right way to read a restaurant near the top of the standard order is "it pays, and it matches what I am looking for". That does not make it bad. It does not make it the best match either.

- To see restaurants by score, change the order. In the app, the ranking view needs Premium.
- If you stay with the standard order, look at the second and third pages too.
- If you already know the name of the restaurant, the order does not matter.

## UX analysis

- **The number of reviews takes away the fear of choosing badly.** Among 240 million photos are not only dishes but the space between tables, steps at the entrance and high chairs. Conditions the score does not show can be checked there.
- **Booking ends without a phone call.** You can get a table at midnight, whatever the opening hours.
- **The reason for a score is hidden.** How influence is set is not published in detail. That is needed to prevent manipulation, but a restaurant whose score drops has nothing to fix.
- **The screen does not explain "standard".** A first-time user takes it that the best comes first. The design costs people who do not know.

## What restaurants pay

:::fact
The monthly prices of the paid plans, before tax, are as follows (Tabelog).

| Plan | Monthly | Main content |
| --- | --- | --- |
| Light | ¥10,000 | Edit the page, remove ads from it |
| Basic | ¥25,000 | Priority in standard search, ads on pages of nearby restaurants |
| Premium 5 | ¥50,000 | The above plus seven boosted peak-time slots a week, and support |
| Premium 10 | ¥100,000 | Fourteen boosted peak-time slots a week |

Contracts run for 6 or 12 months, renew automatically and in principle cannot be ended early (special terms for the PR service). On top of that, each guest who books online costs the restaurant ¥100 at lunch and ¥200 at dinner (Money Forward, updated April 2026).
:::

Take a restaurant on Basic with 200 dinner guests a month from online bookings. To the ¥25,000 monthly fee it adds ¥200 for each of 200 guests, ¥40,000, for a total of ¥65,000.

Those who book get V Points: 50 per person at dinner and 10 at lunch. If you want to support a small place you visit often, booking by phone is one way. The fee then stays with the restaurant.

## What the court case asked

:::fact
In May 2019 Tabelog changed how it calculates scores. Hanryumura, which runs a chain of yakiniku restaurants, sued Kakaku.com, saying the scores of chain restaurants had been lowered unfairly and it had lost customers. On June 16, 2022 the Tokyo District Court found an abuse of a superior position, which antitrust law forbids, and ordered ¥38.4 million to be paid. On January 19, 2024 the Tokyo High Court reversed this. It held that the change had a reasonable purpose and that the disadvantage was not especially serious (Keiyaku Watch). In March 2026 the Supreme Court was reported to have declined to hear the appeal (timeline of the case).
:::

:::guess
The company won, but the arrangement has not changed: the side that decides the scores also takes advertising money from restaurants. That is probably why it states so plainly that money does not affect scores, and even publishes the days on which they are recalculated. The doubt has to be answered again and again.
:::

## Autumn 2026: two data leaks

:::fact
**Disclosed on November 5.** The systems of Arara, a contractor that sends email for the company, were accessed without permission, and about 5.7 million records including email addresses leaked. Five services are affected: Tabelog, Kakaku.com, Smaity, Kyujin Box and icotto. The text of emails is not included. Kakaku.com says it will not go back to this contractor and will switch to another (EnterpriseZine).

**Disclosed on December 10.** Someone broke into the environment used to build and test Tabelog, and part of a development database was taken. About 85,000 records contain a name, an email address or a phone number: about 61,000 of users, 9,000 of restaurants and 15,000 of employees. They include made-up test data and duplicates. The company noticed on October 15 and took about two months to disclose it. No intrusion into the live service has been confirmed, and no credit card data is included (ScanNetSecurity).
:::

These are two separate incidents. The reports we read do not mention leaked passwords. Three things are worth doing if you use Tabelog.

- Do not open links in emails or texts that claim to be from Tabelog or Kakaku.com. Check in the app instead.
- If a message rushes you to "confirm a booking" or "register your card again", call the restaurant yourself on its own number.
- Close accounts you no longer use.

## Tech stack

::techstack

:::fact
The present foundation dates from October 2007, when the site was rebuilt on Ruby on Rails. The switch failed three times and succeeded on the fourth. Tabelog has grown it ever since and still runs it in its own data centre. When a restaurant's details change, Kafka carries the change to search and other systems. Developers also use Cursor, Devin and Claude Code (Tabelog Tech Blog).
:::

The way in for the December incident was not this live system.

:::fact
The target was a gateway facing the internet, through which an outside development partner connected to the development environment. The attacker got past a restriction by IP address and planted a malicious program (ScanNetSecurity).
:::

:::guess
When records resembling live data sit in a development environment, real information leaves through the least protected door. Anyone who builds services can learn from this. The surest defence is probably to make test data fictional from the start.
:::

## Business model

:::fact
Tabelog's revenue for April to September 2026 was ¥22.18 billion, up 17.1% from the same period a year earlier. Its profit was ¥12.90 billion, up 18.8%. More restaurants took paid contracts and more people booked online (Kakaku.com half-year report).
:::

That leaves about 58% of revenue as profit. Users write the reviews for free, and restaurants pay for the customers who come to read them.

:::fact
Kakaku.com may use the reviews and photos you post free of charge, without limits on place or time. It may summarise them or crop photos. Other people may not use them without permission. The terms do not say whether they are used to train AI (terms of use, revised February 17, 2026).
:::

Travellers from abroad are where it is growing.

:::fact
The multilingual app, which takes bookings in English, Traditional Chinese and Korean, had been downloaded 2 million times by the end of April 2026 (Business Wire). When a booking is confirmed, the guest pays a fee of ¥440 per person. It is not returned if you cancel for your own reasons (Real Japan Guide, reservation terms).
:::

In the Japanese version, diners do not pay. If you live in Japan and are going out with a visiting friend, booking the table yourself in the Japanese version avoids the fee.

## Where the takeover battle stands

:::fact
On May 13, 2026, the investment firm EQT began a tender offer for Kakaku.com at ¥3,000 a share. LY Corporation, which runs [LINE](/en/articles/line), and Bain Capital countered with higher prices, and EQT raised its own step by step (The Shashi). After it reached ¥3,750 on December 9, the board on December 11 went back to recommending that shareholders accept, and ended its review of the rival plan (Business+IT). The offer was extended to December 28 (summary of the offer). Just before that, on December 23, LY Corporation's side proposed ¥3,850 a share, and Kakaku.com says it is considering the proposal, so the contest may run into the new year (coki).
:::

If the offer succeeds, Kakaku.com leaves the stock market. The screens people use will not change overnight.

:::guess
A buyer has to earn back what it paid. The room for higher prices seems to be, in this order, the monthly fees and booking fees of restaurants, the fee for foreign guests, and Premium. If ads grow to the point where reviews become hard to read, the people who wrote them for free will leave. What Tabelog is worth lies in their 93 million reviews.
:::

## Summary

A score below 3.5 is a normal restaurant. The standard order has advertising mixed in. Remembering these two things is enough to make fewer bad choices.

For an important dinner, sort by score, read the newest reviews first and check the seats in the photos. For an everyday meal, choose among the threes by the photos and by what people wrote. When you find a place you like, call it directly next time. For you and for the restaurant, that is the best way to use Tabelog.
