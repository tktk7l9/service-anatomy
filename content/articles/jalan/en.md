---
service: "Jalan.net"
title: "It knows the nights you will be away: an anatomy of Jalan.net"
description: "Jalan.net is the second most used site for booking hotels in Japan. We look at the two intrusions announced in December 2026, whose data may have leaked and what to check, why half of your points vanish after a year, the coupon calendar, the rules for changing a booking, what hotels pay, and how the app was rebuilt, all from public information (as of December 28, 2026)."
lead: "In December 2026 Jalan.net stopped taking bookings twice because of unauthorised access. The records that may have leaked include where people were going to stay, and when. We start with how to tell whether you are affected, and then go through points, coupons and the rules for changing a booking."
category: consumer-app
tags: [travel, marketplace, loyalty, security, privacy]
publishedAt: "2026-12-28"
updatedAt: "2026-12-28"
lastVerified: "2026-12-28"
expires:
  - date: "2027-01-31"
    claim: "The article says no public explanation of how the intruders got in was found. Check whether more has been announced"
  - date: "2027-03-31"
    claim: "The end of Hokkaido Jalan with the March 2027 issue is described as something to come. Rewrite it as past"
serviceUrl: "https://www.jalan.net/"
vendor: "株式会社リクルート"
origin: "JP"
heroTheme: "jalan"
scores: { product: 4.0, ux: 3.5, tech: 3.5, business: 4.0 }
techStack:
  - layer: "Core of the booking site"
    name: "Java + Oracle Database (on-premises)"
    confidence: confirmed
    evidence: "AWS seminar slides of June 2022 say Jalan.net runs on the company's own equipment with Java and Oracle. No public statement on its state in 2026 was found"
    evidenceUrl: "https://speakerdeck.com/recruitengineers/atupudetoshao-jie-totiyotupiridivedeepsuruawsfalseshi-jian-di-19hui"
  - layer: "Search for free rooms"
    name: "Amazon ECS + Aurora MySQL"
    confidence: confirmed
    evidence: "The same slides say the search was split into a separate system on AWS built with ECS and Aurora (MySQL)"
    evidenceUrl: "https://speakerdeck.com/recruitengineers/atupudetoshao-jie-totiyotupiridivedeepsuruawsfalseshi-jian-di-19hui"
  - layer: "Copying data"
    name: "AWS DMS + Direct Connect"
    confidence: confirmed
    evidence: "The same slides describe copying from Oracle to MySQL without stopping, with changes following in about a minute on average"
    evidenceUrl: "https://speakerdeck.com/recruitengineers/atupudetoshao-jie-totiyotupiridivedeepsuruawsfalseshi-jian-di-19hui"
  - layer: "Smartphone apps"
    name: "Flutter"
    confidence: confirmed
    evidence: "Slides from a 2025 technology conference describe moving from separate iOS and Android code to Flutter"
    evidenceUrl: "https://speakerdeck.com/recruitengineers/techcon2025-kiriyama"
  - layer: "Hotel search chat (beta)"
    name: "Azure OpenAI Service"
    confidence: confirmed
    evidence: "An article of May 2023 says the AI chat uses Azure OpenAI Service. Its current setup could not be confirmed"
    evidenceUrl: "https://www.itmedia.co.jp/news/articles/2305/31/news190.html"
