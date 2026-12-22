---
title: "LINE vs Signal — Both Seal the Contents. They Differ in How Many Chats Are Not Sealed, and in What Records Remain"
description: "LINE has 100 million monthly users in Japan; Signal is run by a nonprofit. One-on-one chats on both are encrypted between devices, and neither operator can read them. So what is different? From official documents as of December 22, 2026, we line up the chats that encryption does not cover, the records left with the operator, disclosure to investigators, how backups are protected, editing and unsending, how AI comes in, and where the money comes from."
lead: "\"LINE is dangerous because it is not encrypted\" is no longer a correct explanation. One-on-one chats on both LINE and Signal are encrypted between devices, and the operators cannot read the contents. Even so, the two are not the same. On LINE, chats that are not encrypted this way sit mixed into the same screen. And the records of who used it, and when, are left behind differently. We put the official documents side by side and look at those two gaps."
slugA: "line"
slugB: "signal"
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
sources:
  - label: "LY Corporation: LINE Encryption Report (2025, Japanese)"
    url: "https://www.lycorp.co.jp/ja/privacy-security/security/transparency/encryption-report/2025/"
    accessedAt: "2026-12-22"
  - label: "LY Corporation: Transparency report on user information disclosure requests (second half of 2025, Japanese)"
    url: "https://www.lycorp.co.jp/ja/privacy-security/privacy/transparency/reports/2025h2/"
    accessedAt: "2026-12-22"
  - label: "LY Corporation: Responding to investigative agencies (conditions and examples of information, Japanese)"
    url: "https://www.lycorp.co.jp/ja/privacy-security/privacy/transparency/guideline01/"
    accessedAt: "2026-12-22"
  - label: "LY Corporation: LINE passes 100 million monthly users in Japan (2026-01-29, Japanese)"
    url: "https://www.lycorp.co.jp/ja/news/release/020058/"
    accessedAt: "2026-12-22"
  - label: "Signal official: Government Requests"
    url: "https://signal.org/bigbrother/"
    accessedAt: "2026-12-22"
  - label: "Electronic Frontier Foundation (EFF): How to: Use Signal (reviewed 2026-06-15)"
    url: "https://ssd.eff.org/module/how-to-use-signal"
    accessedAt: "2026-12-22"
  - label: "Signal Support: Edit Message"
    url: "https://support.signal.org/hc/articles/6255134251546-Edit-Message"
    accessedAt: "2026-12-22"
  - label: "Signal Support: Delete for everyone"
    url: "https://support.signal.org/hc/articles/360050426432-Delete-for-everyone"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Signal introduces free and paid backup plans (2025-09-08)"
    url: "https://techcrunch.com/2025/09/08/signal-introduces-free-and-paid-backup-plans-for-your-chats"
    accessedAt: "2026-12-22"
  - label: "LY Corporation: Change to the unsend window and unsending without a notice (2025-11-07, Japanese)"
    url: "https://www.lycorp.co.jp/ja/news/release/019830/"
    accessedAt: "2026-12-22"
  - label: "gori.me: Message editing becomes an LYP Premium perk on October 20 (2026-10-07, Japanese)"
    url: "https://gori.me/line/line-news/171019"
    accessedAt: "2026-12-22"
---

[LINE](/en/articles/line) and [Signal](/en/articles/signal) are apps for exchanging text and calls. In Japan almost everyone uses the first, and many have only heard the name of the second. The reason for comparing them usually comes down to one question: is it fine to stay on LINE?

This article was written from both services' official documents, read on December 22, 2026. It does not rank which one is safer. It lines up what is protected and what is not, under the same headings.

## How far does "the operator cannot read it" reach?

| | LINE | Signal |
| --- | --- | --- |
| One-on-one text, photos, videos | Encrypted between devices | Encrypted between devices |
| Group text, photos, videos | Encrypted for up to 50 people | Encrypted |
| One-on-one calls | Encrypted | Encrypted |
| Group calls | Not covered (encrypted only in transit) | Encrypted |
| Official accounts of shops and local governments | Not covered | No such feature |
| OpenChat, albums, notes | Not covered | No such feature |
| Chats that an AI or a bot has joined | Some are not covered | No such feature |

:::fact
LINE's encryption is called "Letter Sealing." According to the official encryption report, it has been on from the start in every region since 2021 and cannot be switched off by hand. URL previews are made on the server (you can turn them off), and messages set as "announcements" are sent to the server. On Signal, messages, calls, group video calls and attachments are encrypted between devices (EFF's guide, reviewed June 15, 2026).
:::

:::pull
Signal has only sealed chats. LINE puts sealed chats and open chats in the same list.
:::

:::guess
This mixing appears to matter more to users than which encryption is stronger. In LINE's list, a chat with your family and a chat with a hospital's official account have the same shape. The operator cannot read the first and can read the second. Without knowing the difference, people write things on the unprotected side believing they are protected.
:::

## What is left with the operator?

Even when the contents cannot be read, the record of who used it and when is another matter. What each can hand over when investigators ask shows what it keeps.

