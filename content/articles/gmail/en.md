---
service: "Gmail"
title: "What ends in January and what does not: an anatomy of Gmail"
description: "In January 2027 Gmail, used by 3 billion people, stops fetching mail from other companies (POP) and ends Gmailify. The end of sending from another address was withdrawn in December. We look at who is affected and what to do instead, changing your address, AI settings that are off by default in Japan, what happens when storage is full, keeping others out, and how it is built and paid for."
lead: "If you collect mail from other companies in Gmail, new messages stop arriving in January 2027. One settings screen tells you whether you are affected. We go through the replacements, and then the settings for your address, AI, storage and safety."
category: productivity
tags: [email, google, ai, privacy, security, advertising]
publishedAt: "2026-12-28"
updatedAt: "2026-12-28"
lastVerified: "2026-12-28"
expires:
  - date: "2027-01-31"
    claim: "The end of POP fetching and Gmailify in January 2027 is described as something to come. Confirm that it happened and the exact date, and update"
  - date: "2027-03-31"
    claim: "AI Inbox is described as available only in English in the United States, and free drafting for individuals as US-only. Check whether they have started in Japan"
serviceUrl: "https://workspace.google.com/intl/ja/gmail/"
vendor: "Google LLC"
origin: "US"
heroTheme: "gmail"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.5 }
techStack:
  - layer: "Storage"
    name: "Colossus"
    confidence: confirmed
    evidence: "The Google Cloud blog says the same storage system underpins YouTube, Drive and Gmail"
    evidenceUrl: "https://cloud.google.com/blog/products/storage-data-transfer/a-peek-behind-colossus-googles-file-system?hl=en"
  - layer: "Surviving failures"
    name: "Synchronous replication (two data centers)"
    confidence: confirmed
    evidence: "The official blog said in 2010 that every action in Gmail is replicated in two data centers at once"
    evidenceUrl: "https://gsuite-developers.googleblog.com/2010/03/how-google-does-disaster-recovery.html"
  - layer: "Spam detection"
    name: "RETVec (TensorFlow)"
    confidence: confirmed
    evidence: "The official security blog says it was used in Gmail's spam classifier and raised detection by 38%"
    evidenceUrl: "https://security.googleblog.com/2023/11/improving-text-classification.html"
  - layer: "Summaries and drafts"
    name: "Gemini"
    confidence: confirmed
    evidence: "The official blog says Gemini powers summaries, drafting, suggested replies and AI Inbox"
    evidenceUrl: "https://blog.google/products-and-platforms/products/gmail/gmail-is-entering-the-gemini-era/"
  - layer: "Connections to other software"
    name: "IMAP / POP / Gmail API"
    confidence: confirmed
    evidence: "The help page says that access from other mail apps and the Gmail API are unchanged"
    evidenceUrl: "https://support.google.com/mail/answer/17101213?hl=en"
  - layer: "Android app"
    name: "Kotlin / Java / Jetpack Compose"
    confidence: likely
    evidence: "Found by a third party that analysed the app; not an official statement by Google"
    evidenceUrl: "https://techdevnotes.com/apps/android/gmail/com.google.android.gm/tech-stack"
