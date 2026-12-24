---
service: "NHK ONE"
title: "Watching is signing: an anatomy of NHK ONE"
description: "NHK ONE costs nothing extra if your home pays the receiving fee. We look at the point where people without a TV need a contract, how to check the December 2026 break-in, why BS and older programmes are missing, and how to end a contract that deleting the app does not end."
lead: "On December 22, 2026, NHK said data from 1,871 NHK ONE accounts had leaked. Your email tells you if yours was one. For people who pay the fee it is a waste not to use it, and for people who don't it is worth thinking before pressing the button. We check it from each side."
category: media
tags: [streaming, video, subscription, security, privacy, authentication, email, disaster]
publishedAt: "2026-12-24"
updatedAt: "2026-12-24"
lastVerified: "2026-12-24"
expires:
  - date: "2026-12-31"
    claim: "Password resets and email changes being suspended, and the cause being under investigation, are as of December 23. Check NHK's next announcement and update"
  - date: "2027-03-31"
    claim: "3.62 million accounts is for the end of March 2026 and the ¥20.5 billion internet budget is for fiscal 2026. Update when new figures come out"
serviceUrl: "https://www.web.nhk/"
vendor: "NHK"
origin: "JP"
heroTheme: "nhk-one"
scores: { product: 4.0, ux: 3.0, tech: 3.5, business: 3.5 }
techStack:
  - layer: "Video and audio formats"
    name: "H.264 / AAC-LC"
    confidence: confirmed
    evidence: "The hands-on report gives up to 1920×1080, 30 frames a second and 6 Mbps"
    evidenceUrl: "https://av.watch.impress.co.jp/docs/news/2050164.html"
  - layer: "Apps"
    name: "iOS / Android / Fire OS"
    confidence: confirmed
    evidence: "The report covers the phone apps and the app for Fire TV"
    evidenceUrl: "https://av.watch.impress.co.jp/docs/news/2050164.html"
  - layer: "Name of the site and the email sender"
    name: ".nhk"
    confidence: confirmed
    evidence: "A dedicated top-level domain. The code emails came from mail.nhk"
    evidenceUrl: "https://www.itmedia.co.jp/news/articles/2510/02/news085.html"
  - layer: "Proof of who sent the email"
    name: "SPF / DKIM / DMARC"
    confidence: speculative
    evidence: "A trade article thinks these were set up correctly. NHK has not said so"
    evidenceUrl: "https://www.cio.com/article/4076454/nhk-one%E8%AA%8D%E8%A8%BC%E3%83%A1%E3%83%BC%E3%83%AB%E5%95%8F%E9%A1%8C%E3%82%92%E6%8C%AF%E3%82%8A%E8%BF%94%E3%82%8B.html"
