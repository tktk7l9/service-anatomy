---
service: "X"
title: "Free accounts get 50 posts a day: using X your way while it keeps changing"
description: "X, formerly Twitter, is used by 44.7% of people aged 13 to 79 in Japan. In 2026 free posts were capped at 50 a day, DMs became Chat, revenue sharing ended and the paid plans merged with AI. We cover yen prices, fixing the feed, blocking Grok from editing your photos, tools for parents, the conditions for being paid, and a SpaceX-owned company that publishes its recommendation code."
lead: "Free posting stops at 50 a day. The cheapest paid plan is ¥1,280 a month in Japan. DMs can now be encrypted, but not always. We check what changed in 2026 for people who only read, people who post and parents, and then look at a company that publishes its recommendation formula while belonging to a rocket maker."
category: media
tags: [social-media, ai, open-source, moderation, x-corp, messaging, child-safety, creator-economy]
publishedAt: "2026-07-20"
updatedAt: "2026-12-28"
lastVerified: "2026-12-22"
serviceUrl: "https://x.com/"
vendor: "X Corp. (Space Exploration Technologies Corp.)"
origin: "US"
heroTheme: "x"
scores: { product: 3.5, ux: 3.5, tech: 4.0, business: 3.0 }
techStack:
  - layer: "Distributed database"
    name: "Manhattan"
    confidence: confirmed
    evidence: "Official engineering blog describes it as an in-house real-time multi-tenant distributed database built to serve millions of queries per second at low latency (published April 2, 2014; as of 2026-10-02 the live page returns a bot-check screen, so the text was confirmed in the Wayback Machine capture of 2026-06-03)"
    evidenceUrl: "https://blog.x.com/engineering/en_us/a/2014/manhattan-our-real-time-multi-tenant-distributed-database-for-twitter-scale"
  - layer: "Service-to-service RPC"
    name: "Finagle"
    confidence: confirmed
    evidence: "Published in the official GitHub repository (twitter/finagle) as a fault-tolerant, protocol-agnostic RPC system; an update on August 13, 2026 was confirmed"
    evidenceUrl: "https://github.com/twitter/finagle"
  - layer: "Recommendation algorithm"
    name: "X For You Feed Algorithm (open source)"
    confidence: confirmed
    evidence: "The official GitHub repository (xai-org/x-algorithm) publishes the core code of the For You feed — created January 2026, mostly Rust, Apache-2.0, 33k+ stars, with an update confirmed on 2026-10-01. The older twitter/the-algorithm repository (published March 2023, 73k+ stars) has had no updates since September 2025 (all as of 2026-10-02)"
    evidenceUrl: "https://github.com/xai-org/x-algorithm"
  - layer: "Moderation"
    name: "Community Notes (scoring algorithm open source)"
    confidence: confirmed
    evidence: "The official GitHub repository (twitter/communitynotes) publishes note-scoring/ranking code and data, actively maintained (a commit confirmed as recently as 2026-10-01)"
    evidenceUrl: "https://github.com/twitter/communitynotes"
  - layer: "AI integration"
    name: "Grok (xAI)"
    confidence: confirmed
    evidence: "SpaceX's Form S-1 (2026-05-20) describes native integration of Grok's models into X and says the Basic, Premium and Premium+ tiers of the time include priority Grok interactions. The developer documentation of SpaceXSI (formerly xAI, docs.grok.com) shows Grok 4.7 as the latest text model (2026-12-22)"
    evidenceUrl: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm"
  - layer: "Edge / CDN"
    name: "Cloudflare + Envoy"
    confidence: likely
    evidence: "Our HTTP header observation (server: cloudflare envoy, 2026-10-02); no official documentation found"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Plus", monthly: 1280, yearly: 12800, inApp: { monthly: 1580 } }
    - { name: "Premium", monthly: 5280, yearly: 52800 }
    - { name: "Super", monthly: 17800, yearly: 178000, inApp: { monthly: 19800 } }
    - { name: "Ultra", monthly: 34800, yearly: 348000, inApp: { monthly: 40800 } }
  note: "The paid plans of X, Grok and Cursor are one contract, The X Subscription. People already on X Premium (¥980 a month) can keep that price, but once they switch there is no way back."
  sourceUrls:
    - "https://grok.com/pricing"
    - "https://forest.watch.impress.co.jp/docs/news/2147453.html"
    - "https://www.gamebusiness.jp/article/2026/10/14/28307.html"
    - "https://www.comnico.jp/we-love-social/x-subscription"
