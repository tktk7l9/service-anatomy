---
service: "pixiv"
title: "Sorting by popularity costs money, and a ¥300 item loses a fifth: what is free on pixiv, and what artists keep"
description: "pixiv is a place to post illustrations, manga and novels, with more than 128 million registered users. We look at what separates free from Premium (¥590 a month), fees and take-home pay on BOOTH, FANBOX and Requests, the partial end of Mastercard in November 2026, how to filter out AI works, and how artists can protect theirs (as of December 23, 2026)."
lead: "Viewing and posting are free, but only paying members can sort a search by popularity. Where artists sell, a 2025 price rise now takes ¥62 from a ¥300 item. In November 2026, Mastercard stopped working for some support on FANBOX. Here is how to enjoy it for free, and how to sell without losing more than you must."
category: media
tags: [creator-economy, community, subscription, marketplace, php, advertising]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-03-31"
    claim: "Check that Premium (¥590 a month) and its tickets, BOOTH (5.6% plus ¥45) and FANBOX (10% and 12.9%) have not changed, and whether there is news on Mastercard"
serviceUrl: "https://www.pixiv.net/"
vendor: "pixiv Inc."
origin: "JP"
heroTheme: "pixiv"
scores: { product: 4.0, ux: 3.5, tech: 4.0, business: 3.5 }
techStack:
  - layer: "Backend"
    name: "PHP / Node.js"
    confidence: confirmed
    evidence: "The talk names them as what runs the application"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "Frontend"
    name: "TypeScript / React / Next.js"
    confidence: confirmed
    evidence: "Listed in the job listing"
    evidenceUrl: "https://hrmos.co/pages/pixiv/jobs/2204527434237288448"
  - layer: "Database"
    name: "MySQL / Redis"
    confidence: confirmed
    evidence: "The talk describes MySQL split by role, and Redis"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "Search"
    name: "Apache Solr"
    confidence: confirmed
    evidence: "The talk names it as the search engine"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "Image storage"
    name: "Ceph / Amazon S3 / Google Cloud Storage"
    confidence: confirmed
    evidence: "The talk lists the three as its object storage"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "Delivery"
    name: "Cloudflare"
    confidence: confirmed
    evidence: "The talk names Cloudflare Enterprise as the CDN. Images for Japan go through its own system"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "Analytics"
    name: "Google BigQuery"
    confidence: confirmed
    evidence: "The talk says it has been used company-wide since around 2013"
    evidenceUrl: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
  - layer: "Encyclopedia"
    name: "PHP 8.5 / Kubernetes / Next.js 15"
    confidence: confirmed
    evidence: "The talk gives this as the stack of the pixiv Encyclopedia"
    evidenceUrl: "https://speakerdeck.com/ahuglajbclajep/the-modern-tech-stack-powering-pixiv-encyclopedia-in-its-16th-year"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "pixiv Premium", monthly: 590, yearly: 5880, inApp: { monthly: 600 } }
  note: "The yearly price is a 12-month ticket paid in advance with e-money or at a convenience store. Sorting by popularity works only with this plan."
  sourceUrls:
    - "https://www.pixiv.help/hc/ja/articles/235583728"
    - "https://apps.apple.com/JP/app/id337248563"