sources:
  - label: "NHK ONE: notice that some functions are suspended (2026-12-22, in Japanese)"
    url: "https://www.web.nhk/notification/xc341fin_r00"
    accessedAt: "2026-12-24"
  - label: "ITmedia NEWS: the break-in at NHK ONE (2026-12-23, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2612/23/2000004318/"
    accessedAt: "2026-12-24"
  - label: "Smhn: how to tell if you are affected, and account deletion (2026-12-23, in Japanese)"
    url: "https://smhn.info/202612-nhk-one-unauthorized-access-password-reset-data-leak"
    accessedAt: "2026-12-24"
  - label: "NHK receiving fee site: NHK ONE and confirming your contract (in Japanese)"
    url: "https://www.nhk-cs.jp/about/account/nhkone-kakunin/"
    accessedAt: "2026-12-24"
  - label: "NHK receiving fee site: ending a contract (in Japanese)"
    url: "https://www.nhk-cs.jp/contract-change/kaiyaku/"
    accessedAt: "2026-12-24"
  - label: "NHK receiving fee site: contracts for businesses (in Japanese)"
    url: "https://www.nhk-cs.jp/about/jigyosho-keiyaku/"
    accessedAt: "2026-12-24"
  - label: "NHK receiving fee site: waiver for students (in Japanese)"
    url: "https://www.nhk-cs.jp/contract/exemption/student-branch/gakusei-menjo/"
    accessedAt: "2026-12-24"
  - label: "NHK: legal action over receiving fees (end of September 2026, PDF, in Japanese)"
    url: "https://www.nhk-cs.jp/pid99/osk/000000/000088080.pdf"
    accessedAt: "2026-12-24"
  - label: "Tetsuzuki Planner: fee amounts, the deadline and the surcharge (in Japanese)"
    url: "https://tetsuzuki-planner.jp/plan/nhk-jushinryo-smartphone-carnavi"
    accessedAt: "2026-12-24"
  - label: "Shittetoku Lab: fee amounts and the suits of December 17 (2026-12-22, in Japanese)"
    url: "https://shittetoku-lab.hatenablog.com/entry/2026/12/22/184625"
    accessedAt: "2026-12-24"
  - label: "AV Watch: hands-on before launch (picture quality, delay, catch-up period, in Japanese)"
    url: "https://av.watch.impress.co.jp/docs/news/2050164.html"
    accessedAt: "2026-12-24"
  - label: "AV Watch: picture quality, screens at once and supported devices (2025-10-02, in Japanese)"
    url: "https://av.watch.impress.co.jp/docs/topic/2051801.html"
    accessedAt: "2026-12-24"
  - label: "ITmedia Mobile: the survey on TV viewing and the NHK president's remarks (2026-06-22, in Japanese)"
    url: "https://www.itmedia.co.jp/mobile/articles/2606/22/news140.html"
    accessedAt: "2026-12-24"
  - label: "PHILE WEB: how to use it and how to leave (2025-06-25, in Japanese)"
    url: "https://www.phileweb.com/news/d-av/202506/25/62957.html"
    accessedAt: "2026-12-24"
  - label: "AV Watch: 3.62 million accounts in half a year (April 2026, in Japanese)"
    url: "https://av.watch.impress.co.jp/docs/news/2101604.html"
    accessedAt: "2026-12-24"
  - label: "Screens: the app gets a new name, and NHK ONE Kyoyo (2026-09-16, in Japanese)"
    url: "https://www.screens-lab.jp/article/31501"
    accessedAt: "2026-12-24"
  - label: "App Store: the NHK ONE app (rating and version history, in Japanese)"
    url: "https://apps.apple.com/jp/app/id6747368440"
    accessedAt: "2026-12-24"
  - label: "GOAL: which 2026 World Cup matches were streamed (in Japanese)"
    url: "https://www.goal.com/jp/%E3%83%8B%E3%83%A5%E3%83%BC%E3%82%B9/can-you-watch-the-2026-world-cup-on-nhk-plus/blt6d5b003b5730290a"
    accessedAt: "2026-12-24"
  - label: "Keitai Watch: why Japan v Tunisia was not streamed (June 2026, in Japanese)"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2118650.html"
    accessedAt: "2026-12-24"
  - label: "suyamatakuji.com: prices of NHK On Demand (September 2026, in Japanese)"
    url: "https://www.suyamatakuji.com/unext-nhk-ondemand"
    accessedAt: "2026-12-24"
  - label: "ITmedia NEWS: opened without a contract after the Kumamoto earthquake (2026-07-28, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2607/28/2000000250/"
    accessedAt: "2026-12-24"
  - label: "ITmedia NEWS: why registration emails did not arrive (2025-10-02, in Japanese)"
    url: "https://www.itmedia.co.jp/news/articles/2510/02/news085.html"
    accessedAt: "2026-12-24"
  - label: "CIO.com: looking back at the email problem (in Japanese)"
    url: "https://www.cio.com/article/4076454/nhk-one%E8%AA%8D%E8%A8%BC%E3%83%A1%E3%83%BC%E3%83%AB%E5%95%8F%E9%A1%8C%E3%82%92%E6%8C%AF%E3%82%8A%E8%BF%94%E3%82%8B.html"
    accessedAt: "2026-12-24"
  - label: "Shukan Josei PRIME: half-year results for fiscal 2026 (2026-11-25, in Japanese)"
    url: "https://www.jprime.jp/articles/-/44854?display=b"
    accessedAt: "2026-12-24"
  - label: "Japan Newspaper Publishers and Editors Association: on NHK's 2026 budget (2026-03-03, in Japanese)"
    url: "https://www.pressnet.or.jp/statement/broadcasting/260303_16159.html"
    accessedAt: "2026-12-24"
  - label: "Toyo Keizai Online: how the limits on NHK's internet work were drawn (2025-12-18, in Japanese)"
    url: "https://toyokeizai.net/articles/-/924623?page=3"
    accessedAt: "2026-12-24"
