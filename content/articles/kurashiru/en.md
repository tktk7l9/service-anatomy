---
service: "Kurashiru"
title: "Gathering people with recipes, earning from receipts: an anatomy of Kurashiru"
description: "Kurashiru is a Japanese service that teaches recipes with short videos. We look at the limit of 30 saved recipes on the free plan, what ¥480 a month adds, cancellation deadlines that depend on where you signed up, what you hand over in Recichalle, the app that turns photos of receipts into points, and the leak of up to about 320,000 records announced in November 2026, all from public information (as of December 28, 2026)."
lead: "If you only want to watch recipes, Kurashiru is enough for free, but you can keep only 30. What the company is growing now is not recipes but receipts, and in November 2026 it announced that up to about 320,000 records of the people who send them had leaked. We take the two apps apart and look at what you pay and what you hand over in each."
category: consumer-app
tags: [video, subscription, loyalty, advertising, privacy, security, ruby-on-rails]
publishedAt: "2026-12-28"
updatedAt: "2026-12-28"
lastVerified: "2026-12-28"
expires:
  - date: "2027-01-31"
    claim: "The streamer and VTuber business is described as due to be let go as of December 28. Check that it was completed and rewrite as past"
  - date: "2027-02-28"
    claim: "Revenue and user numbers are from the results of November 4, 2026 (July to September). Update when the third-quarter results come out (around February)"
serviceUrl: "https://www.kurashiru.com/"
vendor: "クラシル株式会社"
origin: "JP"
heroTheme: "kurashiru"
scores: { product: 4.0, ux: 4.0, tech: 3.5, business: 4.0 }
techStack:
  - layer: "Server code"
    name: "Ruby on Rails"
    confidence: confirmed
    evidence: "The architecture description the company published says the stack is unified on Ruby on Rails"
    evidenceUrl: "https://findy-tools.io/companies/kurashiru/33/1"
  - layer: "Hosting"
    name: "AWS (ECS Fargate, CloudFront)"
    confidence: confirmed
    evidence: "The same description splits the service and the login into two accounts, both running mainly on ECS Fargate"
    evidenceUrl: "https://findy-tools.io/companies/kurashiru/33/1"
  - layer: "Databases"
    name: "Aurora MySQL / DynamoDB"
    confidence: confirmed
    evidence: "The same description names Aurora MySQL in both accounts. Recommendations are stored in DynamoDB (developer blog)"
    evidenceUrl: "https://findy-tools.io/companies/kurashiru/33/1"
  - layer: "Analytics and recommendations"
    name: "Snowflake / dbt"
    confidence: confirmed
    evidence: "The developer blog (January 2023) describes collecting usage in Snowflake and preparing it with dbt to calculate recommendations"
    evidenceUrl: "https://tech.dely.jp/entry/2023/01/13/122451"
  - layer: "Search in the online supermarket"
    name: "Elasticsearch"
    confidence: confirmed
    evidence: "The developer blog of December 2020 explains how it is used for product search. The current setup could not be confirmed"
    evidenceUrl: "https://tech.dely.jp/entry/tetsugaku_of_elasticsearch"
  - layer: "Messages tailored to users"
    name: "KARTE"
    confidence: confirmed
    evidence: "The announcement of November 2026 says Recichalle and other services sent data to it. Sending has since stopped"
    evidenceUrl: "https://kurashiru.co.jp/news/update/d8yg20boxz"
