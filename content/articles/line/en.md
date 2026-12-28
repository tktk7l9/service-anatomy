---
service: "LINE"
title: "Sealed chats, countless exits — at LINE, used by 100 million people in Japan, what 2026 put to the test was the edges, not the contents"
description: "LINE passed 100 million monthly users in Japan at the end of December 2025. One-on-one and small group chats are encrypted so that even the operator cannot read them, and HBase and Kafka carry tens of billions of messages a day. Yet in 2026 it received administrative guidance over about 8.03 million records sent out by a partner-made game, and in December it disclosed misconfigurations in nine other apps of the same company. We dissect, from public information, the separation from NAVER, the unsend, edit and schedule features that moved behind a subscription, and Agent i, the AI that now joins chats."
lead: "When people discuss how safe LINE is, the attention always goes to the contents of chats. Those are encrypted, and the company cannot read them. But in the troubles that have run since 2023, what leaked was not the contents of chats. It was the numbers that tell users apart, the history of what they used, and the paths leading out to other companies. In 2026 the company reported the end of its long separation from South Korea's NAVER, and ten days later received administrative guidance over something else. For a network of 100 million people, the hard part may be less locking the door than counting all the exits."
category: consumer-app
tags: [messaging, encryption, privacy, mobile-app, advertising, subscription, kafka, ai-agent]
publishedAt: "2026-12-22"
updatedAt: "2026-12-28"
lastVerified: "2026-12-22"
expires:
  - date: "2027-01-15"
    claim: "The takeover battle for Kakaku.com is written as not settled as of December 28. Check the result or the new deadline and rewrite"
  - date: "2027-02-28"
    claim: "LY Corporation's results and LYP Premium member counts are from the second quarter of fiscal 2026 (announced November 5); replace with the third quarter"
  - date: "2027-02-28"
    claim: "Premium Block and the list of users who added you are free to try in LINE Labs. Rewrite once they launch officially (this winter or later, as an LYP Premium perk)"
  - date: "2027-03-31"
    claim: "For the data sent out by nine apps, disclosed December 4, neither the number of people affected nor any government response has been given yet"
serviceUrl: "https://line.me/"
vendor: "LY Corporation"
origin: "JP"
heroTheme: "line"
scores: { product: 4.5, ux: 3.5, tech: 4.5, business: 4.5 }
techStack:
  - layer: "Message encryption"
    name: "Letter Sealing (end-to-end encryption)"
    confidence: confirmed
    evidence: "The official encryption report (2025) describes it as end-to-end encryption covering one-on-one chats, group chats of up to 50 people, and one-on-one calls"
    evidenceUrl: "https://www.lycorp.co.jp/ja/privacy-security/security/transparency/encryption-report/2025/"
  - layer: "Transport encryption"
    name: "TLS 1.2 / 1.3"
    confidence: confirmed
    evidence: "The same report says TLS is the transport standard, with 1.2 and 1.3 supported and DHE or ECDHE for key exchange"
    evidenceUrl: "https://www.lycorp.co.jp/ja/privacy-security/security/transparency/encryption-report/2025/"
  - layer: "Event streaming"
    name: "Apache Kafka"
    confidence: confirmed
    evidence: "The official tech blog (July 27, 2026) explains how it added end-to-end style encryption to a topic that takes up to one million messages per second"
    evidenceUrl: "https://techblog.lycorp.co.jp/en/applying-e2ee-to-apache-kafka-in-line-app"
  - layer: "Message storage"
    name: "Apache HBase / Redis / YugabyteDB"
    confidence: confirmed
    evidence: "The job description for LINE Platform's messaging team lists Redis, HBase and YugabyteDB in its development environment"
    evidenceUrl: "https://www.lycorp.co.jp/ja/recruit/career/job-categories/ly00093/"
  - layer: "Server languages"
    name: "Java / Kotlin / Scala (Spring Framework)"
    confidence: confirmed
    evidence: "The same job description lists Java, Kotlin, Scala and Spring Framework"
    evidenceUrl: "https://www.lycorp.co.jp/ja/recruit/career/job-categories/ly00093/"
  - layer: "Where it runs"
    name: "Kubernetes on private cloud (Flava / Verda)"
    confidence: confirmed
    evidence: "The same job description lists Kubernetes and the company's private cloud (Flava / Verda)"
    evidenceUrl: "https://www.lycorp.co.jp/ja/recruit/career/job-categories/ly00093/"
  - layer: "AI inside chats"
    name: "Gemini Enterprise Agent Platform / OpenAI API"
    confidence: likely
    evidence: "Techno-Edge (December 7, 2026) names both as the APIs used by the feature. We have not confirmed this in official documents"
    evidenceUrl: "https://www.techno-edge.net/article/2026/12/07/5924.html"
