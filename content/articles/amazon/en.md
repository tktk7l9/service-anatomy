---
service: "Amazon"
title: "Who decides what Amazon recommends? An anatomy of shopping on Amazon Japan"
description: "The two fields to read before you buy, why 13 small orders a year is where Prime pays off, the change to the recommended offer approved by Japan's Fair Trade Commission, a shopping AI that shows 90 days of prices, and how to spot fake emails."
lead: "One screen mixes Amazon's own goods, other shops' goods and ads. Who picks the recommended offer? We look at the system Japan's Fair Trade Commission had changed in November 2026, and at how not to lose money on shipping or Prime."
category: consumer-app
tags: [e-commerce, marketplace, subscription, advertising, aws, generative-ai]
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
lastVerified: "2026-12-24"
expires:
  - date: "2027-02-28"
    claim: "Sales are for 2025 and July to September 2026. When the full-year results for 2026 come out (around early February), update the table and the sales in Japan"
  - date: "2027-03-29"
    claim: "Written before the US antitrust trial starts on this day"
  - date: "2027-05-31"
    claim: "Written before the screen for the recommended offer changes. Once it does, update the table and the explanation"
serviceUrl: "https://www.amazon.co.jp/"
vendor: "Amazon.com, Inc."
origin: "US"
heroTheme: "amazon"
scores: { product: 4.5, ux: 3.5, tech: 5.0, business: 5.0 }
techStack:
  - layer: "Orders and stock"
    name: "Amazon DynamoDB"
    confidence: confirmed
    evidence: "The Prime Day 2026 post says the shopping sites and warehouses used it, at up to 192 million requests a second"
    evidenceUrl: "https://aws.amazon.com/blogs/aws/all-the-numbers-amazon-prime-day-2026-powered-by-aws/"
  - layer: "Servers"
    name: "Amazon EC2 / AWS Graviton"
    confidence: confirmed
    evidence: "The same post says Graviton provided up to 49% of the compute used by Amazon.com"
    evidenceUrl: "https://aws.amazon.com/blogs/aws/all-the-numbers-amazon-prime-day-2026-powered-by-aws/"
  - layer: "Relational data"
    name: "Amazon Aurora / Amazon RDS"
    confidence: confirmed
    evidence: "Named in the official AWS blog among the services that replaced Oracle"
    evidenceUrl: "https://aws.amazon.com/jp/blogs/news/migration-complete-amazons-consumer-business-just-turned-off-its-final-oracle-database"
  - layer: "Product recommendations"
    name: "Item-to-item collaborative filtering"
    confidence: confirmed
    evidence: "Picks from products that tend to be bought together. Its researchers published the method in 2003"
    evidenceUrl: "https://www.amazon.science/the-history-of-amazons-recommendation-algorithm?eventId=21"
  - layer: "Shopping AI"
    name: "Amazon Bedrock / Amazon Nova / Claude Sonnet"
    confidence: confirmed
    evidence: "The official AWS blog says they are used alongside a model of its own"
    evidenceUrl: "https://aws.amazon.com/blogs/machine-learning/how-rufus-scales-conversational-shopping-experiences-to-millions-of-amazon-customers-with-amazon-bedrock"
  - layer: "Chips for the AI"
    name: "AWS Trainium / AWS Inferentia"
    confidence: confirmed
    evidence: "The same post says more than 80,000 of these chips were used on Prime Day"
    evidenceUrl: "https://aws.amazon.com/blogs/machine-learning/how-rufus-scales-conversational-shopping-experiences-to-millions-of-amazon-customers-with-amazon-bedrock"
