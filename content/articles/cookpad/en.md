---
service: "Cookpad"
title: "Will the company that collected recipes reward the cooks? An anatomy of Cookpad"
description: "Cookpad is where people in Japan pool home recipes. We look at how far free goes, a price that runs from ¥302 to ¥400 a month depending on where you sign up, the backlash against importing recipes from other sites with AI, and the steady fall in paying members."
lead: "The same premium plan costs ¥302 or ¥400 a month depending on where you sign up. And in 2026, a feature that imports recipes from other sites with AI angered the people who write them. We look at what is happening at Cookpad as its paying members decline."
category: consumer-app
tags: [community, subscription, creator-economy, generative-ai, ruby-on-rails]
publishedAt: "2026-12-24"
updatedAt: "2026-12-28"
lastVerified: "2026-12-24"
expires:
  - date: "2027-02-28"
    claim: "Revenue, operating results and members come from material up to November 2026. When the results for 2026 come out (around February), update the table and the numbers of members and employees"
serviceUrl: "https://cookpad.com/jp"
vendor: "Cookpad Inc."
origin: "JP"
heroTheme: "cookpad"
scores: { product: 4.0, ux: 4.0, tech: 4.0, business: 2.5 }
techStack:
  - layer: "Web"
    name: "Ruby on Rails"
    confidence: confirmed
    evidence: "The developer blog says the main web apps in Japan and abroad were both built with Rails, and were merged into the global one"
    evidenceUrl: "https://techlife.cookpad.com/entry/2024/10/10/105832"
  - layer: "Search"
    name: "Elasticsearch / Python"
    confidence: confirmed
    evidence: "The developer blog describes moving from the Japanese search on Solr to the global one on Elasticsearch"
    evidenceUrl: "https://techlife.cookpad.com/entry/2024/12/11/111200"
  - layer: "Running search"
    name: "Kubernetes / Kafka"
    confidence: confirmed
    evidence: "Listed in the same post as parts of the new search system"
    evidenceUrl: "https://techlife.cookpad.com/entry/2024/12/11/111200"
  - layer: "Mobile apps"
    name: "Android / iOS"
    confidence: confirmed
    evidence: "The developer blog says the Japanese app is now built from the same code as the global one"
    evidenceUrl: "https://techlife.cookpad.com/entry/mobile_one_experience"
  - layer: "Notifications and crash reports"
    name: "Firebase"
    confidence: confirmed
    evidence: "The same post says both apps now use the global Firebase project"
    evidenceUrl: "https://techlife.cookpad.com/entry/mobile_one_experience"
  - layer: "Payments in the browser"
    name: "Stripe"
    confidence: likely
    evidence: "The address of the sign-up page contains \"stripe\""
    evidenceUrl: "https://cookpad.com/jp/premium_signup/stripe/users/new?for_premium=true&web_subscription_plan_id=49"
