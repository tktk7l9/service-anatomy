---
service: "Threads"
title: "How much do people who know you on Instagram see? An anatomy of Threads"
description: "Meta says Threads has passed 500 million monthly users and overtaken X, and time spent in Japan grew 2.3 times in a year. We look at what people on Instagram can see and how to stop it, posts for 50 friends, fixing the feed, settings for children, the truth about earning, and the technology built in five months."
lead: "Your Instagram may be locked while your Threads is still public, and the badge on your profile leads anyone there. We go through what to check before you start and how to tidy the feed afterwards, along with the numbers and how it was built."
category: media
tags: [social-network, advertising, privacy, child-safety, activitypub, django]
publishedAt: "2026-12-24"
updatedAt: "2026-12-28"
lastVerified: "2026-12-24"
expires:
  - date: "2026-12-31"
    claim: "The system that limits accounts AI judges to be teenagers is described as planned for Threads \"within the year\". Check whether it started and whether Japan is included, and update"
  - date: "2027-03-31"
    claim: "Threads Friends is described as missing from some accounts in Japan. Update when everyone has it, and check for a newer number of users in Japan (20.6 million)"
serviceUrl: "https://www.threads.com/"
vendor: "Meta Platforms, Inc."
origin: "US"
heroTheme: "threads"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 3.5 }
techStack:
  - layer: "Server"
    name: "Django (Python)"
    confidence: confirmed
    evidence: "The official engineering blog says it reused Instagram's Python (Django) backend"
    evidenceUrl: "https://engineering.fb.com/2023/09/07/culture/threads-inside-story-metas-newest-social-app/"
  - layer: "Screens of the Android app"
    name: "Jetpack Compose"
    confidence: confirmed
    evidence: "The official Android developers blog says over 90% of the app was built with Compose"
    evidenceUrl: "https://android-developers.googleblog.com/2023/10/meta-built-threads-in-only-5-months-using-jetpack-compose.html"
  - layer: "iPhone app"
    name: "Swift"
    confidence: confirmed
    evidence: "The same engineering blog says the iOS app was built mainly in Swift"
    evidenceUrl: "https://engineering.fb.com/2023/09/07/culture/threads-inside-story-metas-newest-social-app/"
  - layer: "Database"
    name: "ZippyDB / TAO (MySQL)"
    confidence: confirmed
    evidence: "The infrastructure post names ZippyDB for counters, and TAO on MySQL for the social graph"
    evidenceUrl: "https://engineering.fb.com/2023/12/19/core-infra/how-meta-built-the-infrastructure-for-threads/"
  - layer: "Work that can wait"
    name: "Async (XFaaS)"
    confidence: confirmed
    evidence: "It describes an in-house system that ran jobs such as importing follows in quieter hours"
    evidenceUrl: "https://engineering.fb.com/2023/12/19/core-infra/how-meta-built-the-infrastructure-for-threads/"
  - layer: "Connection to other networks"
    name: "ActivityPub"
    confidence: confirmed
    evidence: "It uses the W3C standard protocol, with two unofficial methods for quote posts"
    evidenceUrl: "https://engineering.fb.com/2024/03/21/networking-traffic/threads-has-entered-the-fediverse/"
