---
service: "Yahoo! Mail (Japan)"
title: "First the mail, then the address: an anatomy of Yahoo! Mail in Japan"
description: "Yahoo! Mail in Japan erases a mailbox after six unused months and may stop the address after a year. We look at the end of password-only sign-in around spring 2027, settings for mail apps, the terms of forwarding, the subjects and addresses sent outside until October 2026, fake mail, the setting that keeps your mail out of advertising, and prices, all from public information (as of December 28, 2026)."
lead: "A free inbox that has run in Japan for more than 25 years waits only so long for people who do not open it: six months, against two years at Gmail. Around spring 2027, signing in with only a password ends as well. If an old address is still registered with your bank or a shop, look at it soon."
category: productivity
tags: [email, privacy, security, advertising, authentication, react]
publishedAt: "2026-12-28"
updatedAt: "2026-12-28"
lastVerified: "2026-12-28"
expires:
  - date: "2027-02-28"
    claim: "The number of people affected by the outside transmission LY Corporation disclosed on December 4, 2026, and any response by the authorities, are not known. Check for news"
  - date: "2027-03-31"
    claim: "The end of password-only sign-in is given as \"by around spring 2027\". Check whether a date was set or it was postponed, and add it to upcoming if it was set"
serviceUrl: "https://mail.yahoo.co.jp/"
vendor: "LINEヤフー株式会社"
origin: "JP"
heroTheme: "yahoo-mail"
scores: { product: 3.5, ux: 3.0, tech: 3.5, business: 3.5 }
techStack:
  - layer: "Computer version"
    name: "React, TypeScript"
    confidence: confirmed
    evidence: "Staff explained in a talk that the September 2021 rebuild put the screen together from React and TypeScript components"
    evidenceUrl: "https://codezine.jp/article/detail/25399"
  - layer: "Look of the phone browser version"
    name: "CSS"
    confidence: confirmed
    evidence: "The company tech blog says the May 2020 redesign made the look in CSS with hardly any images"
    evidenceUrl: "https://techblog.yahoo.co.jp/entry/2020092830016937/"
  - layer: "Proof for mail it sends"
    name: "BIMI, DMARC"
    confidence: confirmed
    evidence: "The company tech blog says it has been on the company's own mail since September 2022; the marks shown on received mail are its own system"
    evidenceUrl: "https://techblog.yahoo.co.jp/entry/2022090630337096/"
  - layer: "Server languages"
    name: "Java, Kotlin, Go"
    confidence: likely
    evidence: "In the company-wide list of technology, which does not say what Yahoo! Mail uses"
    evidenceUrl: "https://www.lycorp.co.jp/ja/technology-design/techstack/"
  - layer: "Storing mail"
    name: "Cassandra, HBase"
    confidence: speculative
    evidence: "Databases for large data in the company-wide list. No public statement on whether mail is stored in them was found"
    evidenceUrl: "https://www.lycorp.co.jp/ja/technology-design/techstack/"