sources:
  - label: "Cookpad Help: the price of the premium service (in Japanese)"
    url: "https://www.cookpad.support/hc/ja/articles/9571701199513"
    accessedAt: "2026-12-24"
  - label: "Cookpad Help: cancelling if you joined through the App Store (in Japanese)"
    url: "https://www.cookpad.support/hc/ja/articles/9571755662617"
    accessedAt: "2026-12-24"
  - label: "Cookpad Help: what you can do for free (in Japanese)"
    url: "https://www.cookpad.support/hc/ja/articles/62797101823257"
    accessedAt: "2026-12-24"
  - label: "Cookpad Help: importing recipes from social media and websites (in Japanese)"
    url: "https://www.cookpad.support/hc/ja/articles/55658093227801"
    accessedAt: "2026-12-24"
  - label: "Cookpad Help: what premium recipes are (in Japanese)"
    url: "https://www.cookpad.support/hc/ja/articles/57062156876313"
    accessedAt: "2026-12-24"
  - label: "Cookpad: Partner Program (in Japanese)"
    url: "https://cookpad.com/jp/partner_program"
    accessedAt: "2026-12-24"
  - label: "Cookpad News: interview with an author who came back after nine years (2026-07-14, in Japanese)"
    url: "https://news.cookpad.com/articles/65233"
    accessedAt: "2026-12-24"
  - label: "Cookpad: on the feedback about the new feature, and what comes next (2026-03-22, in Japanese)"
    url: "https://info.cookpad.com/news/%E6%96%B0%E6%A9%9F%E8%83%BD%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%E3%81%84%E3%81%9F%E3%81%A0%E3%81%84%E3%81%9F%E3%81%94%E6%84%8F%E8%A6%8B%E3%81%A8%E3%80%81%E4%BB%8A%E5%BE%8C%E3%81%AE%E5%8F%96%E3%82%8A"
    accessedAt: "2026-12-24"
  - label: "App Store: Cookpad (in Japanese)"
    url: "https://apps.apple.com/JP/app/id340368403"
    accessedAt: "2026-12-24"
  - label: "Cookpad: the premium sign-up page (¥308 a month, in Japanese)"
    url: "https://cookpad.com/jp/premium_signup/stripe/users/new?for_premium=true&web_subscription_plan_id=49"
    accessedAt: "2026-12-24"
  - label: "ITmedia NEWS: objections to recipe importing, and the review (2026-03-23, in Japanese)"
    url: "https://www.itmedia.co.jp/news/articles/2603/23/news065.html"
    accessedAt: "2026-12-24"
  - label: "Bengo4.com News: extracting recipes with AI, and copyright (2026-03-27, in Japanese)"
    url: "https://www.bengo4.com/c_18/n_20194/"
    accessedAt: "2026-12-24"
  - label: "Pinzuba News: where the import feature stands five months on (2026-08-29, in Japanese)"
    url: "https://pinzuba.news/articles/-/17432?page=2"
    accessedAt: "2026-12-24"
  - label: "Cookpad: results presentation for 2024 (PDF, in Japanese)"
    url: "https://www2.jpx.co.jp/disc/21930/140120250206565655.pdf"
    accessedAt: "2026-12-24"
  - label: "Cookpad: results presentation for 2025 (PDF, in Japanese)"
    url: "https://finance-frontend-pc-dist.west.edge.storage-yahoo.jp/disclosure/20260206/20260206549706.pdf"
    accessedAt: "2026-12-24"
  - label: "Media Innovation: Cookpad's results for January to September 2026 (2026-11-11, in Japanese)"
    url: "https://media-innovation.jp/article/2026/11/11/143966.html"
    accessedAt: "2026-12-24"
  - label: "Media Innovation: Kurashiru's results for the year to March 2026 (2026-06-08, in Japanese)"
    url: "https://media-innovation.jp/article/2026/06/08/143400.html"
    accessedAt: "2026-12-24"
  - label: "Toyo Keizai Online: Cookpad's revenue over the years, and its job cuts (2023, in Japanese)"
    url: "https://toyokeizai.net/articles/-/678319?display=b"
    accessedAt: "2026-12-24"
  - label: "Wikipedia: Cookpad (history)"
    url: "https://en.wikipedia.org/wiki/Cookpad"
    accessedAt: "2026-12-24"
  - label: "Cookpad developer blog: merging the Japanese and global services (2024-10-10, in Japanese)"
    url: "https://techlife.cookpad.com/entry/2024/10/10/105832"
    accessedAt: "2026-12-24"
  - label: "Cookpad developer blog: merging the mobile apps (2024-11-11, in Japanese)"
    url: "https://techlife.cookpad.com/entry/mobile_one_experience"
    accessedAt: "2026-12-24"
  - label: "Cookpad developer blog: replacing search (2024-12-11, in Japanese)"
    url: "https://techlife.cookpad.com/entry/2024/12/11/111200"
    accessedAt: "2026-12-24"
  - label: "Logmi Finance: Kurashiru's results for July to September 2026 (in Japanese)"
    url: "https://finance.logmi.jp/articles/386055"
    accessedAt: "2026-12-28"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Premium", monthly: 308, inApp: { monthly: 400 } }
  note: "Through the Android app (Google Play) it is ¥302 a month. The features are the same wherever you sign up."
  sourceUrls:
    - "https://www.cookpad.support/hc/ja/articles/9571701199513"
cancellation:
  plan: "Premium (joined through the App Store)"
  ends: period-end
  refund: unstated
  note: "It works until the expiry date. To stop the next payment, turn it off under Subscriptions in your iPhone's settings at least 24 hours before that date. You cannot cancel from Cookpad's app or site."
  sourceUrls:
    - "https://www.cookpad.support/hc/ja/articles/9571755662617"
---

Cookpad is a Japanese service where people pool the recipes they cook at home. It began in 1998 and took its present name in 1999. Finding a recipe is free; sorting recipes by popularity costs money. The paid membership has existed since 2004.

But the number of people who pay keeps falling. The company's revenue went from ¥16.8 billion in 2016 to ¥5.3 billion in 2025. In March 2026 it launched a feature that uses AI to bring in recipes from other sites, and food creators objected strongly. This article uses public information to look at **how far free goes**, **where to sign up if you pay**, and **what became of the dispute over importing recipes**.