sources:
  - label: "Kurashiru help: what is free, and the price of Premium (in Japanese)"
    url: "https://support.kurashiru.com/hc/ja/articles/360034599772-%E7%84%A1%E6%96%99%E3%81%A7%E5%88%A9%E7%94%A8%E3%81%A7%E3%81%8D%E3%81%BE%E3%81%99%E3%81%8B"
    accessedAt: "2026-12-28"
  - label: "Kurashiru help: saving recipes and the limit (in Japanese)"
    url: "https://support.kurashiru.com/hc/ja/articles/360034980471-%E3%81%8A%E6%B0%97%E3%81%AB%E5%85%A5%E3%82%8A%E6%A9%9F%E8%83%BD%E3%81%A8%E7%99%BB%E9%8C%B2%E4%B8%8A%E9%99%90%E6%95%B0%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6"
    accessedAt: "2026-12-28"
  - label: "Kurashiru help: features of Premium (in Japanese)"
    url: "https://support.kurashiru.com/hc/ja/articles/900003827526"
    accessedAt: "2026-12-28"
  - label: "Kurashiru help: how Premium renews (in Japanese)"
    url: "https://support.kurashiru.com/hc/ja/articles/900003827886-%E3%82%AF%E3%83%A9%E3%82%B7%E3%83%AB%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0%E3%81%AE%E6%9B%B4%E6%96%B0%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6"
    accessedAt: "2026-12-28"
  - label: "Kurashiru help: cancelling Premium (in Japanese)"
    url: "https://support.kurashiru.com/hc/ja/articles/360034602532"
    accessedAt: "2026-12-28"
  - label: "App Store: Kurashiru (features, ratings, privacy label, in Japanese)"
    url: "https://apps.apple.com/JP/app/id1059134258"
    accessedAt: "2026-12-28"
  - label: "Media Innovation: Kurashiru supports Siri AI (2026-11-08, in Japanese)"
    url: "https://media-innovation.jp/article/2026/11/08/143949.html"
    accessedAt: "2026-12-28"
  - label: "Kurashiru, Inc.: leak through an outside service (first report 2026-11-20, second 12-01, in Japanese)"
    url: "https://kurashiru.co.jp/news/update/d8yg20boxz"
    accessedAt: "2026-12-28"
  - label: "App Store: Recichalle (earning coins, ratings, privacy label, in Japanese)"
    url: "https://apps.apple.com/jp/app/id1624606445"
    accessedAt: "2026-12-28"
  - label: "Kurashiru, Inc.: Kurashiru Rewards becomes Recichalle (2025-10-29, in Japanese)"
    url: "https://kurashiru.co.jp/news/press/20251029"
    accessedAt: "2026-12-28"
  - label: "sedori.co.jp: earning, exchanging and expiry in Recichalle (2026, in Japanese)"
    url: "https://sedori.co.jp/reshichare/"
    accessedAt: "2026-12-28"
  - label: "LY Corporation: interview with the CEO of dely (2025-02-13, in Japanese)"
    url: "https://www.lycorp.co.jp/ja/story/20250213/delyceo.html"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: Yahoo Japan makes dely a subsidiary (2018-07-11, in Japanese)"
    url: "https://www.itmedia.co.jp/news/articles/1807/11/news100.html"
    accessedAt: "2026-12-28"
  - label: "Logmi Finance: Kurashiru's results for the year to March 2026 (in Japanese)"
    url: "https://finance.logmi.jp/articles/384257"
    accessedAt: "2026-12-28"
  - label: "Logmi Finance: Kurashiru's results for July to September 2026 (in Japanese)"
    url: "https://finance.logmi.jp/articles/386055"
    accessedAt: "2026-12-28"
  - label: "BigGo Finance: Kurashiru's answers to investors (November 2026)"
    url: "https://finance.biggo.jp/news/jpx_tdnet_140120261120584315"
    accessedAt: "2026-12-28"
  - label: "Findy Tools: Kurashiru's system architecture (May 2024, updated June 2025, in Japanese)"
    url: "https://findy-tools.io/companies/kurashiru/33/1"
    accessedAt: "2026-12-28"
  - label: "Kurashiru Tech Blog: a personalised feed built on Snowflake (2023-01-13, in Japanese)"
    url: "https://tech.dely.jp/entry/2023/01/13/122451"
    accessedAt: "2026-12-28"
  - label: "Kurashiru Tech Blog: search for the online supermarket with Elasticsearch (2020-12-24, in Japanese)"
    url: "https://tech.dely.jp/entry/tetsugaku_of_elasticsearch"
    accessedAt: "2026-12-28"