sources:
  - label: "Wikipedia: Threads (history, DMs, ghost posts)"
    url: "https://en.wikipedia.org/wiki/Threads_(social_network)"
    accessedAt: "2026-12-24"
  - label: "The Motley Fool: transcript of Meta's earnings call (2026-10-21)"
    url: "https://www.fool.com/earnings/call-transcripts/2026/10/21/meta-meta-q3-2026-earnings-call-transcript/"
    accessedAt: "2026-12-24"
  - label: "Meta: 500 million monthly accounts, and communities in Japan (2026-06-17, in Japanese)"
    url: "https://about.fb.com/ja/news/2026/06/meta-launching-new-features-500-million-monthly-threads-users/"
    accessedAt: "2026-12-24"
  - label: "TechCrunch: estimates of daily users (Similarweb, 2026-08-11)"
    url: "https://techcrunch.com/2026/08/11/blueskys-active-user-base-is-shrinking-as-its-focus-expands-beyond-the-app/"
    accessedAt: "2026-12-24"
  - label: "uniad: users of the main social networks in Japan (December 2026, in Japanese)"
    url: "https://www.uniad.co.jp/260204"
    accessedAt: "2026-12-24"
  - label: "Impress Watch: time spent in Japan up 2.3 times, and tools for the feed (2026-07-02, in Japanese)"
    url: "https://www.watch.impress.co.jp/docs/news/2121668.html"
    accessedAt: "2026-12-24"
  - label: "Keitai Watch: AI summaries on trending topics (2026-03-04, in Japanese)"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2090593.html"
    accessedAt: "2026-12-24"
  - label: "MediaNama: how Dear Algo works (2026-02-13)"
    url: "https://www.medianama.com/2026/02/223-meta-threads-dear-algo-feature-to-personalise-algorithms/"
    accessedAt: "2026-12-24"
  - label: "CM-NET: what the link to Instagram shows, and how to stop badges and suggestions (December 2026, in Japanese)"
    url: "https://instagram.cm-net.tokyo/threads-instagram-renkei/"
    accessedAt: "2026-12-24"
  - label: "Solezore: how to create an account, with or without Instagram (updated 2026-11-19, in Japanese)"
    url: "https://solezore.co.jp/blog/threads-create-account/"
    accessedAt: "2026-12-24"
  - label: "Neworder: how to use Threads Friends (2026-12-12, in Japanese)"
    url: "https://www.neworder.co.jp/2026/12/12/threads-friends/"
    accessedAt: "2026-12-24"
  - label: "Digital Trends: what to know about Threads Friends (2026-12-11)"
    url: "https://www.digitaltrends.com/social-media/threads-finally-gets-its-own-close-friends-with-a-twist-worth-knowing-first/"
    accessedAt: "2026-12-24"
  - label: "ITmedia NEWS: DMs start in Japan (2025-07-15, in Japanese)"
    url: "https://www.itmedia.co.jp/news/articles/2507/15/news068.html"
    accessedAt: "2026-12-24"
  - label: "Threads Dashboard: what Meta has confirmed about recommendations (2026-12-13)"
    url: "https://www.threadsdashboard.com/blog/threads-algorithm-how-it-works"
    accessedAt: "2026-12-24"
  - label: "Meta: supervision tools for parents (2026-09-16, in Japanese)"
    url: "https://about.fb.com/ja/news/2026/09/new-parental-supervision-tools-coming-threads/"
    accessedAt: "2026-12-24"
  - label: "Meta: limits for people estimated to be teenagers (2026-11-09, in Japanese)"
    url: "https://about.fb.com/ja/news/2026/11/expanding-teen-account-protections-to-teens-around-the-world/"
    accessedAt: "2026-12-24"
  - label: "For Now: checking the conditions for earning against official information (checked 2026-12-14, in Japanese)"
    url: "https://for-now.co.jp/column/threads-monetization-conditions/"
    accessedAt: "2026-12-24"
  - label: "INTERNET Watch: warning about easy side jobs (2026-05-20, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/news/2110126.html"
    accessedAt: "2026-12-24"
  - label: "Replia: fediverse sharing today (April 2026)"
    url: "https://replia.net/blog/threads-fediverse-explained"
    accessedAt: "2026-12-24"
  - label: "Meta engineering blog: inside the making of Threads (2023-09-07)"
    url: "https://engineering.fb.com/2023/09/07/culture/threads-inside-story-metas-newest-social-app/"
    accessedAt: "2026-12-24"
  - label: "Android Developers Blog: five months with Jetpack Compose (October 2023)"
    url: "https://android-developers.googleblog.com/2023/10/meta-built-threads-in-only-5-months-using-jetpack-compose.html"
    accessedAt: "2026-12-24"
  - label: "Meta engineering blog: the infrastructure behind Threads (2023-12-19)"
    url: "https://engineering.fb.com/2023/12/19/core-infra/how-meta-built-the-infrastructure-for-threads/"
    accessedAt: "2026-12-24"
  - label: "Meta engineering blog: connecting to the fediverse (2024-03-21)"
    url: "https://engineering.fb.com/2024/03/21/networking-traffic/threads-has-entered-the-fediverse/"
    accessedAt: "2026-12-24"
  - label: "Glitchwire: Meta's six-hour outage (2026-12-14)"
    url: "https://glitchwire.com/news/metas-six-hour-outage-knocked-facebook-instagram-and/"
    accessedAt: "2026-12-24"
  - label: "Al Jazeera: Meta's explanation of the outage (2026-12-14)"
    url: "https://www.aljazeera.com/economy/2026/12/14/instagram-facebook-whatsapp-restored-after-a-widespread-outage-hit-users"
    accessedAt: "2026-12-24"
  - label: "Meta: ad test starts in the United States and Japan (January 2025, in Japanese)"
    url: "https://about.fb.com/ja/news/2025/01/ads-for-threads/"
    accessedAt: "2026-12-24"
  - label: "INTERNET Watch: ads go worldwide (2026-01-23, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2080167.html"
    accessedAt: "2026-12-24"
  - label: "Breaking Social Media: ads without an Instagram account (2026-09-23)"
    url: "https://breakingsocialmedia.news/threads-ads-no-longer-require-an-instagram-account/2026/"
    accessedAt: "2026-12-24"
  - label: "DeleteMe: Meta's AI training and how to object"
    url: "https://joindeleteme.com/ai-privacy-settings/how-to-opt-out-of-meta-ai-training/"
    accessedAt: "2026-12-24"
  - label: "LUFT: deactivating and deleting (updated 2026-11-03, in Japanese)"
    url: "https://www.luft.co.jp/media/threads-account-deletion/"
    accessedAt: "2026-12-24"