sources:
  - label: "SEC: SpaceX Form S-1 (filed 2026-05-20; acquisition of xAI and X, MAU, paid subscribers, revenue breakdown, X's borrowings)"
    url: "https://www.sec.gov/Archives/edgar/data/1181412/000162828026036936/spaceexplorationtechnologi.htm"
    accessedAt: "2026-10-02"
  - label: "SpaceX Investor Relations: Form 10-Q (quarter ended June 2026; IPO completion, advertising revenue, repayment of X's term loans)"
    url: "https://s21.q4cdn.com/184289198/files/doc_financials/2026/q2/dc41a8f3-2234-40ec-95e3-3867336ae181.pdf"
    accessedAt: "2026-11-03"
  - label: "Elon Musk (official X post): announcing xAI's acquisition of X, valuing it at $80B + $33B (2025-03-28)"
    url: "https://x.com/elonmusk/status/1905731750275510312?lang=en"
    accessedAt: "2026-10-02"
  - label: "Official GitHub: X For You Feed Algorithm (xai-org/x-algorithm)"
    url: "https://github.com/xai-org/x-algorithm"
    accessedAt: "2026-10-02"
  - label: "Official GitHub: The X Recommendation Algorithm (older repository)"
    url: "https://github.com/twitter/the-algorithm"
    accessedAt: "2026-10-02"
  - label: "Official GitHub: Community Notes (scoring code, actively maintained)"
    url: "https://github.com/twitter/communitynotes"
    accessedAt: "2026-10-02"
  - label: "Official GitHub: Finagle"
    url: "https://github.com/twitter/finagle"
    accessedAt: "2026-10-02"
  - label: "X official engineering blog: Manhattan (2014)"
    url: "https://blog.x.com/engineering/en_us/a/2014/manhattan-our-real-time-multi-tenant-distributed-database-for-twitter-scale"
    accessedAt: "2026-10-02"
  - label: "SpaceXSI developer documentation (docs.grok.com): Grok models and pricing"
    url: "https://docs.grok.com/developers/models"
    accessedAt: "2026-12-22"
  - label: "Stock Titan: SpaceX Q3 2026 earnings (summary of results reported 2026-10-20)"
    url: "https://www.stocktitan.net/articles/spacex-q3-2026-earnings-ai-revenue-passes-starlink"
    accessedAt: "2026-12-21"
  - label: "Grok: Pricing (plans and prices of The X Subscription)"
    url: "https://grok.com/pricing"
    accessedAt: "2026-12-22"
  - label: "Mado no Mori (in Japanese): The X Subscription announced (2026-10-13; plans, prices and existing subscribers)"
    url: "https://forest.watch.impress.co.jp/docs/news/2147453.html"
    accessedAt: "2026-12-22"
  - label: "Tech Policy Press: the EU decision behind the €120 million fine on X (2026)"
    url: "https://www.techpolicy.press/eu-decision-behind-120m-fine-on-musks-x-released-by-us-lawmakers/"
    accessedAt: "2026-12-22"
  - label: "Ofcom: update on X and illegal content, and the Grok investigation (2026-10-14)"
    url: "https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-update-monitoring-xs-response-to-hate-and-terror-content-and-grok-investigation-latest"
    accessedAt: "2026-12-22"
  - label: "X Help Center: About Grok (training use and the setting)"
    url: "https://help.x.com/en/using-x/about-grok"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: X (checked 2026-12-13)"
    url: "https://isittrainingonme.com/app/x/"
    accessedAt: "2026-12-22"
  - label: "MacRumors: X Training Grok AI On Tweets Without Notifying Users (2024-07-26)"
    url: "https://www.macrumors.com/2024/07/26/x-grok-ai-tweets-auto-opt-in/"
    accessedAt: "2026-12-22"
  - label: "TechSpot: X Money now open to all US users (December 2026)"
    url: "https://techspot.com/news/115018-elon-musk-x-money-now-open-all-us.html"
    accessedAt: "2026-12-23"
  - label: "TechCrunch: estimates of daily users (Similarweb, 2026-08-11)"
    url: "https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/"
    accessedAt: "2026-12-24"
  - label: "Ministry of Internal Affairs and Communications: FY2025 survey of media use (published 2026-06-26, PDF, in Japanese)"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
  - label: "X Help Center: daily limits on posts, replies, follows and DMs"
    url: "https://help.x.com/en/rules-and-policies/x-limits"
    accessedAt: "2026-12-28"
  - label: "Engadget: unverified accounts limited to 50 posts a day (2026-05-18)"
    url: "https://www.engadget.com/2175771/x-accounts-are-limited-to-50-posts-and-200-replies-a-day/"
    accessedAt: "2026-12-28"
  - label: "au News (GIGAZINE): free posts cut from 2,400 to 50, and the paid prices at the time (2026-05-19, in Japanese)"
    url: "https://article.auone.jp/detail/1/3/7/48_7_r_20260519_1779161302583195"
    accessedAt: "2026-12-28"
  - label: "BigGo Finance: Communities end at the end of May (in Japanese)"
    url: "https://finance.biggo.jp/news/Tb-evp0ByH9TLH69PujY"
    accessedAt: "2026-12-28"
  - label: "GameBusiness.jp: Articles open to free users (2026-12-26, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/12/26/29369.html"
    accessedAt: "2026-12-28"
  - label: "GameBusiness.jp: yen prices of the new plans and switching from the old ones (2026-10-14, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/10/14/28307.html"
    accessedAt: "2026-12-28"
  - label: "Comnico: prices and AI allowances of The X Subscription (2026-11-12, in Japanese)"
    url: "https://www.comnico.jp/we-love-social/x-subscription"
    accessedAt: "2026-12-28"
  - label: "Shiritomo: why the blue mark stays after cancelling, and refunds (updated 2026-12-01, in Japanese)"
    url: "https://hashout.jp/sns/15159/"
    accessedAt: "2026-12-28"
  - label: "SpaceXSI documentation: cancelling The X Subscription"
    url: "https://docs.grok.com/x-subscription/cancel"
    accessedAt: "2026-12-28"
  - label: "Keitai Watch: set \"Following\" to newest first in a disaster (2026-07-28, in Japanese)"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2128672.html"
    accessedAt: "2026-12-28"
  - label: "Official GitHub: weights of the recommendation score (param.rs)"
    url: "https://github.com/xai-org/x-algorithm/blob/main/home-mixer/params/param.rs"
    accessedAt: "2026-12-28"
  - label: "X Help Center: encryption, PIN and request limits in Chat"
    url: "https://help.x.com/en/using-x/about-chat"
    accessedAt: "2026-12-28"
  - label: "AI Kakumei: how DMs were replaced by Chat (in Japanese)"
    url: "https://ai-revolution.co.jp/media/what-is-xchat/"
    accessedAt: "2026-12-28"
  - label: "Wikipedia: Grok sexual deepfake scandal and the responses of governments"
    url: "https://en.wikipedia.org/wiki/Grok_sexual_deepfake_scandal"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: an option to block changes by Grok (2026-03-09, in Japanese)"
    url: "https://www.itmedia.co.jp/news/articles/2603/09/news075.html"
    accessedAt: "2026-12-28"
  - label: "ISSOH: how to refuse image edits, and the routes it does not cover (November 2026, in Japanese)"
    url: "https://www.issoh.co.jp/tech/details/10456/"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: X introduces parental controls (2026-11-27, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2611/27/2000003506/"
    accessedAt: "2026-12-28"
  - label: "X Help Center: conditions of Original Content Rewards"
    url: "https://help.x.com/en/using-x/original-content-rewards"
    accessedAt: "2026-12-28"
  - label: "Denfaminicogamer: revenue sharing ends on September 7 (2026-08-08, in Japanese)"
    url: "https://news.denfaminicogamer.jp/news/260808m"
    accessedAt: "2026-12-28"
aiTraining:
  plans:
    - name: "Public posts and chats with Grok"
      use: on
  note: "Turn it off in the Grok section under \"Data sharing and personalization\" in \"Privacy & Safety.\" Protected accounts keep their posts out. The privacy policy describes no way to decline training of X's own AI."
  sourceUrls:
    - "https://help.x.com/en/using-x/about-grok"
    - "https://isittrainingonme.com/app/x/"
cancellation:
  plan: "The X Subscription, X Premium"
  ends: period-end
  refund: none
  note: "Cancel where you signed up (web, App Store or Google Play). Deleting the app does not stop the charges. Leaving the new plan does not bring back an old X Premium subscription."
  sourceUrls:
    - "https://hashout.jp/sns/15159/"
    - "https://docs.grok.com/x-subscription/cancel"
expires:
  - date: "2027-01-31"
    claim: "The new screens for Articles are described as coming \"soon\" to Android. Update when they arrive, and check whether a date has been set for moving old X Premium subscribers to the new plans"
---

X is a social network where people tell each other what is happening right now, in short text. Until 2023 it was called Twitter. In Japan 44.7% of people aged 13 to 79 use it, some of them to check an earthquake or a delayed train.

The way it works changed a lot in 2026. Free accounts can now post up to 50 times a day, DMs have been replaced by a different system called Chat, and the scheme that paid people according to views has ended. The paid plans have been merged with the price of AI.

This article starts with what changed for people who use it free, how to protect your feed and your photos, and whether paying makes sense. The second half looks at an unusual company: one that publishes its whole recommendation system while having become part of a rocket maker.

## What the service is

:::fact
In December 2025 Japan's Ministry of Internal Affairs and Communications asked 1,800 people aged 13 to 79, and 44.7% used X. Use was highest in their 20s (73.4%), followed by the 30s (67.7%), the 40s (57.0%) and teenagers (56.4%).

Worldwide, Meta's [Threads](/en/articles/threads) has overtaken it in people who use it on a phone every day. Similarweb estimates 123.7 million a day for X and 147 million for Threads in July 2026 (TechCrunch, web use not included).
:::

It has changed owners several times in a few years.

:::fact
Elon Musk bought it in October 2022 and took it private. In March 2025 his AI company xAI absorbed X; according to Musk's own post, X was valued at $33 billion after debt. On February 2, 2026, xAI became a SpaceX subsidiary, which made X's operating company an indirect one. SpaceX listed on Nasdaq in June (Form S-1, Form 10-Q).

According to the same filings, [Grok](/en/articles/xai) and X together had about 550 million monthly users at the end of March 2026, and about 4.4 million paying subscribers.
:::

:::pull
The recommendation formula is readable on GitHub and the revenue in SEC filings. Only X's own profit and loss appears in neither.
:::

::scorecard

## UX analysis

- **It works as a place to look up "now".** Switch search results to "Latest" and they appear newest first. That speed is what helps in a disaster or an outage.
- **Users can add notes to misleading posts.** A Community Note appears only when people who usually disagree both rate it helpful. The scoring formula is public too.
- **The first screen is not the people you chose, newest first.** "For you" is not, of course, but "Following" also starts sorted by popularity.
- **AI turns up all over the screen.** Grok sits in search, in explanations of posts and in photo editing. Some find it handy, others would like to be left alone.
- **Rule changes are not always announced.** The new limit on free posts came to light through a rewritten help page, not a statement.

## What changed for free users

| Item | Before | Now |
| --- | --- | --- |
| Posts | 2,400 a day | 50 a day, plus 200 replies |
| Long text | Paid only | "Articles" are free |
| Communities | Available | Ended May 30 |
| DMs to strangers | Up to their settings | 7 requests a day |
| Cheapest paid plan (Japan) | ¥368 a month | ¥1,280 a month |

:::fact
The limit of 50 applies to accounts that are not verified. It is split into half-hour portions and counts every app and device together. You can follow 400 people and send 500 direct messages a day (official help, checked December 24, 2026). The change spread around May 18, after people who had hit the limit pointed it out (Engadget).

Communities, groups around a topic, were used by less than 0.4% of people but accounted for about 80% of spam reports, which was given as the reason for ending them (BigGo Finance).
:::

People who read and write normally will hardly ever reach 50 a day. Those affected are people who post live commentary on sports or TV, and shops and events that post automatically. On a commentary day, chain replies under one post and you use the allowance of 200 instead.

:::fact
On December 25, "Articles", long posts with headings and images, opened to free users as well. The redesigned screens came to iPhone first, with Android described as "soon". To edit one after publishing, you have to unpublish it first (GameBusiness.jp, December 26, 2026).
:::

## What the paid plans cost

Since October 12, 2026, the contracts for X, Grok and the developer tool Cursor have been one: The X Subscription.

| Plan | Web, monthly | Web, yearly | iPhone app, monthly |
| --- | --- | --- | --- |
| Plus | ¥1,280 | ¥12,800 | ¥1,580 |
| Premium | ¥5,280 | ¥52,800 | ¥5,280 |
| Super | ¥17,800 | ¥178,000 | ¥19,800 |
| Ultra | ¥34,800 | ¥348,000 | ¥40,800 |

:::fact
These are the prices in Japan; in the United States the four plans are $8, $30, $100 and $200 a month. Plus includes the checkmark and fewer ads, and Premium the benefits of the former X Premium+. Beyond that the difference is how much AI you can use: about 4 times Plus for Premium, 15 times for Super and 50 times for Ultra (Comnico, November 2026).

People who already pay for X Premium (¥980 a month) can keep the same price and features. Switching to Plus costs ¥300 more a month, and there is no way back to the old plan (Mado no Mori, GameBusiness.jp, October 2026).
:::

:::guess
If you would pay for the checkmark or longer posts, Plus is enough. The same thing bought in the app costs ¥3,600 more a year. If you are on the old Premium, remember before pressing the button that what you have now is cheaper. There used to be a plan at ¥368 a month; for people who do not use the AI, losing that entry point is close to a price rise.
:::

To leave, cancel where you signed up. You can use the plan until the end of the period you paid for, and as a rule the remaining days are not refunded. Deleting the app does not stop the charges.

## Fixing the feed so that you see what you want

:::fact
"Following" starts sorted by popularity. To follow evacuation information in order during a disaster, open the "Following" tab and change the order to newest first. The head of X's Japanese company explained this in July 2026 (Keitai Watch).
:::

It is better to try the switch once today than to look for it after the shaking starts. If you follow your city and your railway beforehand, the screen will be useful on the day.

When "For you" starts to go bad, the published formula shows what works.

| What you seem likely to do | Weight |
| --- | --- |
| Like | 0.708 |
| Reply, quote | 5 |
| Share by copying the link | 20 |
| Press "Not interested" | −53.07 |
| Mute | −58.8 |
| Report | −234 |

:::fact
These are the default values in the public code. They multiply the estimated chance that you will do something, not the number of times people did it. The code does not say whether the live service uses the same values (GitHub, copy of November 11, 2026).
:::

:::guess
If you answer an annoying post with an argument, you may be treated as someone likely to reply and get more of the same. Quietly pressing "Not interested" or muting appears to have far more power to fix the screen.
:::

## DMs have become "Chat"

Since the end of 2025, DMs have been replaced by "Chat", which can encrypt what you write. But **it is not always encrypted**.

:::fact
Messages are encrypted when the other person has also registered for Chat and you have some connection, such as an earlier conversation. If they have not registered, the message goes out as it is, and an open lock appears beside the send button. Requests to strangers are not encrypted until they accept. If you add Grok to a conversation, X and its AI company can read everything until you remove it (official help, checked December 24, 2026).
:::

:::fact
The key is protected by a four-digit number. After 20 wrong attempts, past conversations can never be read again. Whom you wrote to, and when, is not encrypted. The official help acknowledges that if one device's key is stolen, all past conversations on that device can be read.
:::

Avoid your birthday for the four digits, and keep them in a password manager. For matters that must not get out, [Signal](/en/articles/signal), which also protects past conversations, is the better place.

## Protecting your photos and text from AI

At the end of 2025, using Grok to sexualise other people's photos became widespread. In January 2026 Japan's Cabinet Office asked X's Japanese company to improve. You can now refuse edits when you post.

:::fact
After attaching an image, choose the option to block changes by Grok on the editing screen. The edit button by the image disappears, and Grok no longer responds to requests in replies. It is set for each post, and we found no confirmed way to change it afterwards. It cannot stop someone from saving the image and loading it into the Grok app (ITmedia NEWS, March 2026; ISSOH, November 2026).
:::

It only stops casual editing inside X. For photos that show a child's face or the inside of your home, the surest protection is not posting them.

:::fact
Public posts are also used to train AI. According to the official help, this covers posts and the reactions to them, profiles, and your exchanges with Grok. You can turn it off in the Grok section under "Data sharing and personalization" in "Privacy & Safety", and a protected account keeps its posts out. The setting was added in July 2024, switched on, without telling users (MacRumors). It has also been pointed out that no way is described to decline training of X's own AI (Is It Training on Me?).
:::

## When children use it

:::fact
On November 25, 2026, a feature that lets parents watch over people aged 13 to 17 started, and it is available in Japan. Parents can set a daily limit in steps of 15 minutes, restrict "For you" to people the child follows, and hide sensitive images. They can see whom the child chats with, but not the content, the searches or the posts viewed. The child has to agree before it starts (ITmedia NEWS, November 27, 2026).
:::

It is under "Parental controls" in "Security and access". Not seeing the content is less a weakness than a way to make it easier for a child to agree. It does not work if the account has an adult's date of birth, so check that first.

## What it takes to be paid for posts

Revenue sharing, which paid people according to views, ended on September 7, 2026.

:::fact
What exists now is Original Content Rewards. You need to be 18 or over, on a paid plan (Plus or above), with 500 verified followers and 500,000 impressions in the past 90 days. Only impressions on the home timelines of verified people count, and replies do not. Japan is included, and payments are made every two weeks from $30. Meeting the conditions does not guarantee approval (official help, checked December 23, 2026).

Copies of other people's posts, automated posts, posts that only teach how to earn, and posts with a Community Note rated helpful are not eligible.
:::

:::guess
Collecting views by adding empty replies to popular posts appears not to pay any more. On the other hand, 500 verified followers is a high wall for a beginner. It is better not to follow anyone who says that ¥1,280 a month will earn you money.
:::

## Tech stack

::techstack

What sets X apart from other social networks is that anyone can read the code that makes its recommendations and the code that scores Community Notes.

:::fact
The recommendation code was published as "The Algorithm" in March 2023 and went quiet in September 2025. Since January 2026 publication has continued on xAI's side as "x-algorithm". It is mostly Rust and ranks posts with a transformer model. In August it added the weights of the score and the rules that hold posts back. Its README has a section on what is not in the repository, so it states for itself how much it shows.

Underneath are tools built in the Twitter days: Manhattan, a database that handles millions of queries per second, and Finagle, which connects internal services.
:::

:::guess
That the older publication stopped and a new one appeared at xAI four months later likely reflects the recommendation system being rebuilt with the AI company's technology. Community Notes has been updated without a break, so the openness of the system that checks posts has survived the change of owner.
:::

## Regulation from Europe and the UK

:::fact
In December 2025 the European Commission fined X €120 million. There were three grounds: the presentation of the blue checkmark misleads users, researchers are not given enough data, and the list of ads is inadequate (Tech Policy Press). On January 26, 2026, an investigation into Grok's image generation began as well. According to an update by the UK's Ofcom (October 14), X promised to check reported terror and hate posts suspected of being illegal within an average of 24 hours, and kept to that in the first quarter. Ofcom still has concerns about how many are taken down.
:::

:::guess
It matters that the paid checkmark was among the grounds for the first fine. Turning a mark of identity into something for sale left the question of what the mark guarantees. As a reader, it is safer to take the blue mark as "someone who pays", not "the real person".
:::

## Business model

Income comes from three things: ads, paid plans and Grok. In SpaceX's results they sit together in one segment.

:::fact
Advertising revenue was $2.323 billion in 2023, $1.728 billion in 2024 and $1.844 billion in 2025 (Form S-1). In April–June 2026 it was $367 million, down from $426 million a year earlier, which the company put down to moving to a new advertising system. In July–September the segment's advertising revenue was back at $538 million (Stock Titan's summary). Borrowing capacity at the time of the acquisition was about $13.2 billion, part of which was repaid with a SpaceX loan. X's own profit and loss is not shown separately.
:::

:::fact
X has also begun to hold and send money. X Money is open to people aged 18 or over in the 50 US states and Washington, D.C., and balances earn 4% a year (TechSpot). It is not available in Japan.
:::

:::guess
The company's filings describe X as a foundation that distributes and gathers information for its AI. Its role appears to be moving from a social network that earns from ads to a place that gathers Grok users and training material. The checkmark ending up on an AI price list is part of the same movement.
:::

## Conclusion

If you mostly read, free is fine. Set "Following" to newest first, press "Not interested" on posts you dislike, and turn off Grok's training. Those three change how it feels to use.

If you want your writing to last, or are tired of rules that change without warning, there are the decentralised [Bluesky](/en/articles/bluesky) and [Threads](/en/articles/threads), where talk of everyday life is the norm ([the two compared](/en/compare/threads-vs-x)). But measured by the number of people, the place in Japan to find out what just happened is still X.