sources:
  - label: "Gmail Help: \"Send as\" stays; Gmailify and POP imports end in January 2027 (updated 2026-12-16)"
    url: "https://support.google.com/mail/answer/17101213?hl=en"
    accessedAt: "2026-12-28"
  - label: "Gmail Help: the end of Gmailify and POP, and what to do instead (in Japanese)"
    url: "https://support.google.com/mail/answer/16604719?hl=ja"
    accessedAt: "2026-12-28"
  - label: "GameBusiness.jp: sending from another address stays (2026-12-19, in Japanese)"
    url: "https://www.gamebusiness.jp/article/2026/12/19/29233.html"
    accessedAt: "2026-12-28"
  - label: "Wikipedia: Gmail (users, storage and advertising over the years)"
    url: "https://en.wikipedia.org/wiki/Gmail"
    accessedAt: "2026-12-28"
  - label: "Google's official blog: Gmail is entering the Gemini era (2026-01-08)"
    url: "https://blog.google/products-and-platforms/products/gmail/gmail-is-entering-the-gemini-era/"
    accessedAt: "2026-12-28"
  - label: "Lifehacker Japan: how to use Manage subscriptions (2025-12-04, in Japanese)"
    url: "https://www.lifehacker.jp/article/2512use-gmail-manage-subscription-feature/"
    accessedAt: "2026-12-28"
  - label: "ITmedia Mobile: addresses can now be changed in Japan (2026-06-22, in Japanese)"
    url: "https://www.itmedia.co.jp/mobile/articles/2606/22/news077.html"
    accessedAt: "2026-12-28"
  - label: "Google Account Help: changing your email address (in Japanese)"
    url: "https://support.google.com/accounts/answer/19870?hl=ja"
    accessedAt: "2026-12-28"
  - label: "Gmail Help: the three smart feature settings and their defaults by region"
    url: "https://support.google.com/mail/answer/15604322"
    accessedAt: "2026-12-28"
  - label: "Gmail Help: AI Overview summaries of conversations (in Japanese)"
    url: "https://support.google.com/mail/answer/16561387?hl=ja"
    accessedAt: "2026-12-28"
  - label: "Gmail Help: languages supported by each Gemini feature (in Japanese)"
    url: "https://support.google.com/mail/answer/14925782?hl=ja"
    accessedAt: "2026-12-28"
  - label: "Google Workspace Updates: summaries and drafting for more people (2026-11-10)"
    url: "https://workspaceupdates.googleblog.com/2026/11/expanding-gemini-in-gmail-to-more-Google-Workspace-users.html"
    accessedAt: "2026-12-28"
  - label: "Issoh: Gemini features in Gmail that work in Japan (updated 2026-11-10, in Japanese)"
    url: "https://www.issoh.co.jp/tech/details/10542/"
    accessedAt: "2026-12-28"
  - label: "ITmedia AI+: posts about training and Google's explanation (2025-12-04, in Japanese)"
    url: "https://www.itmedia.co.jp/aiplus/articles/2512/04/news037.html"
    accessedAt: "2026-12-28"
  - label: "Gmail Help: how Gemini in Gmail and other apps protects your data"
    url: "https://support.google.com/mail/answer/14615114?hl=en-GB"
    accessedAt: "2026-12-28"
  - label: "PPC Land: the lawsuit over smart features (October 2026)"
    url: "https://ppc.land/google-faces-refiled-gemini-gmail-suit-after-judge-found-no-concrete-harm/"
    accessedAt: "2026-12-28"
  - label: "Gmail Help: when your storage is full (in Japanese)"
    url: "https://support.google.com/mail/answer/6374270?hl=ja"
    accessedAt: "2026-12-28"
  - label: "INTERNET Watch: a test of 5 GB for new accounts (2026-05-18, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/yajiuma/2109372.html"
    accessedAt: "2026-12-28"
  - label: "Google Account Help: accounts not used for two years (in Japanese)"
    url: "https://support.google.com/accounts/answer/12418290?hl=ja"
    accessedAt: "2026-12-28"
  - label: "innovatopia: the \"2.5 billion users leaked\" story is false (2025, in Japanese)"
    url: "https://innovatopia.jp/cyber-security/cyber-security-news/65226/"
    accessedAt: "2026-12-28"
  - label: "innovatopia: what the 183 million passwords were (October 2025, in Japanese)"
    url: "https://innovatopia.jp/cyber-security/cyber-security-news/70559/"
    accessedAt: "2026-12-28"
  - label: "Google Account Help: setting up recovery options (in Japanese)"
    url: "https://support.google.com/accounts/answer/183723?hl=ja"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: attacks on passkeys in Google Password Manager (2026-08-05, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2608/05/2000000395/"
    accessedAt: "2026-12-28"
  - label: "Gmail Help: Email sender guidelines FAQ"
    url: "https://support.google.com/mail/answer/14229414?hl=en"
    accessedAt: "2026-12-28"
  - label: "Google Cloud blog: a peek behind Colossus"
    url: "https://cloud.google.com/blog/products/storage-data-transfer/a-peek-behind-colossus-googles-file-system?hl=en"
    accessedAt: "2026-12-28"
  - label: "Google's official blog: how Google does disaster recovery (2010-03-05)"
    url: "https://gsuite-developers.googleblog.com/2010/03/how-google-does-disaster-recovery.html"
    accessedAt: "2026-12-28"
  - label: "IEEE Spectrum: lost mail restored from tape (March 2011)"
    url: "https://spectrum.ieee.org/google-gmail-lost-emails-restored-to-life"
    accessedAt: "2026-12-28"
  - label: "Google Security Blog: RETVec (2023-11-29)"
    url: "https://security.googleblog.com/2023/11/improving-text-classification.html"
    accessedAt: "2026-12-28"
  - label: "Google Workspace Updates: encrypted mail to anyone (2025-10-02)"
    url: "https://workspaceupdates.googleblog.com/2025/10/send-gmail-end-to-end-encrypted-emails-in-gmail.html"
    accessedAt: "2026-12-28"
  - label: "Google Workspace Updates: encryption on mobile devices (2026-04-09)"
    url: "https://workspaceupdates.googleblog.com/2026/04/gmail-end-to-end-encryption-now-available-on-mobile-devices.html"
    accessedAt: "2026-12-28"
  - label: "TechDevNotes: analysis of the Android app (2026-12-20)"
    url: "https://techdevnotes.com/apps/android/gmail/com.google.android.gm/tech-stack"
    accessedAt: "2026-12-28"
  - label: "Gmail Help: how Gmail ads work"
    url: "https://support.google.com/mail/answer/6603?hl=en"
    accessedAt: "2026-12-28"
  - label: "AI Jitan Lab: Google One prices in Japan (checked 2026-10-08, in Japanese)"
    url: "https://www.ai-jitan-hub.com/news/google-one-toha-pricing-2026"
    accessedAt: "2026-12-28"
  - label: "9to5Google: Alphabet's results for July to September 2026 (2026-10-28)"
    url: "https://9to5google.com/2026/10/28/alphabet-q3-2026-earnings/"
    accessedAt: "2026-12-28"
aiTraining:
  plans:
    - name: "Personal accounts (Gemini in Gmail)"
      use: off
  note: "Google says Gmail content is not used to train generative AI models. While smart features are on, data may be used to improve those features. Content that a person with a personal account shares from Gmail with the Gemini app or Search may be used for training."
  sourceUrls:
    - "https://support.google.com/mail/answer/15604322"
    - "https://support.google.com/mail/answer/14615114?hl=en-GB"
upcoming:
  - date: "2027-01"
    kind: "ending"
    title: "Fetching other mail and Gmailify end (Gmail)"
    summary: "Gmail on a computer stops fetching mail from other companies by POP, and Gmailify ends. Mail that was already imported stays. Sending from another address continues."
    advice: "If an address is listed under \"Check mail from other accounts\" in \"Accounts and Import\", set up forwarding at the other mail company or add the account to the Gmail app on your phone."
    sourceUrls:
      - "https://support.google.com/mail/answer/17101213?hl=en"
      - "https://support.google.com/mail/answer/16604719?hl=ja"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Google One 100 GB", monthly: 290, yearly: 2900 }
    - { name: "Google One 200 GB", monthly: 440 }
  note: "Up to 15 GB is free. The space is shared by Gmail, Google Drive and Google Photos. Google AI Plus, with 400 GB and AI, costs ¥725 a month."
  sourceUrls:
    - "https://www.ai-jitan-hub.com/news/google-one-toha-pricing-2026"
---
Gmail began in 2004 with "1 GB for free", and today 3 billion people use it. In January 2027 two of its features end. If you collect mail from other companies in Gmail, doing nothing means new messages stop arriving. We start with who is affected and what to do instead, then go through changing your address, the AI settings, storage, protection, and how it is built and paid for.

## Service overview

Gmail is Google's email service. It works in a browser and in phone apps, and it is free for individuals. A company that wants its own addresses uses the paid [Google Workspace](/en/articles/google-workspace).

:::fact
Google's official blog said in January 2026 that 3 billion people rely on Gmail. It had 425 million users in 2012 and 1 billion in 2016 (Wikipedia).
:::

What drew people at first was space.

:::fact
At its launch on April 1, 2004, the free storage was 1 GB. It became 10 GB in 2012, and in 2013 15 GB shared with Google Drive and photos. That number is the same in 2026 (Wikipedia).
:::

:::pull
In 20 years it reached 3 billion people. What is changing now is not the space but the features that read what is in your inbox.
:::

::scorecard

## UX analysis

- **Search instead of filing.** Gmail is built for finding mail by searching rather than sorting it into folders. You can narrow by sender or date and keep old mail without deleting it.
- **Offers are separated from what matters.** Tabs such as Primary, Promotions and Social move notices aside automatically. The price of that convenience is that a message you were waiting for can sit unnoticed in another tab.
- **Newsletters can be stopped in one place.** "Manage subscriptions" in the left menu lists senders by how often they write, and you can unsubscribe there.
- **The same feature differs by country.** AI features start in English in the United States. In Japan some work and some do not.
- **Settings live in two places.** Gmail's settings and your Google Account's settings are separate screens. Changing your address or recovery phone number is done in the account.

## What ends in January 2027

What ends is **pulling mail from other companies into Gmail on a computer**. It affects people who collect mail from an internet provider or their own domain in Gmail.

| Feature | From January 2027 |
| --- | --- |
| Fetching other mail (POP) | Ends |
| Gmailify | Ends |
| Sending from another address | Stays |
| Adding other mail to the app | Stays |
| Reading Gmail in other mail apps | Stays |

:::fact
Google announced the change in September 2025 and stopped accepting new setups in January 2026. Existing setups stop in January 2027. Mail that was already imported is not deleted (Gmail Help).

Gmailify is the feature that applies Gmail's spam protection and categories to accounts such as Yahoo or Outlook.
:::

One thing was announced as ending and then **taken back**.

:::fact
Sending from another address in Gmail ("Send as") was also going to end. On December 16, 2026 Google said that after feedback it would keep the feature. Nobody needs to change their settings, including people who use their own domain with an external SMTP server (Gmail Help).
:::

Articles from the summer and autumn saying that "you will no longer be able to send from your own domain in Gmail" are out of date on this point.

You can check whether you are affected in Gmail on a computer. Open "Accounts and Import" in the settings, and if addresses are listed under "Check mail from other accounts", you are. There are three replacements.

1. **Forward it.** Turn on automatic forwarding to Gmail in the settings of the other mail company. This is closest to what you have now. Some attach conditions to it, such as [Yahoo! Mail in Japan](/en/articles/yahoo-mail).
2. **Add it to the Gmail app on your phone.** The original account is added as it is. The inboxes are separate, but you read them in one app.
3. **Read it on the original site or in a mail program.** Stop collecting it in Gmail.

:::guess
Forwarding is easy, but forwarded mail tends to fail the checks on who sent it and may land in spam. For about two weeks after switching, it is reassuring to look in the spam folder too. For important contacts, giving them your Gmail address directly appears to be more reliable.
:::

Watch out for messages that take advantage of the change. If one urges you to "log in here to continue", do not press the link; open Gmail yourself and check.

## You can now change your address

Some people still use at work an address they made as a student. A change in 2026 is for them.

:::fact
Changing the part before "@gmail.com" became possible in Japan in mid-June 2026 (ITmedia Mobile). You can change it once every 12 months and three times in total. The old address stays as an alternative, and mail to either one reaches you (Google Account Help).
:::

Neither mail nor photos disappear. But this is not a way to erase an address.

- The old address stays yours. Nobody else can take it either.
- On other sites where you use "Sign in with Google", logging in may stop working properly.
- Chromebook and Remote Desktop may need to be set up again.

:::guess
Before changing, it helps to list the services you enter with "Sign in with Google" and to make sure that important ones, such as banks and public services, can be opened in another way. Because the next change is a year away, pick a name that will last.
:::

## How much should the AI read?

In 2026 Gmail's AI, [Gemini](/en/articles/gemini), began to summarise mail, write drafts and answer questions. In Japan the starting point is different from the United States.

:::fact
Gmail has three settings called "smart features", and in Japan, the European Economic Area, the United Kingdom and Switzerland they are **off by default** (Gmail Help). To see summaries of long conversations, you turn on both "Smart features in Gmail, Chat, and Meet" and "Google Workspace smart features".
:::

Even so, they are on for some people. Scroll down the "General" tab of the settings to see which applies to you.

Whether something works in Japan depends on the feature and the plan.

| Feature | Individuals in Japan |
| --- | --- |
| Conversation summaries | Free |
| Writing drafts | Paid plans |
| Proofreading | Not in Japanese |
| AI Inbox | Not yet (US only) |

:::fact
In November 2026 summaries were extended to everyone aged 18 or over, with work or personal accounts. For personal accounts, writing drafts for free is limited to the United States (Gmail Help; explanation by Issoh, November 2026). AI Inbox, which puts to-dos and mail from important people at the top, was available only in English in the United States as of November 2026.
:::

Decide by looking at what you trade.

| | On | Off |
| --- | --- | --- |
| Automatic tabs | Yes | No |
| Suggestions, summaries | Yes | No |
| Events added to Calendar | Yes | No |
| Data used for improvement | Possible | Stops |

:::fact
While smart features are on, Google says, "your data may be used to improve these features". Turning them off stops this from then on, although what was learned before may remain (Gmail Help).
:::

### Is it used for training?

In November 2025 posts saying that "Gmail content is used to train AI" spread widely.

:::fact
Google called the reports misleading. It said that it had not changed anyone's settings and does not use Gmail content to train the Gemini model (ITmedia AI+, December 4, 2025). Its help page also says that Gemini in Gmail does not use your content to train generative AI models.
:::

The exception is when you take the content out of Gmail yourself.

:::fact
If a person with a personal account shares content from Gmail and similar services with the Gemini app or Search, it may be used to train and improve models (Gmail Help).
:::

A lawsuit continues in the United States.

:::fact
Users sued Google, saying smart features were turned on without consent. In July 2026 a federal court in California dismissed the case because no concrete harm had been shown, but allowed it to be rewritten. A new complaint came in August, and Google asked for dismissal again in September. Whether any law was broken has not been decided (PPC Land).
:::

## When it is full, mail stops arriving

The free 15 GB is not for mail alone. Documents in Google Drive and pictures in Google Photos share it.

:::fact
When it is full, you can neither send nor receive mail, and messages to you are returned to the sender. If you stay over the limit for two years, mail, documents and photos may be deleted (Gmail Help).
:::

It is hard to notice yourself: you find out when someone tells you their message came back. Photos are often the cause, so start with photos and videos.

:::fact
In May 2026 a test was seen in some regions that gives newly created accounts 5 GB unless a phone number is added. Google said it was for security and data recovery. It does not apply to people who already have an account (INTERNET Watch, May 18, 2026).
:::

Accounts you no longer use also have a time limit.

:::fact
A personal Google Account that is not used for two years counts as inactive and may be deleted with everything in it. Doing something while signed in, such as sending mail, watching a video or searching, counts as use. Some accounts are exempt, such as those that manage a child's account (Google Account Help).
:::

Sign in once a year to an old account that only holds photos, or one that a family member made and left.

## Keeping others out

If someone gets into your Gmail, it does not stop at mail, because the "forgot your password" messages of your other services all arrive here.

:::fact
In 2025 it was widely said that "2.5 billion Gmail users' data leaked" and that "183 million passwords were exposed". Google denied both. In the second case Gmail had not been broken into; it was a collection of passwords for many services stolen from computers and browsers infected with malware (innovatopia).
:::

Even if the leak was not at Google, reusing a password lets people in. There are four things to do.

1. **Add a passkey or two-step verification.** Do not leave an account that opens with a password alone.
2. **Keep your recovery phone number and email current.** If they are old after a new phone or a cancelled contract, you are the one locked out.
3. **Look for forwarding you do not recognise.** Delete any unknown address under "Forwarding and POP/IMAP" in the settings. An intruder may leave one to keep reading.
4. **Protect the computer.** If a signed-in session is stolen, even a passkey may not help.

:::fact
You can name a family member or friend as a recovery contact for the day you cannot get in. After they accept, it takes seven days before it can be used (Google Account Help).

In August 2026 security researchers reported ways to abuse passkeys saved in Chrome on Windows computers infected with malware (ITmedia NEWS).
:::

It is too late to set this up once you are in trouble, so ask someone to be your recovery contact beforehand.

## When your mail does not reach Gmail users

When a shop's or a club's mail "fails only for people on Gmail", the sender's settings are often the reason.

:::fact
Google asks anyone who sends around 5,000 messages or more a day to personal Gmail accounts to set up SPF, DKIM and DMARC, and one-click unsubscribing. The share reported as spam must stay below 0.3%. Since November 2025 it has tightened enforcement, and mail that does not comply is rejected temporarily or permanently (Email sender guidelines FAQ).
:::

Even a shop that sends little should have the three settings if it uses its own domain. They are made in the control panel of the domain or hosting company. Japanese companies such as [Muumuu Domain](/en/articles/muumuu-domain) and [Xserver](/en/articles/xserver) have guides for them.

## Tech stack

::techstack

:::fact
Google says that Colossus, the storage system used by its cloud customers, also supports YouTube, Drive and Gmail (Google Cloud blog). Every action is copied to two data centers at the same time, and the design lets one carry on if the other stops (official blog, 2010).
:::

Even with several copies, things can disappear.

:::fact
In February 2011 a bug in a storage software update left some inboxes empty. The share first given as 0.08% was corrected to 0.02%, about 40,000 people. The copies were deleted along with the originals, but the mail was restored from magnetic tapes kept offline (IEEE Spectrum).
:::

The part that recognises spam was rebuilt from the way it reads text.

:::fact
"RETVec", introduced in 2023, copes with text that swaps characters or uses lookalikes. Spam detection rose by 38%, false positives fell by 19.4%, and the use of TPU chips dropped by 83% (Google's official blog).
:::

For companies there is a way to send mail that even Google cannot read.

:::fact
End-to-end encryption was extended to recipients outside Gmail in October 2025 and to the phone apps in April 2026. It is only for companies with Enterprise Plus and an additional contract (Google Workspace Updates).
:::

:::guess
This encryption is not offered for personal Gmail. People who care that Google cannot read their mail may look at services built on encryption from the start, such as [Proton](/en/articles/proton). Search and AI are likely to be less convenient there.
:::

## Business model

What supports free Gmail is advertising, extra charges for storage and AI, and contracts with companies.

:::fact
Ads appear when you open Gmail. Google says it does not scan or read your messages to show them. It used to match ads to the content and announced in 2017 that it would stop. Ads are chosen from what you do while signed in to Google, and you can turn this off (Gmail Help, Wikipedia).
:::

:::fact
People who run out of space can pay for Google One. In Japan 100 GB costs ¥290 a month and 200 GB ¥440, and plans with AI start at ¥725 (checked October 8, 2026, AI Jitan Lab).

Alphabet's revenue in July to September 2026 was $127.6 billion. Of that, $14.29 billion came from the group with paid subscriptions and devices, and $30.71 billion from Google Cloud, which serves companies (9to5Google). No figure is given for Gmail alone.
:::

:::guess
Gmail appears to work less as a source of income in itself than as the reason to stay signed in to Google. Sharing 15 GB with photos means that the more you use it, the fuller it gets, which leads to the ¥290 plan. Since 2026 an AI that reads and tidies up for you has been placed beyond that.
:::

## Conclusion

There is only one thing to check right away. If anything is listed under "Check mail from other accounts" in Gmail's settings on a computer, switch to forwarding or the app before the end of January. If nothing is there, this ending does not affect you.

After that, use a quiet moment to look at three things: your recovery phone number, your remaining space, and forwarding you do not recognise. All three tend to be too late once something has gone wrong.

In Japan the AI is off by default, so there is no hurry to decide. When long conversations become tiring to read, turn it on and try the summaries, and turn it off again if they do not suit you.