| | LINE | Signal |
| --- | --- | --- |
| Information it can hand over | Account registration details, login history, history of service use and so on (as far as judged necessary) | Only when the account was created and the last date it connected |
| Conditions | As a rule, a warrant from a judge. Exceptions are for danger to life or where needed for a specific crime | Even under a court order, it holds only the two items above |
| How it is published | Counts and disclosure rate every half year | Each request and reply as documents, one by one |
| Latest numbers | July to December 2025, in Japan: 3,645 written inquiries, 3,862 warrants and 100 emergency requests. Disclosure rate 77.0% | Two listed for 2026, in March and November |

:::fact
LY Corporation says it does not disclose information protected as the secrecy of communications without a warrant. Even for details such as registration data, it does not hand them over simply because an inquiry arrived, but looks at necessity and proportionality case by case.
:::

The gap in the counts cannot be read as a gap in danger. LINE has more than 100 million users in Japan alone, and Signal does not publish users by country. What can be compared is not the number of requests but the kind of information that comes out when asked.

:::guess
LINE appears to hold records not out of ill will but because it cannot work without them. Payments, shopping, ads and shops' official accounts do not run unless someone knows who used what. Signal gets by without them because it decided not to do any of that. The difference comes less from better or worse technology than from what each organization sells.
:::

## How are conversations protected when you change phones?

| | LINE | Signal |
| --- | --- | --- |
| What you can keep for free | A chat backup in Apple's or Google's cloud | On the operator's servers, 100 MB of text and the last 45 days of photos and videos |
| What you can keep by paying | LYP Premium: whole chats on LINE's servers | $1.99 a month: up to 100 GB of photos and videos |
| Encryption between devices | Cloud backups are not covered | Encrypted on the device before being handed over |
| The key that opens it | A six-digit PIN restores the encryption keys. The members' backup uses the login password | A 64-character key made on the device |

:::fact
LINE's report states that backups to Apple's and Google's clouds are outside the encryption between devices. Signal's backup began in September 2025. The key is made on the device, and Signal does not have it (TechCrunch).
:::

Here convenience and safety point in plainly opposite directions. LINE can be restored with a short number or a password you can remember. If you lose Signal's 64-character key, not even the operator can get the messages back, but as long as you do not hand over the key, no one can read them. In 2026, warnings continued about scams that pose as support and get people to paste that key ([the Signal article](/en/articles/signal)).

## Can you fix it after sending?

| | LINE | Signal |
| --- | --- | --- |
| Time limit for unsending | One hour for free, up to seven days with LYP Premium | 24 hours |
| Rewriting | Only on the higher LYP Premium plans, within 15 minutes | Free, up to 10 times within 24 hours |
| Messages that disappear after a time | We found no official feature | Free. They disappear from the other person's device too |

:::fact
In November 2025, LINE shortened the free limit for unsending from 24 hours to one hour. Editing became a paid perk on October 20, 2026; the Standard plan costs 508 yen a month when you sign up on the web (gori.me). On Signal, the clock for disappearing messages starts when the other person opens the message. It cannot, however, stop that person from taking a picture of the screen (EFF).
:::

## Does AI come into the conversation?

:::fact
Since December 7, 2026, calling "@Agent i" inside a LINE chat makes an AI read up to the latest 300 text messages and answer. Anyone in the chat can call it, and the official help is reported not to describe a setting that stops others from calling it ([the LINE article](/en/articles/line)). On November 20, Signal shipped a feature pointing the other way: settings that keep the AI built into devices, such as Siri on iPhone and Gemini on Android, from reading the screen ([the Signal article](/en/articles/signal)).
:::

:::guess
In the same winter, one invited AI into the conversation and the other hid the conversation from the device's AI. For LINE, AI is the next entrance that leads to shopping and bookings. For Signal, it is a new reader that can read the contents without breaking the encryption. Both decisions fit where each one's income comes from.
:::

## Whose money runs it?

| | LINE | Signal |
| --- | --- | --- |
| Operator | LY Corporation (a listed company) | Signal Technology Foundation, a nonprofit |
| Main income | Ads, official accounts, LYP Premium, shopping and payments | Donations and paid backups |
| Ads | Yes | No |
| How you connect with people | By ID, QR code and so on | You register with a phone number. You can connect by username without showing the number |

## Which situation fits which

There is no ranking here. For many people, the answer is not one or the other but using each for its purpose.

:::guess
Staying on LINE appears to be enough in cases like these.

- Almost everyone you want to reach is on LINE.
- What you want to protect is the contents, and they fit within one-on-one chats or the text and photos of groups of up to 50 people.
- You want messages from schools, hospitals, shops and local governments in the same app.

Adding Signal appears to be worthwhile in cases like these.

- You want to leave as little record as possible of whom you contacted. Reporting, consultations and whistleblowing, where you need to protect the other person, are examples.
- You want calls among three or more people to be unreadable to the operator too.
- You want conversations to disappear from both devices after a time.
- The other person is abroad and does not use LINE.
:::

If you keep using LINE, three things are worth knowing. Conversations stay in cloud backups in a form this encryption does not cover. What you write in official accounts and OpenChat is not on the protected side. And if anyone in a chat calls the AI, the recent conversation is passed to it. Even without changing a setting, knowing this lets you choose what to write.
