---
title: "Sakura Rental Server vs. Lolipop! — Both start at ¥121 a month, but only one is taking sign-ups"
description: "Sakura Rental Server and Lolipop! are Japanese shared hosting services that both start at ¥121 a month on a three-year contract. Neither ¥121 plan includes MySQL, so running WordPress means the next plan up, at around ¥500 a month. We compare prices and features by plan, the unauthorized access both companies disclosed in 2026, how they handled the critical PHP flaws, and their opposite stances on AI, from official pricing pages and notices (as of December 23, 2026; Lolipop! is not taking new sign-ups)."
lead: "The same \"¥121 a month\" appears in both price lists. It is the cheapest plan when three years are paid up front. But since the autumn of 2026 the two can no longer be compared on equal terms. Lolipop! stopped taking new sign-ups on October 24, and Sakura Rental Server has promised to rebuild every server after the unauthorized access in August. Here, in order, is what to check before the price."
slugA: "sakura-rental-server"
slugB: "lolipop"
publishedAt: "2026-12-23"
updatedAt: "2026-12-23"
lastVerified: "2026-12-23"
expires:
  - date: "2026-12-31"
    claim: "The day fixes for PHP 8.2 end. Rewrite in the past tense in 2027"
  - date: "2027-01-31"
    claim: "Lolipop!'s halt on new sign-ups (since October 24, 2026; no notice of reopening as of December 23) and the progress of Sakura Rental Server's rebuild of every server"
sources:
  - label: "Sakura Rental Server: pricing plans (storage, free trial, payment terms; Japanese)"
    url: "https://rs.sakura.ad.jp/plan/"
    accessedAt: "2026-12-23"
  - label: "Sakura support: basic specifications (databases, SSH, transfer, PHP versions; Japanese)"
    url: "https://help.sakura.ad.jp/rs/2251/"
    accessedAt: "2026-12-23"
  - label: "luft: Which Sakura Rental Server plan? (prices and Backup & Staging as of 2026-12-08; Japanese)"
    url: "https://www.luft.co.jp/media/sakura-rental-server-plan-wordpress-ssl-backup/"
    accessedAt: "2026-12-23"
  - label: "Lolipop!: pricing and features (Japanese)"
    url: "https://lolipop.jp/pricing/"
    accessedAt: "2026-12-23"
  - label: "Lolipop!: Suspension of new sign-ups and some features (updated 2026-11-26; Japanese)"
    url: "https://lolipop.jp/info/news/8246/"
    accessedAt: "2026-12-23"
  - label: "Lolipop!: Notice of a data leak caused by unauthorized access (2026-11-27; Japanese)"
    url: "https://lolipop.jp/info/news/8279/"
    accessedAt: "2026-12-23"
  - label: "SAKURA internet: third report on the unauthorized access (2026-09-10; Japanese PDF)"
    url: "https://www.sakura.ad.jp/corporate/wp-content/uploads/2026/09/260910-ir_1.pdf"
    accessedAt: "2026-10-07"
  - label: "@IT: SAKURA internet's unauthorized access lasted three years (2026-09-11; Japanese)"
    url: "https://atmarkit.itmedia.co.jp/ait/articles/2609/11/news039.html"
    accessedAt: "2026-12-23"
  - label: "Sakura support: new sign-ups paused and resumed (2026-10; Japanese)"
    url: "https://help.sakura.ad.jp/notification/n-2696/"
    accessedAt: "2026-12-22"
  - label: "Sakura support: response to the PHP vulnerabilities (updated 2026-11-09; Japanese)"
    url: "https://help.sakura.ad.jp/notification/n-2700"
    accessedAt: "2026-12-22"
  - label: "Lolipop!: Report on the maintenance for the PHP vulnerabilities (2026-10-22; Japanese)"
    url: "https://lolipop.jp/info/news/8239/"
    accessedAt: "2026-12-22"
  - label: "SAKURA internet: website access control launched (2026-02-10; Japanese)"
    url: "https://www.sakura.ad.jp/corporate/information/announcements/2026/02/10/1968223457/"
    accessedAt: "2026-10-07"
  - label: "Lolipop!: MCP server and public API (Japanese)"
    url: "https://lolipop.jp/rentalserver/developers/"
    accessedAt: "2026-10-06"
  - label: "ASCII.jp: Repeated outages at Sakura Rental Server, emergency maintenance drags on (2026-12-16; Japanese)"
    url: "https://ascii.jp/elem/000/004/461/4461605/"
    accessedAt: "2026-12-22"
  - label: "PHP: Supported Versions (security support for 8.2 ends 2026-12-31)"
    url: "https://www.php.net/supported-versions.php"
    accessedAt: "2026-12-23"
