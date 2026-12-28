---
service: "Airbnb"
title: "The fee dissolves into the price: an anatomy of Airbnb"
description: "Airbnb is a booking site for staying in homes and small inns. From public information, we look at the fee change that ends in March 2027 and how prices now appear, the four cancellation deadlines, when Reserve Now, Pay Later charges you, registration numbers and the 180-day rule in Japan, the 72 hours for reporting problems, how to stop AI training, and the business and technology (as of December 23, 2026)."
lead: "Several people travel together and rent one house. Airbnb made that an ordinary choice. In 2026 the fee that used to be added later moved inside the price, and you can now hold a place without paying. What became easier also became easier to overlook. We follow how it works to find the places worth checking before you book."
category: consumer-app
tags: [travel, marketplace, payments, ai, privacy]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-03-09"
    claim: "Hosts who use outside management tools are said to switch fees on March 9; put it in the past once it has happened"
  - date: "2027-06-30"
    claim: "The trip-planning AI is said to start in the first half of 2027; check whether it has started and works in Japan"
serviceUrl: "https://www.airbnb.jp/"
vendor: "Airbnb, Inc."
origin: "US"
heroTheme: "airbnb"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "Data access layer"
    name: "Viaduct (GraphQL)"
    confidence: confirmed
    evidence: "The official tech blog (2025-09-17) describes it as the GraphQL layer that unifies online data. Airbnb has also released it as open source"
    evidenceUrl: "https://airbnb.tech/data/viaduct-five-years-on-modernizing-the-data-oriented-service-mesh/"
  - layer: "Long-running workflows"
    name: "Skipper (Java / Kotlin)"
    confidence: confirmed
    evidence: "The official tech blog (2026-11-10) says teams across Airbnb use it in production and that it is open under Apache 2.0"
    evidenceUrl: "https://airbnb.tech/open-source/skipper-airbnbs-embedded-workflow-engine-is-now-open-source/"
  - layer: "Data for recommendations"
    name: "Chronon"
    confidence: confirmed
    evidence: "The official tech blog (2026-09-23) describes using it to feed the sequence recommender in near real time"
    evidenceUrl: "https://airbnb.tech/ai-ml/the-guest-journey-updated-in-real-time-extending-airbnbs-sequence-recommender-with-chronon/"
  - layer: "Removing personal data before training"
    name: "Presidio + GLiNER"
    confidence: confirmed
    evidence: "The official tech blog (2026-11-17) says they find and replace names, places and other personal data in text"
    evidenceUrl: "https://airbnb.tech/ai-ml/de-identifying-text-at-scale-how-airbnb-protects-personal-data-in-ai-training/"