sources:
  - label: "LY Corporation: LINE passes 100 million monthly users in Japan (2026-01-29, in Japanese)"
    url: "https://www.lycorp.co.jp/ja/news/release/020058/"
    accessedAt: "2026-12-22"
  - label: "LY Corporation: LINE encryption report (2025, in Japanese)"
    url: "https://www.lycorp.co.jp/ja/privacy-security/security/transparency/encryption-report/2025/"
    accessedAt: "2026-12-22"
  - label: "LY Corporation Tech Blog: applying E2EE to Apache Kafka in the LINE app (2026-07-27)"
    url: "https://techblog.lycorp.co.jp/en/applying-e2ee-to-apache-kafka-in-line-app"
    accessedAt: "2026-12-22"
  - label: "LY Corporation: job description for messaging backend engineers (in Japanese)"
    url: "https://www.lycorp.co.jp/ja/recruit/career/job-categories/ly00093/"
    accessedAt: "2026-12-22"
  - label: "Ministry of Internal Affairs and Communications: guidance to LY Corporation (2026-07-31, in Japanese)"
    url: "https://www.soumu.go.jp/menu_news/s-news/01kiban18_01000286.html"
    accessedAt: "2026-12-22"
  - label: "LY Corporation: recurrence prevention measures and progress after the ministry's guidance (updated 2026-07-21, in Japanese)"
    url: "https://www.lycorp.co.jp/ja/privacy-security/recurrence-prevention/mic/"
    accessedAt: "2026-12-22"
  - label: "ITmedia Mobile: personal data leak at LY Corporation (2023-11-27, in Japanese)"
    url: "https://www.itmedia.co.jp/mobile/amp/2311/27/news128.html"
    accessedAt: "2026-12-22"
  - label: "ScanNetSecurity: findings on the unauthorized access through a contractor (2024-02-26, in Japanese)"
    url: "https://scan.netsecurity.ne.jp/article/2024/02/26/50631.html"
    accessedAt: "2026-12-22"
  - label: "Kyodo News (via OANDA): LINE completes system separation (2026-04-17, in Japanese)"
    url: "https://www.oanda.jp/lab-education/market_news/kn_2026041701001090/"
    accessedAt: "2026-12-22"
  - label: "Impress Watch: some apps sent user data to an outside ad measurement service (2026-12-07, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2162494.html"
    accessedAt: "2026-12-22"
  - label: "Impress Watch: LINE limits unsending to one hour (2025-11-08, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2061611.html"
    accessedAt: "2026-12-22"
  - label: "gori.me: message editing becomes an LYP Premium perk on October 20 (2026-10-07, in Japanese)"
    url: "https://gori.me/line/line-news/171019"
    accessedAt: "2026-12-22"
  - label: "Keitai Watch: message scheduling becomes an LYP Premium perk (2026-12-10, in Japanese)"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2163507.html"
    accessedAt: "2026-12-22"
  - label: "Impress Watch: LY Corporation's second quarter of fiscal 2026 (2026-11-06, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2154114.html"
    accessedAt: "2026-12-22"
  - label: "LY Corporation: results for the fiscal year ended March 2026 (May 2026, PDF, in Japanese)"
    url: "https://www2.jpx.co.jp/disc/46890/140120260507518938.pdf"
    accessedAt: "2026-12-22"
  - label: "Impress Watch: LINE's 15th anniversary announcements (2026-07-02, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2121989.html"
    accessedAt: "2026-12-22"
  - label: "LY Corporation: announcement of Agent i in chat (2026-07-02, in Japanese)"
    url: "https://www.lycorp.co.jp/ja/news/release/020594/"
    accessedAt: "2026-12-22"
  - label: "Web Tantosha Forum: launch of the in-chat request feature (2026-12-08, in Japanese)"
    url: "https://webtan.impress.co.jp/n/2026/12/08/53731"
    accessedAt: "2026-12-22"
  - label: "Techno-Edge: calling @Agent i brings AI into the conversation (2026-12-07, in Japanese)"
    url: "https://www.techno-edge.net/article/2026/12/07/5924.html"
    accessedAt: "2026-12-22"
  - label: "AI Agent Navi: settings to hide Agent i and what cannot be hidden (updated 2026-12-11, in Japanese)"
    url: "https://aiagent-navi.com/generation-ai/line-ai-agent-i-hide/"
    accessedAt: "2026-12-22"
  - label: "LY Corporation privacy policy (revised 2026-10-15, in Japanese)"
    url: "https://www.lycorp.co.jp/ja/company/privacypolicy/"
    accessedAt: "2026-12-22"
  - label: "Ministry's working group on user information: LY Corporation's fiscal 2026 hearing sheet (PDF, in Japanese)"
    url: "https://www.soumu.go.jp/main_content/001087571.pdf"
    accessedAt: "2026-12-22"
  - label: "LY Corporation press release: Premium Block and the list of users who added you, offered in LINE Labs (Japanese, 2026-12-01)"
    url: "https://www.lycorp.co.jp/ja/news/release/020970/"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: LINE's Premium Block to become an LYP Premium perk at its official launch this winter or later (Japanese, 2026-12-01)"
    url: "https://www.watch.impress.co.jp/docs/news/2160752.html"
    accessedAt: "2026-12-23"
  - label: "Ministry of Internal Affairs and Communications: FY2025 survey of media use (published 2026-06-26, PDF, in Japanese)"
    url: "https://www.soumu.go.jp/main_content/001079136.pdf"
    accessedAt: "2026-12-23"
  - label: "Appllio: cancelling LYP Premium, and what you lose (in Japanese)"
    url: "https://appllio.com/lyp-premium-cancellation"
    accessedAt: "2026-12-23"
  - label: "The Shashi: the takeover battle for Kakaku.com (2026, in Japanese)"
    url: "https://the-shashi.com/tse/2371/decisions/buyout-battle-2026/"
    accessedAt: "2026-12-28"
  - label: "coki: LY Corporation's side offers ¥3,850 a share for Kakaku.com (2026-12-25, in Japanese)"
    url: "https://coki.jp/article/column/104358/"
    accessedAt: "2026-12-28"
  - label: "Shojihomu CODE: the course of the tender offer for Kakaku.com (December 2026, in Japanese)"
    url: "https://code.shojihomu.jp/document/01a273e1ba7b1ff364ac5a2a"
    accessedAt: "2026-12-28"