sources:
  - label: "Yahoo! Mail Help: when a mailbox expires (six months, in Japanese)"
    url: "https://support.yahoo-net.jp/PccMail/s/article/H000007378"
    accessedAt: "2026-12-28"
  - label: "LY Corporation Security Portal: IDs unused for a long time (2025-09-01, in Japanese)"
    url: "https://www.lycorp-security.jp/ja/notice/0005.html"
    accessedAt: "2026-12-28"
  - label: "Yahoo! JAPAN ID Help: IDs stopped after a period without use (in Japanese)"
    url: "https://support.yahoo-net.jp/PccLogin/s/article/H000012627"
    accessedAt: "2026-12-28"
  - label: "Yahoo! Mail notice: the end of \"My Name Address\" (2026-07-09, in Japanese)"
    url: "https://whatsnewmail.yahoo.co.jp/yahoo/20260709a.html"
    accessedAt: "2026-12-28"
  - label: "LY Corporation: ending password-only sign-in in favour of passkeys (2026-04-14, in Japanese)"
    url: "https://www.lycorp.co.jp/ja/news/release/020333/"
    accessedAt: "2026-12-28"
  - label: "ITmedia NEWS: the end of password-only sign-in for Yahoo! JAPAN IDs (2026-04-14, in Japanese)"
    url: "https://www.itmedia.co.jp/news/article/2604/14/1260414112/"
    accessedAt: "2026-12-28"
  - label: "Yahoo! Mail notice: measures against unauthorised logins, and settings changed if you do not act (updated 2026-10-06, in Japanese)"
    url: "https://whatsnewmail.yahoo.co.jp/yahoo/20251008a.html"
    accessedAt: "2026-12-28"
  - label: "Yahoo! Mail notice: the end of POP fetching in Gmail and what to use instead (in Japanese)"
    url: "https://whatsnewmail.yahoo.co.jp/yahoo/20251216a2.html"
    accessedAt: "2026-12-28"
  - label: "Yahoo! Mail Help: conditions for automatic forwarding (in Japanese)"
    url: "https://support.yahoo-net.jp/PccMail/s/article/H000007313"
    accessedAt: "2026-12-28"
  - label: "Yahoo! Mail Help: what the settings screen can do (in Japanese)"
    url: "https://support.yahoo-net.jp/SccMail/s/article/H000010021"
    accessedAt: "2026-12-28"
  - label: "Yahoo! Mail: about safety addresses (in Japanese)"
    url: "https://mail.yahoo.co.jp/promo/tour/safetyaddress/"
    accessedAt: "2026-12-28"
  - label: "LY Corporation: user information sent outside from some apps (2026-12-04, in Japanese)"
    url: "https://www.lycorp.co.jp/ja/privacy-security/announcement/021037/"
    accessedAt: "2026-12-28"
  - label: "Rocket Boys: the outside transmission from LY Corporation apps in brief (December 2026, in Japanese)"
    url: "https://rocket-boys.co.jp/security-measures-lab/line-yahoo-app-external-data-transmission-202612/"
    accessedAt: "2026-12-28"
  - label: "Yahoo! Mail notice: junk mail now and what to do (2026-12-15, in Japanese)"
    url: "https://whatsnewmail.yahoo.co.jp/yahoo/20261215r.html"
    accessedAt: "2026-12-28"
  - label: "Yahoo! Mail notice: mail posing as the census and others (2026-11-17, in Japanese)"
    url: "https://whatsnewmail.yahoo.co.jp/yahoo/20261117a.html"
    accessedAt: "2026-12-28"
  - label: "Yahoo! Mail notice: mail posing as \"LYP Member Service\" (2026-08-18, in Japanese)"
    url: "https://whatsnewmail.yahoo.co.jp/yahoo/20260818a.html"
    accessedAt: "2026-12-28"
  - label: "INTERNET Watch: analysis of Yahoo! Mail contents used for ads (September 2012, in Japanese)"
    url: "https://internet.watch.impress.co.jp/docs/news/560369.html"
    accessedAt: "2026-12-28"
  - label: "CodeZine: rebuilding the computer version of Yahoo! Mail (2022-03-07, in Japanese)"
    url: "https://codezine.jp/article/detail/25399"
    accessedAt: "2026-12-28"
  - label: "Yahoo! JAPAN Tech Blog: redoing the phone version (2020-09-28, in Japanese)"
    url: "https://techblog.yahoo.co.jp/entry/2020092830016937/"
    accessedAt: "2026-12-28"
  - label: "Yahoo! JAPAN Tech Blog: adopting BIMI (2022-09-06, in Japanese)"
    url: "https://techblog.yahoo.co.jp/entry/2022090630337096/"
    accessedAt: "2026-12-28"
  - label: "LY Corporation: the company-wide tech stack (as of 2025-06-01, in Japanese)"
    url: "https://www.lycorp.co.jp/ja/technology-design/techstack/"
    accessedAt: "2026-12-28"
  - label: "LY Corporation for Business: media guide of Yahoo! Direct Offer (April to June 2026, PDF, in Japanese)"
    url: "https://www.lycbiz.com/sites/default/files/media/jp/download/yj_directoffer_mediaguide_202604-06.pdf"
    accessedAt: "2026-12-28"
  - label: "yaritori: prices and space of Yahoo! Mail (2026-06-29, in Japanese)"
    url: "https://yaritori.jp/mail-knowledge/23111/"
    accessedAt: "2026-12-28"
  - label: "K-tai Watch: prices of LYP Premium (2026-12-10, in Japanese)"
    url: "https://k-tai.watch.impress.co.jp/docs/news/2163507.html"
    accessedAt: "2026-12-28"
  - label: "Benchmark Email: newsletter survey 2026 (in Japanese)"
    url: "https://www.benchmarkemail.com/jp/blog/newslettersurvey2026/"
    accessedAt: "2026-12-28"
  - label: "Cuenote: the new domain ymail.ne.jp (in Japanese)"
    url: "https://www.cuenote.jp/library/marketing/ymail.html"
    accessedAt: "2026-12-28"
  - label: "Wikipedia: history of Yahoo! Mail in Japan (in Japanese)"
    url: "https://ja.wikipedia.org/wiki/Yahoo!%E3%83%A1%E3%83%BC%E3%83%AB"
    accessedAt: "2026-12-28"
