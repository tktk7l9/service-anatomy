---
service: "Reddit"
title: "The board anyone could read is starting to close its doors: an anatomy of Reddit and its 27 billion posts and comments"
description: "Reddit is a US service where 130 million people a day visit message boards devoted to topics. Ads bring in 95% of revenue, and it sells Google and OpenAI contracts to use posts for AI training. In 2026 it ended RSS, set a date to close its public API, said it would ask even readers to log in, fought Anthropic and Perplexity in court and was fined in the UK. From public information, we look at the move from Python to Go, revenue per person that differs nearly sixfold by country, the last 120 days of the Google contract, and whether what you write trains AI (as of December 23, 2026)."
lead: "Add \"reddit\" to the end of a search. It is a small trick people around the world use to read words that are not advertising. In 2026 the trick began to fail. AI answers now sit above the search results, and Reddit itself has stopped RSS, is closing its API and wants even readers to log in. Users wrote the conversations, but the company decides who may see them, and for how much."
category: media
tags: [community, forum, social-media, advertising, data-licensing, ai-training]
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2026-12-31"
    claim: "The logged-in test outside the US is described as running in October to December; check for results and the markets involved"
  - date: "2027-01-11"
    claim: "Cutting off unregistered apps (from January 12, 2027) is written as upcoming; rewrite once it starts"
  - date: "2027-02-28"
    claim: "Public API access is described as ending in March 2027; check for a date or a change"
  - date: "2027-04-15"
    claim: "The Google data contract is described as in its final 120 days from December 17; check whether it was renewed"
serviceUrl: "https://www.reddit.com/"
vendor: "Reddit, Inc."
origin: "US"
heroTheme: "reddit"
scores: { product: 4.0, ux: 3.0, tech: 4.0, business: 4.0 }
techStack:
  - layer: "Web front end"
    name: "Lit (Web Components)"
    confidence: confirmed
    evidence: "A Reddit engineer wrote in October 2024 that most of what everyday users see is now entirely based on Lit. An October 2026 job posting also names TypeScript, React and Next.js"
    evidenceUrl: "https://simonwillison.net/2024/Oct/1/jim-simon/"
  - layer: "Between client and server"
    name: "GraphQL / gRPC / Thrift"
    confidence: confirmed
    evidence: "A web platform job posting (2026-10-20) lists REST, GraphQL, gRPC and Thrift"
    evidenceUrl: "https://jobs.a16z.com/jobs/reddit/8303798--senior-software-engineer-web-platform"
  - layer: "Back end"
    name: "Go + Python"
    confidence: confirmed
    evidence: "Comments and accounts have moved from one large Python program to Go services; posts and communities were still moving as of November 2025"
    evidenceUrl: "https://www.infoq.com/news/2025/11/reddit-comments-go-migration"
  - layer: "Data storage"
    name: "PostgreSQL + Memcached + Redis"
    confidence: confirmed
    evidence: "Comments are stored in PostgreSQL, cached in Memcached, with Redis carrying change events"
    evidenceUrl: "https://www.infoq.com/news/2025/11/reddit-comments-go-migration"
  - layer: "Event streaming"
    name: "Apache Kafka (Strimzi) on Kubernetes"
    confidence: confirmed
    evidence: "More than 500 Kafka brokers and over a petabyte of data were moved from Amazon EC2 to Kubernetes without downtime"
    evidenceUrl: "https://blog.bytebytego.com/p/how-reddit-migrated-petabyte-scale"
