---
service: "Google Maps"
title: "Read the date and the details, not the stars: an anatomy of Google Maps and what it remembers"
description: "How to read stars and reviews on Google Maps, what you hand over to Ask Maps, the AI that arrived in Japan in August 2026, how to delete the record of where you went, which routes you cannot get without a signal, and a warning about API keys on sites with a map."
lead: "In 2025, 292 million reviews were blocked or removed. Anyone can give a star. We look at how to choose a place, where your words to Ask Maps go, and the travel record on your phone, and turn it into a five-minute check."
category: consumer-app
tags: [google, search, travel, advertising, ai, privacy, mobile-app]
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
lastVerified: "2026-12-24"
expires:
  - date: "2027-03-31"
    claim: "Check again that there is no setting to hide the Ask Maps button (as found in October 2026), and update the number of blocked reviews, which is for 2025"
serviceUrl: "https://www.google.com/maps"
vendor: "Google LLC"
origin: "US"
heroTheme: "google-maps"
scores: { product: 4.5, ux: 4.0, tech: 5.0, business: 4.5 }
techStack:
  - layer: "Arrival times"
    name: "Graph Neural Network"
    confidence: confirmed
    evidence: "A method that learns the road network as a graph, described by the company that built it"
    evidenceUrl: "https://deepmind.google/blog/traffic-prediction-with-advanced-graph-neural-networks/"
  - layer: "Ask Maps"
    name: "Gemini"
    confidence: confirmed
    evidence: "The announcement for Japan says it uses Gemini"
    evidenceUrl: "https://blog.google/intl/ja-jp/products/connect-communicate/japanese-ask-maps/"
  - layer: "Watching for fake reviews and edits"
    name: "Gemini / Machine learning"
    confidence: confirmed
    evidence: "Google says it re-checks reviews after posting and stops odd category changes"
    evidenceUrl: "https://blog.google/products-and-platforms/products/maps/google-business-profiles-ai-fake-reviews/"
  - layer: "Trains and buses"
    name: "GTFS"
    confidence: likely
    evidence: "More than 800 transit operators are said to supply data in this format"
    evidenceUrl: "https://en.wikipedia.org/wiki/Google_Maps"
  - layer: "Supply to other sites"
    name: "Google Maps Platform"
    confidence: confirmed
    evidence: "The price list covers maps, address conversion, place details and more"
    evidenceUrl: "https://developers.google.com/maps/billing-and-pricing/pricing?hl=ja"
