---
service: "Pinterest"
title: "Whose pictures are they? Tidying up Pinterest and seeing fewer AI images"
description: "Pinterest is a service for collecting images you like. We look at the settings for seeing fewer AI-made images and for keeping what you save out of AI training, how far you may use what you collect, private boards, settings for teenagers, the technology for searching with images, and results that hint at why Japan tends to come later (as of December 23, 2026)."
lead: "Keep saving images you like and the feed turns to your taste. Lately, rooms and clothes that do not exist, made by AI, have been mixed in. Public images you save are also used to train AI from the start. Settings change both. Here is a five-minute clean-up, and where the line runs when you use what you collected."
category: media
tags: [social-network, generative-ai, advertising, privacy, child-safety, aws, kubernetes]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2027-02-28"
    claim: "Results and user numbers are for July to September 2026 (announced October 29). Replace them with the next quarter, expected in February, and update if the takeover talk moves on"
  - date: "2027-03-31"
    claim: "Check the name and topics of the setting for fewer AI images, where training is switched off, and whether the assistant has come to Japan"
serviceUrl: "https://www.pinterest.com/"
vendor: "Pinterest, Inc."
origin: "US"
heroTheme: "pinterest"
scores: { product: 4.0, ux: 3.5, tech: 4.5, business: 3.5 }
techStack:
  - layer: "Cloud"
    name: "Amazon Web Services"
    confidence: confirmed
    evidence: "The announcement describes a partnership since 2010 and plans to spend $4 billion through 2031"
    evidenceUrl: "https://newsroom.pinterest.com/news/pinterest-aws-power-ai-visual-search-discovery/"
  - layer: "Platform"
    name: "Kubernetes (Amazon EKS)"
    confidence: confirmed
    evidence: "The same announcement says it is moving from an EC2-based environment to Kubernetes"
    evidenceUrl: "https://newsroom.pinterest.com/news/pinterest-aws-power-ai-visual-search-discovery/"
  - layer: "AI that reads images and words"
    name: "NVIDIA Blackwell / NVIDIA Dynamo"
    confidence: confirmed
    evidence: "The announcement says they run the models behind features such as the assistant"
    evidenceUrl: "https://newsroom.pinterest.com/en-ca/news/newsroom-pinterest-x-nvidia/"
  - layer: "Databases"
    name: "MySQL / TiDB"
    confidence: confirmed
    evidence: "InfoQ reports that some HBase workloads moved to TiDB without downtime. The article on data ingestion also names MySQL"
    evidenceUrl: "https://www.infoq.com/jp/news/2024/08/pinterest-deprecates-hbase"
  - layer: "Data streams"
    name: "Apache Kafka / Apache Flink"
    confidence: confirmed
    evidence: "InfoQ describes their use in following changes in the databases"
    evidenceUrl: "https://infoq.com/news/2026/02/pinterest-cdc-db-ingestion/"
  - layer: "Data for analysis"
    name: "Apache Spark / Apache Iceberg / Amazon S3"
    confidence: confirmed
    evidence: "The same article describes their use in merging only the changed records into tables"
    evidenceUrl: "https://infoq.com/news/2026/02/pinterest-cdc-db-ingestion/"