sources:
  - label: "TRAICY: unauthorised access to Jalan.net, up to 4,559 people (2026-12-14, in Japanese)"
    url: "https://www.traicy.com/posts/20261214396374/"
    accessedAt: "2026-12-28"
  - label: "TRAICY: also the sightseeing guide, up to 357 people (2026-12-15, in Japanese)"
    url: "https://www.traicy.com/posts/20261215396676/"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: maintenance extended after suspicious access (2026-12-14, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2612/14/2000004001/"
    accessedAt: "2026-12-28"
  - label: "NHK News: Jalan reopened after 3 p.m. (2026-12-14, in Japanese)"
    url: "https://news.web.nhk/newsweb/na/nd-20261214de91356"
    accessedAt: "2026-12-28"
  - label: "atsoho: the announcements and what to check (December 2026, in Japanese)"
    url: "https://atsoho.com/blog/jalan-net-rentacar-data-breach"
    accessedAt: "2026-12-28"
  - label: "Recruit: beware of messages posing as Jalan.net (2026-09-25, in Japanese)"
    url: "https://www.recruit.co.jp/newsroom/notification/2026/0925_149123.html"
    accessedAt: "2026-12-28"
  - label: "Recruit: unauthorised access to the Hokkaido Jalan site (March 2025, PDF, in Japanese)"
    url: "https://www.recruit.co.jp/newsroom/pressrelease/assets/20250320_travel_01.pdf"
    accessedAt: "2026-12-28"
  - label: "App Store: Jalan (number of hotels, in Japanese)"
    url: "https://apps.apple.com/jp/app/%E3%81%98%E3%82%83%E3%82%89%E3%82%93/id366264405"
    accessedAt: "2026-12-28"
  - label: "Nielsen Digital: travel services on smartphones (2026-09-25, PDF, in Japanese)"
    url: "https://www.netratings.co.jp/news_release/Newsrelease20260925.pdf"
    accessedAt: "2026-12-28"
  - label: "Wikipedia: Jalan (the start of the magazine and the site, in Japanese)"
    url: "https://ja.wikipedia.org/wiki/じゃらん"
    accessedAt: "2026-12-28"
  - label: "Recruit: the magazine Jalan to end (2024-10-08, in Japanese)"
    url: "https://www.recruit.co.jp/newsroom/pressrelease/2024/1008_14786.html"
    accessedAt: "2026-12-28"
  - label: "Oricon News: Hokkaido Jalan to end with the March 2027 issue (2026-08-21, in Japanese)"
    url: "https://www.oricon.co.jp/news/2475254/full/"
    accessedAt: "2026-12-28"
  - label: "Recruit ID terms: how points are earned and used (in Japanese)"
    url: "https://point.recruit.co.jp/doc/terms/pointlist1.html"
    accessedAt: "2026-12-28"
  - label: "Ryoko-ikitai: Jalan's points and ranks (2026, in Japanese)"
    url: "https://travelplanet.jp/jalan-point"
    accessedAt: "2026-12-28"
  - label: "Ryoko-ikitai: Jalan's coupons and their calendar (2026-12-25, in Japanese)"
    url: "https://travelplanet.jp/jalan-coupon"
    accessedAt: "2026-12-28"
  - label: "Jalan.net: Jalan Stage Program (in Japanese)"
    url: "https://www.jalan.net/theme/jalan_stage_program/index.html"
    accessedAt: "2026-12-28"
  - label: "Jalan.net help: changing and cancelling a booking (in Japanese)"
    url: "https://www.jalan.net/jalan/doc/howto/03yoyaku.html"
    accessedAt: "2026-12-28"
  - label: "Jalan.net help: paying by card online and cancellation fees (in Japanese)"
    url: "https://www.jalan.net/jalan/doc/howto/cardkessai.html"
    accessedAt: "2026-12-28"
  - label: "Jalan.net: sets of flights and hotels abroad (Jalan ena, in Japanese)"
    url: "https://www.jalan.net/kaigai/"
    accessedAt: "2026-12-28"
  - label: "Jalan.net: the end of new bookings for hotels abroad (2019-09-30, in Japanese)"
    url: "https://www.jalan.net/jalan/doc/overseas/footer/guide.html"
    accessedAt: "2026-12-28"
  - label: "Kawashima Blog: the automatic recommended order (March 2026, in Japanese)"
    url: "https://kawashimablog.com/?p=62743"
    accessedAt: "2026-12-28"
  - label: "Recruit: continuous replication from Oracle to Aurora (AWS seminar slides, 2022-06-23, in Japanese)"
    url: "https://speakerdeck.com/recruitengineers/atupudetoshao-jie-totiyotupiridivedeepsuruawsfalseshi-jian-di-19hui"
    accessedAt: "2026-12-28"
  - label: "Recruit: improving the Jalan.net app (2025, in Japanese)"
    url: "https://speakerdeck.com/recruitengineers/techcon2025-kiriyama"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: suggestions by AI chat (2023-05-31, in Japanese)"
    url: "https://www.itmedia.co.jp/news/articles/2305/31/news190.html"
    accessedAt: "2026-12-28"
  - label: "Hotel Keiei: Jalan.net's fees and terms (checked November 2026, in Japanese)"
    url: "https://hotelkeiei.com/knowhow/jalan-marketing/"
    accessedAt: "2026-12-28"
  - label: "Travel Connect: fees of booking sites (October 2026 edition, in Japanese)"
    url: "https://travel-connect.jp/ota-commission-guide/"
    accessedAt: "2026-12-28"
  - label: "Recruit Holdings: results for the year to March 2026 (in Japanese)"
    url: "https://recruit-holdings.com/ja/ir/library/upload/Recruit_202603Q4_earnings_jp.html"
    accessedAt: "2026-12-28"
  - label: "Recruit Holdings: transcript of the results briefing (May 2026, in Japanese)"
    url: "https://recruit-holdings.com/ja/ir/library/upload/recruit_202603Q4_call-transcript_jp/"
    accessedAt: "2026-12-28"
  - label: "tms-media: hotel prices applied automatically (January 2026, in Japanese)"
    url: "https://tms-media.jp/posts/75859/"
    accessedAt: "2026-12-28"
  - label: "Mynavi News: 42 hotels in Atami make 99 plans from AI review analysis (2026-10-28, in Japanese)"
    url: "https://news.mynavi.jp/techplus/article/20261028-5210956/"
    accessedAt: "2026-12-28"
upcoming:
  - date: "2027-03"
    kind: "ending"
    title: "The magazine Hokkaido Jalan ends"
    summary: "It ends with the March 2027 issue. That leaves no magazine with the Jalan name, and travel information and bookings are gathered in Jalan.net."
    sourceUrls:
      - "https://www.oricon.co.jp/news/2475254/full/"
incidents:
  - date: "2026-12-15"
    kind: "possible"
    summary: "Nicknames, age groups, genders and the text of travel journals of up to 357 people who wrote them in Jalan's sightseeing guide. Names, addresses, cards and passwords are not included."
    sourceUrls:
      - "https://www.traicy.com/posts/20261215396676/"
  - date: "2026-12-12"
    kind: "possible"
    summary: "Email addresses, booking details and more of up to 4,559 people who used Jalan.net or Jalan Rental Car. For some, also name, address, phone number, the first six and last four digits of the card and its expiry date. Security codes and passwords are not included."
    advice: "Check the bookings on your account page and your card statement. Do not answer a request to enter your card number again, even from someone who knows your booking."
    sourceUrls:
      - "https://www.traicy.com/posts/20261214396374/"
  - date: "2025-03-19"
    kind: "possible"
    summary: "Names, addresses, phone numbers, email addresses, hashed passwords and more of up to 104,000 people registered with a separate site, Hokkaido Jalan."
    advice: "Change the password anywhere else you use the same one."
    sourceUrls:
      - "https://www.recruit.co.jp/newsroom/pressrelease/assets/20250320_travel_01.pdf"
---
When people in Japan look for somewhere to stay on their phones, Jalan.net is the second most opened service. Use it once and you can book the same inn again in a few taps. That convenience rests on leaving it your name, your address and a record of where you will be and when. In December 2026 Recruit, which runs it, announced twice in a row that part of those records may have got out. This article starts with how to tell whether you are affected, and then goes through points, coupons, the rules for changing a booking, and what hotels pay.

## Service overview

Jalan.net is a travel booking site run by Recruit. Hotels and inns in Japan are at the centre; it also sells packages with flights or trains, rental cars, activities and golf. For trips abroad it only links to "Jalan ena", run by Airplus, which sells flights and hotels as a set; booking a hotel abroad on its own ended in September 2019. The account is a "Recruit ID", shared with the company's beauty and restaurant booking services.

:::fact
The App Store description says more than 26,000 hotels and inns take part (as of October 28, 2026). According to Nielsen Digital (2026-09-25), 10.98 million people used it on a smartphone in August 2026, second to [Rakuten Travel](/en/articles/rakuten-travel) with 12.47 million. Trip.com was third with 7 million.
:::

It began as a magazine.

:::fact
The travel magazine *Jalan* started in January 1990, and Jalan.net opened in November 2000 (Wikipedia). On October 8, 2024 Recruit said the magazine would end with its March 2025 issue and that information and bookings would be gathered in Jalan.net. The last edition left, *Hokkaido Jalan*, ends with the March 2027 issue (Oricon News, 2026-08-21).
:::

:::pull
Even a message that knows the name of your hotel and the dates of your stay is not necessarily genuine.
:::

::scorecard

## Two intrusions announced in December

:::fact
The first came to light on December 10, 2026, through suspicious access to Jalan Rental Car. Recruit stopped some related services at about 22:30 that day and reopened them at about 10:30 on December 11. Its announcement of December 12 said that information on up to 4,559 people may have leaked (TRAICY, 2026-12-14).

The second was found before dawn on December 14, during scheduled maintenance. The work was due to end at 8:00 but was extended, and bookings were unavailable until after 15:00. The December 15 announcement covers up to 357 people who had written travel journals in Jalan's sightseeing guide. Recruit says it is separate from the first (ITmedia NEWS, TRAICY).
:::

| Who | Up to | What may be included |
| --- | --- | --- |
| Jalan.net and rental cars | 4,559 | Email, booking details, points |
| Some of them | 3,524 | Name, address, phone, birth date |
| Some of them | 2,490 | Part of the card number, expiry, name on card |
| Travel journals | 357 | Nickname, text of the journal |

The part of the card number that may have leaked is the first six and the last four digits, not the whole number. Security codes and login passwords are not included. Recruit says it has contacted the people affected by email or other means. As of December 28, 2026 we found no public explanation of where or how the intruders got in.

### What to check

- Look for a message from Recruit, including in the spam folder. Do not open links in it; check in the app or on Jalan.net opened by yourself.
- On your account page, look for bookings, changes or point use you do not recognise.
- Go through your card statement, small amounts included, and call the card company if something is wrong.
- Ignore anyone who quotes your hotel and dates and asks you to enter your card number again.

:::fact
The last one is already happening. On September 25, 2026 Recruit warned of messages that pose as Jalan.net or a hotel, with titles such as "Reservation Update", and try to make people open a link. Once a booking is confirmed, it says, neither Recruit nor the hotel asks for the card number again.
:::

A separate site with a similar name had an incident the year before.

:::fact
The website of the magazine *Hokkaido Jalan* announced an intrusion on March 19, 2025. The names, addresses, phone numbers, hashed passwords and other details of up to 104,000 registered members may have leaked. It is a different site from Jalan.net and is not connected to Recruit IDs.
:::

## UX analysis

### Points come in two kinds

:::fact
For stays in Japan, 2% of the price including tax comes back as points. Half of it, 1%, is in the programme you choose: Ponta, d Point or Recruit Points. The other 1% is "Jalan-only points", which work only on Jalan. They arrive from the 7th of the month after checkout. JAL, ANA and rail packages earn 1%, with no Jalan-only points (list in the Recruit ID terms).

Jalan-only points run out at the end of the twelfth month, counting the month they arrive. Points can be used from 100, up to 100,000 at a time.
:::

A stay of ¥20,000 earns 400 points, and 200 of them vanish unless you book on Jalan again within a year. If your family travels once a year, check whether the next trip falls before the date.

### Coupons make more of a difference

:::fact
There are four kinds of coupon: from the hotel, from Jalan, from a region, and special ones. One of each kind, up to four, can be combined on a booking, but only those marked as combinable. "Ten good days" start on the 20th of every month, and a "Special Week" is planned for January 4 to 17, 2027 (Ryoko-ikitai, 2026-12-25).
:::

Two percent of ¥20,000 is ¥400, while some coupons take several thousand yen off. If your dates are fixed, first ask whether the booking can wait until the 20th. Rooms may of course sell out in the meantime.

### Your rank depends on twelve months of spending

:::fact
A score based on what you spent in the past twelve months makes you Bronze at 150,000, Silver at 300,000 and Gold at 600,000. It is judged around the 8th of each month (Jalan Stage Program). Higher ranks raise the point rate to 2.2%, 2.5% and 3%.
:::

Even Gold adds only one percentage point. There is little sense in choosing a dearer hotel to climb a rank.

### Changing a booking often means booking again

:::fact
According to the help pages, after booking you can change only a few things on the screen: fewer nights, people or rooms, the arrival time and contact details. The dates, the room type, meals and the name of the lead guest cannot be changed; you have to book again. If you booked without an account, you can only view or cancel.

Cancellation fees follow each hotel's rules and are worked out from the price before points and coupons. If you paid by card in advance, the rest comes back through the card company. Someone who does not turn up without contacting the hotel loses their membership and points, and cannot register again.
:::

To move your dates, make the new booking first and cancel the old one afterwards, so that you are never without a room. Before that, check from which day the old booking carries a fee.

### The order you see depends on who you are

:::fact
Since April 13, 2026 the default on the desktop site has been for AI to analyse what each visitor does and to order the plans on a hotel's page automatically. Hotels can switch back to an order set by hand (Kawashima Blog, written for people who run inns).
:::

The plan at the top is not necessarily the cheapest. If price is what you want, change the order to cheapest first before you look.

## Tech stack

::techstack

:::fact
In material for an AWS seminar in June 2022, Recruit's engineers said that the core of Jalan.net ran on the company's own equipment, with programs in Java and an Oracle database. Searching for free rooms means combining hotels, plans, rooms and dates, so the volume is huge and it weighed heavily on the database.

They therefore moved only that search to a separate system on AWS. Fourteen tables with billions of rows were copied without stopping the site, and later changes keep being copied with a delay of about a minute on average. At first the delay grew to as much as six hours; writing in batches brought the maximum down to about ten minutes.
:::

They have also published what did not go as hoped when the app was rebuilt.

:::fact
According to slides from a 2025 technology conference, the iPhone and Android apps, once written separately, were moved to Flutter, which builds both from one codebase, starting with the screens that change most. The work needed for development was halved. But the time until a feature reached users hardly changed, because projects were handed on in monthly batches and testing had limited capacity. Halving the batch period and having developers and testers work together cut that time by up to 40%.
:::

:::guess
Suspicious access was found during maintenance in December and bookings stopped for about half a day, which suggests that bookings, rental cars and the sightseeing guide are connected behind the scenes. Adding new parts bit by bit to a large core that has been used for years lets a site be repaired without stopping, but it appears to widen what has to be defended.
:::

AI also helps people look for hotels. In May 2023 Jalan began testing a chat, built on Microsoft's Azure OpenAI Service, that takes requests such as "a hot spring inn an hour's drive from Tokyo" (ITmedia NEWS). In December 2026 it is still on the top page, marked as a trial version.

## Business model

Travellers pay nothing to use it. Hotels do.

:::fact
The terms of use quoted by Hotel Keiei, a site for people who run hotels (in force from November 27, 2026), charge hotels 8% of the price of a stay, or 6% when one person uses a room. A further 1% for a "sales promotion programme" is always added. Travel Connect, a guide for the travel trade (updated October 2026), adds that hotels bear 1% of the points travellers receive, and gives an example in which bookings paid by card in advance cost 2% plus ¥15 each.
:::

| ¥30,000 with tax, two people, prepaid | The hotel pays | The hotel keeps |
| --- | --- | --- |
| Jalan.net | About ¥3,887 | About ¥26,113 |
| Rakuten Travel | About ¥3,655 | About ¥26,345 |

(Estimates by Travel Connect, without ranks or campaigns)

Either way, a little over a tenth leaves the hotel. That is probably why hotels' own sites often have "official site only" plans with breakfast or a discount: they can pass some of that share on to you. When you find a hotel on Jalan, one look at its own site gives you something to compare.

:::fact
In the year to March 2026, the part of Recruit Holdings that covers [beauty](/en/articles/hotpepper-beauty), travel and restaurant bookings and software for shops had revenue of ¥293.8 billion, up 6.6%. It gives no figure for travel alone. At its results briefing the company said that travel bookings need rooms updated quickly, payments, cancellations and support, a different strength from search and comparison, and that it expects to keep its advantage for now even as AI spreads.
:::

It sells hotels more than guests. "Revenue Assistant", software that forecasts demand and helps set prices, has been able to change prices automatically under rules the hotel sets since January 2026. The spread of tools like this is one reason the same room shows a different price each time you look. In October Recruit said that 42 hotels in Atami had made 99 plans from an analysis of reviews, and that those plans brought in more than ¥19 million of bookings in just over three weeks (Mynavi News).

## Conclusion

For someone who looks for places to stay in Japan in Japanese, and may want to pay on arrival, it remains an easy choice. It has many hotels and many reviews.

Measured by the number of people whose data may have leaked, the December incidents touch a small part of its members. But booking details are among that data, so be wary of messages in a hotel's name for some time. Look at the coupon calendar before you book, and at the day the cancellation fee starts after you book. Those two avoid most losses. If several of you want a house with a kitchen, [Airbnb](/en/articles/airbnb) suits you better.