aiTraining:
  plans:
    - name: "Public posts and comments"
      use: on
  note: "There is no switch: you send an objection form from Meta's Privacy Center, and outside Europe and the United Kingdom approval is not guaranteed. DMs with friends are said not to be used unless someone shows them to an AI."
  sourceUrls:
    - "https://joindeleteme.com/ai-privacy-settings/how-to-opt-out-of-meta-ai-training/"
upcoming:
  - date: "2026-12"
    kind: "terms"
    title: "Limits for teens registered as adults (Threads)"
    summary: "Meta plans to start a system on Threads worldwide within the year that puts accounts AI judges to be teenagers under Teen Account limits, such as being private and quiet at night. On Instagram it started in Japan in November."
    advice: "Correct the date of birth on your child's account if it is wrong. You can also link your accounts in Family Center."
    sourceUrls:
      - "https://about.fb.com/ja/news/2026/11/expanding-teen-account-protections-to-teens-around-the-world/"
---
Three years after its launch in July 2023, Threads passed 500 million monthly users, and in October 2026 Meta said it had overtaken X. In Japan, time spent on it grew 2.3 times in a year. What worries newcomers has not changed, though: will the people who know me on Instagram find me, and how far does what I write travel? This article checks what the numbers mean and how the app is built, then goes through deciding who sees you, fixing what flows in, the settings for children, and what is behind the talk of "making money on Threads", all from public information.

## Service overview

Threads is a social network built around text, made by Meta, the company behind [Instagram](/en/articles/instagram). You post up to 500 characters with photos or video, and carry the conversation on in the replies. It looks and works much like [X](/en/articles/x), and it is free.

:::fact
It launched on July 5, 2023, and 100 million people signed up in five days. Meta announced 400 million monthly users in August 2025 and 500 million on June 16, 2026.