sources:
  - label: "Wikipedia: Reddit (history, results and timeline)"
    url: "https://en.wikipedia.org/wiki/Reddit"
    accessedAt: "2026-12-23"
  - label: "PPC Land: Reddit third quarter 2026 results (reported 2026-10-29)"
    url: "https://ppc.land/reddit-ad-revenue-gains-54-to-847m-as-daily-users-stall-at-130-3m/"
    accessedAt: "2026-12-23"
  - label: "Reddit Q3 2026 earnings call transcript (via Webull)"
    url: "https://www.webull.com/news/15837795565200384"
    accessedAt: "2026-12-23"
  - label: "App Store (Japan): Reddit (languages and in-app purchase prices)"
    url: "https://apps.apple.com/jp/app/1064216828"
    accessedAt: "2026-12-23"
  - label: "InfoQ: Reddit migrates its comment backend from Python to Go (2025-11-28)"
    url: "https://www.infoq.com/news/2025/11/reddit-comments-go-migration"
    accessedAt: "2026-12-23"
  - label: "ByteByteGo: How Reddit migrated comments from Python to Go (2025-12-07)"
    url: "https://blog.bytebytego.com/p/how-reddit-migrated-comments-functionality"
    accessedAt: "2026-12-23"
  - label: "ByteByteGo: How Reddit moved petabyte-scale Kafka from EC2 to Kubernetes (2026-03-17)"
    url: "https://blog.bytebytego.com/p/how-reddit-migrated-petabyte-scale"
    accessedAt: "2026-12-23"
  - label: "Simon Willison: quoting Jim Simon of Reddit on the move to Lit (2024-10-01)"
    url: "https://simonwillison.net/2024/Oct/1/jim-simon/"
    accessedAt: "2026-12-23"
  - label: "Reddit job posting: Senior Software Engineer, Web Platform (2026-10-20)"
    url: "https://jobs.a16z.com/jobs/reddit/8303798--senior-software-engineer-web-platform"
    accessedAt: "2026-12-23"
  - label: "Fortune: the protest over API charges (2023-06-16)"
    url: "https://fortune.com/2023/06/16/reddit-blackout-thrid-party-apps-api/"
    accessedAt: "2026-12-23"
  - label: "PPC Land: Reddit to halt public API access in March 2027 as 14,000 apps register"
    url: "https://ppc.land/reddit-to-halt-public-data-api-access-in-march-2027-as-14-000-apps-register/"
    accessedAt: "2026-12-23"
  - label: "TNW: Reddit is killing RSS feeds on November 13, blaming AI scraping"
    url: "https://thenextweb.com/news/reddit-rss-feeds-shut-down-old-reddit-ai-scraping"
    accessedAt: "2026-12-23"
  - label: "Feeder: the end of Reddit RSS and what still works (updated 2026-12-17, in Japanese)"
    url: "https://feeder.co/ja/knowledge-base/rss-feed-creation/reddit-rss-shutdown/"
    accessedAt: "2026-12-23"
  - label: "GIGAZINE: Reddit moves toward requiring login (2026-10-30, in Japanese)"
    url: "https://gigazine.net/news/20261030-reddit-log-in-only-experience/"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: Reddit to become a logged-in service (2026-11-02, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2153000.html"
    accessedAt: "2026-12-23"
  - label: "INTERNET Watch: Reddit Reviews (2026-11-11, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2155364.html"
    accessedAt: "2026-12-23"
  - label: "TNW: Reddit may cut Google off from its content (2026-07-23)"
    url: "https://thenextweb.com/news/reddit-google-ai-content-deal-publishers-traffic"
    accessedAt: "2026-12-23"
  - label: "WeRSM: Reddit says its Google data deal has 120 days left (2026-12-19)"
    url: "https://wersm.com/reddit-google-data-deal-final-120-days/"
    accessedAt: "2026-12-23"
  - label: "Crowell & Moring: Reddit v. Anthropic remanded to state court (order of 2026-03-30)"
    url: "https://www.crowell.com/en/insights/client-alerts/northern-district-of-california-court-holds-state-tort-and-contract-claims-not-preempted-by-federal-copyright-act-remands-reddit-v-anthropic-to-state-court"
    accessedAt: "2026-12-23"
  - label: "MediaPost: Reddit can proceed with scraping claims against Perplexity and SerpApi (ruling of 2026-07-31)"
    url: "https://www.mediapost.com/publications/article/416950/reddit-can-proceed-with-scraping-claims-against-perplexity.html"
    accessedAt: "2026-12-23"
  - label: "Help Net Security: human verification and labels for automated accounts (2026-03-26)"
    url: "https://www.helpnetsecurity.com/2026/03/26/reddit-human-verification-changes/"
    accessedAt: "2026-12-23"
  - label: "9to5Mac: the unauthorized AI experiment on Reddit users (2025-04-29)"
    url: "https://9to5mac.com/2025/04/29/reddit-users-psychologically-manipulated-by-unauthorized-ai-experiment/"
    accessedAt: "2026-12-23"
  - label: "Hunton: UK ICO fines Reddit £14.47 million (2026-02-24)"
    url: "https://www.hunton.com/privacy-and-cybersecurity-law-blog/uk-ico-fines-reddit-14-47-million-for-failing-to-protect-childrens-privacy"
    accessedAt: "2026-12-23"
  - label: "TNW: Reddit’s High Court challenge to Australia’s under-16 ban (2026-11-03)"
    url: "https://thenextweb.com/news/reddit-australia-under-16-ban-high-court"
    accessedAt: "2026-12-23"
  - label: "Reddit User Agreement (effective 2026-07-01, as filed with the New York Attorney General)"
    url: "https://ag.ny.gov/sites/default/files/social-media-policy-report/2026-q1q2-reddit-inc-policy-1.pdf"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "All users"
      use: always
  note: "The license in the User Agreement includes the right to use what you post to train AI and machine learning models, and it cannot be revoked. Posts are supplied to Google and OpenAI under contract. The document we checked describes no way to refuse training alone."
  sourceUrls:
    - "https://ag.ny.gov/sites/default/files/social-media-policy-report/2026-q1q2-reddit-inc-policy-1.pdf"
upcoming:
  - date: "2027-01-12"
    kind: "ending"
    title: "Unregistered apps are cut off in stages"
    summary: "Apps that read Reddit through its API without having registered are stopped step by step. This covers unofficial readers and home-made tools."
    advice: "If the app you use stops loading, switch to the official app or site."
    sourceUrls:
      - "https://ppc.land/reddit-to-halt-public-data-api-access-in-march-2027-as-14-000-apps-register/"
  - date: "2027-03"
    kind: "ending"
    title: "The public API ends"
    summary: "The public API that anyone could apply for ends in March 2027. Apps with a written contract, and apps such as those for blind users, can go on."
    sourceUrls:
      - "https://ppc.land/reddit-to-halt-public-data-api-access-in-march-2027-as-14-000-apps-register/"
---

Reddit is a collection of message boards, each devoted to a topic. For many people it is the place a search leads to: travel mishaps, honest opinions about appliances, the fix for a programming error. Someone has usually talked about it here.

In 2026 the "a search leads to it" part became shaky. This article uses public information to look at what Reddit sells, why it has started closing its entrances, and what is worth knowing before you use it.

## Service overview

Each board is called a subreddit and has a name that starts with `r/`. Anyone can vote posts and comments up or down, and the ones with more votes rise. The people who write and enforce each board's rules are not employees but unpaid moderators drawn from its users.

:::fact
According to Wikipedia, Reddit was started in June 2005 by Steve Huffman and Alexis Ohanian, who had been roommates at the University of Virginia. Condé Nast bought it the following year, and it listed on the New York Stock Exchange in March 2024. Revenue in 2025 was $2.2 billion, with 2,555 employees.

In July to September 2026, 130.3 million people visited per day, revenue was $895 million (up 53% from a year earlier) and net income was $283.3 million (PPC Land). On the earnings call, management said the site holds 27 billion posts and comments, with 1 billion added in the quarter.
:::

:::pull
Users wrote the conversations and unpaid moderators kept them in order. Reddit is the company that turns them into revenue through ads and data contracts.
:::

::scorecard

## UX analysis

- **What you say counts more than who you are.** No real name or photo is needed. Posts are ordered by votes, so a line from someone unknown can sit at the top. That is why failures and worries that are hard to mention on other social networks gather here.
- **Every board has its own rules, like a separate country.** Moderators decide the format of posts, the words allowed and whether promotion is permitted. First posts are often removed because the writer did not know the rules. Reading the board's description first saves time.
- **Voting pushes minority opinions down.** Comments with many downvotes are collapsed. The same mechanism filters out poor posts and encourages people to agree with the majority in the room.
- **The app speaks many languages, but the depth is in English.** The App Store page lists 43 languages, including Japanese. In Japan, the ad-free Reddit Premium plan costs ¥800 as an in-app purchase, or ¥6,400 a year (checked December 23, 2026).
- **Machine-translated pages have become harder to find.** Reddit gained readers outside the US by putting translated versions of English posts into search results. On the October earnings call, Huffman said Google had ranked machine-translated content lower, which mainly affects countries outside the US.

:::fact
In November 2026 Reddit fully launched Reddit Reviews, which gathers opinions on products. AI collects and summarizes what users have written about electronics, games, beauty and more. It had been tested in the US since February, and Reddit plans to bring it to other countries (INTERNET Watch).
:::

## Tech stack

::techstack

:::fact
For years Reddit ran as one large program written in Python. Since 2024 it has been splitting that into smaller services written in Go. According to InfoQ (November 2025), the first part to move was comments, which has the most data and the heaviest writes. The old system sometimes took 15 seconds to write. After the move, the time taken by the slowest 1% of writes was halved. Comments and accounts are done, while posts and communities were still on the way.
:::

The method was careful. For reads, real traffic was sent to both the old and new systems, and the answers were compared before switching. Writing twice would have duplicated votes and comments, so writes went to separate stores used only for checking, and the results were compared across three datastores one by one.

:::fact
Behind the scenes, Kafka, the system that passes events around, also moved without stopping. More than 500 servers and over a petabyte of data went from Amazon EC2 to Kubernetes. Reddit first changed the connection settings of more than 250 services to an alias, so the contents could be replaced without changing the software that uses them (ByteByteGo).
:::

:::guess
Both moves share an approach: keep things running, compare, and replace a little at a time. Twenty years of conversation cannot be rebuilt, so Reddit appears to put not losing anything ahead of speed.
:::

:::fact
Machines now help the moderators too. On the October earnings call, management said AI tools had cut the median time to act on content that breaks the rules from 58 hours to 5 seconds.
:::

## Business model

Almost all revenue is advertising. In July to September 2026, ads brought in $847 million of the $895 million total, about 95%. The remaining $48 million is "other" revenue, up 35% from a year earlier.

:::fact
The gap between countries is large. Of the daily visitors, 50.7 million are in the US and 79.6 million are elsewhere. Revenue per person is $13.82 in the US and $2.43 outside it, nearly six times apart. The 61% of people outside the US bring in only about 20% of revenue (PPC Land; percentages of visitors calculated by this site).
:::

Its strength with advertisers is that readers choose their own topics. Someone reading a board about hiking boots is looking for hiking boots. There is no need to infer tastes from age or behaviour when the open board already gives the answer.

:::fact
The other product is the conversation itself. In 2024 Reddit signed contracts with Google and OpenAI that let them use posts for purposes including AI training. The Google contract is reported to be worth $60 million a year. Citing Adweek, Wikipedia says the two contracts made up nearly 10% of revenue as of February 2025.
:::

## Selling the conversation, guarding the conversation

Once something can be sold, having it taken quietly is a loss. Reddit has begun suing companies it says collected posts without a contract.

:::fact
On June 4, 2025, Reddit sued Anthropic, the maker of [Claude](/en/articles/claude), in a California state court, alleging that it had collected posts by machine in breach of the user agreement. The case moved to federal court and was sent back to state court on March 30, 2026. That decision found that copyright law does not displace Reddit's claims. It did not decide who is right.

Reddit has also sued [Perplexity](/en/articles/perplexity) and SerpApi, which collects search results. On July 31, 2026, a federal judge in New York dismissed some of the claims but allowed the central one, that the companies got around technical protections, to go forward.
:::

Negotiating as a seller has become harder too.

:::fact
The Wall Street Journal reported in July 2026 that Reddit was considering cutting off Google's AI from its posts, and that it wants the next contract priced by use rather than as a flat fee. On December 17, Reddit said the current contract had entered its final 120 days. The terms stay the same and Google keeps paying during that time. Talks on a renewal continue, and Reddit has not said what happens after the period ends.
:::

:::guess
To Reddit, Google is both a customer for its posts and the entrance that brings readers in. That entrance has narrowed: when AI answers above the search results, fewer people open the original board. Reddit probably wants to be paid by use, rather than sell for a fixed sum, to make up for the readers who no longer arrive.
:::

## The entrances that are closing

In the autumn of 2026 Reddit closed, one after another, doors it had left open for 20 years.

| When | What changes |
| --- | --- |
| October 31, 2026 | No new applications for the public API |
| November 13, 2026 | RSS feeds end |
| October to December 2026 | A login-based version is tested in some markets outside the US |
| From January 12, 2027 | Unregistered apps are cut off step by step |
| March 2027 | The remaining public API access ends |

:::fact
The reason Reddit gives is mass collection for AI. It says RSS "is now widely used for large-scale scraping and automated abuse". According to checks by the RSS reader Feeder, the feeds actually stopped on the evening of November 17 (UTC). For anyone who is not a moderator, there is no official replacement.

The old interface (old.reddit.com) already requires a login. In future it will be limited to people who used it in the previous six months and to moderators. Apps with a written agreement, including accessibility apps, keep their API access (PPC Land).
:::

The biggest change is the move toward asking people to log in just to read.

:::fact
On the October 29 earnings call, Huffman said: "This is a test, but we are going to make this transition." In October, arrivals from search were falling by more than 1 million a week on average. The company warned that daily users could drop by a low-double-digit percentage in October to December. It also said a front page that opens without a login is important, and it has not decided how much to close.
:::

:::guess
People who are logged in are worth more to advertisers and make automated collection easier to spot. About 40% of current daily users are logged in. Many of the other 60% probably arrive from a search, read the answer and leave. Reddit seems to have judged that it gains more by focusing on people who use it deeply, even if it loses those visitors. But the same search was also where new people discovered the boards.
:::

There was a similar clash in 2023. Nearly 9,000 boards went dark in protest at plans to charge for the API, and the popular app Apollo shut down, saying it would cost about $20 million a year. The company kept to its plan and went on to list and grow.

## Is a person writing this?

If conversation is the product, its value depends on people having written it.

:::fact
In April 2025 it emerged that researchers at the University of Zurich had posted AI-written comments on the debate board r/changemyview without permission, to test whether they could change people's opinions. The moderators called it a serious ethical violation, and the university issued a formal warning to the lead researcher.

In March 2026 Reddit announced that it would ask accounts that behave like machines to confirm that a person is behind them. Methods under consideration include passkeys and biometric checks by outside companies. Automated accounts get an "App" label. Reddit says it removes about 100,000 accounts a day.
:::

Huffman said any system Reddit uses "will not expose your real-world identity to Reddit". Being able to talk anonymously is the foundation of the place. The question is whether it can protect both proof of being human and the freedom to stay anonymous.

## The dispute over checking ages

:::fact
On February 24, 2026, the UK's data protection authority, the ICO, fined Reddit £14.47 million for mishandling the information of children under 13. Reddit's terms banned under-13s, but the ICO said it had no measures to check ages until July 2025.

In Australia, Reddit is asking the High Court to strike down a law that bans under-16s from social media. Hearings began in November. Reddit argues it should not be covered, because it is organized around topics rather than personal connections and much of its content can be read without an account (TNW).
:::

:::guess
"Much of it can be read without an account" and "a logged-in service" point in opposite directions. As the change goes ahead, the explanation used in court may become weaker.
:::

## Is what you write used to train AI?

Yes. The User Agreement (effective July 1, 2026) says plainly that the license you give Reddit "includes the right to use Your Content to train AI and machine learning models". The license is perpetual and irrevocable. The document we checked describes no way to refuse training alone. It is best to assume that writing on a public board includes passing it to contract partners such as Google and OpenAI. Other services are covered in the [list of whether input trains AI](/en/ai-training).

## Summary

Reddit's strength is 20 years of words written by people who were not advertising anything. It is closing its entrances to protect those words, and earning money by selling them. If you only read, expect to be asked to log in more often. If you follow boards through RSS or your own tools, you need another way by March 2027. If you write, it is safest to treat what you post as something that will be used for a long time, even without your name on it.