sources:
  - label: "Yahoo Finance: transcript of Pinterest's earnings call for Q3 2026 (2026-10-29)"
    url: "https://finance.yahoo.com/markets/stocks/articles/pinterest-pins-q3-2026-earnings-191545933.html"
    accessedAt: "2026-12-23"
  - label: "Quartr: key points of Pinterest's Q3 2026 results"
    url: "https://quartr.com/events/pinterest-inc-pins-q3-2026_o0uP7Iy8"
    accessedAt: "2026-12-23"
  - label: "Advertimes: users in Japan and how they use it (2026-01-05, sponsored article, in Japanese)"
    url: "https://www.advertimes.com/20260105/article529123/"
    accessedAt: "2026-12-23"
  - label: "PPC Land: parents can limit AI content for teens (2026-11-29)"
    url: "https://ppc.land/pinterest-lets-parents-limit-the-ai-content-recommended-to-teens/"
    accessedAt: "2026-12-23"
  - label: "Online Tech Tips: how to see fewer AI pins, and the limits (2026-11-04)"
    url: "https://www.online-tech-tips.com/see-fewer-ai-generated-pins-pinterest/"
    accessedAt: "2026-12-23"
  - label: "Pinterest Create: AI features and controls for AI images (in Japanese)"
    url: "https://create.pinterest.com/ja/product-features/pinterest-ai/"
    accessedAt: "2026-12-23"
  - label: "Pinterest Help: the \"AI modified\" label (in Japanese)"
    url: "https://help.pinterest.com/ja/article/gen-ai-labels"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: complaints about AI images and automatic moderation, and the job cuts (2026-02-24)"
    url: "https://gigazine.net/gsc_news/en/20260224-pinterest-ai-slop"
    accessedAt: "2026-12-23"
  - label: "Plagiarism Today: AI labels on work made by people (2026-04-29)"
    url: "https://www.plagiarismtoday.com/2026/04/29/pinterest-how-not-to-handle-ai/"
    accessedAt: "2026-12-23"
  - label: "Pinterest Help: managing the settings for generative AI"
    url: "https://help.pinterest.com/en-gb/article/manage-genai-settings"
    accessedAt: "2026-12-23"
  - label: "PetaPixel: terms change to train AI on user content (2025-03-10)"
    url: "https://petapixel.com/2025/03/10/pinterest-to-train-ai-models-on-user-content/"
    accessedAt: "2026-12-23"
  - label: "LUFT: copyright of images on Pinterest and what you may do with them (2026-08-24, in Japanese)"
    url: "https://www.luft.co.jp/media/pinterest-copyright/"
    accessedAt: "2026-12-23"
  - label: "Pinterest Help: copyright and how to have images removed (in Japanese)"
    url: "https://help.pinterest.com/ja/article/copyright"
    accessedAt: "2026-12-23"
  - label: "MarTech: the \"nopin\" tag that refuses saving (2012-02-20)"
    url: "https://martech.org/pinterest-takes-a-small-step-toward-fighting-copyright-with-opt-out-meta-tag"
    accessedAt: "2026-12-23"
  - label: "Pinterest Help: private boards (in Japanese)"
    url: "https://help.pinterest.com/ja/article/secret-boards"
    accessedAt: "2026-12-23"
  - label: "Pinterest Help: staying out of search engines (in Japanese)"
    url: "https://help.pinterest.com/ja/article/update-your-search-privacy"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: mass suspensions caused by an \"internal error\" (2025-05-15, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2014270.html"
    accessedAt: "2026-12-23"
  - label: "Pinterest Newsroom: a foundation for multimodal AI with NVIDIA (2026-09-14)"
    url: "https://newsroom.pinterest.com/en-ca/news/newsroom-pinterest-x-nvidia/"
    accessedAt: "2026-12-23"
  - label: "Pinterest Newsroom: $4 billion on AWS through 2031 (2026-06-04)"
    url: "https://newsroom.pinterest.com/news/pinterest-aws-power-ai-visual-search-discovery/"
    accessedAt: "2026-12-23"
  - label: "InfoQ: taking in only the data that changed (February 2026)"
    url: "https://infoq.com/news/2026/02/pinterest-cdc-db-ingestion/"
    accessedAt: "2026-12-23"
  - label: "InfoQ: retiring HBase (August 2024, in Japanese)"
    url: "https://www.infoq.com/jp/news/2024/08/pinterest-deprecates-hbase"
    accessedAt: "2026-12-23"
  - label: "InfoQ: moving big data processing to Kubernetes (2026-01-19)"
    url: "https://infoq.com/news/2026/01/pinterest-kubernetes-bigdata"
    accessedAt: "2026-12-23"
  - label: "Motley Fool: the takeover rumours and what is known (2026-11-28)"
    url: "https://www.fool.com/investing/2026/11/28/pinterest-buyout-rumors-heat-up-there-are-7-realistic-suitors/"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Images you save or upload publicly"
      use: on
  note: "Images you save or upload publicly are used from the start to train Pinterest Canvas, its image-generating AI. You can turn it off under \"Privacy and data\" in the settings. People under 18 are left out automatically"
  sourceUrls:
    - "https://help.pinterest.com/en-gb/article/manage-genai-settings"
    - "https://petapixel.com/2025/03/10/pinterest-to-train-ai-models-on-user-content/"