On the earnings call of October 2026, Mark Zuckerberg said it had overtaken X in monthly actives. Time spent per user grew by more than 20% in a year (The Motley Fool).
:::

It also moved ahead in 2026 in the number of people who use it on a phone every day.

:::fact
By Similarweb's estimate, 147 million people a day used the Threads mobile app in July 2026, against 123.7 million for X (TechCrunch, August 11, 2026). People who use the web versions are not in these numbers.
:::

In Japan the order is different.

:::fact
Figures that the social media agency uniad collected from published material (December 2026) put monthly users in Japan at 100 million for LINE, 82 million for Instagram, 67.4 million for X, 49.5 million for TikTok and 20.6 million for Threads.

According to Meta, time spent on Threads in Japan grew 130% from the year before. Japan posts more text without photos or video than the world average, and replies make up a larger share of what people look at (Impress Watch, July 2, 2026).
:::

:::pull
In the world, more people now use it than X. In Japan, it has not reached a third of X.
:::

::scorecard

## UX analysis

- **Replies matter more than posts.** More than half of what people see worldwide is a reply. It is closer to a place where answers gather around a question, and with no followers at all you can still join in by replying.
- **People you do not know are mixed in.** The recommended feed shows posts from accounts you do not follow. To see only the people you chose, newest first, switch to "Following".
- **You learn why something is a topic before reading.** Since March 2026 the trending topics in Japan have carried a short AI summary of why people are talking. It is handy, but it is made from the posts that stand out, so check separately whether they are true.
- **It starts as a continuation of Instagram.** You sign up with an Instagram or Facebook account and can bring your name and photo. What makes it easy to start is also what makes people fear being found.
- **Some features come to English-speaking countries first.** Writing "Dear Algo" in a post to say what you want to see changes your recommendations for three days. As of July 2026 there was no decision about Japan.

## How much do people who know you on Instagram see?

Threads and Instagram are joined in some places and separate in others. Mix them up and you show yourself to people you did not mean to.

| Item | How joined | Your control |
| --- | --- | --- |
| Sign-in | Always joined | None |
| Badge on profiles | Shown on both | Can hide |
| Post suggestions | Also on Instagram, Facebook | Can stop |
| Public or private | Separate | Set each |
| Followers | Separate | Set each |

:::fact
When you start Threads, a small badge appears on your Instagram profile. Even if your Instagram is private, anyone who opens the profile sees the badge, and pressing it leads to your Threads page. You can hide it from "Edit profile" in either app.

To stop your posts being suggested on Instagram and Facebook, turn both off under the setting for suggesting posts on other apps, in Threads' privacy menu (CM-NET, December 2026).
:::

The easiest thing to miss is that **public and private are set separately**. If Threads is public, anyone can read what you write there, even with a locked Instagram. Check it on the Threads side on the day you start.

Hiding the badge and stopping suggestions does not help if you use the same name and photo: a search finds you. If you do not want to be recognised, it is safer to make another Instagram account and sign up from that one.

:::fact
You can sign up with a Facebook account if you have no Instagram. An article that checked the official help (Solezore, November 19, 2026) says you need one of the two. Tests of signing up with only a phone number or email have been reported for some time, but the material we checked has no announcement that this is widely available in Japan.
:::

## Choosing who sees each post

2026 was also the year when the space between "everyone" and "no one" filled up.

| Method | Who sees it | Stays |
| --- | --- | --- |
| Public post | Anyone | Until deleted |
| Ghost post | Anyone | 24 hours |
| Threads Friends | Up to 50 you pick | Until deleted |
| Private account | People you approve | Until deleted |
| DM | The recipient | Until deleted |

:::fact
"Threads Friends" shows a post only to up to 50 people you choose. Testing began in late October 2026 in Japan, Ireland and Italy, and it reached the United States in December. Some accounts in Japan still do not have it (Neworder, Digital Trends).
:::