sources:
  - label: "Japan Fair Trade Commission: approval of Amazon Japan's commitment plan (2026-11-11, in Japanese)"
    url: "https://www.jftc.go.jp/houdou/pressrelease/2026/nov/261111_daigo.amazon.html"
    accessedAt: "2026-12-24"
  - label: "Japan Fair Trade Commission: outline of the case (PDF, in Japanese)"
    url: "https://www.jftc.go.jp/houdou/pressrelease/2026/nov/261111_daigo_amazon_02.pdf"
    accessedAt: "2026-12-24"
  - label: "coki: the plan for the recommended offer, and when the screen changes (November 2026, in Japanese)"
    url: "https://coki.jp/article/column/97511/"
    accessedAt: "2026-12-24"
  - label: "AI Watch: Alexa for Shopping comes to Japan (2026-11-12, in Japanese)"
    url: "https://ai.watch.impress.co.jp/docs/news/2155952.html"
    accessedAt: "2026-12-24"
  - label: "AI Kakumei: how the functions differ between Japan and the United States (November 2026, in Japanese)"
    url: "https://ai-revolution.co.jp/media/what-is-alexa-for-shopping/"
    accessedAt: "2026-12-24"
  - label: "Appllio: Prime prices, shipping and benefits (2026-12-15, in Japanese)"
    url: "https://appllio.com/amazon-prime-guide"
    accessedAt: "2026-12-24"
  - label: "Puchisuta: shipping fees and exceptions (2026-12-18, in Japanese)"
    url: "https://puchisuta.jp/amazon-shippingfee/"
    accessedAt: "2026-12-24"
  - label: "Kaiyaku Techo: cancelling Prime and refunds (checked 2026-12-24, in Japanese)"
    url: "https://kaiyaku-techo.com/amazon-prime-kaiyaku/"
    accessedAt: "2026-12-24"
  - label: "Charagoo: who ships, who sells, and the A-to-z Guarantee (in Japanese)"
    url: "https://charagoo.jp/amazon-marketplace-meaning/"
    accessedAt: "2026-12-24"
  - label: "minto.tech: the default for leaving parcels at the door, and how to change it (2026-03-24, in Japanese)"
    url: "https://minto.tech/amazon-delivery-unattended-cancel-guide/"
    accessedAt: "2026-12-24"
  - label: "About Amazon Japan: launch of the 30-minute Amazon Now (2026-02-27, in Japanese)"
    url: "https://www.aboutamazon.jp/news/retail/amazon-now-launch"
    accessedAt: "2026-12-24"
  - label: "LINK: fees for sellers in Japan (December 2026, in Japanese)"
    url: "https://link-ecconsulting.co.jp/column/amazon-fees-guide/"
    accessedAt: "2026-12-24"
  - label: "Netshop Tantosha Forum: sales in Japan and by business (2026-02-10, in Japanese)"
    url: "https://netshop.impress.co.jp/e/2026/02/10/15564"
    accessedAt: "2026-12-24"
  - label: "Commerce Pick: results for July to September 2026 (in Japanese)"
    url: "https://www.commercepick.com/archives/106490"
    accessedAt: "2026-12-24"
  - label: "Federal Trade Commission: the Prime settlement and refunds"
    url: "https://ftc.gov/Amazon"
    accessedAt: "2026-12-24"
  - label: "PPC Land: the case about ad prices (December 2026)"
    url: "https://ppc.land/amazon-argues-1-2-million-advertisers-fall-outside-the-ftcs-protection/"
    accessedAt: "2026-12-24"
  - label: "PressTemps: the antitrust trial stays on March 29, 2027"
    url: "https://www.presstemps.com/business/judge-refuses-to-delay-amazons-marketplace-antitrust-trial-keeping-march-2027-date"
    accessedAt: "2026-12-24"
  - label: "PPC Land: the injunction against Perplexity is lifted (August 2026)"
    url: "https://ppc.land/amazon-loses-injunction-blocking-perplexitys-ai-shopping-agent/"
    accessedAt: "2026-12-24"
  - label: "Council of Anti-Phishing Japan: report for November 2026 (in Japanese)"
    url: "https://www.antiphishing.jp/report/monthly/202611.html"
    accessedAt: "2026-12-24"
  - label: "Sedori: checking suspicious emails and dealing with fraudulent orders (in Japanese)"
    url: "https://sedori.co.jp/amazon-fraudulent-order/"
    accessedAt: "2026-12-24"
  - label: "AWS News Blog: Prime Day 2026 in numbers"
    url: "https://aws.amazon.com/blogs/aws/all-the-numbers-amazon-prime-day-2026-powered-by-aws/"
    accessedAt: "2026-12-24"
  - label: "USENIX ATC 2022: the DynamoDB paper"
    url: "https://www.usenix.org/conference/atc22/presentation/elhemali"
    accessedAt: "2026-12-24"
  - label: "AWS Blog: switching off the last Oracle database (October 2019, in Japanese)"
    url: "https://aws.amazon.com/jp/blogs/news/migration-complete-amazons-consumer-business-just-turned-off-its-final-oracle-database"
    accessedAt: "2026-12-24"
  - label: "Amazon Science: the history of its recommendation algorithm"
    url: "https://www.amazon.science/the-history-of-amazons-recommendation-algorithm?eventId=21"
    accessedAt: "2026-12-24"
  - label: "AWS Machine Learning Blog: how the shopping AI works (2025-11-20)"
    url: "https://aws.amazon.com/blogs/machine-learning/how-rufus-scales-conversational-shopping-experiences-to-millions-of-amazon-customers-with-amazon-bedrock"
    accessedAt: "2026-12-24"
  - label: "Wikipedia: Amazon (history)"
    url: "https://en.wikipedia.org/wiki/Amazon_(company)"
    accessedAt: "2026-12-24"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Prime", monthly: 600, yearly: 5900 }
    - { name: "Prime with ad-free video", monthly: 990 }
  note: "You can shop without a membership, and standard delivery is free on ¥3,500 or more of goods sent by Amazon. Prime for students is ¥300 a month or ¥2,950 a year."
  sourceUrls:
    - "https://appllio.com/amazon-prime-guide"