incidents:
  - date: "2026-12-22"
    kind: "leaked"
    summary: "Someone got into the system that manages accounts, changed the passwords of 1,937 accounts and obtained data from 1,871. The data is email addresses and the URLs of programmes viewed, plus login IDs, phone numbers and favourite programmes where registered. No leak has been found in the separate accounts that hold names and addresses for the receiving fee."
    advice: "Check whether an email saying your NHK ONE password had been reset arrived by 1 p.m. on December 22. If you use the same password for other services, change it there."
    sourceUrls:
      - "https://www.itmedia.co.jp/news/article/2612/23/2000004318/"
      - "https://smhn.info/202612-nhk-one-unauthorized-access-password-reset-data-leak"
pricing:
  currency: JPY
  free: false
  plans:
    - { name: "Terrestrial contract (outside Okinawa)", monthly: 1100, yearly: 12276 }
  note: "Households that already pay the receiving fee pay nothing extra. The shortest billing period is two months. Radio streaming alone needs no contract. NHK On Demand, for programmes older than a week, is a separate ¥990 a month for the full library."
  sourceUrls:
    - "https://tetsuzuki-planner.jp/plan/nhk-jushinryo-smartphone-carnavi"
    - "https://www.suyamatakuji.com/unext-nhk-ondemand"
cancellation:
  plan: "Receiving contract (homes without a TV that only stream)"
  ends: at-once
  refund: conditional
  note: "Deleting the app or the account does not end it. Contact NHK's call centre and submit a form. Fees already paid for the month of acceptance and later are refunded."
  sourceUrls:
    - "https://www.nhk-cs.jp/contract-change/kaiyaku/"
---
NHK ONE delivers the programmes, news and emergency information of NHK, Japan's public broadcaster, over the internet. It began on October 1, 2025, when NHK+ (its catch-up TV service), the NHK NEWS WEB site and others were merged into one.

One thing sets it apart from other streaming services: **starting to watch leads to a contract you pay for**. If your home has a TV and already pays the NHK receiving fee, however, the price already includes it. The same screen means "use it, you have paid" to one person and "think before you press" to another.

On December 22, 2026, NHK announced a break-in that leaked data from 1,871 accounts. This article works through public information to answer three questions: **do I need a contract**, **what can and can't I watch**, and **was my account affected**.

## First, find out which group you are in

| Your home | If you use NHK ONE |
| --- | --- |
| Already pays the receiving fee | No extra contract or cost. Everyone in the household can use it |
| No TV and no contract | Once you start, you need a terrestrial contract (about ¥1,100 a month) |
| Listens to radio only | No contract. NHK's radio streaming is exempt |
| Just owns a smartphone | No contract |