It resembles Instagram's Close Friends, with one difference: **the people on the list can see each other**.

:::fact
Adding or removing someone sends no notification. The posts carry a mark, however, so whoever sees one knows they are on your list. Likes and replies from people on the list are visible, with names, to the others on it. Someone added later can scroll back through your earlier posts (Digital Trends).
:::

Put colleagues and old friends on the same list and they will meet in the replies. It is safer to use it for one group only.

DMs are not the place for secrets.

:::fact
DMs came to Japan in July 2025 and are only for people aged 18 or over. By default you can exchange them with your followers on Threads or with people who follow each other with you on Instagram (ITmedia NEWS). They have no end-to-end encryption, the kind that lets only the sender and the recipient read them (Wikipedia).
:::

## Fixing what flows in

When the recommended feed starts to go bad, there are four tools.

1. **Press "Not interested".** Similar posts decrease. If once is not enough, press it each time you notice.
2. **Remove by word.** Register words you do not want to see, and posts and replies that contain them disappear. Useful for spoilers and for painful topics.
3. **Check replies before they show.** A setting shows only the replies you approve under your own posts.
4. **Switch to "Following".** Only the people you chose, newest first.

:::fact
Meta describes how recommendations are made in three steps: gather candidates, have AI score how much you would want to see each one from past behaviour, and sort by score instead of time. It has not published how heavily each thing counts (Threads Dashboard, December 13, 2026).
:::

:::guess
Claims such as "the first 30 minutes decide it" or "replies over so many characters do better" are not things Meta has confirmed. What Adam Mosseri, who runs the app, keeps repeating is that replying is worth about as much as posting. Even for people who want to grow, keeping conversations going appears to be a shorter way than looking for tricks.
:::

## When children use it

In Japan too, people aged 13 to 17 are automatically put under the limits of a "Teen Account".

:::fact
The account starts private, with the settings that hide unsuitable content and words turned on. From September 16, 2026, tools for parents have been arriving in Japan as well: seeing the time used each day, setting a limit, blocking days and hours, and deciding who can tag the child.

Notifications stop from 10 p.m. to 7 a.m. People aged 13 to 15 need a parent's approval to loosen these settings (Meta).
:::

The limits do not apply to someone registered with an adult's date of birth.

:::fact
On Instagram, a system that applies the same limits to accounts that AI judges to belong to a teenager started in Japan in November 2026. Meta has said it plans to bring it to Threads worldwide within the year (Meta, November 9, 2026).
:::

## Can you really make money on Threads?

In Japan, Meta offers no scheme that pays for the number of views.

:::fact
In 2024 there was a bonus for some invited people, mainly in the United States, and foreign media reported that payments stopped in the spring of 2025. Conditions you may hear, such as "from 10,000 followers" or "you need paid verification", cannot be found in Meta's announcements or help pages (For Now, checked December 14, 2026).
:::

Those who do earn are leading people to their own shop or products, or to promotions a company asked them for. Posting alone does not bring money. There are offers that take advantage of this.

:::fact
In May 2026 the National Consumer Affairs Center of Japan warned about side jobs that start from social media and video ads, such as "just press like" or "just take screenshots". They pay a little at first to win trust, then demand transfers for reasons such as "you failed, so you share the liability" (INTERNET Watch).
:::

Turn down any side job that asks you to pay first. If you have already paid, call the consumer hotline 188 or the police advice line #9110 in Japan.

## Connected to other networks

Threads has one property X does not: it can exchange posts with networks outside the company.

:::fact
Turn on "Fediverse sharing" in the settings and your public posts can be read from Mastodon and other networks that use the same protocol, ActivityPub. It began in March 2024 in the United States, Canada and Japan. It is off at first, and DMs are not included. When you turn it off again, a request to delete is sent to the other side, but whether they disappear depends on each server (Replia, April 2026).
:::