incidents:
  - date: "2026-11-20"
    kind: "leaked"
    via: "KARTE (PLAID)"
    summary: "Up to about 320,000 records of Recichalle with user numbers, the names of shops used and of recommended products. Email addresses of about 1,300 accounts, such as shop staff, in Kurashiru Chirashi. User numbers of 169 people in Usapo, with up to about 34,000 more possible. No names, email addresses, passwords or card details from Recichalle."
    advice: "No steps are needed. Do not answer emails in Kurashiru's name that ask for passwords or card numbers."
    sourceUrls:
      - "https://kurashiru.co.jp/news/update/d8yg20boxz"
cancellation:
  plan: "Kurashiru Premium"
  ends: period-end
  refund: unstated
  note: "Cancel where you signed up. The deadline is 24 hours before renewal in the App Store and 72 hours for sign-ups on the website. Google Play may renew up to 72 hours early. No notice is sent before a renewal."
  sourceUrls:
    - "https://support.kurashiru.com/hc/ja/articles/900003827886-%E3%82%AF%E3%83%A9%E3%82%B7%E3%83%AB%E3%83%97%E3%83%AC%E3%83%9F%E3%82%A2%E3%83%A0%E3%81%AE%E6%9B%B4%E6%96%B0%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6"
    - "https://support.kurashiru.com/hc/ja/articles/360034602532"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Kurashiru Premium", monthly: 480 }
  note: "Recipes can be watched for free, but only 30 can be saved. Premium removes that limit and the ads, and adds search by popularity."
  sourceUrls:
    - "https://support.kurashiru.com/hc/ja/articles/360034599772-%E7%84%A1%E6%96%99%E3%81%A7%E5%88%A9%E7%94%A8%E3%81%A7%E3%81%8D%E3%81%BE%E3%81%99%E3%81%8B"
    - "https://support.kurashiru.com/hc/ja/articles/360034980471-%E3%81%8A%E6%B0%97%E3%81%AB%E5%85%A5%E3%82%8A%E6%A9%9F%E8%83%BD%E3%81%A8%E7%99%BB%E9%8C%B2%E4%B8%8A%E9%99%90%E6%95%B0%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6"
---
There are two apps with Kurashiru in their name. One shows cooking recipes and is called Kurashiru. The other, Recichalle, pays points for photos of receipts. Many people in Japan know the first. The one the company is pushing now is the second. We start with how to get the most out of the recipe app without paying, and when paying makes sense, and then look at what is being traded in the receipt app.

## Service overview

Kurashiru teaches recipes with short videos. Everything from cutting the ingredients to plating runs in fast motion, so the movement of the hands and the colour of the food are easier to grasp than in a written recipe.

:::fact
It is run by Kurashiru, Inc. of Tokyo. Yusuke Horie founded the company in 2014 as dely, Inc. while still at university, changed the business twice, and started Kurashiru in February 2016. It became a subsidiary of Yahoo Japan (now LY Corporation) in 2018, and was listed on the Tokyo Stock Exchange's Growth market on December 19, 2024. The app had been downloaded more than 43 million times by February 2026 (Sensor Tower, reported by Media Innovation).
:::

The company gives two numbers of recipes. The App Store says "more than 50,000 recipe videos supervised by registered dietitians", while an announcement of November 2026 says "more than 250,000 pieces of recipe video content".

:::guess
Most of the difference appears to be posts by users and creators. Besides "official recipes", the site has sections called "recipe cards" and "Kurashiru Shorts". When the amounts and steps matter, it helps to check first whether a recipe is an official one.
:::

:::pull
Watching recipes is free. You can keep only 30.
:::

::scorecard

## How far free goes

| What you can do | Free | Premium |
| --- | --- | --- |
| Watch recipes | Yes | Yes |
| Save recipes | Up to 30 | Unlimited |
| Search by popularity | No | Yes |
| Ads | Shown | Removed |

Premium costs ¥480 a month including tax, or ¥5,760 over a year. It also adds popularity rankings, filters for "easy" and "budget" recipes, and notes on recipes.

:::fact
On the free plan, recipes saved from the 31st on are not displayed, although the data is kept (official help). The help page says Premium has no limit, and the App Store description says 10,000. Either way, it is not a number people reach in ordinary use.
:::

What to watch out for is that features change with where you use the service. The easy and budget filters and the notes work **only in the app**, and search by popularity works only in the app and on the smartphone site, not on the desktop site (official help). If you cook with a computer or a tablet browser in the kitchen, check this before you pay.