sources:
  - label: "pixiv: 19th anniversary (128 million registered users, 2026-09-10)"
    url: "https://www.newswire.com/news/pixiv-celebrates-its-19th-anniversary-over-128-million-registered-22858525"
    accessedAt: "2026-12-23"
  - label: "pixiv Help Center: price and payment methods of Premium (in Japanese)"
    url: "https://www.pixiv.help/hc/ja/articles/235583728"
    accessedAt: "2026-12-23"
  - label: "App Store: pixiv (in-app prices, in Japanese)"
    url: "https://apps.apple.com/JP/app/id337248563"
    accessedAt: "2026-12-23"
  - label: "appmatch: free and Premium pixiv compared (as of 2026-12-11, in Japanese)"
    url: "https://appmatch.jp/gsc-mxi7ffk2/"
    accessedAt: "2026-12-23"
  - label: "pixivFANBOX help: service and transfer fees (in Japanese)"
    url: "https://fanbox.pixiv.help/hc/ja/articles/360003726293"
    accessedAt: "2026-12-23"
  - label: "BOOTH: new fees (from 2025-10-28, in Japanese)"
    url: "https://booth.pm/announcements/834"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: BOOTH raises its fees (2025-07-24, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2025/07/24/24711.html"
    accessedAt: "2026-12-23"
  - label: "pixiv: launch and fee of Requests (2020-09-30)"
    url: "https://www.pixiv.net/info.php?id=6258"
    accessedAt: "2026-12-23"
  - label: "Koubo: pixivFANBOX turns eight (2026-04-25, in Japanese)"
    url: "https://koubo.jp/article/74736"
    accessedAt: "2026-12-23"
  - label: "Denfaminicogamer: FANBOX drops Mastercard for some payments (2026-11-27, in Japanese)"
    url: "https://news.denfaminicogamer.jp/news/2611272m"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: FANBOX partially discontinues Mastercard, and the earlier suspensions (November 2026)"
    url: "https://automaton-media.com/en/news/pixiv-fanbox-partially-discontinues-mastercard-support-affecting-payments-to-creators-posting-adult-content/"
    accessedAt: "2026-12-23"
  - label: "pixiv: policy on AI-generated work (October 2022)"
    url: "https://www.pixiv.net/info.php?id=8711"
    accessedAt: "2026-12-23"
  - label: "pixiv: statement on AI (2023-05-09)"
    url: "https://www.pixiv.net/info.php?id=9524"
    accessedAt: "2026-12-23"
  - label: "pixiv: terms revised to ban harmful AI training by others (2023-05-31)"
    url: "https://www.pixiv.net/info.php?id=9640"
    accessedAt: "2026-12-23"
  - label: "ITmedia NEWS: artists make their pixiv works private (2023-05-08, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2305/08/1230508068/"
    accessedAt: "2026-12-23"
  - label: "NBER: Does Generative AI Crowd Out Human Creators? Evidence from Pixiv (2026)"
    url: "https://www.nber.org/papers/w34733"
    accessedAt: "2026-12-23"
  - label: "Full text of the same paper (PDF)"
    url: "https://sueyoul-econ.github.io/website-files/Pixiv-paper-recent.pdf"
    accessedAt: "2026-12-23"
  - label: "AUTOMATON: content restrictions by country and region (2025)"
    url: "https://automaton-media.com/en/?p=53361"
    accessedAt: "2026-12-23"
  - label: "Niche Gamer: content restrictions by country and region (2025)"
    url: "https://nichegamer.com/pixiv-adds-new-censorship-restrictions-to-comply-with-international-laws"
    accessedAt: "2026-12-23"
  - label: "pixiv Inc.: intrusion at a subcontractor of Notion AI (2026-11-16, in Japanese)"
    url: "https://www.pixiv.co.jp/2026/11/16/170000"
    accessedAt: "2026-12-23"
  - label: "Smartscope: the Notion AI chat logs and the number of items (2026, in Japanese)"
    url: "https://smartscope.blog/blog/pixiv-potential-leak-internal-notion-ai-chat-logs-2026/"
    accessedAt: "2026-12-23"
  - label: "pixiv talk: infrastructure of pixiv (2024-07-04, in Japanese)"
    url: "https://speakerdeck.com/harukasan/pixiv-infrastructure-geekcamp-academia-20240704"
    accessedAt: "2026-12-23"
  - label: "pixiv talk: the stack of the pixiv Encyclopedia (January 2026, in Japanese)"
    url: "https://speakerdeck.com/ahuglajbclajep/the-modern-tech-stack-powering-pixiv-encyclopedia-in-its-16th-year"
    accessedAt: "2026-12-23"
  - label: "pixiv job listing: technology in use (in Japanese)"
    url: "https://hrmos.co/pages/pixiv/jobs/2204527434237288448"
    accessedAt: "2026-12-23"
  - label: "GameBusiness.jp: scale of pixiv Ads (2026-11-24, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/11/24/28827.html"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Works you post"
      use: unstated
  note: "The terms, as revised on May 31, 2023, ban other people from collecting works without permission to train AI in a way that harms the person who posted them. That notice does not say whether pixiv itself uses posts to train AI"
  sourceUrls:
    - "https://www.pixiv.net/info.php?id=9640"
incidents:
  - date: "2026-11-16"
    kind: "possible"
    via: "Fireworks AI, which ran models for Notion AI"
    summary: "Records of internal conversations with Notion AI may have leaked. They include contact details of people at business partners and the content of inquiries, and the number of items is given as 19. Email addresses, passwords and card details of users are not included."
    advice: "Do not open links in emails claiming to be from pixiv or Notion. Check on the official site yourself."
    sourceUrls:
      - "https://www.pixiv.co.jp/2026/11/16/170000"
      - "https://smartscope.blog/blog/pixiv-potential-leak-internal-notion-ai-chat-logs-2026/"
---
pixiv is where people post illustrations, manga and novels and look at each other's work. It began in 2007 and has passed 128 million registered users and 177 million works. Around it sits a full set of ways for artists to be paid: BOOTH, a shop for their goods; pixivFANBOX, for monthly support; and Requests, for commissions.

Both viewers and artists face limits that cost money if you do not know them. Only paying members can sort a search by popularity. BOOTH raised its fee in autumn 2025, and cheap items were hit hardest. Since November 2026, Mastercard no longer works for some payments on FANBOX. This article uses public information to look at what is free, what an artist keeps in each place, and how to live with AI on pixiv.

## Service overview

:::fact
pixiv Inc. was founded on July 25, 2005, and pixiv opened in September 2007. As of August 2026 it has more than 128 million registered users, and the number of works has grown 11% in a year to over 177 million. It is used in more than 240 countries and regions, and 49% of active users use it in a language other than Japanese. About a third of posts also come from abroad (19th anniversary announcement, September 10, 2026).
:::

Looking and posting are free. You pay in two cases: when you want to search more comfortably, and when you pay an artist.

| Service | What you can do | What you pay |
| --- | --- | --- |
| pixiv | View and post works | Free, with ads |
| pixiv Premium | Sort by popularity, no ads, long history | ¥590 to ¥600 a month |
| Requests | Commission a picture or story from an artist you like | The price of the commission |
| pixivFANBOX | Support an artist monthly and see limited posts | A monthly amount set by the artist |
| BOOTH | Buy and sell books, goods and files | Item price and shipping |

::scorecard

## Who will find the free version lacking?

The biggest difference between free and Premium is the order of search results. Free members get the newest first and nothing else. If you want the well-liked pictures among 177 million works, this is where the line is drawn.

| | Free | Premium |
| --- | --- | --- |
| Search order | By date posted | By popularity too |
| History of works you viewed | 5 items | 180 days |
| Tags or users you can mute | 1 | Up to 500 |
| Ads | Shown | Hidden (some remain on computers) |

:::fact
Premium costs ¥590 a month (tax included) when you sign up in a browser. Prepaid tickets, bought with e-money or at a convenience store, cost ¥3,240 for 6 months and ¥5,880 for 12 (pixiv Help Center). Inside the iPhone app it is ¥600 a month (App Store). The differences between free and Premium are from the app guide appmatch (as of December 11, 2026).
:::

If you know you will stay, the 12-month ticket is the cheap one. It works out at ¥490 a month, ¥1,320 a year less than paying monthly on an iPhone.

:::pull
To find great work without paying, start from the rankings, not from search. The paywall on sorting does not matter there.
:::

Three habits make the free version work well.

- **Follow people, not search results.** Start from the rankings and from whoever your favourite artists follow. Connections make up for the missing sort order.
- **You can mute only one thing, so save it for what you least want to see.** AI-made works can be removed separately in the search settings.
- **Bookmark a picture at once if you want to see it again.** History keeps five items, so do not count on it.

:::fact
Deleting the app does not stop Premium from renewing. You have to cancel where you signed up: the App Store, Google Play or the web (appmatch).
:::

## What an artist keeps depends on where they sell

The same ¥1,000 is cut differently depending on where you receive it.

| How you are paid | Fee | Left from ¥1,000 | Left from ¥500 |
| --- | --- | --- | --- |
| Requests | 10% | ¥900 | ¥450 |
| FANBOX (all ages) | 10% | ¥900 | ¥450 |
| FANBOX (R-18) | 12.9% | ¥871 | ¥436 |
| BOOTH | 5.6% plus ¥45 | About ¥899 | About ¥427 |

:::fact
FANBOX fees are from its official help page, and BOOTH fees from its own notice and GameBusiness.jp. The 10% for Requests is the figure in the notice that launched the feature on September 30, 2020.
:::

By percentage alone, BOOTH's 5.6% looks cheapest. But ¥45 is added to every order, so on cheap items the picture is reversed.

| Price on BOOTH | Old fee (5.6% plus ¥22) | Current fee (5.6% plus ¥45) | Share of the price |
| --- | --- | --- | --- |
| ¥100 | About ¥28 | About ¥51 | 51% |
| ¥300 | About ¥39 | About ¥62 | 21% |
| ¥1,000 | ¥78 | ¥101 | 10% |
| ¥3,000 | ¥190 | ¥213 | 7% |

:::fact
BOOTH raised the per-order part of its fee from ¥22 to ¥45 at 13:00 on October 28, 2025. The fee for shipping from its warehouse also changed, from ¥26 per item to 2.5% of the price plus ¥25 per item (GameBusiness.jp, BOOTH notice).
:::

This gives artists some practical answers.

- **Do not sell ¥100 to ¥300 items one at a time.** Bundle postcards or icon sets into packs of ¥500 or more, and the ¥45 weighs less.
- **Use FANBOX for support that continues each month and Requests for one-off work.** Neither takes a fixed amount, so the percentage stays the same however small the sum.
- **Let FANBOX earnings build up before you withdraw.** A bank transfer costs ¥200 below ¥30,000 and ¥300 from there up. If you are paid by PayPal, FANBOX charges nothing for the transfer.

:::fact
Transfer fees are from FANBOX's official help page. FANBOX turned eight in April 2026, with 15 million users, 300,000 creators and 7 million posts. More than half of its users are outside Japan, and 1.4 million people began supporting someone in the past year (Koubo, April 25, 2026).
:::

If you want to sell writing, [note](/en/articles/note) or [Substack](/en/articles/substack) suits you better. What pixiv offers is a large crowd that has already come looking for pictures and stories.

## The payments that no longer take Mastercard

If you support someone on FANBOX, check your payment method once more.

:::fact
On November 27, 2026, pixivFANBOX announced that Mastercard can no longer be used to support creators whose pages are set to R-18. Support stops automatically at the renewal in early December, and posts limited to supporters can no longer be seen. If you pay through PayPal with a Mastercard, it has not worked since November 25, including for all-ages creators (Denfaminicogamer).
:::

A Mastercard still works for supporting all-ages creators, though not in every country or region. If your support stopped, switch to a Visa, JCB or American Express card. The announcement gave no reason.

:::fact
About two months earlier, many artists had reported being suspended or told to revise their posts. The operator pointed to issues raised by payment processors. Some works that were not sexual were also caught because words such as "organs" or "corpse" appeared in the title or description (AUTOMATON).
:::

:::guess
For an artist, this is income shrinking for reasons that have nothing to do with their effort. A shop changing its rules because of a card company abroad is likely to happen again. Splitting income between support, sales and commissions, and keeping your own way to reach fans, appears to be the realistic precaution.
:::

## Living with AI

pixiv has not shut out works made with AI. It chose to have them labelled and shown separately.

:::fact
Its policy of October 2022 was to label posts as AI-generated, let people filter them out of searches and give them separate rankings, with no plan to ban them completely. A revision on May 31, 2023 banned collecting people's works without permission to train AI in a way that harms them. Requests and FANBOX do not accept works made with AI (pixiv notices).
:::

What set this off was a protest by artists.

:::fact
In May 2023 a method of collecting pictures from pixiv to imitate one artist's style spread online, and artists with hundreds of thousands of followers made their works private one after another (ITmedia NEWS, May 8, 2023).
:::

How far AI has pushed artists out has itself become a subject of research.

:::fact
A paper published in 2026 by the National Bureau of Economic Research (NBER) looked at about 10.48 million posts on pixiv. After the image generator NovelAI was released on October 3, 2022, uploads by illustrators fell about 10% compared with those by comic artists. Bookmarks on illustrations fell by roughly 30%. In November 2022, about 22% of illustration posts were made with AI.
:::

:::guess
The drop was not the same for everyone. In the paper, the most productive 1% cut their posts by about 15%, while the less productive half raised theirs by about 7%. One reading is that those who draw for a living left, while casual artists stayed. The data ends in March 2023, so it does not show pixiv as it is today.
:::

Here is what you can do yourself.

- **If you view, turn off AI-generated works in the search settings.** Unlabelled ones remain, so when in doubt look at the poster's other works.
- **If you draw, choose who can see each work.** There are four settings: everyone, logged-in users only, "My pixiv" (people who have accepted each other) only, and private. Limiting a work to logged-in users makes it harder for outside searches and programs to see it.
- **Do not show the full-size finished picture to everyone.** Post a smaller version, and hand over the original size through FANBOX or BOOTH.

A ban in the terms is not a wall against people who ignore it. Deciding for yourself who sees a work is the surest protection. The notices above do not say whether pixiv itself uses posts to train AI. You can compare other services in our [list of who trains AI on your content](/en/ai-training).

## UX analysis

- **You can concentrate on the pictures.** There is little text, and works are shown large. Suggestions for what to see next continue below.
- **Newcomers may not realise that sorting by popularity is paid.** You find out why results are in date order only after trying it. Some people probably leave before they meet a picture they love.
- **You can take AI works out.** There is room both for those who do not want to see them and for those who want to show them.
- **What you can see depends on your country.** The same work may not appear where you live.

:::fact
Since April 2024, works with certain kinds of expression can be neither viewed nor posted in the United States and the United Kingdom. In autumn 2025 the rule was extended to the EU countries, Australia, Canada and New Zealand. The company says this is to follow the laws of each country and region (AUTOMATON, Niche Gamer).
:::

If many of your viewers are abroad, it helps to know beforehand that some works will not reach every country.

## A possible leak through an AI tool used at work

:::fact
On November 16, 2026, pixiv announced that records of conversations with Notion AI, which it used internally, may have leaked. The cause was an intrusion at Fireworks AI, a company Notion had used for processing. Contact details of people at business partners and the content of inquiries may be included. Email addresses, passwords and card details of pixiv users are not (pixiv's announcement). The number of items is given as 19 (Smartscope).
:::

If you only view and post pictures, there is nothing urgent to do. If you receive an email claiming to be from pixiv or Notion, do not open its links, and check on the official site yourself. Other leaks with the same cause are in our [list of leaks by service](/en/incidents).

## Tech stack

::techstack

Behind the scenes, pixiv is built around delivering images cheaply and quickly.

:::fact
According to a talk by the company (July 2024), the foundation is its own machines in data centres in Tokyo and elsewhere, with AWS and Google Cloud used for newer services. Images for Japan are sent from its own delivery system, not from an outside content delivery network (CDN). It has several 100 Gbps lines and keeps images on machines packed with SSDs. The average image is 60 KB and the largest 15 MB.
:::

There is a reason for not using an outside CDN. Old pictures keep being viewed a little at a time, not only the popular ones, so images stored at a CDN are rarely used twice.

:::fact
ImageFlux, a system that converts and delivers images, was built with [SAKURA internet](/en/articles/sakura-rental-server) and is sold to other companies. MySQL databases are divided by role, such as illustrations, novels and viewing history, but a single table is not spread over many machines. BigQuery, used for analysis, holds about 7.8 PiB (same talk). The pixiv Encyclopedia runs on PHP 8.5, Kubernetes and Next.js 15 (talk, January 2026).
:::

:::guess
A PHP system that has run for almost 20 years was not thrown away but kept up to date. The company appears to differ from those that move everything to the cloud in putting people only where volume is high and owning is cheaper, such as image delivery.
:::

## Business model

Income rests on three things: membership fees from viewers, advertising, and a cut of what artists sell.

| Source | Who pays | Known figures |
| --- | --- | --- |
| Premium fees | Viewers | We found no figure for the number of members |
| Advertising | Companies | Over 400 companies, reaching about 40 million people a month |
| Fees | Taken from what buyers and supporters pay | BOOTH 5.6% plus ¥45, FANBOX 10% or 12.9% |

:::fact
As of June 2026, "pixiv Ads" was used by more than 400 companies and reached about 40 million people a month (GameBusiness.jp, November 24, 2026). Requests have passed 390,000 in total (19th anniversary announcement).
:::

We found no published figures for revenue or profit.

:::guess
The more people look for free, the more the ads are worth and the better the place is for artists to sell. Fees then come in from those sales. Popularity sorting is probably paid because people who search almost every day will pay for it.
:::

:::guess
The weak point is that card companies and national laws decide how things can be sold. The more adult work it handles, the fewer ways to pay remain. Both the higher fee of 2025 and the end of Mastercard in 2026 can be read as the cost of keeping a place for expression being passed on to artists and supporters.
:::

## Conclusion

If you only look, the free version is enough. Follow the rankings and the connections of artists you like, and filter out AI works if they bother you. Only people who search almost every day need to think about Premium.

If you sell, do not sell items under ¥300 one by one on BOOTH. Use FANBOX for monthly support and Requests for one-off work. Having more than one way to be paid is what holds you up when the rules suddenly change.