sources:
  - label: "Google Japan Blog: Ask Maps launches in Japanese (2026-08-07, in Japanese)"
    url: "https://blog.google/intl/ja-jp/products/connect-communicate/japanese-ask-maps/"
    accessedAt: "2026-12-24"
  - label: "Google Maps Help: how the AI features use your data (in Japanese)"
    url: "https://support.google.com/maps/answer/16833938?hl=ja"
    accessedAt: "2026-12-24"
  - label: "nito: where Gemini appears in Maps, and its settings (2026-10-13, in Japanese)"
    url: "https://nito-0210.com/media/google-maps-gemini/"
    accessedAt: "2026-12-24"
  - label: "Google Maps Help: managing your Timeline (in Japanese)"
    url: "https://support.google.com/maps/answer/6258979?hl=ja"
    accessedAt: "2026-12-24"
  - label: "Wakaran.net: where Timeline is stored now, and automatic deletion (2026, in Japanese)"
    url: "https://www.wakaran.net/articles/google-maps-timeline-disappeared-pc-web-ended-device-backup-setting-guide"
    accessedAt: "2026-12-24"
  - label: "Lifehacker Japan: what Maps remembers, and the settings (2026-12-03, in Japanese)"
    url: "https://www.lifehacker.jp/article/2612-google-maps-remembers-tons/"
    accessedAt: "2026-12-24"
  - label: "Google Maps Help: maps without a signal (in Japanese)"
    url: "https://support.google.com/maps/answer/6291838?hl=ja"
    accessedAt: "2026-12-24"
  - label: "WiserReview: the numbers and where they come from (2026)"
    url: "https://wiserreview.com/blog/google-maps-statistics/"
    accessedAt: "2026-12-24"
  - label: "Search Engine Roundtable: reviews blocked in 2025"
    url: "https://www.seroundtable.com/google-maps-spam-fighting-2025-41176.html"
    accessedAt: "2026-12-24"
  - label: "Google: how fake reviews and profiles are stopped"
    url: "https://blog.google/products-and-platforms/products/maps/google-business-profiles-ai-fake-reviews/"
    accessedAt: "2026-12-24"
  - label: "PPC Land: new rules on collecting reviews (April 2026)"
    url: "https://ppc.land/google-tightens-maps-review-policy-staff-names-and-quotas-now-banned/"
    accessedAt: "2026-12-24"
  - label: "Local SEO notes: two orders over reviews collected with rewards (2025-03-18, in Japanese)"
    url: "https://haseshout.hatenablog.com/entry/2025/03/18/195033"
    accessedAt: "2026-12-24"
  - label: "Kuchiraku: posting under a nickname, and what it covers (2026-07-28, in Japanese)"
    url: "https://kuchiraku.cantere.co.jp/blog/google-review-nickname"
    accessedAt: "2026-12-24"
  - label: "ITmedia NEWS: damages awarded over a review (2026-12-11, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2612/11/2000003947/"
    accessedAt: "2026-12-24"
  - label: "LocaBoost: average stars and review counts by kind of business (September 2026, in Japanese)"
    url: "https://locaboost.jp/media/108"
    accessedAt: "2026-12-24"
  - label: "LocaBoost: how the stars of 1,995 places are spread (September 2026, in Japanese)"
    url: "https://locaboost.jp/media/109"
    accessedAt: "2026-12-24"
  - label: "Google Business Profile Help: how review scores are calculated"
    url: "https://support.google.com/business/answer/4801187?hl=en"
    accessedAt: "2026-12-24"
  - label: "Google Business Profile Help: how local results are ranked"
    url: "https://support.google.com/business/answer/7091?hl=en"
    accessedAt: "2026-12-24"
  - label: "Tenpos Food Media: survey on how people find restaurants (May 2026, in Japanese)"
    url: "https://foodmedia.tenpos.com/newstrend/news/62690"
    accessedAt: "2026-12-24"
  - label: "Suff Digital: how often paid pins appear (2026-09-24)"
    url: "https://www.suffdigital.com/resources/data-studies/google-maps-promoted-pins-ads"
    accessedAt: "2026-12-24"
  - label: "Gizmodo Japan: a hiking trail that did not exist (November 2023, in Japanese)"
    url: "https://www.gizmodo.jp/2023/11/google-maps-dangerous-non-existent-trail.html"
    accessedAt: "2026-12-24"
  - label: "Google Maps Platform: price list (updated 2026-12-15, in Japanese)"
    url: "https://developers.google.com/maps/billing-and-pricing/pricing?hl=ja"
    accessedAt: "2026-12-24"
  - label: "Truffle Security: API keys that could reach Gemini, and the fix (2026-06-29)"
    url: "https://trufflesecurity.com/blog/google-fixes-the-gemini-api-key-privilege-escalation-issue"
    accessedAt: "2026-12-24"
  - label: "ITmedia NEWS: the switch of the map of Japan (2019-03-22, in Japanese)"
    url: "https://www.itmedia.co.jp/news/articles/1903/22/news067.html"
    accessedAt: "2026-12-24"
  - label: "Google DeepMind: how arrival times are predicted (2020-09-03)"
    url: "https://deepmind.google/blog/traffic-prediction-with-advanced-graph-neural-networks/"
    accessedAt: "2026-12-24"
  - label: "Wikipedia: Google Maps (history)"
    url: "https://en.wikipedia.org/wiki/Google_Maps"
    accessedAt: "2026-12-24"
aiTraining:
  plans:
    - name: "People who use Ask Maps and other AI features"
      use: always
  note: "Conversations, searches and feedback may be used to improve the service, including the quality of its machine learning. When people read them, Google says they are separated from account information. The help page describes no way to refuse. Conversations can be deleted one by one."
  sourceUrls:
    - "https://support.google.com/maps/answer/16833938?hl=ja"
---
Google Maps is the map that more than two billion people around the world open each month (a figure from October 2024). It began in 2005, and many people now use it less to find the way than to **choose where to go**.

But anyone can give a star rating. And a record of what you looked up and where you went stays on your side too. From public information, this article works out **how to read the reviews**, **what you hand over to Ask Maps, the AI that arrived in Japan in August 2026**, and **how to delete the records that remain**.

## Service overview

Google Maps has five uses.

| Use | What it covers |
| --- | --- |
| Finding the way | Car, trains and buses, walking, cycling, with an arrival time based on traffic |
| Finding places | Stars, reviews, photos, opening hours |
| Asking an AI | Ask Maps, and Gemini while you navigate |
| Keeping records | Saved places, and the Timeline of where you went |
| Sharing your location | Showing family or friends where you are |

:::fact
The map holds more than 300 million places, and more than 500 million people have added reviews or photos (Google, August 2026).
:::

It is free to use. Advertising, and fees from companies that put the map on their own sites, pay for it.

:::fact
In a May 2026 survey of 3,000 people in the Tokyo area, 64.7% used Google Search to find restaurants, 43.7% Tabelog and 38.3% Google Maps (multiple answers, Ixias).
:::

::scorecard

## UX analysis