cancellation:
  plan: "Prime"
  ends: period-end
  refund: conditional
  note: "If you choose to end it at the next renewal, the benefits last to the end of the period you paid for. The whole fee comes back if you have not used any benefit; after that, nothing or only part of it. You can also pause the membership, which stops the fee. If you joined through Docomo or au, cancel on the carrier's page."
  sourceUrls:
    - "https://kaiyaku-techo.com/amazon-prime-kaiyaku/"
upcoming:
  - date: "2027-05"
    kind: "feature"
    title: "Pages with no recommended offer show the cheapest one, with a button to buy"
    summary: "This follows the plan approved by Japan's Fair Trade Commission. Until now, no price or button appeared when every seller was above the lowest price found on other sites. The change is reported to come by May."
    advice: "The button will also appear on goods that cost more than elsewhere, so check another shop before you press it."
    sourceUrls:
      - "https://coki.jp/article/column/97511/"
---
Amazon is a shopping site that puts goods it has bought itself and goods sold by other shops and people on the same shelf. It was founded in the United States in 1994 and opened in Japan in 2000. Its sales in Japan in 2025 were $30.688 billion, or about ¥4.6 trillion.

One shelf is convenient, but it hides **who you are buying from**. In November 2026, Japan's Fair Trade Commission approved a plan by the company to change how the screen picks the offer it recommends. Using public information, this article looks at **the two fields to read before you buy**, **whether shipping fees or a Prime membership costs less**, and **how the choice of the recommended offer will change**. Prices and rules are those of Amazon.co.jp unless we say otherwise.

## What the service does

Product pages have two fields, "Ships from" and "Sold by". The print is small, but these two decide who helps you when something goes wrong.

| Ships from | Sold by | What it means | Where returns go |
| --- | --- | --- | --- |
| Amazon | Amazon | Amazon bought it and sells it | Amazon |
| Amazon | A shop's name | A shop's goods, sent from Amazon's warehouse | Amazon |
| A shop's name | A shop's name | The shop sends it | The shop first |

:::fact
Worldwide, 61% of the units sold in July to September 2026 came from sellers other than Amazon (results as summarized by Commerce Pick). No figure is published for Japan alone.
:::

When goods sent by a shop go wrong, there is the A-to-z Guarantee. If the item does not arrive, is nothing like the description or is a fake, Amazon gives the money back.

:::fact
Contact the seller first and wait 48 hours before you apply. The deadline is 90 days after the last day it should have arrived. If you ask your card company to reverse the payment first, you lose this guarantee (as summarized by Charagoo).
:::

:::pull
Before the stars, read "Ships from" and "Sold by".
:::

::scorecard

## UX analysis

- **Buying is fast**. Once your address and payment method are in, the next purchase takes a few taps. With no time to hesitate, there is also no time to check who the seller is.
- **Ads and search results look the same**. Ads carry a small "Sponsored" label. Advertising earns $68.6 billion a year worldwide, so a high position does not mean a good product.
- **Leaving parcels at the door is the default**. For Prime members in Japan, this is how the setting starts. If you would rather take parcels by hand, change it in the delivery settings of your account.
- **Many sellers share one product page**. The same product has a single page. That makes it easy to find, but Amazon decides whose goods you get when you press "Add to Cart".

:::guess
The convenience and the confusion appear to come from the same design. With one page however many sellers there are, buyers do not have to compare. In exchange, the page does not say why that seller was picked.
:::

### What the shopping AI can do

On November 12, 2026, Rufus, the AI that answers shopping questions, was renamed Alexa for Shopping in Japan too. It is free with an Amazon account, with or without Prime.

:::fact
It compares products side by side, explains how to choose, and puts things you bought before into the cart in one go. It also shows **how the price moved over the past 30 and 90 days** (AI Watch, November 12, 2026).
:::