:::fact
On your first visit a notice titled "Before you use this service" appears. You confirm that a contract is required, and only then does the service start. Owning a phone or computer does not require a contract by itself (NHK's receiving fee site, AV Watch). You must apply by the end of the second month after the month you started. If you miss that without a good reason, NHK can charge the fee plus a surcharge of twice its amount.
:::

For someone living alone without a TV, going past this screen to read one news story does not end with that one story. **If you close it before confirming, nothing starts**.

Students living away from their parents can have the whole fee waived. There are conditions, such as being a dependant, and you first sign the contract and then apply for the waiver. It is not automatic.

::scorecard

## What to check after the December break-in

:::fact
Late on December 21, 2026, requests from particular IP addresses to the system that manages accounts rose sharply. Passwords were changed on 1,937 accounts without their owners doing it, and data is confirmed to have leaked from 1,871 accounts. NHK announced this on the 22nd. The cause is still being investigated (ITmedia NEWS, December 23).
:::

The leaked data is the email address and the URLs of programmes and pages viewed. For people who had registered them, it also includes the login ID, phone number and favourite programmes. Names and addresses are kept in a separate account for the receiving fee, and no break-in has been found there.

Your email tells you whether you were affected.

1. Look in your inbox and spam folder for a message with the subject **「パスワード再設定完了のお知らせ【NHK ONE】」** (notice that your password has been reset).
2. If none had arrived by 1 p.m. on December 22, you are not affected.
3. If one did and you did not change the password yourself, you probably are. That account will be deleted and you will have to make a new one. NHK says it will explain how when it is ready.
4. If you used the same password elsewhere, change it there.

:::guess
The worrying part of the leak is the list of URLs. Programmes about illness, debt or religion can hint at a person's situation. Because the list comes with an email address, someone could write a fake message "about the programme you watched". If you get one, do not open its link.
:::

For now you cannot reset your password from the login screen or change your email address (as of December 23), and NHK has not said when that will return. **If you forget your password, you may be locked out for a while**, so avoid logging out if you are logged in.

## UX analysis

- **Live channels work in the TV app**. On [TVer](/en/articles/tver), the commercial broadcasters' service, simulcasts do not play in the TV app. NHK ONE streams NHK General TV and E-Tele live in apps such as the one for Fire TV, and you can jump back to the start. It matters most for a TV in a room without an aerial socket.
- **It runs about 50 seconds behind the broadcast**, according to the explanation before launch. Sports results reach social media first. For earthquake alerts, rely on notifications from a dedicated app or on radio.
- **Catch-up lasts one week**. You cannot download. Regional programmes from outside the Tokyo area are not streamed live, and only some appear in catch-up.
- **Not every device works**. Many Fire TV and Google TV models do, but Apple TV was not on the list at launch.
- **There is a screen for children**. A "Kids mode" in the TV app shows mostly E-Tele programmes. One account can hold up to five profiles and play on up to five screens at once.
- **Requests keep appearing**. People without an account are asked to register, and people with one are asked to link their receiving fee contract. The messages stop once it is linked.

:::fact
The app had 2.7 out of 5 on the App Store (4,891 ratings, early November 2026). It kept the old name "NHK+" at launch to help people move over, and became "NHK ONE" on October 1, 2026. Moving an old account over closed on September 30.
:::

:::guess
The low rating probably comes more from the confusing entrance than from the programmes. There are two accounts, one for NHK ONE and one for the fee, and the app changed its name along the way. People who pay are asked again and again whether they pay.
:::

## What you can't watch

If you open it expecting all of NHK, some things are missing.

| What you want | On NHK ONE |
| --- | --- |
| NHK General TV, E-Tele | Yes, live and for one week after |
| BS (satellite) channels | Not streamed, even with a satellite contract |
| Programmes without streaming rights | Not streamed. Common with sport and foreign shows |
| Older than one week | On the paid NHK On Demand, ¥990 a month for the full library |
| From abroad | No |
| Older news stories | Removed after one week in principle |

The 2026 World Cup was a good example. NHK ONE carried the 34 matches shown on General TV. NHK showed Japan against Tunisia only on BS, so it was not on NHK ONE. **Check first whether the match you want is on General TV**.

Few people know that news stories disappear. According to a statement by the Japan Newspaper Publishers and Editors Association (March 2026), NHK has set one week as the general rule for information related to its programmes. If you will need a story again, about moving house or dealing with an illness for example, write down the main points while it is open.

:::pull
Programmes and news are gone in a week. The contract stays until you phone to end it.
:::

## Leaving

This is where mistakes are easiest. **Deleting the app does not end the contract, and neither does deleting your account**.

:::fact
If streaming was your only reason for the contract, you contact NHK's call centre and submit a form. You and everyone in your household must stop watching on every device, and there must be no TV or other receiver at home. You do not have to get rid of your phone or computer. Fees already paid for the month of acceptance and later are refunded (NHK's receiving fee site).
:::

If you give up living alone and move back with your family, one of the two contracts can be ended. This is the only case you can apply for on the website.

## Tech stack

::techstack