- **From searching to arriving, it is one screen.** Find a place, see when it is busy, and start navigating.
- **The star rating stands out most.** How many people gave it, and when, is in small print.
- **Ads are mixed in with the pins.** They are marked "Sponsored". In a study of 3,160 searches in 79 US cities, 4.1% showed a paid pin (September 2026).
- **The same button can look different from person to person.** New features spread slowly by country and device, so guides often do not match your screen.

:::guess
The stars are probably large to make places easy to compare and quick to choose. That helps when you are in a hurry, but it also makes the gap between 4.1 and 4.3 look meaningful.
:::

## How to read stars and reviews

Because anyone can write, fake ratings gather too.

:::fact
In 2025 Google published more than 1 billion reviews. It also blocked or removed 292 million for breaking its rules, and took down more than 13 million fake business profiles. The year before, it stopped 240 million reviews (company figures reported by WiserReview and Search Engine Roundtable).
:::

### 4.0 is not a high score

The stars are a plain average of the published ratings. Unlike Tabelog, Google does not weight them by who wrote them. So the scores gather near the top.

:::fact
A study searched for 20 kinds of business in five Japanese cities and counted 1,995 top results. 86.3% had 4.0 or more, and 65.8% had 4.5 or more (LocaBoost, September 2026).
:::

| Kind of business | Average of top results | Reviews (median) |
| --- | --- | --- |
| Hair salon | 4.86 | 121 |
| Dentist | 4.60 | 127 |
| Internal medicine clinic | 4.37 | 48 |
| Restaurant | 4.35 | 150 |
| Hotel | 3.97 | 786 |
| Pharmacy | 3.75 | 46 |

Among the top results, 4.5 is on the low side for a hair salon and 4.2 is on the high side for a hotel. **Do not measure different kinds of business with the same ruler.** The study covers only places near the top of the search, so the overall averages are probably a little lower.

### Some businesses have bought stars

There are cases in Japan of businesses buying stars.

| Order issued | What the business did |
| --- | --- |
| June 2024 | Gave a discount on flu shots on condition of a four- or five-star rating |
| March 2025 | Gave a ¥5,000 gift card or a discount on treatment on condition of five stars and a comment |

Both were medical clinics. Japan's Consumer Affairs Agency ordered them to stop, saying the reviews hid the fact that they were advertising.

### Five steps for reading the content

1. **Sort by newest.** If the manager or the cook has changed, a rating from three years ago is no use.
2. **Read the three-star reviews.** They often mention both good and bad points.
3. **See whether they are specific.** What was ordered, how long the wait was, a photo: these are hard to make up.
4. **Check for a run of short five-star reviews** posted around the same time.
5. **Read the owner's replies.** How they answer a bad review shows their attitude.

:::guess
This way of reading is our own suggestion. It does not guarantee that a place is good, but we think it leads to fewer disappointments than deciding on stars alone.
:::

In April 2026 the rules for businesses became stricter as well. They may no longer give staff a target number of reviews to collect, or have them ask customers to mention a staff member by name.

:::pull
Stars do not show how good a place is. They show how pleased, or how angry, the people who wrote were.
:::

### When you write one

Since November 2025 you can write under a nickname instead of your real name. Your earlier reviews change to the nickname too. But this is **not anonymity**.

:::fact
On December 10, 2026 the Osaka District Court ordered a parent and child who had called an animal hospital a rip-off, among other things, to pay about ¥1.4 million. The full cost of about ¥600,000 for tracing who had posted was included (ITmedia NEWS).
:::

Write what you experienced yourself. "The blood test was ¥27,000 and nobody told me beforehand" helps the next person more than "expensive". Leave out insults about someone's looks or character.

## What do you hand over to Ask Maps?

On August 7, 2026 Ask Maps arrived in Japan. Inside the map, you can talk to Google's AI, Gemini. It handles requests with many conditions, such as "a café with a big car park where I can take a sleeping child".

:::fact
Answers are built from information on places, reviews, and the current state of roads and trains. If you connect Gmail, it also considers hotel and flight bookings. That connection is off at first (Google).
:::

In exchange for the convenience, there are three things to know.

- **What you say may be used to improve the service.** In some cases people read it to check quality. Google says the data is separated from account information first.
- **It remembers earlier conversations.** To delete them, pick them one by one from the list.
- **We found no setting that hides the button.** As of October 2026 the help pages did not describe one. If you do not use it, no conversation is kept.

It is better not to ask here about things you would not want others to know, such as hospitals, places of worship or names of family members. AI answers can also be wrong. Confirm opening hours and bookings on the place's own site or by phone.

## What is kept, and how to delete it

Google Maps does not keep its records in one place. If you think of them as four groups, you will not miss any.