sources:
  - label: "Wikipedia: Airbnb (history, 2025 results, regulation by country)"
    url: "https://en.wikipedia.org/wiki/Airbnb"
    accessedAt: "2026-12-23"
  - label: "Airbnb: Q3 2026 financial results (November 2026)"
    url: "https://news.airbnb.com/airbnb-q3-2026-financial-results"
    accessedAt: "2026-12-23"
  - label: "RentalScaleUp: Airbnb Q3 2026, what changes in cancellations, pricing and visibility"
    url: "https://www.rentalscaleup.com/airbnb-q3-2026-earnings/"
    accessedAt: "2026-12-23"
  - label: "Airbnb: simplifying service fees (2026-07-29, updated 2026-12-02, Japanese page)"
    url: "https://www.airbnb.jp/resources/hosting-homes/a/simplifying-airbnb-service-fees-746"
    accessedAt: "2026-12-23"
  - label: "Airbnb Help: cancellation policies for homes"
    url: "https://www.airbnb.com/help/article/3735"
    accessedAt: "2026-12-23"
  - label: "Airbnb: Reserve Now, Pay Later comes to guests in Japan (2026-02-17, updated 2026-11-16, in Japanese)"
    url: "https://news.airbnb.com/ja/rnpl-2025/"
    accessedAt: "2026-12-23"
  - label: "Airbnb Help: rebooking and refund policy for homes"
    url: "https://www.airbnb.com/help/article/2868"
    accessedAt: "2026-12-23"
  - label: "Airbnb: policy on security cameras (2024-03-11)"
    url: "https://news.airbnb.com/an-update-on-our-policy-on-security-cameras"
    accessedAt: "2026-12-23"
  - label: "Airbnb Help: responsible hosting in Japan"
    url: "https://www.airbnb.com/help/article/2353"
    accessedAt: "2026-12-23"
  - label: "Japan Tourism Agency: number of registered homes (2026-11-16) and stays (August to September 2026, in Japanese)"
    url: "https://www.mlit.go.jp/kankocho/minpaku/business/host/construction_situation.html"
    accessedAt: "2026-12-23"
  - label: "Travel Voice: the \"zero days a year\" notice and local rules (2026-11-02, in Japanese)"
    url: "https://www.travelvoice.jp/20261102-160608"
    accessedAt: "2026-12-23"
  - label: "Kumamoto Nichinichi Shimbun: Osaka City stops new special-zone applications (2026-05-29, in Japanese)"
    url: "https://kumanichi.com/articles/1996694"
    accessedAt: "2026-12-23"
  - label: "Osaka City: interim report on inspections of special-zone lodgings (2026-10-29, in Japanese)"
    url: "https://www.city.osaka.lg.jp/hodoshiryo/kenko/0000688804.html"
    accessedAt: "2026-12-23"
  - label: "Euronews: Spanish court orders Airbnb to pay the €64 million fine (2026-03-23)"
    url: "https://www.euronews.com/2026/03/23/spanish-court-orders-airbnb-to-pay-64-million-fine-and-refuses-to-suspend-sanction"
    accessedAt: "2026-12-23"
  - label: "Airbnb Help: AI features, personal information and how to opt out"
    url: "https://www.airbnb.com/help/article/4097"
    accessedAt: "2026-12-23"
  - label: "RentalScaleUp: what the April 2026 terms and privacy policy say about AI"
    url: "https://www.rentalscaleup.com/airbnb-ai-strategy-april-2026/"
    accessedAt: "2026-12-23"
  - label: "Airbnb Tech Blog: de-identifying text at scale (2026-11-17)"
    url: "https://airbnb.tech/ai-ml/de-identifying-text-at-scale-how-airbnb-protects-personal-data-in-ai-training/"
    accessedAt: "2026-12-23"
  - label: "Airbnb Tech Blog: Skipper is now open source (2026-11-10)"
    url: "https://airbnb.tech/open-source/skipper-airbnbs-embedded-workflow-engine-is-now-open-source/"
    accessedAt: "2026-12-23"
  - label: "Airbnb Tech Blog: extending the sequence recommender with Chronon (2026-09-23)"
    url: "https://airbnb.tech/ai-ml/the-guest-journey-updated-in-real-time-extending-airbnbs-sequence-recommender-with-chronon/"
    accessedAt: "2026-12-23"
  - label: "Airbnb Tech Blog: Viaduct, five years on (2025-09-17)"
    url: "https://airbnb.tech/data/viaduct-five-years-on-modernizing-the-data-oriented-service-mesh/"
    accessedAt: "2026-12-24"
  - label: "Travel Voice: the CEO on bookings that come through AI (2026-03-06, in Japanese)"
    url: "https://www.travelvoice.jp/20260306-159269"
    accessedAt: "2026-12-23"
  - label: "RentalScaleUp: OpenAI moves into travel, and where Airbnb stands (November 2026)"
    url: "https://www.rentalscaleup.com/openai-odessia-airbnb-booking-expedia-ai/"
    accessedAt: "2026-12-23"
  - label: "Airbnb: 2026 fall update (2026-09-30, Japanese page)"
    url: "https://news.airbnb.com/ja/airbnb-2026-fallupdate"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Airbnb (guests and hosts)"
      use: on
  note: "Turn it off in Account settings, Privacy, by unchecking \"Help improve AI-powered features\". Names and the like are replaced before training, but names and places are found less accurately in Japanese"
  sourceUrls:
    - "https://www.airbnb.com/help/article/4097"
    - "https://www.rentalscaleup.com/airbnb-ai-strategy-april-2026/"
    - "https://airbnb.tech/ai-ml/de-identifying-text-at-scale-how-airbnb-protects-personal-data-in-ai-training/"
upcoming:
  - date: "2027-03-09"
    kind: "price"
    title: "Hosts who use outside software move to the 15.5% fee"
    summary: "The split of 3% from the host plus a separate guest fee ends, and the host alone pays 15.5%. It applies to hosts who set prices with outside software and have not switched yet. Guests see the price the host sets."
    advice: "Hosts who want to receive the same amount need to raise their price when the switch comes."
    sourceUrls:
      - "https://www.airbnb.jp/resources/hosting-homes/a/simplifying-airbnb-service-fees-746"
---

Airbnb is a booking site where individuals and small inns rent out rooms and homes. For a family or a few friends, one house can cost less than several hotel rooms, and many have a kitchen and a washing machine.

It does not work like a hotel, though. The cancellation deadline differs from place to place, and so do the way you get the key and whom you contact when something goes wrong. From public information, this article focuses on what people using it from Japan should know before they book.

## Service overview

It began with an air mattress on a floor.