## Service overview

There are three main things to do: find recipes, keep your own, and send a "tsukurepo", a photo report saying you cooked someone's recipe.

| What you want to do | Free | Premium (paid) |
| --- | --- | --- |
| Search by ingredient or dish | Yes | Yes |
| Sort by popularity | No | Yes |
| Save recipes | Yes (account needed) | Yes |
| Post your recipes, or share them only with family | Yes | Yes |
| Plan meals and make shopping lists | Yes (app only) | Yes |
| Import recipes from other sites | Up to 5 a week (app only) | No limit |
| See "premium recipes" by popular authors | No | Yes |

:::fact
The differences come from the official help pages. The advertising business was closed in 2023 (results presentation for 2024).
:::

With no ads, free users bring in almost no money directly. What they bring is more recipes and more reports, which attract more people looking for something to cook.

:::pull
The recipes are free. You pay to find out faster which one will not let you down.
:::

::scorecard

## UX analysis

- **For free, the newest come first.** Search for nikujaga (meat and potato stew) and the latest posts are at the top. You judge which is good by looking at the number of reports.
- **Popularity sort leads to the paid plan.** The idea is the same as on [pixiv](/en/articles/pixiv): collect posts for free, and charge for saving people the work of choosing.
- **Reports stand in for star ratings.** A photo saying "I made this" tells you more than a score, and it encourages the author.
- **The browser and the app differ.** Meal plans, shopping lists and importing work only in the app.
- **The shopping comes together.** Between summer and autumn 2026 the app gained a "Cook" screen for the recipes you plan to make, and AI that puts the shopping list in order.

:::guess
Life without the popularity sort feels awkward because there are so many recipes. The more there are, the harder it is to choose. Recipes posted by free users can be seen as raising the value of the paid sort.
:::

## Where to sign up if you pay

There is only one premium plan, and it is the same wherever you sign up. The price is not.

| Where you sign up | Per month (tax included) | Over a year |
| --- | --- | --- |
| Google Play (Android app) | ¥302 | ¥3,624 |
| In a browser, by card and other methods | ¥308 | ¥3,696 |
| App Store (iPhone app) | ¥400 | ¥4,800 |

:::fact
All three prices are in the official help pages. Whichever you choose, one payment works on both phone and computer.
:::

If you use an iPhone, open Cookpad in a browser and sign up there instead of in the app: it costs ¥1,104 less a year, for the same features.

Some reports say "¥550 a month". The App Store list also shows items at ¥350, ¥480 and ¥550 besides ¥400. We could not confirm who sees which, so check the amount on the screen before you sign up.

### What to try before paying

You can find well-tested recipes without the popularity sort by comparing the number of reports in the results. If you struggle with dinner every day, ¥308 a month may be worth it. If you look a few times a month, free is usually enough.

### When you leave

:::fact
If you joined through the App Store, it works until the expiry date after you cancel. To stop the next payment, turn off the subscription in your iPhone's settings at least 24 hours before that date. Cookpad cannot cancel it for you (official help).
:::

Deleting the app does not stop the payments. If you forget where you signed up, look at your monthly statement: "Apple" means the iPhone's settings, and "Google" means the Google Play screen.

## What became of the dispute over importing

On March 19, 2026, Cookpad announced "Recipe Scrap". Share a recipe from social media or another site, and AI extracts the ingredients and steps and keeps them in your private "Records".

Popular cooks and people who run recipe sites objected at once. Their main worry was that **nobody would visit the original page any more**. They can publish recipes for free because visits bring advertising income. Once the steps have been imported, there is no reason to go back. Others asked whether it was any different from saving a web page to [Notion](/en/articles/notion) (ITmedia NEWS, March 23).

:::fact
On March 22 the company explained that the feature makes "a personal record for cooking later", does not publish or redistribute recipes, and always links to the original post. It also admitted that respect for creators had not come across well enough, and said it would review the feature, including how it works. On March 24 it renamed it "Recipe Import".
:::

What has changed since, and what has not?

| | What is known as of December 2026 |
| --- | --- |
| The feature | Still there. Free users can import 5 recipes a week |
| Its name | Changed to "Recipe Import" |
| A place for feedback | There is now an e-mail address for creators |
| Link to the original post | Always shown, as first explained |
| A way for creators to opt out | No official one. Requests are handled case by case (as of August) |
| Paying creators outside Cookpad | Still being considered (as of August) |