### Getting by without paying

- Save only what you cook again and again. Recipes you have not tried can go into your browser's bookmarks, which do not count toward the 30. Every Kurashiru recipe has its own page on the web.
- Use the meal planner and the flyers of nearby supermarkets. Neither is listed among the features only Premium has.
- If all you want is "what many people cooked", compare [Cookpad](/en/articles/cookpad) before paying. The same kind of search by popularity costs ¥308 a month there if you sign up in a browser.

### Where you joined decides how you leave

:::fact
You cancel where you signed up. People who joined in the iPhone app cancel under Subscriptions in the App Store; it cannot be done inside the Kurashiru app. If you cancel before the renewal date, you can use Premium until that date. No notice is sent before a renewal (official help).
:::

The deadline differs too. It is **24 hours** before the renewal date in the App Store and **72 hours** before it for people who signed up on the website. Google Play may process the next renewal up to 72 hours early. If in doubt, doing it four days ahead is in time in every case.

## UX analysis

The best part is the screen you look at while cooking. The videos make sense without sound, and the ingredients and steps are written out below on the same screen.

### Opening it by voice with wet hands

:::fact
Since October 26, 2026, Kurashiru can be opened with the new Siri on the iPhone (Siri AI). Asked "What's on the menu today?", it shows the meal plan you made. It can also bring up saved, recently viewed and cooked recipes, and answer questions about the ingredients and time of the recipe on screen. It needs version 16.137.1 or later of the app, iOS 27.2 or later, and an iPhone that runs Apple Intelligence. Saved recipes and meal plans also need a login (Media Innovation).
:::

What you can call up by voice is what you saved or planned beforehand. The limit of 30 matters here as well.

### What you hand over in exchange for ads

Ads in the free version are not only a matter of clutter.

:::fact
According to the App Store label, which the developer declares itself, Kurashiru uses location, identifiers such as those of the device, and usage data to track people across other companies' apps and websites. The data linked to the user also includes precise location, search and browsing history, name, email address and postal address.
:::

Looking for recipes does not require your precise location. You can set Kurashiru's location access to none or approximate in the phone's settings and decline tracking, and the recipes still work. You can turn access back on just for the times you look at local flyers.

## What a receipt is worth

The other app, Recichalle, was called Kurashiru Rewards until October 2025. You photograph the receipt from your shopping and send it, and coins add up. Coins also come from steps, from moving around, from looking at flyers and from buying certain products.

:::fact
As a guide, 100 coins are worth about ¥1. You can exchange from 6,000 coins (about ¥60), once seven days have passed since you installed the app. Coins disappear 180 days after you last earned any. They can be exchanged for Amazon gift cards, Rakuten Points, d Points, Ponta and others (a 2026 guide to the app). It is rated 4.3 in the App Store, from about 380,000 ratings.
:::

The coins that any receipt brings in are few. The bigger amounts are in the campaigns for buying a certain product and applying, and each campaign sets its own number. In October 2025 the company said people can earn the equivalent of ¥3,500 to ¥4,000 a month on average, but it did not say what kind of use that assumes.

:::guess
So the app seems to pay poorly as a way of earning by walking, and to pay off more easily as something to check before going to the shop, to see whether things you were going to buy anyway are in a campaign. Once you buy because there is a campaign, the one who gains is the manufacturer.
:::

### What you hand over is what you buy

A receipt holds everything: the shop, the time, the products and the prices.

:::fact
According to the App Store label, the data Recichalle links to the user includes precise location, search history and identifiers, and also "health and fitness" data such as steps. One of the pillars of the company's revenue is the promotion money that food and drink manufacturers pay for campaigns in this app (questions and answers on the results).
:::

A receipt you have sent cannot be withdrawn. Do not send the ones you would not want others to see, such as those from a clinic or a pharmacy. That is the one line to draw before you start.

## Up to about 320,000 records leaked in November 2026

:::fact
On November 20, 2026, Kurashiru announced that users' information had leaked. The cause was unauthorised access to [KARTE](/en/articles/karte), an outside service the company used. Three services are affected; Usapo was added in the second report on December 1.

