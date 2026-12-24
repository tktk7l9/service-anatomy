---
service: "Mobile Suica"
title: "A ¥300,000 wallet beside the ¥20,000 one: dissecting Mobile Suica in 2026"
description: "Mobile Suica puts JR East's Suica card on a phone, and about 45 million have been issued. We look at when to use Suica and when to use teppay, the new code payment that goes up to ¥300,000, how to change phones or recover from losing one, what kept working during the failures of summer 2026, why fare calculation moves to servers on March 13, 2027, and how it compares with tapping a credit card (as of December 23, 2026)."
lead: "Every morning people tap it without a thought. In October 2026, Mobile Suica gained a second wallet that can pay up to ¥300,000. On March 13, 2027, the fare calculation that gates have always done on the spot moves to servers. When the service failed in the summer of 2026, there was a clean line between what worked and what did not. Knowing where it runs will save you trouble next time."
category: consumer-app
tags: [payments, mobile-app, points, travel, family]
publishedAt: "2026-12-23"
updatedAt: "2026-12-24"
lastVerified: "2026-12-23"
expires:
  - date: "2027-03-12"
    claim: "The merger of the Suica areas of JR East and the \"new gate system\" are written as due on March 13, 2027. Rewrite in the present tense once they start, and check for first-day failures"
  - date: "2027-03-31"
    claim: "Check teppay in Mobile PASMO (due in spring 2027) and the deadline for the merchant fee waiver (March 31)"
serviceUrl: "https://www.jreast.co.jp/mobilesuica/"
vendor: "East Japan Railway Company"
origin: "JP"
heroTheme: "mobile-suica"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Talking to the gate"
    name: "13.56MHz contactless IC (200 ms target)"
    confidence: confirmed
    evidence: "A JR East technical paper gives a target of 200 milliseconds or less and says the third trial, in 1997, used 13.56MHz"
    evidenceUrl: "https://www.jreast.co.jp/development/tech/pdf_4/24-31.pdf"
  - layer: "Fare calculation (from March 13, 2027)"
    name: "Server-side fare calculation"
    confidence: confirmed
    evidence: "Impress Watch (2026-12-15) reports that fare calculation moves from gates and ticket machines to servers"
    evidenceUrl: "https://www.watch.impress.co.jp/docs/news/2164934.html"
  - layer: "Phone wallets"
    name: "Apple Pay / Google Pay / Osaifu-Keitai"
    confidence: confirmed
    evidence: "The official site lists Suica in Apple Pay, Suica in Google Pay and Wear OS"
    evidenceUrl: "https://www.jreast.co.jp/mobilesuica/"
  - layer: "Code payments"
    name: "teppay / Smart Code"
    confidence: confirmed
    evidence: "The JR East announcement (2026-10-06) says it also works at Smart Code shops"
    evidenceUrl: "https://www.jreast.co.jp/press/2026/20261006_ho03.pdf"