incidents:
  - date: "2026-12-04"
    kind: "leaked"
    via: "An outside service that measures advertising"
    summary: "In the iPhone and iPad app, opening a mail from a widget sent its subject, the sender's name and address and the recipient's address among other things to an outside service, from February 2021 to October 2026. The text and attachments were not included. The company says it was a matter of settings, not a break-in, and has not given the number of people."
    advice: "Update the app, and be wary of fake mail posing as a notice from the company."
    sourceUrls:
      - "https://www.lycorp.co.jp/ja/privacy-security/announcement/021037/"
      - "https://rocket-boys.co.jp/security-measures-lab/line-yahoo-app-external-data-transmission-202612/"
pricing:
  currency: JPY
  free: true
  plans:
    - { name: "Security Pack", monthly: 304 }
    - { name: "LYP Premium Standard", monthly: 508, inApp: { monthly: 650 } }
  note: "The free version shows ads and has 2GB growing to 10GB. The Security Pack removes the ads. Both contracts have unlimited space and keep the mail even after six unused months."
  sourceUrls:
    - "https://yaritori.jp/mail-knowledge/23111/"
    - "https://k-tai.watch.impress.co.jp/docs/news/2163507.html"
    - "https://support.yahoo-net.jp/PccMail/s/article/H000007378"
---
Yahoo! Mail in Japan is a free email service that began in 1999. In a survey of January 2026, about half of those asked still used it as a private address. It is run separately from the American Yahoo Mail. People who have had it for years are the most likely to be caught out by three rules: leave it unused for half a year and the contents are erased; leave it for more than a year and the address itself may be stopped; and by around spring 2027 you will no longer be able to sign in with a password alone. This article starts with those three and what to do now. After that come forwarding and other mail apps, the outside transmission of data disclosed in December, how to spot fake mail, and the money.

## Service overview

Yahoo! Mail is a free email service run by LY Corporation, the company behind LINE. Creating a Yahoo! JAPAN ID gives you an address at @yahoo.co.jp, which works in a browser or in the phone app.

:::fact
It started in Japan in January 1999. As good names ran out, a new domain, @ymail.ne.jp, was added in March 2022, and existing users can take one as well (Wikipedia, Cuenote).

In January 2026 the email company Benchmark Email asked 600 newsletter readers which addresses they use privately: 63.7% said Gmail and 47.7% Yahoo! Mail (more than one answer allowed). Yahoo! Mail was down 4.9 points from the 2023 survey.
:::

:::pull
Even an inbox that has been free for more than 25 years waits only so long for its owner. Google waits two years. Yahoo! Mail waits six months.
:::

::scorecard

## UX analysis

- **It is shaped around daily life in Japan.** Bookings go from the mail into a calendar, and notices and offers are sorted automatically. That saves work for people who get a lot of mail from shops and public offices.
- **You can hold up to ten more addresses for free.** With "safety addresses" you can give each shop a different one, and delete only that one when junk mail starts to arrive.
- **The clues to a real sender are on the screen.** Mail from companies that have been verified carries a mark and a colour.
- **The rules that matter most are the hardest to find.** Neither the six-month rule nor the setting that stops your mail being used for advertising shows up unless you go to the help pages or the settings.
- **Leaving is not free of strings.** There can be only one forwarding address, and depending on your contract, forwarding signs you up for advertising mail.

## Six months unused, and it is erased

This is the rule to know first.

:::fact
If the mailbox is not opened in a browser or the app, and no mail software connects to it (POP or IMAP), for six months, Yahoo! Mail is stopped. All mail, folders, attachments and settings are erased and cannot be restored. Mail sent after that goes back to the sender. Other Yahoo! JAPAN services keep working (Yahoo! Mail Help).
:::

At this stage the address itself is still there.

:::fact
To use it again, sign in and follow the steps on the page that says the mailbox has been stopped. The erased mail does not come back (Yahoo! Mail Help).
:::

There is another line further on.

:::fact
LY Corporation's terms allow it to stop an ID that has not been used for a year or more (LY Corporation Security Portal, September 1, 2025). Once an ID is stopped, error F005 appears, and neither the ID nor its @yahoo.co.jp address **can be obtained again** (Yahoo! JAPAN ID Help).
:::

Next to [Gmail](/en/articles/gmail), the difference in speed is clear.

| | Yahoo! Mail | Gmail |
| --- | --- | --- |
| Mail erased | 6 months | 2 years |
| Account stopped | Possible after 1 year | 2 years |