:::fact
The last two rows are what the company's press office told Pinzuba News on August 29.
:::

The legal side has no simple answer. Kensaku Fukui, a lawyer known for copyright work, explained it to Bengo4.com News on March 27. **The way to cook a dish is an idea, so copyright does not protect it.** Text that shows the writer's individuality, and photos, may be protected. The more closely the text is kept, the more likely it is to be a problem.

As a user, it is worth opening the original page now and then even after importing. The author may have corrected the amounts, and your visit helps pay for the next recipe.

## Tech stack

::techstack

For a long time Cookpad ran separate services in Japan and abroad. They looked alike, but the programs and the data were different. In 2024 it brought them together on the one used abroad.

:::fact
The project started around October 2023 and was mostly finished by October 2024, without taking the service down. The same base now serves 71 countries and 29 languages (Cookpad's developer blog, October 10, 2024).
:::

The hard part was changing what was inside without users noticing. The app kept its name, and an update replaced its program with the global one. Unless sign-in details and local data were carried over, everyone would have been locked out. There was no way to roll back, so the update was widened little by little over about three weeks.

Search was replaced too. The popularity sort is the very reason people pay, so the order could not change much.

:::fact
The team compared the top 100 results, old and new, for 20,000 common search terms. The order was close enough (0.8 or more on their measure) for 97.2% of terms when sorted by newest and 95.1% when sorted by popularity. The typical response went from about 22 to 33 milliseconds, while the slowest 5% improved from about 80 to 50 milliseconds (same blog, December 11, 2024).
:::

:::guess
Dropping the version polished for Japan in favour of the global one was a bold choice. The company probably could no longer afford to build every feature twice. The blog itself gives the split between development teams as a reason.
:::

## Business model

The main income is the monthly fee for premium. When members leave, revenue falls with them.

| Year | Revenue | Operating result |
| --- | --- | --- |
| 2016 | ¥16.8 billion | (not checked) |
| 2022 | ¥9.1 billion | (not checked) |
| 2023 | ¥7.6 billion | Loss of ¥2.8 billion |
| 2024 | ¥5.9 billion | Profit of ¥670 million |
| 2025 | ¥5.3 billion | Profit of ¥260 million |
| January to September 2026 | ¥3.7 billion | Profit of ¥140 million |

:::fact
There were 1,404,000 premium members in Japan at the end of 2024, 7.9% fewer than a year before (results presentation). In July 2026 a member of staff spoke of "more than one million". Revenue for January to September 2026 was 8.2% lower than a year earlier (Media Innovation, November 11).
:::

The return to profit in 2024 did not come from new members. The company cut staff three times in 2023 and almost halved its costs. It had 101 employees at the end of 2025, and an article in November 2026 puts the number at 80.

### From collecting to giving back

While cutting staff, it started something new: the "Partner Program" of April 20, 2026. Authors get money back according to how many times their recipes are cooked.

:::fact
There are three levels: Partner, Hero and Fantasista. To become a Hero you need, for example, at least 10 recipes that were each cooked 1,000 times or more in the last 90 days (Pinzuba News). How much one cooking is worth has not been published. Authors at the top level can post premium recipes that only members see, and receive part of the membership fees according to how often they are cooked (official help).
:::

What counts is not how often a recipe is seen but how often it is cooked, which the company estimates from the way people view it. With more places where authors can earn, such as [YouTube](/en/articles/youtube) and [note](/en/articles/note), it has become hard to rely on free posts alone.

:::guess
The two events look like two sides of one problem. Recipes now overflow outside Cookpad. Importing them makes the app handier but angers the people who write them. Paying authors improves what is inside but costs money. Cookpad is doing both at once while its members decline.
:::

[Kurashiru](/en/articles/kurashiru), in the same field, took another road.

:::fact
Kurashiru's revenue for the year to March 2026 rose by about 30%. The growth came not from recipes but from Recichalle, an app that gives points for receipts. It had 3.16 million monthly users in March 2026 (Media Innovation, June 8) and 3.65 million on average in July to September (results briefing).
:::

For both companies, showing recipes is no longer enough to grow.

## Summary

Cookpad is useful for free: you can search, save and plan meals. The reason to pay comes down to the popularity sort.

If you decide to pay, do not sign up inside the iPhone app; use a browser. It is the same service for ¥308 instead of ¥400 a month.

If you publish recipes elsewhere, know that there is still no official way to refuse importing. If you post on Cookpad, there is now a way to be paid for how often your recipes are cooked. How does a company that collected recipes reward the people who think them up? The question is whether it finds an answer before its members run out.