| Record | What is kept | Where to delete it |
| --- | --- | --- |
| Timeline | Places you went and the routes | Timeline settings in the app |
| Maps history | Places you searched, routes you looked up | "Your data in Maps" |
| Saved places | Home, work, places you want to go | The "You" tab |
| Public contributions | Reviews, photos, lists you made | "Contribute", and your profile settings |

Timeline and "Your data" are reached from your own picture at the top right of the app.

### Your Timeline is on your phone

:::fact
The record of where you went used to be on Google's servers. It is now kept on your phone and cannot be viewed on a computer. Backup has to be switched on by you. When it is on, an encrypted copy is stored on Google's servers (Google Maps Help).
:::

There are two traps here.

- **It disappears when you change phones.** If you want to keep a record of your trips, switch on backup before you change.
- **It may disappear after three months.** For new users, the setting is reported to delete records older than three months automatically. Whether or not you want to keep them, look at the period once.

If someone else in the family uses the same account, you end up with a record of nobody in particular. Give a child's device its own account.

### Three things to check today

1. Is Timeline on or off? If it is on, after how many months is it deleted?
2. Is your phone's location access set to "Always"? For finding the way, "While using the app" is enough.
3. Are your reviews visible to anyone on your profile? A list of places you go often gives away where you live.

When you look up a place you would rather keep private, switch to Incognito mode. Nothing is recorded while it is on.

## Do not trust the map too far

It is dependable in town, but there are places it handles badly.

- **Mountains.** In Canada, someone who followed a trail shown on the map got stuck partway down a cliff. There was no such trail. For hiking, use a hiking app and a paper map.
- **Narrow roads.** Car navigation can lead you into a road where two cars cannot pass. Look at the width before you turn.
- **Places with no signal.** Save the map beforehand. Without a signal, though, it can only give routes **by car**, not by train or on foot.

:::fact
Saved maps expire. From 15 days before that, they update by themselves when you are on Wi-Fi. Without a signal, traffic and alternative routes are not shown either (Google Maps Help).
:::

Before a trip, save the area around where you are staying and take a screenshot of the way from the station.

## Tech stack

::techstack

It started as computer software made by a small company in Australia. Google bought the company in 2004 and rebuilt the software as a map that runs in a browser.

AI is used to predict arrival times.

:::fact
It combines current traffic with past patterns for the same day and time, and predicts each group of connected roads together. More than 97% of trips were already accurate. A new method introduced in 2020 cut the remaining errors by up to about half in cities including Tokyo (Google DeepMind).
:::

For years the map of Japan used data from Zenrin. In March 2019 the word "ZENRIN" disappeared from the screen, and Google is thought to have switched to a map of its own. Right afterwards many people said that narrow roads and bus stops had vanished (ITmedia NEWS).

Machines also stop the fake reviews. They look not only when a review is posted but again months later, and remove a whole pattern together. Gemini catches odd edits, such as a café whose category is changed to "plumber".

## Business model

Google does not publish revenue for Maps alone. Two sources of income are known.

### 1. Advertising

Businesses pay to appear as a pin or near the top of the results, marked "Sponsored".

The rest of the order cannot be bought. Google says it depends on three things: how well a place matches the search, how near it is, and how well known it is. The number of reviews and the stars count toward the last. That is why businesses are so keen to collect them.

### 2. Fees from companies that use the map

:::fact
An interactive map on your own site is free for the first 10,000 loads a month, then costs $7 per 1,000. The fixed embedded map is free without limit (Google Maps Platform, December 2026).
:::

If you only want to show where your shop is, the free embed is enough.

### If you have a map on your own site

Anyone who views the site can read the "API key" that makes the map appear. For a long time that was considered fine. In February 2026, however, it was reported that the same key could sometimes be used for the Gemini AI as well.

:::fact
A security company found about 3,000 exposed keys. One person posted that they had been charged $82,000 in two days. Google began blocking unused keys in May, and since June 19 Gemini has refused keys with no restrictions (Truffle Security).
:::

It is still wise to restrict your key yourself. In Google Cloud, limit it to your own site's address and to the map functions. Set a daily limit and a billing alert too.

### Place names depend on where you look from

In February 2025, when the US government decided to call the Gulf of Mexico the "Gulf of America", Google Maps changed the name for people in the United States. Mexico's government protested, and it went to court. A map is not the same for everyone.

:::guess
Google probably shows different names in different countries to follow each country's rules and keep the service running. When you look up a disputed name, check another map as well.
:::

## Summary

As a tool for finding the way, Google Maps is dependable in most situations. As a tool for choosing a place, do not decide on stars alone: sort by newest and read the specific reviews.

Ask Maps is convenient, but what you say may be used to improve it. Do not ask what you would not want others to know.

And look at your own records once: how long Timeline keeps them, whether location is set to "Always", and which reviews are public. It takes less than five minutes.