:::guess
What hurts is less the lost mail than an address still registered with your bank or a shop. Messages for a forgotten password go to the registered address, and once it no longer receives mail, changing it gets harder. It seems safest to move those registrations to a new address before you let the old one go quiet.
:::

You may also read that a stopped address becomes available to other people. That mixes in **a different kind of address**.

:::fact
The sentence, in a notice of July 2026, is about the paid "My Name Address" (name@example.name). That service ended on September 15, 2026, and its addresses are released as free ones. The former owner has no priority, and the waiting period is not published. It is not about @yahoo.co.jp or @ymail.ne.jp (Yahoo! Mail notice).
:::

Only those who had a My Name Address need to hurry and check that it is not still registered with a bank or a membership.

Some people are exempt from the six-month rule.

:::fact
The mailbox is not stopped while you have one of these contracts: Yahoo! BB, additional mail addresses, the Security Pack, the virus check service, or the Standard or "with Netflix" plan of LYP Premium (Yahoo! Mail Help).
:::

To keep it for free, the simple way is to **fix a day to open it every three months**, as a repeating entry in your phone's calendar. If your parents live elsewhere, their address deserves the same attention.

## From spring 2027, a password alone will not be enough

:::fact
On April 14, 2026, LY Corporation announced that it will end sign-in to Yahoo! JAPAN IDs with only a password by around spring 2027. The date may change with how quickly people move. About 90% of those signing in already do so without a password, and about 60% have set up a passkey.
:::

The people affected are in the remaining tenth. If you still sign in with only a password, switch to one of the others.

| How you sign in | After spring |
| --- | --- |
| Password only | Stops working |
| Code by SMS | Works for now |
| Password and one-time code | Works for now |
| Passkey (finger or face) | Works |

Some articles say you must have a passkey to get in after spring. That is not quite right: codes by SMS stay for a while. The company does say, though, that it means to move everyone to passkeys in the end.

What deserves care is **the phone number on file**.

:::guess
If it is an old number, the SMS code will never reach you. You do not notice while a password is enough, and once spring has passed it will probably be hard to fix by yourself. If your number changed with a new phone or carrier, check it now, while the password still works.
:::

## Reading it in another mail app needs a setting first

Another rule applies to people who read it in the iPhone's Mail app, Outlook and the like.

:::fact
To reduce unauthorised logins, Yahoo! Mail is reviewing connections from mail software in stages. If you do nothing by the date in the notice you receive, "IMAP/POP/SMTP access" is set to "do not allow", and connections from abroad are blocked too. To go on using it, **change your password first** and then allow the access. As of October 2026 the change of password is compulsory (Yahoo! Mail notice).
:::

If mail suddenly stops arriving, look at this setting first. Mail software that keeps trying an old password can also lock the account for a time, so enter the new one on every device you use.

People who collect this mail in Gmail on a computer have to change too.

:::fact
Gmail's feature for fetching mail from other companies ends in January 2027. Yahoo! Mail recommends reading it in its own app or in a browser. The other way round, a Gmail account can be added to the Yahoo! Mail app (Yahoo! Mail notice).
:::

## Forwarding comes with advertising mail

When you move to another service, automatic forwarding is the easiest step. Yahoo! Mail has it, but with many conditions.

:::fact
- There is one forwarding address, which has to be registered as a contact address first.
- Unless you use Yahoo! BB, Y!mobile or the Security Pack, you are signed up for the advertising mail "Yahoo! Direct Offer".
- Forwarded mail does not stay on the Yahoo! Mail side.
- It cannot be combined with access from mail software.
- It cannot forward to another Yahoo! Mail address.

(Yahoo! Mail Help)
:::

The third is easily missed. If you turn on forwarding and expect Yahoo! Mail to keep a copy, there will be none.

:::guess
For a move, it is safer not to rely on forwarding but to change the registered address one by one: banks, shops, phone company, public offices. Think of forwarding as a net that catches the ones you forgot. After about three months, most of what is left should have shown itself.
:::

## December: subjects and addresses sent outside

:::fact
On December 4, 2026, LY Corporation disclosed that the Yahoo! Mail app for iPhone and iPad had sent information to an outside company. When a mail was opened from a widget on the home or lock screen, its subject, the sender's name and address, and the recipient's address among other things went to an outside service that measures advertising. This went on from February 2021 to October 2026. The text of the mail and attachments were not included. Mail from other companies' accounts added to the app is affected as well.
:::

:::fact
On the same day it said that in nine apps, Yahoo! Mail among them, part of the sign-in information was also sent when people arrived through certain links, in the oldest case since October 2019. Passwords were not included. Both were found in an internal check and have been stopped. The company says this was a matter of settings, not a break-in, and has not given the number of people affected. The receiving side is said to erase the data within 14 days.
:::