aiTraining:
  plans:
    - name: "History of chats with friends"
      use: none
    - name: "What you type to Agent i"
      use: none
  note: "Based on the company's announcement and its fiscal 2026 reply to the ministry, which says \"at present\". The privacy policy, however, lists developing and improving models among the purposes for input to services that generate text and the like, and we found no explanation of how to refuse."
  sourceUrls:
    - "https://www.lycorp.co.jp/ja/news/release/020594/"
    - "https://www.soumu.go.jp/main_content/001087571.pdf"
    - "https://www.lycorp.co.jp/ja/company/privacypolicy/"
incidents:
  - date: "2026-07-31"
    kind: "leaked"
    via: "Treenod, a partner for LINE games"
    summary: "One of the LINE games sent user identifiers and other data to an outside company for about four years without approval or notice. About 8.03 million records were involved, and the communications ministry issued administrative guidance."
    sourceUrls:
      - "https://www.soumu.go.jp/menu_news/s-news/01kiban18_01000286.html"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "LYP Premium Standard", monthly: 508, inApp: { monthly: 650 } }
    - { name: "LYP Premium with Netflix", monthly: 890 }
  note: "Chats and calls on LINE are free. There is also Light at ¥290 a month, without editing or scheduling messages."
  sourceUrls:
    - "https://k-tai.watch.impress.co.jp/docs/news/2163507.html"