sources:
  - label: "JR East: Mobile Suica (features and notices, in Japanese)"
    url: "https://www.jreast.co.jp/mobilesuica/"
    accessedAt: "2026-12-23"
  - label: "JR East: the launch of teppay and the number of Mobile Suica issued (2026-10-06, PDF, in Japanese)"
    url: "https://www.jreast.co.jp/press/2026/20261006_ho03.pdf"
    accessedAt: "2026-12-23"
  - label: "JetStream Blog: how teppay works and its limits (2026-10-20, in Japanese)"
    url: "https://jetstream.blog/2026/10/20/teppay-suica-code-payment-starts/"
    accessedAt: "2026-12-23"
  - label: "Tabiris: where teppay works and its points (October 2026, in Japanese)"
    url: "https://tabiris.com/archives/teppay2610/"
    accessedAt: "2026-12-23"
  - label: "JR East: using teppay inside the app (in Japanese)"
    url: "https://www.jreast.co.jp/mobilesuica/use/teppay/index.html"
    accessedAt: "2026-12-23"
  - label: "Netshop Tantosha Forum: what teppay is (2025-11-27, in Japanese)"
    url: "https://netshop.impress.co.jp/n/2025/11/27/15191"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: Suica and PASMO move to a new gate system (2026-12-15, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2164934.html"
    accessedAt: "2026-12-23"
  - label: "Traicy: JR East merges its Suica areas (2026-12-11, in Japanese)"
    url: "https://www.traicy.com/posts/20261211395948/"
    accessedAt: "2026-12-23"
  - label: "JR East: plans for the future of Suica (2024-12-10, PDF, in Japanese)"
    url: "https://www.jreast.co.jp/press/2024/20241210_ho03.pdf"
    accessedAt: "2026-12-23"
  - label: "Business+IT: walk-through gates and JR East results (2026, in Japanese)"
    url: "https://www.sbbit.jp/article/st/188883"
    accessedAt: "2026-12-23"
  - label: "Business Insider Japan: the next Suica and walk-through gates (November 2026, in Japanese)"
    url: "https://www.businessinsider.jp/article/2611-next-gen-suica-purple-rabbit/?page=2"
    accessedAt: "2026-12-23"
  - label: "JR East technical paper: how Suica was developed (PDF, in Japanese)"
    url: "https://www.jreast.co.jp/development/tech/pdf_4/24-31.pdf"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: the first gates to compute fares on a server (2023-06-02, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/series/suzukij/1505490.html"
    accessedAt: "2026-12-23"
  - label: "ITmedia NEWS: why Suica is moving to servers (2023-04-05, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2304/05/1230405131/2"
    accessedAt: "2026-12-23"
  - label: "JR East: causes of and compensation for the failures of June 30 and July 1 (2026-07-10, PDF, in Japanese)"
    url: "https://www.jreast.co.jp/press/2026/20260710_ho03.pdf"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: the Mobile Suica failures (July 2026, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2121504.html"
    accessedAt: "2026-12-23"
  - label: "Luft: moving Mobile Suica to a new phone (2026-11-11, in Japanese)"
    url: "https://www.luft.co.jp/media/mobile-suica-device-change-transfer/"
    accessedAt: "2026-12-23"
  - label: "JR East: what to do after loss, theft or a broken phone (in Japanese)"
    url: "https://www.jreast.co.jp/mobilesuica/procedure/losstheft.html"
    accessedAt: "2026-12-23"
  - label: "Traffic News: card taps across 11 operators in greater Tokyo (March 2026, in Japanese)"
    url: "https://trafficnews.jp/post/629365"
    accessedAt: "2026-12-23"
  - label: "Impress Watch: card taps and the position of JR East (November 2025, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/series/suzukij/2059561.html"
    accessedAt: "2026-12-23"
  - label: "ScanNetSecurity: a flaw in some FeliCa chips (2026-07-23, in Japanese)"
    url: "https://scan.netsecurity.ne.jp/article/2026/07/23/55760.html"
    accessedAt: "2026-12-23"
  - label: "JR East: how Suica data is used and how to be excluded (in Japanese)"
    url: "https://www.jreast.co.jp/suica/corporate/suicadata/"
    accessedAt: "2026-12-23"
  - label: "Mobile Suica help: how to get a refund, and the fee (in Japanese)"
    url: "https://msfaq.mobilesuica.com/faq/show/117?site_domain=default"
    accessedAt: "2026-12-24"
  - label: "Wikipedia: Mobile Suica (history, in Japanese)"
    url: "https://ja.wikipedia.org/wiki/モバイルSuica"
    accessedAt: "2026-12-23"
upcoming:
  - date: "2027-03-13"
    kind: "feature"
    title: "Suica areas merge and more commuter passes can be bought"
    summary: "Fares for Suica and PASMO are calculated on a server instead of in the gate. You use it as before. The six Suica areas of JR East become one, and 32 more stations accept it."
    advice: "No preparation is asked of users. If you commute across two areas, check whether one pass will cover the trip."
    sourceUrls:
      - "https://www.watch.impress.co.jp/docs/news/2164934.html"
      - "https://www.traicy.com/posts/20261211395948/"
---
Mobile Suica puts JR East's Suica card on a phone. You hold it to a ticket gate, pay in a shop, or buy a commuter pass or a Green Car ticket. The phone does not even need to be awake, so people rarely think of it as an app.

In 2026 its foundations moved more than once. October added teppay, a code payment that goes up to ¥300,000. On March 13, 2027 the fare calculation moves from the gates to servers. This article uses public information to look at when to use teppay, how to change phones without losing your balance, and what still worked when the service failed in the summer of 2026.

## Service overview

:::fact
Mobile Suica began on January 28, 2006. It came to Apple Pay on October 25, 2016 and to Google Pay on May 24, 2018, and the annual fee was dropped in February 2020 (Wikipedia). About 45 million have been issued, and JR East aims for 70 million in fiscal 2031 (announcement of October 6, 2026).
:::

The Suica you tap and the new teppay are two separate wallets inside one app. Their balances and points are separate too.

| | Suica | teppay |
| --- | --- | --- |
| Where it works | Ticket gates, shops, vending machines | Shops and online shopping |
| How you pay | Tap the reader | Show a code or scan one |
| Most you can hold | ¥20,000 | ¥300,000 after an identity check |
| Topping up first | Needed | Not needed when linked to a View Card |
| Shops | About 2.35 million that take transit e-money (end of August 2026) | teppay shops, plus over 1.7 million Smart Code shops |
| Points | 1.5% in JRE POINT for topping up with a View Card | 0.5% when paying from the balance, 1% with a View Card |
| Sending money | Not possible | Possible between teppay users |

:::fact
The identity check uses the My Number card. The balance can be filled from a View Card, a bank account, or the ATMs of Seven Bank and Lawson Bank. Online shopping uses "teppay JCB Prepaid". The same service is due in Mobile PASMO in spring 2027 (JR East, JetStream Blog, Tabiris).

The teppay balance can also top up Suica or buy commuter passes and Green Car tickets. It cannot be withdrawn as cash, and refunds for things bought with it go back to the teppay balance (JR East, Netshop Tantosha Forum).
:::

A shop with the Suica mark does not necessarily take teppay, and the reverse is true as well. It pays to look at the sign before you reach the till.

:::pull
The wallet that clears a gate in 0.2 seconds still stops at ¥20,000. Bigger purchases were given a wallet of their own.
:::

::scorecard

## UX analysis

- **No need to open anything.** At a gate you hold up a sleeping phone and walk through. For something used many times a day, one step fewer matters a lot.
- **Passes and tickets without a queue.** Commuter and student passes, Green Car tickets on local trains, and the link to Shinkansen bookings are all handled in the app.
- **You switch between the two wallets yourself.** Pressing the teppay mark at the bottom of the app swaps the screen, and it is up to you to look at the shop's sign and pick one. If you mostly use teppay, it can be set as the opening screen.
- **It closes at night.** Changing phones is not possible from 2:00 to 4:00 a.m., and registering a reissue is not possible from 12:50 to 5:00 a.m. That hurts on the night you buy a new phone, or lose the old one.
- **Wallet-only users have fewer options.** On an iPhone you can start using Suica without the app. The price of that ease is that, without registering as a member, you cannot move to Android.

## Changing phones, and losing one

Done in the right order, the balance and the commuter pass move with you. There is no need to spend them first or ask for a refund.

| Situation | Steps |
| --- | --- |
| iPhone to iPhone | On the old phone, open Suica in Wallet and choose to remove the card. On the new one, add it from your previous cards |
| Android to Android | On the old phone, use the app's option to deposit the card for a phone change. Receive it on the new one |
| Between iPhone and Android | Register as a member, deposit the card on the old phone, then receive it with the same membership |
| Lost or broken | Register the suspension and reissue on the member site. It can only be received on a phone with the same operating system |

:::fact
Removing the card does not throw the balance away: it hands the card to the server. Wipe the old phone only after checking the balance on the new one. The Suica ID number can change, so the number registered with JRE POINT or Express Reservation may need updating (Luft).

After a loss, a reissued commuter pass works on the day of the procedure, but the balance can be used only from the next day. Until the suspension is complete, automatic top-ups could charge you for someone else's purchases (JR East).
:::

It is too late to register once the phone is broken. If you use Suica only through Wallet on an iPhone, registering while it still works leaves you more ways out.

## Leaving: use up teppay first

The Suica balance can be refunded. The teppay balance cannot. Once you decide to stop, the order matters.

1. Use up the teppay balance. Refunding every Suica closes the account, which also ends teppay, and whatever is left there does not come back.
2. If you can, use up the Suica balance too. A refund costs ¥220 when money is left, and nothing once it is spent.
3. Refund each Suica, one at a time, in the app or on the member site. Requests are taken from 5:00 to 23:45.

:::fact
The money reaches a bank account in Japan that you name in about two weeks to a month. Nobody can do the procedure for you. Deleting the app, or handing the card to the server, does not lead to a refund (Mobile Suica help).
:::

## Summer 2026: what stopped, and what kept working

:::fact
On June 30, 2026, some features on iPhone failed from 4:41 to 7:24 a.m. and from 8:10 to 8:58 a.m. The cause was a fault in another company's payment system. On July 1, from 7:56 a.m. to 5:34 p.m., everything that needs a connection, such as topping up and buying passes, was unstable. JR East said traffic had surged and the servers that connect to outside systems had become unstable.

On both days the balances and passes already on phones worked at gates and in shops. People who had paid their fare another way were compensated (JR East, Impress Watch).
:::

:::guess
July 1 is when people who bought a three-month pass in April renew it. Tapping happens entirely on the phone, while topping up and renewing need a connection. Once you know where that line runs, preparing is easy: keep some balance to spare, and buy a pass by the day before it runs out. Renewing in front of the gate in the morning is probably the weakest way to use it.
:::

## Tech stack

::techstack

The design of Suica starts from a crowded gate.

:::fact
According to a JR East technical paper, the target for the exchange between card and gate was 200 milliseconds or less. In the first trial, in 1994, people were stopped more than 20 times as often as with magnetic passes. After changes of frequency and further trials, the third one, in 1997, matched or beat magnetic passes. The service opened at 424 stations on November 18, 2001. The investment, including the replacement of equipment, was about ¥46 billion.
:::

To let people through quickly and without fail, the gate itself has always worked out the fare. The cost is that it is hard to leave the area a gate knows about. That is why you could not enter in greater Tokyo and leave at a station in another area.

:::fact
On March 13, 2027, Suica and PASMO move to a "new gate system" that calculates fares on servers. Nine Suica railways and 27 railways in the PASMO council take part. How you use it stays the same. If the connection drops for a while, people can still pass, and the fare is settled later, for example at the next entry (Impress Watch).

On the same day the six Suica areas of JR East become one, and 32 more stations accept it. Passes can be bought as long as the first and last stations accept Suica, even if a station in between does not (Traicy).
:::

Gates that have a server work out the fare were already running in the Aomori, Morioka and Akita areas from May 2023. A journalist who tried them reported no noticeable difference in speed (Impress Watch, June 2023).

:::guess
When the gates are clever, fare tables have to be sent to every one of them, but a fault stops only one gate. When the server is clever, new offers such as discounts or paying later can be added without replacing gates. The system does not give up the strength it has kept for 25 years, finishing the job on the spot: it leaves a way to settle later when the connection is lost. After the summer's failures, how well that way out works is likely to be the first thing put to the test.
:::

:::fact
In November 2026 JR East announced gates you walk through without tapping. They are due from spring 2028 at 40 stations, including every station on the Yamanote Line and those at Narita and Haneda airports. They use UWB, a radio technology that measures distance precisely (Business+IT, Business Insider Japan).
:::

## Security and data

:::fact
On July 21, 2026, a flaw was disclosed in some FeliCa chips shipped in or before 2017. Certain operations weaken the encryption, and data on the chip could be read or altered. Users are advised to guard against theft and skimming of their cards (ScanNetSecurity). The Mobile Suica site carries a notice of the same date. The article we read does not say whether Suica on phones is affected.
:::

:::fact
Records of trips and purchases, with names and phone numbers removed, are turned into statistics and provided outside the JR East group, for example to local governments. Mobile Suica records are included. To be left out, enter the 17-character Suica ID that starts with JE in the form on the official site (JR East).
:::

You can find the number in the card details in the app or in Wallet. If it changes when you change phones, applying again is probably the safe choice.

## Business model

Users pay no annual fee and no commission.

:::fact
JR East's revenue for April to September 2026 was ¥1,585.3 billion and its operating profit ¥262.9 billion, about 70% of it from transport. Even so, more than 80% of its ¥3.1 trillion for growth is planned for businesses related to daily life (Business+IT). The sources we read give no revenue or profit for Suica alone.
:::

:::fact
To win shops for teppay, JR East waives the payment fee for up to 12 months for shops that apply by March 31, 2027 (JR East).
:::

Its rivals are not only code payments such as [PayPay](/en/articles/paypay). Tapping a credit card directly on the gate is spreading in greater Tokyo as well.

:::fact
From March 25, 2026, a tapped credit card works across 54 lines and 729 stations of 11 operators, including Tokyo Metro, Toei, Tokyu and Odakyu. JR East is not among them (Traffic News). Asked in November 2025, JR East said it had no plan to introduce it (Impress Watch).
:::

:::guess
The more card taps spread, the less reason visitors from abroad and occasional riders have to set up Suica. What JR East is hurrying to do seems to be to turn a tool for gates into a way into shopping and finance. No other payment method has the strength of daily use at the gate. Whether that also makes people choose it in shops depends on whether two separate wallets can come to look like one.
:::

## Summary

For trains and small purchases, keep tapping Suica as before. Adding teppay makes sense if you buy things over ¥20,000, want to pass money between family or friends, or hold a View Card.

Two things are worth doing first. Register as a member, so that you have a way out when you change or lose your phone. And have your pass and balance ready by the day before you need them. No preparation is asked of users for the switch on March 13, 2027. If you want a pass across the merged areas, check beforehand that it covers your route.