There is little for users to do at once. The company says it will contact those affected, so be wary of fake mail that borrows its name, and keep the app up to date.

:::guess
Even without the text, a subject and a sender are enough to tell which hospital or company you deal with. The case can be read as a reminder that the text is not the only thing in an inbox that needs protecting. At [LINE](/en/articles/line), run by the same company, the questions of 2026 were also about the links to the outside, not the contents of chats.
:::

## Spotting fake mail

:::fact
A notice of December 15, 2026 lists recent tricks: mail posing as an Amazon payment, a change of customer details at the retailer Yodobashi Camera, a restriction at Mercari, or the renewal of an electronic certificate for e-Tax or the My Number card. What they share is a push to hurry. The November notice shows one that writes the characters for "census" in reverse and makes them display from right to left, so that they read correctly on the screen.
:::

All of these are ways past the junk filter. How to check is always the same.

1. **Look for the company's mark.** If a company whose mail usually has one suddenly does not, be suspicious.
2. **Tap next to the sender and read the authentication result.** "PASS" is not enough: check that the domain shown belongs to that company.
3. **Do not use the link; open the app or your bookmark.** If something really needs doing, it will be shown there too.

:::fact
Some fake mail poses as Yahoo! itself. There is no service called "LYP Member Service"; the real name is LYP Premium (Yahoo! Mail notice, August 18, 2026).
:::

## Is your mail used for advertising?

Yes, but you can stop it.

:::fact
The help page explains that mail you send and receive is analysed by machine and used for convenient features and for ads and notices judged close to your interests. If you do not want that, set "providing useful features and advertising" to "off" in the settings (Yahoo! Mail Help). This use began in 2012 (INTERNET Watch).
:::

This is where it parts from Gmail, which announced in 2017 that it would stop examining mail for advertising.

:::guess
Turning it off does not remove the ads; they are just no longer chosen by what your mail says. Automatic calendar entries and similar features have settings of their own, so you can probably decide one by one. It is worth a look if you use the address for medical or work matters.
:::

## Tech stack

::techstack

:::fact
The computer version was rebuilt in September 2021. A screen used by 24 million people a month was put together again from React and TypeScript components, so that designers could work on the parts as well (CodeZine, 2022). The version for phone browsers was redone in May 2020 almost entirely in CSS, with the contrast between text and background raised to the international guideline (Yahoo! JAPAN Tech Blog).
:::

For confirming senders it uses a system of its own.

:::fact
The "brand icon" that shows a company's mark is Yahoo! Mail's own, not the industry standard BIMI. For the mail it sends itself, though, it has used BIMI since September 2022 so that the mark appears in Gmail and elsewhere (Yahoo! JAPAN Tech Blog).
:::

:::guess
With its own system it can add the marks of Japanese companies and public offices quickly, by its own checks. The cost is that the marks do not appear in other mail apps. Because part of the protection sits in the screen, how safe you are probably depends on which app you use.
:::

## Business model

What pays for the free inbox is advertising, and contracts of a few hundred yen a month.

:::fact
Besides the ads on the screen there is "Yahoo! Direct Offer", which delivers mail that is itself an advertisement. According to its guide for April to June 2026, it reaches about 19 million people who agreed to receive it, at ¥1.5 to ¥5 a mail before tax. Advertisers can choose recipients by sex, age, municipality, income, whether they use PayPay, and more.
:::

:::guess
This is probably why forwarding signs you up: the number of people who receive the mail is the size of the product.
:::

There are two contracts for users.

| | A month | Main contents |
| --- | --- | --- |
| Free | ¥0 | Ads, 2GB growing to 10GB |
| Security Pack | ¥304 | No ads, unlimited space |
| LYP Premium | ¥508 | Unlimited space, LINE extras |

:::fact
Free space starts at 2GB and grows to 10GB as you use it. The Security Pack raises safety addresses to 30 and adds filtering options. The ¥508 for LYP Premium is the price when you sign up on the web; inside the app it is ¥650 (yaritori, K-tai Watch).
:::

:::guess
If you only want the ads gone, ¥304 is cheaper. If you use LINE stickers or PayPay benefits, putting it all in the ¥508 plan tends to pay off. Both free you from the six-month rule. Paying only to keep an unused address hardly seems worth it when opening it every three months does the same.
:::

For many people in Japan, 25 years of receipts and letters from old friends sit in this inbox. It is looked after for free only as long as it is used. Fix a day to open it, check the phone number, look at the advertising setting: ten minutes of care that keep the inbox from disappearing.