What failed on the first day was not the video but the email.

:::fact
On October 1, 2025, messages with the code needed to register did not reach Gmail and some other services. NHK had sent a large number in a short time from a new domain, mail.nhk. It adjusted the volume and fixed the problem by noon the next day (ITmedia NEWS).
:::

When a sender nobody has seen before suddenly sends a lot of mail, receivers suspect spam. A trade article says NHK had not done enough of what is called warming up, raising the volume step by step (CIO.com). The same can happen to you when your own service moves to a new domain. **Start sending small amounts well before launch**.

:::guess
Both of the big stumbles in a little over a year happened around accounts, not video. Adding a system that checks contracts to a site people only look at seems to have added more to protect and more that can break.
:::

## Business model

There is no advertising. The receiving fee pays for it. In October 2025 streaming became one of NHK's required duties, on a par with broadcasting.

:::fact
Receiving fees for the first half of fiscal 2026 came to ¥290.7 billion, down for the seventh year in a row. There were 40.08 million contracts at the end of September, 2.04 million fewer than the peak at the end of fiscal 2019 (Shukan Josei PRIME, November 25). The share of people in their twenties who watch broadcast TV on a weekday fell from 51% in 2020 to 33% in 2025 (a survey by NHK's own research institute). The budget for internet services in fiscal 2026 is ¥20.5 billion (Japan Newspaper Publishers and Editors Association).
:::

:::guess
If we double the half-year figure to estimate a full year, ¥20.5 billion is 3 to 4% of it. For now it looks less like a way to win contracts from homes without a TV and more like the cost of serving people who already pay.
:::

There are users, but not many. Accounts with a confirmed contract numbered 3.62 million at the end of March 2026. The earlier NHK+ had gathered 6.68 million registrations in five and a half years. Only about 128,000 of the new accounts were created from scratch. Most moved over from the old service (AV Watch).

### The tug of war with newspapers and commercial TV

:::fact
NHK used to run sites with reporting that went beyond its programmes. Newspapers and commercial broadcasters objected that a fee-funded body was squeezing private business. From around spring 2024 those sites were closed or stopped updating. What NHK can publish as text is now limited to information related to its programmes.
:::

In October 2026 it added "NHK ONE Kyoyo", a page of 5 to 10 minute clips from documentary series such as "The Century in Moving Images". The direction is less text and more reuse of what was broadcast.

:::guess
For users, the result of this tug of war is the inconvenience of stories that vanish after a week. A line drawn to protect private media also takes away a way for people who pay the fee to look things up again.
:::

### Action against people who don't pay

:::fact
By the end of September 2026, NHK had filed a total of 14,001 demands for payment through the courts against contract holders in arrears, and 666 lawsuits against households without a contract (NHK's published figures). A department dedicated to unpaid fees was set up in October 2025.
:::

Both are running totals. Of the lawsuits against households without a contract, one was still in progress at the end of September. On December 17, new suits against ten households in Tokyo were announced.

## A five-minute check

- **If you pay the fee**: install the app and link your contract. You are only using what you have paid for. Use a password you don't use anywhere else.
- **If you have no TV**: stop at the "Before you use this service" screen. Other broadcasters and newspapers carry the news too. If sound is enough, the radio service Radiru Radiru needs no contract.
- **If you share it with family**: use separate profiles, so the record of what each person watched is separate too.
- **If you are preparing for earthquakes**: install the News and Disaster Prevention app. After the Kumamoto earthquake in July 2026, NHK opened its emergency information to people without a contract. Add an app that puts speed first as well, such as [NERV Disaster Prevention](/en/articles/nerv).
- **If you use it at a company or shop**: your home contract does not cover it. You need one for each place that receives the streams. Staff who use their phones for work count as one contract together.

## Summary

For people who pay the receiving fee, NHK ONE is a service they have already paid for. Watching live channels in the TV app is a strength the commercial broadcasters' TVer does not have.

For people who don't pay, one screen at the entrance is the border of a contract. Before going past it because it looks handy, decide whether you mean to keep paying about ¥1,100 a month. And if you already use it, look once more for a message that arrived before 1 p.m. on December 22.