:::guess
Most people lose nothing by leaving it off. It means something to those who want to be read widely, as with a blog, or who have readers on Mastodon. Posts you have sent out become harder to take back. [Bluesky](/en/articles/bluesky) uses a different protocol, so turning this on does not appear to reach Bluesky directly.
:::

## Tech stack

::techstack

Built in five months, it took in 100 million people in five days. The speed came from what they did not build.

:::fact
On the server side it used Instagram's Python (Django) system as it was, including how people and posts are handled and how abuse is prevented. The team grew to about 60 engineers. Keyword search and DMs were put off to make the launch (Meta engineering blog, September 2023).
:::

The screens people touch, on the other hand, were all written anew.

:::fact
More than 90% of the Android app was made with Jetpack Compose, a newer way to build screens. The team judged that writing new code would be faster than reworking Instagram's large codebase. Only video playback and the media picker stayed with the older method (Android Developers Blog, October 2023).
:::

:::fact
The infrastructure teams had two days' notice of the launch. They moved ZippyDB, the database that keeps counts, to a new layout beforehand, and handled the rush without stopping the app. Bringing over the people you follow from Instagram was given to a system that puts off work that is not urgent, and done little by little in calmer hours (Meta engineering blog, December 2023).
:::

:::fact
Standing on the same base, they also stop together. On December 14, 2026, Threads became unavailable in many parts of the world along with Instagram, Facebook and WhatsApp. Meta called it a problem in its internal systems and said it was not a cyberattack (Glitchwire, Al Jazeera).
:::

:::guess
Threads appears to have survived 100 million people in five days not through special new technology but because it added one thin app on top of a system that hundreds of millions use every day. Its strength and its weakness come from the same place.
:::

## Business model

Users pay nothing. The income is advertising.

:::fact
Ads were first tested with some users in the United States and Japan in January 2025, and opened to advertisers worldwide in April. In January 2026 Meta announced that ads would roll out to users in every country, chosen for each viewer as finely as on Facebook and Instagram (INTERNET Watch, January 23, 2026). Since September 2026, companies without an Instagram account can advertise too (Breaking Social Media).
:::

Revenue from Threads alone is not published.

:::guess
On the October 2026 earnings call, Threads came up only for the number of people and the time they spend, not for advertising. The company is presumed to be growing time spent for now instead of packing in ads. Threads runs on the same ad system as Instagram, so adding more would not be hard once decided. It is better not to assume that it will stay as easy to look at as it is today.
:::

## Is it used to train AI?

:::fact
Meta trains AI on posts, photos and comments that adults have made public. DeleteMe says Threads is covered along with Facebook and Instagram. DMs with friends are not used unless someone in the chat shows them to an AI feature.
:::

To refuse, there is no switch: you send an objection form from Meta's Privacy Center. Outside Europe and the United Kingdom, approval is not guaranteed. Keeping the account private is the surest way. Other services are in [our list of what trains AI](/en/ai-training).

## When you want to leave

You can leave Threads alone and keep Instagram.

:::fact
When it launched in 2023, deleting Threads meant deleting Instagram too. Since December of that year they can be deleted separately. Now you can choose to deactivate, which only hides the profile, or to delete. After deactivating, signing in again brings it back. A deletion is cancelled if you sign in within about 30 days of the request (LUFT, November 3, 2026).
:::

If you only want some distance, deactivating is enough. Save any posts you want to keep before you delete.

## Conclusion

If you start, spend the first five minutes on three things: whether Threads is public, the badge on Instagram, and suggestions on other apps. That avoids most cases of "people I know found me before I noticed".

For the speed of news, and for the number of people in the fields you like, X still has the edge in Japan. Threads suits people who are tired of sharp arguments and want to talk about ordinary days in text. The differences by situation are in [our comparison with X](/en/compare/threads-vs-x). If you only want to talk with people close to you, neither fits: a [LINE](/en/articles/line) group, or the encrypted [Signal](/en/articles/signal), is the better choice.