Ask it about the price before a sale. You will see whether the original price behind "40% off" had only just gone up. It also remembers your family, pets and food preferences, so tell it to forget what you do not want it to keep. In the United States there are functions that buy automatically at a price you set, or buy for you on other shops' sites, but the announcement for Japan does not include them.

## Shipping fees or Prime: which costs less?

Prime costs ¥600 a month or ¥5,900 a year. Without it, standard delivery is free when you put together ¥3,500 or more of goods sent by Amazon.

| What you buy | Without Prime | With Prime |
| --- | --- | --- |
| Sent by Amazon, ¥3,500 or more | Free | Free |
| Sent by Amazon, under ¥3,500 | ¥460 (¥500 for Hokkaido, Kyushu, Okinawa and islands) | Free |
| Express or a chosen time | ¥510 to ¥650 | Free |
| Sent by a shop | The shop's own fee | The shop's own fee |
| Books | Free | Free |

:::fact
The amounts come from summaries by Appllio (December 15, 2026) and Puchisuta (December 18). Even Prime members pay ¥200 for same-day delivery when the total is small.
:::

On shipping alone, the line is clear. **Thirteen orders a year** under ¥3,500 cost ¥5,980 in shipping at ¥460 each, which is more than the yearly fee. If you pay by the month, two such orders are enough. People who can wait and combine orders lose nothing by not joining.

If you watch video or listen to music, the sum is different. Note that Prime Video has carried ads since April 2025. Removing them costs another ¥390 a month, ¥990 in all. Use that number when you compare it with [Netflix](/en/articles/netflix) or [U-NEXT](/en/articles/unext).

### Thirty-minute delivery, for some

:::fact
On February 27, 2026, Amazon Now began in part of Shibuya, Tokyo, delivering in about 30 minutes. It covers several thousand items, including fresh food and daily goods. Each order costs ¥290 with Prime and ¥710 without, and you can order from 6:00 to 23:30 (About Amazon Japan).
:::

### Cancelling

:::fact
You cancel on the Prime membership page of your account. If you choose to end it at the next renewal, the benefits last to the end of the period you paid for. If you have not used any benefit, the whole fee comes back. Once you have, you get nothing or only part of it (Kaiyaku Techo, checked on December 24, 2026).
:::

You can also pause. Nothing is charged while it is paused, and you can resume at any time. People who joined through the mobile carriers Docomo or au cancel on the carrier's own page, not on Amazon.

## How the recommended offer is chosen

A product page picks one of the sellers and shows its price with the "Add to Cart" button. This is the recommended offer, known in English as the Featured Offer or Buy Box. Most people just press it.

The Fair Trade Commission looked at how that choice is made. Since September 2019, Amazon had used **the lowest price found across many other shopping sites** as its yardstick. An offer above it was not recommended. If every seller was above it, nobody was picked, and no price or button appeared.

:::fact
Suspecting that this kept sellers from setting their prices freely, the commission opened its procedure on November 4, 2026 and approved the company's plan on November 11. It did not find that the law was broken. If the plan is not kept, it can withdraw the approval and resume the investigation (the commission's announcement).
:::

| | Until now | From now on |
| --- | --- | --- |
| When nobody meets the yardstick | No price and no button | The cheapest offer's price, delivery terms, shipper and seller, with a button to buy |
| How long it lasts | — | Five years from the start |
| Who checks | — | An outside party approved by the commission, reporting every year |

The screen is reported to change by May 2027 (coki, November 2026).

For buyers, the yardstick was not all bad: it made it harder to end up with something dearer than elsewhere. After the change, **a button to buy will appear even on goods that cost more than in other shops**. When a price shows up on a page with no recommended offer, look at another shop before you press it.

:::guess
If there is less pressure to cut prices, prices on Amazon may rise a little. On the other hand, other sites gain room to compete with lower prices or points. We will not know which matters more until it starts.
:::

## Tech stack

::techstack

Amazon's shop is also a large customer of the company's own cloud, AWS. Prime Day, its big sale for members, works as a load test.

:::fact
In the four days from June 23 to 26, 2026, the database DynamoDB took more than 59 trillion requests, with a peak of 192 million a second. Up to 49% of the server capacity used by Amazon.com ran on Graviton, a chip AWS designed itself (AWS News Blog).
:::

On Prime Day in 2021 the peak was 89.2 million a second, so it has more than doubled in five years.

Amazon once ran on Oracle databases, as many companies did.