cancellation:
  plan: "LYP Premium"
  ends: varies
  refund: none
  note: "If you joined on the web, the benefits stop when you finish cancelling. You are billed on the 1st, so do it at the end of the month. If you joined in the app, they last until the expiry date. Either way, videos in albums are deleted after 30 days."
  sourceUrls:
    - "https://appllio.com/lyp-premium-cancellation"
---

"I got here safely" to the family, a table at a restaurant, a notice from school: in Japan they all pass through the same green app. LINE has become less a tool you choose to use than a foundation that things assume you have. A foundation is judged less by its convenience than by how it breaks and how it leaks. This article looks at what LINE had sealed, and what was open, through the events of 2026.

## Service overview

LINE is a free app for exchanging text, stickers, photos and calls one-on-one or in groups. Around it sit official accounts used by shops and local governments, news, shopping, payments linked with [PayPay](/en/articles/paypay), comics and music.

:::fact
LINE started on June 23, 2011. According to an LY Corporation announcement (January 29, 2026), its monthly users in Japan passed 100 million at the end of December 2025. The figure counts iOS and Android users who have an account tied to a smartphone and opened LINE at least once in the month.

In a survey of 1,800 people aged 13 to 79 by Japan's Ministry of Internal Affairs and Communications that same December, 92.9% used LINE: 97.9% of people in their 30s, and 77.8% even among those in their 70s, the lowest group.
:::

:::fact
The operator, LY Corporation, is a company formed by bringing together the former LINE, the former Yahoo Japan and others. According to its results for the fiscal year ended March 2026, revenue was ¥2.0363 trillion (up 6.2%) and adjusted EBITDA ¥496.6 billion. Of that, the media business, centered on advertising, brought in ¥735.1 billion, the commerce business ¥857.6 billion, and the strategic business, which includes PayPay, ¥445.7 billion. The growth came from the strategic business, up 30.6%.
:::

In July 2026, for its 15th anniversary, the company showed plans to widen LINE into an entrance for buying and for asking.

:::fact
According to Impress Watch (July 2, 2026), three things stood at the center of the anniversary event: a shopping tab handling more than 300 million products from the group (full release planned for September), linking LINE and PayPay accounts, and "Agent i", an AI that spans the services of LINE and Yahoo Japan.
:::

:::pull
The door was locked. What came into question was how many corridors led out of the locked room.
:::

::scorecard

## UX analysis

A lot can be done for free. But over the past year or so, what you can do after sending has been moving, little by little, to the paid side.

- **Less time to unsend**. Since November 7, 2025, free users can unsend a message only within one hour of sending it. Paying members have up to seven days.
- **Rewriting became paid**. Editing a sent message was free while it was in the trial area "LINE Labs", but became an LYP Premium perk on October 20, 2026. Messages can be edited within 15 minutes of sending.
- **Scheduling became paid too**. Message scheduling took the same road and became a perk on December 9.
- **Blocking gets a paid tier**. On December 1, 2026, LY Corporation announced "Premium Block". Unlike an ordinary block, it removes your name and icon from the other person's friend list. Along with a list of the people who have added you as a friend, it became free to try in LINE Labs from December 2, and it becomes an LYP Premium perk once it launches officially.
- **Only the higher plans qualify**. The Light plan at ¥290 a month includes neither editing nor scheduling.

:::fact
According to the announcement and Impress Watch (December 1, 2026), Premium Block does not remove past chats or history from the other person's side. If they use an old version of LINE (before 26.6.0 on phones or 26.2.0 on PCs), your name may still be shown. The official launch is planned for "this winter or later", for plans such as Standard at ¥508 a month. After you cancel, it turns into an ordinary block 30 days later.
:::

:::fact
According to gori.me (October 7, 2026) and Keitai Watch (December 10), editing and scheduling work on the "Standard" plan and the "with Netflix" plan. Standard costs ¥508 a month when you sign up on the web and ¥650 in the app; "with Netflix" starts at ¥890. If the scheduled time comes without a subscription, the message stays on the screen but is not sent.
:::