:::fact
In October 2007, Brian Chesky and Joe Gebbia of San Francisco rented out their living room to visitors to a nearby design conference. In August 2008 they opened the site with Nathan Blecharczyk. Its first name was AirBed & Breakfast (Wikipedia).
:::

:::fact
Today more than 5.5 million people host, and guests have arrived more than 2.5 billion times. Bookings in July to September 2026 were worth $27.7 billion, up 21% from a year earlier. The average booking is for three guests (Airbnb).
:::

What it offers has widened: "services" such as private chefs and photographers, "experiences" led by local people, and independent hotels. In 2026 it added luggage storage, car rentals and meal delivery. Most of these cover some cities in the US and Europe, and the official announcements do not say what works in Japan.

In Japan, home sharing is often seen as something for foreign visitors. The numbers say otherwise.

:::fact
According to the Japan Tourism Agency, 44,555 homes were registered as of November 16, 2026. Of about 820,000 people who stayed in August and September, 61.1% were Japanese nationals. These figures cover all homes under the Private Lodging Business Act, not only Airbnb.
:::

:::pull
A hotel sells rooms. Airbnb sells the confidence that sleeping in a stranger's home will be fine.
:::

::scorecard

## UX analysis

- **You choose by the shape of the trip**. People, bedrooms, kitchen, parking, pets: you filter as if you were looking for a home. It is strongest for groups of four or more and for stays of over a week.
- **Trust is a part of the screen**. The host's face, how fast they reply, ratings and past reviews turn the worry about a stranger's home into numbers and text.
- **You can ask before you book**. You can check the way from the station, or whether there is bedding for a child, by message. The company says 90% of guests use this.
- **The most important terms differ by place**. The cancellation deadline, how you check in, what cleaning is expected. The screens are uniform; the promises are not.
- **AI is moving to the front**. AI search and comparison have started on the US site. An AI that helps plan trips is due in the first half of 2027.

## Prices look different now

For years, Airbnb's price had a fee that was added later. That fee is now dissolving into the price itself.

:::fact
Until now, Airbnb took 3% from the host and added a separate service fee for the guest. In the new form only the host pays, 15.5%, and the guest sees exactly the price the host set. Hosts who set prices through outside management tools and have not moved yet will switch on March 9, 2027. In Brazil and Mexico the rate stays at 16% (Airbnb).
:::

The official example looks like this.

| | Price the host sets | Price the guest sees | What the host receives |
| --- | --- | --- | --- |
| Old form | $100 | $115 | $97 |
| New form | $115 | $115 | $97 |

The guest pays the same and the host receives the same. What changes is the first number you see. Cleaning fees and taxes are not in this example.

:::guess
If a place seems to have raised its nightly price, the fee may simply have moved inside it. When you compare with other booking sites, compare the final total, not the price per night.
:::

## Check the cancellation deadline before you book

What people are most likely to regret on Airbnb is not the price but the deadline. For two similar rooms in the same town, the last day for a full refund can be the day before or 30 days before.

:::fact
For stays of up to 27 nights, hosts mainly choose one of these four (Airbnb Help).

| Name | Full refund until | After that |
| --- | --- | --- |
| Flexible | 24 hours before check-in | You pay one night and so on |
| Moderate | 5 days before | You pay one night and half of the rest |
| Limited | 14 days before | Half back until 7 days before, then nothing |
| Firm | 30 days before | Half back until 7 days before, then nothing |

With all of them, if you booked at least 7 days before check-in, you get everything back within 24 hours of booking. Some non-refundable hotel rooms are excluded. Times follow the clock of the place you are staying.
:::

This deadline also matters if you pay later.

:::fact
Since February 2026, people booking from Japan can use Reserve Now, Pay Later. You do not pay the full amount when you book, and are charged before the free cancellation period ends. It works for places on any of the four policies above (Airbnb). One test found that the charge came about 8 days before the deadline (RentalScaleUp).
:::

:::guess
Because a place can be held without paying, more people probably hold several and choose later. The share of bookings that are cancelled rose from about 16% to about 19% in a year (RentalScaleUp). If you use it, put the charge date in your calendar. Forget it, and you will be charged for a place you are not going to.
:::

## Staying and hosting in Japan

Renting out a home in Japan requires a registration or a licence. Airbnb does not list rooms without a number.

:::fact
A listing must show its number; under the Private Lodging Business Act it is an "M" followed by nine digits. Listings with missing information cannot take new bookings. A home can be rented for up to 180 days a year, and Airbnb passes listing and booking data to the Japan Tourism Agency every day (Airbnb Help).
:::

2026 was also a year of tighter rules.

:::fact
On May 29, Osaka City stopped taking new applications for "special-zone" lodgings (Kumamoto Nichinichi Shimbun). Of the 3,157 facilities it had checked by the end of September, 1,441, or 46%, did not meet some rule and were given guidance (Osaka City). On July 15 the national government told local governments that they may cut the number of permitted days to zero (Travel Voice).
:::