:::fact
It spent years moving about 7,500 databases holding 75 petabytes to AWS services, and switched off the last one in October 2019. It says costs fell by more than 60% and the applications buyers use responded 40% faster (AWS News Blog, October 2019).
:::

"Customers who bought this item also bought" is another technique Amazon made famous. Instead of looking for similar **people**, it works out in advance which **products** tend to be bought together. The work does not balloon as the number of people grows. It was published as a paper in 2003, and in 2017 a journal named it the paper that had best stood the test of time (Amazon Science).

The shopping AI is not one large model.

:::fact
It uses Amazon's own language model, Amazon Nova and Anthropic's Claude Sonnet side by side. Simple questions go to small, fast models and complicated ones to large models. Price alerts and automatic purchases are carried out by ordinary software, not by the AI (AWS Machine Learning Blog, November 2025).
:::

The last point is a careful choice. Where money moves, the work is handed to a program that always behaves the same way, not to an AI's answer.

## Business model

Amazon looks like a retailer, but much of the profit comes from elsewhere.

| Sales in 2025 (worldwide) | Amount | Change on the year |
| --- | --- | --- |
| Its own online stores | $269.3 billion | +9.0% |
| Fees and services paid by sellers | $172.2 billion | +10.6% |
| AWS (cloud) | $128.7 billion | +19.7% |
| Advertising | $68.6 billion | About +20% |
| Subscriptions such as Prime | $49.6 billion | +11.8% |
| Physical stores | $22.6 billion | +6.3% |
| Total, including other | $716.9 billion | +12.4% |

:::fact
In July to September 2026, AWS brought in $46.0 billion of the $201.9 billion in sales, and about 63% of operating income. More than 400 million people used the shopping AI over the past year (Commerce Pick).
:::

Advertising brings in more than Prime and the other subscriptions. What sellers pay to be noticed is now larger than what members pay to belong.

People who sell in Japan pay the following.

:::fact
Professional sellers pay ¥4,900 a month, and individual sellers ¥100 per item sold. On top comes a fee that depends on the category, mostly about 7% to 15% of the price, or 5% for goods up to ¥750. Leaving storage and delivery to Amazon costs at least ¥222 per item more (all from LINK, December 2026). Since August 10, 2026, individual sellers can also be picked as the recommended offer.
:::

[Mercari](/en/articles/mercari) charges 10% and no monthly fee. If you only sell now and then, a flea-market app is easier to understand.

### Four disputes in the United States

| About | With | As of December 2026 |
| --- | --- | --- |
| How people were led into Prime, and how hard it was to leave | Federal Trade Commission | Settled for $2.5 billion in September 2025. Refunds run to April 2027 |
| The treatment of sellers who charge less elsewhere | Federal Trade Commission and states | Trial starts on March 29, 2027 |
| How ad prices are set | Federal Trade Commission and 22 states | Sued on August 31, 2026. Amazon has asked the court to dismiss the case |
| AI that shops for you | [Perplexity](/en/articles/perplexity) | In August 2026 an appeals court lifted the ban on it. The case goes on |

The first covers members in the United States only. The second overlaps with what the Japanese commission looked at: the claim that Amazon watches prices in other shops and uses the recommended offer to steer its sellers.

:::guess
The fight with Perplexity can be read as a fight over who owns the entrance to shopping. Once AI shops on people's behalf, nobody looks at the ads or the recommended offer. That may be why Amazon is building its own AI while trying to stop someone else's.
:::

## Watch out for fake emails

The danger closest to home is not on Amazon itself but in emails that look just like its own.

:::fact
In November 2026, 119,034 phishing messages were reported in Japan. About 21.3% of them posed as Amazon, more than any other name (Council of Anti-Phishing Japan).
:::

If an email says your membership is ending or your payment method needs checking, do not press the link. Open the app yourself and see whether the same notice is in the Message Center of your account. If it is not there, treat the email as fake. For signing in, set up a passkey, which uses your fingerprint or face instead of a password. That keeps you from typing a password into a fake site.

## Summary

People choose Amazon for its speed and range. But one screen mixes Amazon's own goods, other shops' goods and ads. Reading "Ships from" and "Sold by" before you buy is enough to avoid most of the trouble.

Decide on Prime by whether you place more than 13 small orders a year, or watch a lot of video. For anything whose price matters, ask the shopping AI for the past 90 days before you buy.

In 2027 the recommended offer will change in Japan, and a major trial will begin in the United States. How much of what buyers see is arranged for someone else's benefit? Governments are slowly redrawing that line.