:::guess
All of these help at the moment you think "oh no" about another person. The company first hands the feature out for free, lets people learn how handy it is, and then moves it to the paid side on a set date. It is a gentler way to earn than adding ads, but one could also say that a price was put on the power to undo a mistake. Because nearly everyone uses LINE as the contact network, the company appears to judge that this is unlikely to make people move to another app.
:::

### AI joins the conversation

:::fact
On December 7, 2026, a feature began that lets AI answer when you call "@Agent i" inside a chat. According to Web Tantosha Forum and Techno-Edge, it reads up to the latest 300 text messages to answer, and both the question and the answer are visible to everyone in the chat. It works only when called, and cannot be used in OpenChat or chats with official accounts. Techno-Edge names Google's Gemini Enterprise Agent Platform and OpenAI's API as the AI behind it.
:::

:::fact
According to AI Agent Navi (updated December 11, 2026, after checking the official help pages), the person who uses it first agrees to the use of their information. The icon beside the input field can be hidden for 30 days, but the official help does not describe a way to remove it entirely. Nor does it describe a setting that stops answers when someone else in the same chat calls the AI.
:::

:::guess
The person who agrees is the one who calls; what is read is everyone's messages. Words exchanged one-on-one pass to the AI at a word from the other side. Even with encryption between devices, the receiving device can read the contents, and whether they leave it has always been up to the other person. The AI feature can be read as turning that old weakness into a button that is easy to press.
:::

## Tech stack

::techstack

At the center of LINE is the machinery that keeps delivering text without a break.

:::fact
According to the job description for its messaging team, LINE's platform supports tens of billions of messages a day and hundreds of millions of users. The development environment lists Java, Kotlin and Scala, with Redis, HBase and YugabyteDB for storage, Kafka for passing events, and Kubernetes on the company's private cloud.
:::

:::fact
What protects the contents of chats is encryption between devices, called "Letter Sealing". According to the official encryption report, it covers text, location, photos, videos and other files in one-on-one chats and groups of up to 50 people, and one-on-one calls. Since 2021 it has been on from the start in every region and cannot be switched off by hand. Its extension to photos and videos reached all users in November 2024. Not covered are group calls, OpenChat, chats with official accounts, albums, and chats that a bot has joined, among others. Backups made to Apple's or Google's cloud are stored without this encryption.
:::

:::fact
Protection along the way has been added too. According to the official tech blog (July 27, 2026), apart from the encryption between devices, the contents now stay encrypted from sender to receiver inside Kafka, which passes message information around within the company. On a topic that carries up to one million messages a second, it was rolled out at 1%, 10%, 50% and 100% over about two weeks, with no incidents. The added load per server measured about 1% or less.
:::

:::guess
Adding encryption on internal paths when messages are already encrypted between devices appears to be meant less for the contents than for the information around them: who sent to whom, and when. That is all the operator can see, and what can be seen can leak. The incidents in the next section all took place on the side of this surrounding information.
:::

## It leaked from the edges, not the contents

Line up the events since 2023 and what was broken was not the encryption of chats but the boundary with other companies.

:::fact
On November 27, 2023, LY Corporation announced that unauthorized access to its internal systems had leaked 302,569 items of user information, among others. They included service usage history tied to the internal numbers that identify users; the company said the contents of chats were not included. The cause was a malware infection at a company to which its affiliate NAVER Cloud had given work. NAVER Cloud and the former LINE shared a system for authenticating employees, and the intruder came in through it.
:::

:::fact
The Ministry of Internal Affairs and Communications issued administrative guidance on March 5 and April 16, 2024, calling for stronger management, including separating the systems shared with NAVER. According to LY Corporation's report (updated July 21, 2026), it finished separating its own systems and authentication at the end of March 2025, and at the end of March 2026 finished separating its subsidiaries in and outside Japan and stopped using NAVER's technology. Deletion of the remaining data ended at the end of June, and it submitted its final report in July.
:::