---

[Sakura Rental Server](/en/articles/sakura-rental-server) and [Lolipop!](/en/articles/lolipop) are shared hosting services, where many customers share one server. Both have run for more than 20 years, taking in everything from personal sites to the websites and mail of small companies.

This article was put together on December 23, 2026 from both companies' official pricing pages, specifications and notices. Prices include tax. We have not signed up for both to measure speed or stability, so we do not judge how they feel to use, and we do not rank them.

## First: can you sign up now?

:::fact
According to Lolipop!'s notice (updated November 26, 2026), it has not accepted new sign-ups, free trials included, since 14:08 on October 24, 2026. Existing contracts keep working, but WebDAV, new sign-ups for the backup option, and backup data on request have also been stopped. It says the date of reopening is undecided.
:::

:::fact
Sakura Rental Server also stopped new sign-ups, from October 16 to 22, 2026, while it checked the impact of a Linux kernel vulnerability, and has since reopened. The pricing page we checked on December 23, 2026 carries no notice that the four shared plans are closed.
:::

So for anyone renting a new server today, Sakura is the only one of the two on offer. The rest of this comparison is for people deciding whether to wait for Lolipop! to reopen, and for people already on one of them who are thinking about moving.

## What ¥121 a month does and does not get you

| Cheapest plan | Sakura Lite | Lolipop! Economy |
| --- | --- | --- |
| Per month, 36-month contract | ¥121 (¥4,356 up front) | ¥121 |
| Per month, 12-month contract | ¥165 (¥1,980 up front) | ¥231 |
| Month to month | Not available | ¥231 |
| Storage | 100 GB | 120 GB |
| MySQL | No | No |
| SSH | No | No |
| Free trial | 14 days | 10 days (suspended) |

Neither ¥121 plan includes MySQL. WordPress normally needs MySQL, so it is better to think of this price as one for hosting plain HTML pages or using mail on your own domain. Anyone budgeting ¥121 for a WordPress blog will have to redo the sums partway through signing up.

## Which plan you need for WordPress

| Plans that can host WordPress | Sakura Standard | Lolipop! Lite | Lolipop! Standard | Lolipop! High Speed |
| --- | --- | --- | --- | --- |
| Per month, 36-month contract | ¥500 | ¥330 | ¥605 | ¥660 |
| Per month, 12-month contract | ¥550 | ¥539 | ¥957 | ¥1,045 |
| Month to month | ¥660 | ¥605 | ¥1,265 | ¥1,430 |
| Storage | 300 GB | 350 GB | 450 GB | 700 GB |
| MySQL databases | 50 | 50 | 100 | Unlimited |
| SSH | Yes | No | Yes | Yes |
| Web server | nginx + Apache | nginx + Apache | nginx + Apache | nginx + LiteSpeed |

:::fact
Backups differ too. According to luft (based on official information as of December 8, 2026), Sakura includes "Backup & Staging" free on Standard and above, keeping up to eight snapshots of web files and databases; mail is not covered. According to Lolipop!'s pricing page, automatic backups are free only on High Speed and above, and on lower plans a seven-generation backup is a ¥440-a-month option. New sign-ups for that option have been closed since October 28.
:::

:::guess
The two price lists use contract length differently. On Sakura Standard, paying monthly costs only 1.3 times the three-year rate. On Lolipop! it is 1.8 times for Lite and 2.2 times for High Speed. If you want to rent month to month until you know the site will last, and switch to a long contract later, Sakura's smaller gap likely costs you less. If you are set on three years, Lolipop! Lite is the cheapest in this table, though it cannot be ordered at the moment.
:::

Paid up front for three years, the totals are ¥18,000 for Sakura Standard, ¥11,880 for Lolipop! Lite and ¥23,760 for High Speed (the Lolipop! totals are our own calculation, the monthly price times 36).

## In 2026, both were broken into

You hand a shared host more than a website. You also hand over your name, address and passwords. In 2026, that part was breached at both companies.

| What was disclosed | Sakura Rental Server | Lolipop! |
| --- | --- | --- |
| Detected on | August 9, 2026 | November 24, 2026 |
| Where the intruder got in | Some rental servers, and the sales management system that holds contracts | An internal system (by way of a data analysis platform) |
| Customers' sites and mail | The space of 951 accounts may have been viewed or obtained | No leak or tampering confirmed |
| Member information | 1,360,563 accounts may have been viewed or obtained | 516,564 records taken out |
| Passwords kept in plain text | Some initial server passwords and others | Initial passwords for FTP and other uses, and Basic authentication passwords chosen by customers: 118,100 in total |
| Card numbers | Not held | Not included |
| What was promised | Rebuilding every rental server, outside audits, better log retention | Changing how passwords are stored, drawing up measures to prevent a repeat |