- **Recichalle**: up to about 320,000 records with user numbers, the names of shops used, the names of recommended products and so on.
- **Kurashiru Chirashi (flyers)**: about 1,300 accounts of shop staff and others, with email addresses and in some cases company names. They include business partners whose contracts had ended.
- **Usapo**: 169 records confirmed as read and up to about 34,000 possibly read, with user numbers only.
:::

What leaked from Recichalle does not include names, email addresses, postal addresses, phone numbers, passwords or card details, and users do not have to do anything. The recipe app Kurashiru is not named among the affected services. The company stopped sending data to KARTE and revoked the keys that connected the two. It says no misuse has been confirmed.

:::guess
A number and the name of a shop say almost nothing about who a person is. That the email addresses of shop staff whose contracts had ended were still there points to a different problem: data you hand over stays in the other side's warehouse after you leave. The company also says it is reviewing how it handles the data of closed accounts.
:::

## Tech stack

::techstack

Kurashiru's servers are [written in Ruby on Rails and run on AWS](https://findy-tools.io/companies/kurashiru/33/1). What stands out is that they are split into two AWS accounts.

:::fact
One is the service itself, and the other, called "IDP", is for logging in. Personal information is kept only in the second one's own database. The two reasons given are safety and being able to connect later services to the same account. Both are built from the same set: CloudFront, ECS and Aurora (MySQL) (Findy Tools, updated June 2025).
:::

The recommendations on the screen come straight out of the data analysis system.

:::fact
Records of what people do in the app go through S3 into Snowflake, where recommendations are calculated and written back to DynamoDB for the app to read. When it started with some of the users in 2022, recommendations were chosen by fixed rules, not machine learning (developer blog, January 2023). Whether that is still so could not be confirmed from public information.
:::

What leaked in November came from neither of the two carefully separated accounts, but from the copy handed to an outside company. However solid the inside is, it cannot protect what has gone out. The weak point that today's services share shows up here too.

## Business model

:::fact
Revenue in the fiscal year to March 2026 was ¥17.0 billion, up 29.8% from the year before.

| Business | Revenue | What it is |
| --- | --- | --- |
| Media | ¥8.0 billion | Ads in Kurashiru, TRILL and Recichalle |
| Purchasing | ¥6.0 billion | Promotion for makers and shops, AI for companies |
| Other | ¥2.9 billion | Agencies for streamers and VTubers, among others |

In July to September 2026 revenue was ¥4.9 billion, up 22.7%. Purchasing made up ¥1.7 billion of it and grew 25.5% (transcript of the results briefing).
:::

Recichalle is what drives the growth. Its monthly users numbered 3.16 million in March 2026 and averaged 3.65 million in July to September. The number of retail companies running campaigns rose from 7 at the start of the fiscal year to 14. In those same three months the company spent ¥743 million on advertising and promotion, 15% of revenue.

It is also trying to set up another pillar: Kurashiru AI OS, which builds in-house AI for food manufacturers and others. Mizkan has started paying for it, and Nagatanien and Mitsubishi Shokuhin have signed contracts. The company expects ¥500 to 600 million in revenue in the first year. In the other direction, it plans to let go of the streamer and VTuber business as of December 28.

:::guess
A recipe company is turning into a shopping company. Recipes are the entrance that gathers people, and the money is made on the side that knows what they bought. The results documents read for this article do not say how many members pay ¥480 a month. That its explanations of revenue centre on ads and promotion rather than fees also suggests that the number of people watching for free matters more.
:::

## Summary

For many people the recipe app is enough without paying. There are three reasons to pay: you want to keep more than 30 recipes, you want the ads gone, or you want to search by popularity. If popularity is all you are after, look at what other services charge before deciding.

Recichalle is less pocket money than a trade of your shopping record for promotion budgets. If you use it, keep to campaigns for things you would buy anyway, and do not send receipts you would not want seen.

People who only watch recipes have nothing to do about the November leak. Recichalle users do not need to take any steps either, but if an email that claims to be from Kurashiru asks for a card number or password, you can take it as fake. The company says neither of them leaked.