:::guess
For guests, the number on the listing is the first clue that a place is not at odds with its neighbourhood. For hosts, a district that allows 180 days today may not do so for long. Anyone planning to buy or rent a property for this should probably look into local ordinances first.
:::

## If something goes wrong on the day

1. **It does not match the photos, you cannot get in, or it is dirty**. Tell the host or Airbnb within 72 hours of finding the problem, and keep photos or video. Depending on what and how serious it is, you get a refund or help finding another place.
2. **The host cancelled**. You get everything back. If it was turned into credit on Airbnb, you can ask for a refund to your original payment method.
3. **There is a camera inside**. Since April 30, 2024, indoor security cameras are banned worldwide, whatever the reason and even if disclosed. The only exception is shared areas of hotels, such as lobbies and corridors. Cameras outside the door, and devices that only measure noise levels, are allowed if you were told before booking.

Keep the conversation in the app's messages. If you settle things by phone only, you have no record to show later.

## Tech stack

::techstack

Rooms, bookings, prices, reviews, identity checks: one screen needs a lot of data. Airbnb gathered access to it into one place.

:::fact
Viaduct lets teams fetch most of the company's online data through a single GraphQL interface. Its traffic grew eightfold in the five years from 2020, and over 75% of the requests come from systems inside the company. Airbnb has also released it as open source (its official tech blog, September 2025).
:::

:::fact
Another part is Skipper, opened to the public in November 2026. It lets a long procedure, such as one that waits a day for a person to check something, continue from where it was even if a server stops. It is built into a service rather than run as separate equipment. You write in Java or Kotlin, and the state is kept in MySQL and the like (official tech blog).
:::

## Business model

Almost all income comes from fees on bookings.

:::fact
In 2025 revenue was $12.2 billion and net income $2.51 billion (Wikipedia). Revenue in July to September 2026 was $4.9 billion, up 19% from a year earlier, with net income of $1.9 billion (Airbnb).
:::

That quarter's revenue equals about 18% of the $27.7 billion in bookings. Asia-Pacific brought in about 9% of revenue in 2025, small next to about 42% from North America and about 39% from Europe and nearby regions.

It is trying to grow hotels and sales beyond lodging.

:::fact
There are thousands of hotels, mostly independent, in more than 60 destinations. They are still a single-digit share of nights, but about 35% of guests whose first booking was a hotel later booked a home (Airbnb). A way for hosts to pay for visibility in search results is in development, with no date (RentalScaleUp).
:::

The strongest headwind comes from cities. More of them limit short rentals, citing rising rents and noise.

:::fact
In December 2025, Spain's consumer affairs ministry fined Airbnb about €64 million over matters such as ads for unlicensed homes. In March 2026 a Madrid court rejected its request to suspend payment. The court has not yet ruled on whether the fine is right, and Airbnb plans to contest it (Euronews). Barcelona's ban on short rentals is due to take full effect in November 2028 (Wikipedia).
:::

AI companies are after the front door of travel too. In November 2026 OpenAI bought Odessia, a travel AI start-up. Booking.com and Expedia can be searched from inside ChatGPT. Airbnb stayed out and chose to build its own AI. Chesky calls the visitors who come from AI "a very non-material number" (RentalScaleUp).

## Is what you enter used to train AI?

It can be. There is a setting to stop it.

:::fact
The privacy policy that took effect in April 2026 says personal information is used to develop and improve Airbnb's AI (RentalScaleUp). To stop this, open the desktop site and go to Menu, Account settings, Privacy; under "Data privacy", uncheck "Help improve AI-powered features". A checkmark means it is on (Airbnb Help).
:::

Before training, names and addresses in text are found and replaced with realistic fakes. Japanese, however, is still a weak spot.

:::fact
In a chart on the official tech blog, names and places are found accurately in English, Spanish, French and German, but poorly in Japanese and Polish. Things with a fixed shape, such as email addresses and card numbers, were found correctly in all six languages tested.
:::

:::guess
A name or address in a Japanese message is probably more likely to slip through than one in English. If that bothers you, turning the setting off is the sure way. You can compare other services in the [list of whether input trains AI](/en/ai-training).
:::

## Summary

Airbnb is worth a look for trips with several people, stays where you want a kitchen, and places with few hotels. For one person and one night, finding a hotel on a site such as [Rakuten Travel](/en/articles/rakuten-travel) or [Jalan.net](/en/articles/jalan) is often less work.

Three things are enough to check before booking: the final total, the last day for a full refund, and the registration number on the listing. If you choose to pay later, write the charge date in your calendar as well.