---

Pinterest is a service for collecting pictures you like and keeping them side by side: haircuts, rooms, recipes, clothes for a trip. When "something like this" is hard to put into words, you can look for it with images and store it as images.

Behind the convenience, three things are happening. More of the pictures are made by AI. Public images you save are used to train AI from the start. And collecting a picture does not make it yours. This article reads public information about **the settings that make the feed your own** and **how far you may use what you collect**.

## Service overview

A single image is a "pin", and the place where you group pins is a "board". Save other people's pins to your boards and images close to your taste keep coming. It is less a place to follow friends than a place to sketch what you are going to do.

:::fact
In July to September 2026, 661 million people used it each month, 10% more than a year earlier, and 57% of them were Gen Z (Yahoo Finance's transcript of the earnings call, PPC Land). In Japan 12.8 million people use it each month (Nielsen, March 2025, via Advertimes).
:::

Searching works differently from other social networks. You can start from a thing in a picture rather than from a person's name: draw a box around the lamp in a photo and see similar lamps.

:::fact
Pinterest says it handles about 80 billion searches a month, that most of them start from images, and that more than half are about something people might buy (Yahoo Finance's transcript of the earnings call).
:::

:::pull
It helps most when you cannot think of the words to type.
:::

::scorecard

## UX analysis

- **One image leads to the next**. Open a picture and similar ones follow below. With a goal in mind it is fast. Without one, time slips away.
- **Saving is sorting**. Keep boards apart, "kitchen" here and "winter clothes" there, and they are easy to come back to. Plans you do not want to show can go on a private board.
- **Ads look like posts**. They appear as images of the same size. Unless you read the small print, you may not notice.
- **The original page can be out of reach**. When only the picture is passed from person to person, both the maker and the shop get lost. If you like something, open the original page early.
- **AI images are mixed in**. Knitting that cannot be knitted, rooms that do not exist. That is a problem if you were collecting them as a guide. The next section shows how to see fewer.

## See fewer AI images

Start by changing one setting. It is in the same place in the app and on a computer.

1. Open your profile and go to the settings.
2. Choose "Refine your recommendations".
3. In the AI content section, switch off the topics you want less of. They include beauty, art, fashion, home decor and food. You can also switch them all off at once.

To act on a single image, open the "…" at its lower right and choose to see fewer AI pins.

:::fact
The setting arrived in October 2025. It does not bring AI images down to zero. It has no effect on images and videos that Pinterest failed to recognise, or on ads, and changes take effect gradually (Online Tech Tips, November 2026).
:::

There is a label too. When you open an image judged to be made or changed with AI, it says "AI modified". The label comes from data stored in the image, from automatic detection, and from what the person who posted it declared.

:::fact
The label can be wrong. Many artists have complained that it was put on drawings made by hand, and one report describes it on work from 2012, before generative AI was common. You can appeal, but people say it takes time (GIGAZINE, Plagiarism Today, 2026).
:::

No label does not mean a person made it. A label does not mean AI did. **For anything you plan to buy or copy, check the original page**. Nothing else is as reliable.

## Are saved images used to train AI?

Yes. You can stop it, but you have to switch it off yourself.

:::fact
Public images you have saved or uploaded are used to train Pinterest Canvas, its image-generating AI. New terms that took effect on April 30, 2025 say so, whenever the image was posted. People under 18 are left out automatically and cannot opt in (Pinterest Help, PetaPixel).
:::

To turn it off, open Settings, then "Privacy and data", and clear "Use your data to train Pinterest Canvas".

The same screen has settings for ads: whether what you viewed on other sites is used for them, and whether your activity is shared with advertisers. Switch off the ones that bother you while you are there. Our [list of AI training policies](/en/ai-training) compares other services.

:::guess
Even if you opt out, the same image may still be used if somebody else saved it. People who publish their work should assume that this setting alone does not protect it.
:::

## How far you may use what you collect

Being able to save an image and being free to use it are different things.

| What you want to do | How to think about it |
| --- | --- |
| Save it to your own board | A normal feature of the service |
| Show it at the hairdresser's, or use it to plan a room | Looking at it yourself or with family rarely causes trouble |
| Post it on social media or use it as an icon | You need the maker's permission. Naming the source is not enough |
| Use it in an ad, a product or a shop's site | You always need permission, or terms that allow it |

:::fact
The order for checking is: open the original page from the pin, look for the maker, read the conditions for use, and ask if they are unclear. When you get permission, keep it in a form that lasts, such as an email (a guide by LUFT based on Japanese law, August 2026).
:::

If your own work was posted without permission, you can have it removed through the official report form, and ask for every pin with the same image at once. Copies that were resized or altered may not be found. To keep people from saving images from your own site, there has long been a tag called "nopin" that you put in the page.

## When you do not want to be seen

Boards that point to your name, where you are going, an illness or your children are better kept private.

- **Make the board private**. Turn on "Keep this board private" when you create it. Only you and the people you invite can see it.
- **Stay out of search engines**. Under "Profile visibility" in the settings, turn on "Search privacy". What search engines already picked up can remain for a while.

:::fact
Accounts of people under 16 can only be private. Since November 23, 2026 parents can decide how much AI content teenagers are shown, how many notifications they get and whether videos play by themselves. A four-digit code held by the parent locks the settings (PPC Land).
:::

There is also a small risk of being shut out.

:::fact
In spring 2025 many accounts were suspended for no reason their owners could see. On May 13 Pinterest admitted that an internal error had made it apply its rules too strictly, apologised, and restored many of them. It denied a link with its new rules on AI (INTERNET Watch).
:::

A board built over years may one day refuse to open. For work material and important plans, keep the addresses of the original pages somewhere else as well.

## Tech stack

::techstack

Look at an image, pick similar ones, and repeat that tens of billions of times a month. That is the heart of the service.

:::fact
In September 2026 Pinterest announced that it runs AI that reads images and words together on new NVIDIA GPUs. In its assistant, which lets you search by talking, each question now takes in 25 times as much visual information, and answers start about 85 times faster on average. It uses more than 14,000 GPUs (Pinterest Newsroom).
:::

All of it stands on AWS.

:::fact
In June 2026 the company announced plans to spend $4 billion on AWS through 2031. About a third of its computing already runs on power-saving chips designed by AWS. It is moving from managing servers one by one to running small parts on Kubernetes (Pinterest Newsroom).
:::

Less visible replacements matter too. It retired HBase, an old database that at its peak ran on 50 clusters and 9,000 servers, and moved some of the work to TiDB without stopping the service. By following only the data that changed, it cut the wait before data can be analysed from more than 24 hours to as little as 15 minutes (InfoQ).

## Business model

People who use it do not pay. Income comes from advertising: clothes, furniture, cosmetics. Shops have a reason to be where people gather before they buy.

:::fact
Revenue for July to September 2026 was $1,173.9 million, up 12% but below the range the company had forecast. Net income was $21.5 million. By region, the US and Canada brought in $894 million, Europe $193 million and the rest of the world $87 million (Quartr, Yahoo Finance's transcript of the earnings call).
:::

Divide those numbers by the people behind them. The US and Canada have 107 million users, which makes about $8.40 each over three months. The rest of the world, including Japan, has 394 million, which makes about $0.20. The gap is close to 40 times.

:::guess
That is probably one reason why new features reach Japan late. The assistant you can talk to is now widely available in the US. None of the sources we checked gives a date for Japan.
:::

:::fact
In January 2026 the company cut about 15% of its staff, saying it was moving resources to AI. In March the investment firm Elliott put in $1 billion, and it holds a seat on the board (GIGAZINE, Motley Fool).
:::

At the end of November, talk of a takeover pushed the shares up. What set it off was a filing about executive pay, and no buyer has been named in reports. Two of the founders hold about two-thirds of the votes, so nothing happens without them.

## Summary

When you start, change three settings: see fewer AI images, opt out of training, and make boards you do not want to show private. It takes less than five minutes.

Use what you collect to explain "something like this" to yourself and the people around you. When you want to put an image where others will see it, go back to the original page. Keep to that line and Pinterest is the easiest sketchbook there is.

If you want to follow people and enjoy everyday photos, [Instagram](/en/articles/instagram) suits you better.