Ten days after the report that closed more than two years of work, guidance came about another path.

:::fact
On July 31, 2026, the ministry issued written guidance to LY Corporation. In one of the "LINE GAME" apps, the partner responsible for development and operation, Treenod, had been sending identifiers that tell users apart, among other data, to an outside company for ad analysis, without LY Corporation's approval and without notifying users. It ran for about four years, from May 25, 2022 to April 3, 2026, and covered about 8.03 million records, about 7.52 million of them of users in Japan.
:::

:::fact
On December 4, the company disclosed data sent out by apps on its "Yahoo! JAPAN" side. According to Impress Watch, opening mail from the widget of [Yahoo! Mail](/en/articles/yahoo-mail) for iPhone and iPad sent subjects and senders to an outside service that measures the effect of ads, and in nine apps, arriving from certain links sent login information to it. The longest case ran about seven years from October 2019. It was found in an internal check and stopped. The company said it was a misconfiguration and not unauthorized access, and did not give the number of people affected. The LINE app is not among the nine.
:::

:::guess
What the three share appears to be less whether there was a malicious intruder than that the company had not finished counting the paths leading to outside companies: a contractor's contractor, an analytics component a partner put in, a setting for ad measurement. Each was ordinary work when it was made. That the December case was found by the company's own check can be read as a sign that the recount is under way, or as a sign that nobody had counted for seven years.
:::

## Business model

Chats stay free, and the money comes from three directions: official accounts that shops pay for, LYP Premium that users pay for, and shopping and payments.

:::fact
According to the results for the fiscal year ended March 2026, revenue from "account ads" such as official accounts grew 15.3% from a year earlier, as paying accounts increased and fees based on the number of messages sent grew. According to Impress Watch (November 6, 2026), a feature in which AI responds to customers would begin rolling out in November to some companies' official accounts.
:::

:::fact
According to the same article, LYP Premium has 10.9 million direct members. That figure uses a changed way of counting that includes members of LINE MUSIC and the Light plan. Members of Standard, which includes editing and scheduling, numbered 7.27 million, up 600,000 from 6.67 million three months earlier, and its revenue grew 27.2% from a year earlier.
:::

:::guess
Official accounts are a business that sells shops a path to their customers. It has a price because 100 million people use the app. Once AI answers there, the company will presumably be able to charge not only by the number of messages delivered but by the number of answers. On the other hand, conversations with shops are outside the encryption between devices; being able to read them is what makes answers by AI possible. It gathers trust with sealed chats and earns with open ones. Helping people tell the two apart inside one app appears to be the explaining it has ahead of it.
:::

### Bidding for the company behind Tabelog

In 2026 LY Corporation has also been trying to buy the place where people decide which restaurant to go to. The target is Kakaku.com, which runs [Tabelog](/en/articles/tabelog) and the price comparison site Kakaku.com.

:::fact
In May the investment firm EQT began a tender offer for Kakaku.com at ¥3,000 a share. LY Corporation teamed up with Bain Capital and countered with higher prices, reaching ¥3,700 on October 26 (The Shashi). On December 11, however, the board of Kakaku.com recommended that shareholders accept EQT's offer, by then ¥3,750, and ended its review of LY Corporation's plan. On December 23 LY Corporation's side proposed ¥3,850 (coki). The next day Oasis, a shareholder with 19.52%, signed an agreement to sell to that side at ¥3,850 or more (CODE by Shojihomu). As of December 28 the contest is not settled.
:::

:::guess
LINE already has the chats that shops send to customers, and payments through PayPay. What it lacks is a place to find a restaurant you have never been to. With Tabelog, finding, booking, paying and being invited back would presumably connect inside one company. That would be convenient, and it would also gather the record of which restaurants you went to in the same company.
:::

For many people in Japan, choosing to stop using LINE is not realistic. That is exactly why encryption is not the only thing to look at. Which chats are sealed and which are open? What is handed over when you call the AI? Where does the backup stay, and in what form? All of it is written in official documents, but it is hard to say it meets the eye naturally on the app's screens. What a foundation for 100 million people needs next is probably less a new lock than a floor plan.