:::fact
According to SAKURA internet's third report (September 10, 2026), the unauthorized access to the sales management system took place between April 2023 and March 2026. It says no clear evidence was found that data was taken out, while @IT (September 11, 2026) reports that, with limited records after so much time, the way in could not be determined. Lolipop! says it found suspicious downloads in its audit logs, cut off the route the same day, and force-reset the affected passwords by the next day.
:::

:::guess
The size of the numbers alone does not settle which was worse. At Sakura there is no evidence that data was taken, but the period was long and customers' web space was reached. At Lolipop! data was certainly taken, but the web space was not reached. What they share is that initial passwords issued by the company had been kept in a readable form. The older the service, the more likely it is that storage decisions made long ago remain. Whichever you use, change the password you were first given to one of your own on the same day.
:::

In December, Sakura also had repeated connection failures. According to ASCII.jp (December 16, 2026), some servers became unreachable from the morning of the 16th, with 11 servers listed as affected by the afternoon. No link to the August intrusion has been explained.

:::pull
Of the two companies advertising the same ¥121, one has shut its door and the other says it will rebuild the house. There are lines to read before the price column.
:::

## Both patch old PHP versions themselves

On October 21, 2026, flaws in PHP that could let outsiders run programs without logging in (known as PHP2Shell) were made public. PHP's developers released fixes only for 8.2 and later. A shared host that still offers older versions has to fix the rest itself.

:::fact
According to Sakura's support page (updated November 9), it patched every version it offers, from 5.2 to 8.3; the version numbers do not change. According to Lolipop!'s report, it patched 5.3 to 8.1 with code published by the developers or with its own fixes, and while doing so it stopped showing customers' sites on some servers from about 3:09 to about 13:00 on October 22.
:::

Both can still run a site written for a PHP version nearly 20 years old. That helps people looking after old sites, but each new flaw means waiting for the company's patch. According to php.net, fixes for 8.2 also end on December 31, 2026. Unless you have a reason to stay on an old version, moving to 8.3, which gets fixes until the end of 2027, or later is safer on either server.

## One door closed to AI, one opened

In 2026 the two companies added opposite features for AI.

:::fact
On February 10, Sakura let customers block three kinds of access from the control panel: AI data scrapers, AI search crawlers and AI assistants. For data scrapers, it announced that blocking would switch on automatically on March 17 unless the customer opted out. On July 16, Lolipop! launched a public API and an MCP server, so that AI tools such as Claude Code and Cursor can operate domains and WordPress settings. It requires the Standard plan or above.
:::

:::guess
Sakura's feature suits writers who want to protect what is on their site. Lolipop!'s suits builders who want AI to operate the server. They serve different people, so neither is likely "ahead". Sakura also offers SSH on Standard and above, so an AI tool on your own computer can still log in and work there.
:::

## How to choose

- **You are renting a new server now**. Sakura is the only one of the two you can order. For WordPress, one way is to start on Standard at ¥660 month to month or ¥6,600 for a year, and move to a longer contract once you have seen how the rebuild goes.
- **You are waiting for Lolipop! to reopen**. Lite at ¥330 on a three-year contract, or High Speed at ¥660 with LiteSpeed, may be worth the wait. The date is undecided, and measures to prevent a repeat have yet to be published.
- **You already use Lolipop!**. The service is running, and no intrusion into customers' web space has been confirmed. Change your FTP and Basic authentication passwords, and keep a backup of your own. Asking support for backup data is not possible at the moment.
- **You already use Sakura**. If you were still on the password you were first given, the company has changed it, so look for the notice and set one of your own. The rebuild may also call for some work on your side when servers are replaced.
- **You cannot settle on either**. [Xserver](/en/articles/xserver), [ConoHa WING](/en/articles/conoha-wing), [ColorfulBox](/en/articles/colorfulbox) and [mixhost](/en/articles/mixhost) sit in the same price range. Whether each is taking sign-ups differs by company and has been changing week by week (see [ConoHa WING vs. Xserver](/en/compare/conoha-wing-vs-xserver) and [ColorfulBox vs. mixhost](/en/compare/colorfulbox-vs-mixhost)).

Whichever server you choose, a long prepayment is a bet that the company will stay the same for the whole period. 2026 showed that the bet moves more than expected. Keeping a copy of your site in your own hands does more for you than a difference of a few dozen yen a month.
