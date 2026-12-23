---
service: "GitHub"
title: "Agents now open four in ten pull requests — how GitHub spent 2026 replacing the floor with everyone still on it"
description: "GitHub is where more than 225 million developers keep, fix and check code. In 2026 AI agents pushed the number of pushes up about 2.7 times in a year, and in August the site was down for 7 hours and 47 minutes. We read the official posts on the move to Azure, a new Git storage design that treats disks as disposable, the May break-in that took about 4,300 internal repositories, and an Actions price change that was half a cut and half a postponement."
lead: "GitHub grew up as the place where people check code that other people wrote. In 2026 that assumption gave way: more than 40% of the pull requests opened in September were started by an agent. The company is trying to take the growing load while moving out of its own data centers and into Azure. It went down more than once along the way, and in May its internal code was stolen. When the world's developers lean on the same place, how is that place rebuilt? We read the outage reports and the design posts side by side."
category: dev-tool
tags: [developer-tools, github, open-source, ruby-on-rails, ai-agent, security]
publishedAt: "2026-12-22"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
expires:
  - date: "2027-01-31"
    claim: "5 of the 51 MySQL primaries are not yet in Azure, the last expected in January; check the January availability report for completion"
  - date: "2027-02-28"
    claim: "The end of direct npm publishing with bypass-2FA tokens (targeted for February 28, 2027); check whether it happened as planned"
  - date: "2027-03-31"
    claim: "The new Git storage is in a limited private preview with a broader rollout \"early next year\"; check whether it has started"
serviceUrl: "https://github.com"
vendor: "GitHub, Inc. (a Microsoft subsidiary)"
origin: "US"
heroTheme: "github"
scores: { product: 4.5, ux: 4.0, tech: 4.0, business: 4.5 }
techStack:
  - layer: "Core web application"
    name: "Ruby on Rails"
    confidence: confirmed
    evidence: "The official blog (April 6, 2023) says GitHub.com is a Ruby on Rails monolith of nearly two million lines of code"
    evidenceUrl: "https://blog.github.com/engineering/architecture-optimization/building-github-with-ruby-and-rails/"
  - layer: "Performance-sensitive parts"
    name: "Go"
    confidence: confirmed
    evidence: "The CTO's post of April 28, 2026 says performance-sensitive code is being moved out of the Ruby monolith into Go"
    evidenceUrl: "https://blog.github.com/news-insights/company-news/an-update-on-github-availability/"
  - layer: "Database"
    name: "MySQL"
    confidence: confirmed
    evidence: "The availability report for October 2026 says 32 of 50 MySQL primaries had moved to Azure"
    evidenceUrl: "https://github.blog/news-insights/company-news/github-availability-report-october-2026/"
  - layer: "Search"
    name: "Elasticsearch"
    confidence: confirmed
    evidence: "The CTO's post of April 28, 2026 describes the April 27 incident as an overloaded Elasticsearch cluster"
    evidenceUrl: "https://blog.github.com/news-insights/company-news/an-update-on-github-availability/"
  - layer: "Git storage"
    name: "Spokes / Azure Blob Storage"
    confidence: confirmed
    evidence: "The official blog (November 5, 2026) says the existing Spokes keeps handling routing while the new design puts packs in Azure Blob Storage"
    evidenceUrl: "https://github.blog/engineering/architecture-optimization/inside-githubs-new-git-storage-architecture/"
  - layer: "Infrastructure"
    name: "Microsoft Azure / Kubernetes"
    confidence: confirmed
    evidence: "The availability report for November 2026 describes running in two Azure regions and on nine Kubernetes clusters"
    evidenceUrl: "https://blog.github.com/news-insights/company-news/github-availability-report-november-2026/"
sources:
  - label: "GitHub: Octoverse 2026 (2026-10-28)"
    url: "https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/"
    accessedAt: "2026-12-22"
  - label: "GitHub: An update on GitHub availability (Vlad Fedorov, 2026-04-28)"
    url: "https://blog.github.com/news-insights/company-news/an-update-on-github-availability/"
    accessedAt: "2026-12-22"
  - label: "GitHub: The August 17 outage and the work ahead (Vlad Fedorov, 2026-08-20)"
    url: "https://github.blog/news-insights/company-news/the-august-17-outage-and-the-work-ahead/"
    accessedAt: "2026-12-22"
  - label: "GitHub: Availability report, October 2026"
    url: "https://github.blog/news-insights/company-news/github-availability-report-october-2026/"
    accessedAt: "2026-12-22"
  - label: "GitHub: Availability report, November 2026 (2026-12-10)"
    url: "https://blog.github.com/news-insights/company-news/github-availability-report-november-2026/"
    accessedAt: "2026-12-22"
  - label: "GitHub: The bridge to agent-scale Git infrastructure (2026-10-21)"
    url: "https://github.blog/engineering/architecture-optimization/the-bridge-to-agent-scale-git-infrastructure/"
    accessedAt: "2026-12-22"
  - label: "GitHub: Inside GitHub’s new Git storage architecture (2026-11-05)"
    url: "https://github.blog/engineering/architecture-optimization/inside-githubs-new-git-storage-architecture/"
    accessedAt: "2026-12-22"
  - label: "GitHub: Building GitHub with Ruby and Rails (2023-04-06)"
    url: "https://blog.github.com/engineering/architecture-optimization/building-github-with-ruby-and-rails/"
    accessedAt: "2026-12-22"
  - label: "GitHub: How pull request limits are cutting down the noise (2026-06-18)"
    url: "https://blog.github.com/open-source/maintainers/how-pull-request-limits-are-cutting-down-the-noise/"
    accessedAt: "2026-12-22"
  - label: "GitHub Changelog: Settings to disable or restrict pull requests (2026-02-13)"
    url: "https://github.blog/changelog/2026-02-13-new-repository-settings-for-configuring-pull-request-access/"
    accessedAt: "2026-12-22"
  - label: "BleepingComputer: Hackers breached 4,300 internal repos in the May incident"
    url: "https://bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident"
    accessedAt: "2026-12-22"
  - label: "Mitchell Hashimoto: Ghostty Is Leaving GitHub (2026-04-28)"
    url: "https://mitchellh.com/writing/ghostty-leaving-github"
    accessedAt: "2026-12-22"
  - label: "GitHub: Pricing"
    url: "https://github.com/pricing"
    accessedAt: "2026-12-22"
  - label: "GitHub Docs: GitHub's plans (Japanese page)"
    url: "https://docs.github.com/ja/get-started/learning-about-github/githubs-plans"
    accessedAt: "2026-12-22"
  - label: "GitHub Changelog: Free private repositories and price cuts (2020-04-14)"
    url: "https://github.blog/changelog/2020-04-14-private-repositories-with-unlimited-collaborators-available-to-all-github-accounts-and-changes-to-github-paid-plans/"
    accessedAt: "2026-12-22"
  - label: "GitHub: 2026 pricing changes for GitHub Actions"
    url: "https://github.com/resources/insights/2026-pricing-changes-for-github-actions"
    accessedAt: "2026-12-22"
  - label: "GitHub: We Launched (Chris Wanstrath, 2008-04-10)"
    url: "https://blog.github.com/news-insights/the-library/we-launched/"
    accessedAt: "2026-12-22"
  - label: "Microsoft: Microsoft to acquire GitHub (2018-06-04)"
    url: "https://news.microsoft.com/source/2018/06/04/microsoft-to-acquire-github-for-7-5-billion/"
    accessedAt: "2026-12-22"
  - label: "GeekWire: Interview with GitHub COO Kyle Daigle (2026-10-09)"
    url: "https://geekwire.com/2026/microsoft-2-5-github-coo-kyle-daigle-on-stitching-the-developer-universe-together/"
    accessedAt: "2026-12-22"
  - label: "Wikipedia: GitHub (founders and history)"
    url: "https://en.wikipedia.org/wiki/GitHub"
    accessedAt: "2026-12-22"
  - label: "Zig: Migrating from GitHub to Codeberg (2025-11-26)"
    url: "https://ziglang.org/news/migrating-from-github-to-codeberg/"
    accessedAt: "2026-12-23"
  - label: "It's FOSS: Gentoo takes the first step away from GitHub (2026-02-17)"
    url: "https://itsfoss.com/news/gentoo-github-switch-begins/"
    accessedAt: "2026-12-23"
  - label: "GitHub Changelog: npm is ending direct publishing with bypass-2FA tokens (2026-12-14)"
    url: "https://blog.github.com/changelog/2026-12-14-npm-ending-bypass-2fa-direct-publishing-feb-28-2027-whats-next-ga/"
    accessedAt: "2026-12-23"
incidents:
  - date: "2026-05-20"
    kind: "intrusion"
    via: "a tampered VS Code extension"
    summary: "Someone got in through an employee's computer and stole about 4,300 internal repositories. GitHub says data in customers' organizations and repositories was not affected."
    advice: "Companies running GitHub Enterprise Server themselves should replace the key that verifies updates."
    sourceUrls:
      - "https://bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident"
upcoming:
  - date: "2027-02-28"
    kind: "ending"
    title: "npm ends direct publishing without 2FA"
    summary: "Access tokens that bypass two-factor authentication can no longer publish npm packages directly. Tokens of that kind with direct-publishing access are due to expire together on this day."
    advice: "If you publish automatically, move first to trusted publishing from CI or to staged publishing, where a maintainer approves each release."
    sourceUrls:
      - "https://blog.github.com/changelog/2026-12-14-npm-ending-bypass-2fa-direct-publishing-feb-28-2027-whats-next-ga/"
---

For people who make software, GitHub is closer to a place than a tool. You keep the code there, point at the lines that need changing, have others look, run the automated checks and ship. All of it happens at one address, so when that address goes quiet, work stops in many places at once. GitHub showed how much weight it carries several times in 2026. And the ones bringing in the load were no longer only people. This article follows the rebuilding in order: the numbers, the outages, the move, the break-in and the prices.

## Service overview

GitHub takes a home for Git, the system that records the history of changes, and adds features for working together. At the center is the pull request: someone offers a change, people discuss the differences, and the project decides whether to take it in. Around it sit GitHub Actions, which runs checks and releases automatically, Issues for tracking work, Codespaces for developing in the browser, and Copilot for AI. Copilot's pricing and its training setting are covered in [our GitHub Copilot article](/en/articles/github-copilot).

:::fact
GitHub announced its public launch on April 10, 2008. Its founders are Tom Preston-Werner, Chris Wanstrath, P. J. Hyett and Scott Chacon. On June 4, 2018 Microsoft announced an agreement to buy it for $7.5 billion in stock, and the deal closed that October. According to GeekWire (October 9, 2026), GitHub moved under Microsoft's CoreAI division in August 2025, and CEO Thomas Dohmke left at the end of that year.
:::

The scale shows in Octoverse, the yearly statistics. In the 2026 edition the growth itself was the news.

:::fact
Octoverse 2026 (October 28, 2026) counts more than 225 million developers: 38.3 million in the United States, 32.0 million in India, 12.4 million in China, 10.2 million in Brazil, and 7.15 million in Japan, which ranks fifth. In the 12 months to September 30, pushes rose from 6.7 billion to 17.9 billion, commits from 12.9 billion to 34.3 billion, and merged pull requests from 538 million to 1.3 billion. GitHub Actions jobs went from 14.0 billion to 45.4 billion, about 1,440 every second on average.
:::

:::fact
The same report says the share of pull requests started by an agent went from 17% in March 2026 to more than 40% in September, 110 million in that month alone. About 55% of commits since June went to brand-new repositories.
:::

:::guess
Put together, these suggest that what grew was less the large codebase many people tend and more the small new one that a single person builds with agents. It appears to be less a matter of more users than of more operations per user. For the one renting out the space, that means carrying more load for the same income.
:::

:::pull
What grew appears to be less the number of visitors than the number of workers each one brings along.
:::

::scorecard

## UX analysis

This site's own source code lives on GitHub. What follows is still not a review of how it feels to use, but a reading of design changes described in official documents.

For a long time GitHub's design leaned toward making it easy to take part. Anyone can copy someone else's repository, fix something and offer it back. Many of the features added in 2026 point the other way.

- **Offers can now be switched off.** Since February 13, 2026 a repository can turn pull requests off, just as it can turn off the wiki or Issues. It can also keep them on but let only people with write access open them.
- **One person can have only so many open.** A feature described on June 18 lets each repository cap how many pull requests someone without write access may have open at once. Those opened by an agent count toward the cap; drafts do not.
- **Trusted people can be exempt.** Maintainers can keep a list of people the cap does not apply to. Being on it does not give them write access.
- **Put away rather than delete.** GitHub said it was preparing a way to move low-quality offers to where only administrators see them. Legal and compliance needs are among the reasons it gave for not deleting them.

:::fact
The post on the cap gives the background: pull requests merged per month went from about 25 million in January 2023 to more than 90 million, about 3.6 times. Automatic exemptions based on an earlier merged contribution or account age, and ways to spot people who send offers to many repositories at once, are described as planned or being explored.
:::

:::guess
The effort of writing an offer seems to have worked as a natural filter. When an agent writes it, that effort almost disappears, while the effort of reading and deciding stays with people. The cap can be read as an attempt to rebuild the lost filter as a setting.
:::

## Tech stack

::techstack

The heart of GitHub is still one large Rails application.

:::fact
The official blog (April 6, 2023) described GitHub.com as a Ruby on Rails monolith of nearly two million lines, worked on daily by more than 1,000 engineers and deployed up to 20 times a day. Every Monday a pull request that moves Rails to its latest development version is opened automatically, and it ships the next day once the checks pass.
:::

In 2026 the company hurried to cut away, piece by piece, the parts of that one application that are used differently from the rest. The trigger was a wrong estimate.

:::fact
CTO Vlad Fedorov wrote on April 28, 2026 that a plan to raise capacity 10 times began in October 2025, but by February 2026 it was clear the design had to assume 30 times today's scale. The measures include moving webhooks out of MySQL, redoing the session cache and the authentication flows, isolating Git and Actions from other work, and moving performance-sensitive code from Ruby to Go. The stated order of priorities is availability first, then capacity, then new features.
:::

### Moving house on the run

There was a physical move as well, out of its own data centers and into Azure, the cloud of its parent Microsoft.

:::fact
According to Fedorov's post of August 20, Azure's share rose from 12% in May to about 58% of the platform's load and about half of Git operations. In the availability report for November (December 10), 46 of 51 MySQL primaries were in Azure, with the last expected to move in January. About 90% of requests to the core application go to a single region in the central United States. Since December 1 a region in the eastern United States has taken about 1%, with a target of roughly 30% of reads by the end of the year.
:::

Git data is especially hard to move, because every write needs agreement among copies that sit far apart.

:::fact
According to the official blog (October 21, 2026), GitHub chose to carry copies of its Git repositories to Azure first and change the system only once they had arrived. Most repositories have five copies, two of them in Azure. Waiting for a distant copy costs about 25 milliseconds each time and slowed writes down, so the unit on which the copies agree was narrowed from the whole repository to individual references such as branches. In internal testing, writes to different references saw 3 to 4 times the throughput.
:::

### Letting go of the disk

Beyond the move lies a plan to replace the storage design itself. It started in May and is called Project Rubicon.

:::fact
According to the official blog (November 5, 2026), durable state in the new design lives in only two places. Packs of Git objects go to Azure Blob Storage, and which branch points where is kept in a replicated log updated by compare-and-swap. The servers that answer requests are disposable, and their disks are just "a cache that can be rebuilt at any time." Tidying up the data runs in the background on separate servers. In an internal test 5,000 agents worked on one repository at the same time, and it took 7,200 pushes per second. Today's busiest repositories see at most dozens of writes per second.
:::

:::fact
The post also shows why it is preparing: daily requests to one repository went from 44 million in March to 181 million in May. The new design is in a limited private preview, with a broader rollout planned for early next year.
:::

:::guess
Building for 7,200 a second where dozens are enough looks less like a fix for today's congestion than a bet that usage will change: from a few people gathered around a repository to thousands of agents growing branches and throwing them away. Whether that happens, nobody knows yet.
:::

### The days it stopped

In a year of moving and surging use, outages piled up too.

:::fact
The longest came on August 17 and lasted 7 hours and 47 minutes. As Fedorov explained it, when usage hit a new peak, a component in the central US data center failed to scale and authentication began to fail. Clients retrying over and over added to the load. Actions had also failed on August 6. The post says neither was caused by a code or configuration change. It admits "we let you down," and reports adding more than 3 million CPU cores and 120 petabytes.
:::

:::fact
It has not ended there. The availability reports list eight incidents in October and five in November. On November 11 an outage of Azure Cosmos DB underneath left about 3.4 million Actions runs stuck waiting. April 23 brought a different kind of accident: a fault in the merge queue, which takes in several changes together, undid changes that had already gone in, affecting 658 repositories and 2,092 pull requests. No data was lost, but some default branches were left in an incorrect state, and not all of them could be repaired automatically.
:::

Some have decided to leave.

:::fact
Mitchell Hashimoto, the author of the terminal [Ghostty](/en/articles/ghostty), announced on April 28 that the project would move off GitHub. After keeping a journal and marking each day an outage got in the way of work, Hashimoto wrote that "Almost every day has an X." The post did not name the new home and said a read-only copy would stay on GitHub.
:::

:::fact
The programming language Zig moved earlier. In an official post on November 26, 2025, it announced that development had moved to the nonprofit Codeberg. It gave two main reasons: neglected bugs in Actions that hold up its automated tests, and the push for features such as filing issues with Copilot, which it says leads to more violations of Zig's no-AI policy. The GitHub repository stays as read-only, and donors are asked to move from GitHub Sponsors to another platform.

The Linux distribution Gentoo began accepting pull requests on Codeberg on February 16, 2026. According to It's FOSS, the reason was "mostly because of the continuous attempts to force Copilot usage for our repositories".
:::

:::guess
Publishing each month's incidents with causes and counts helps the people who depend on the service. But a detailed report is not the same as staying up. While 90% of the core application's requests go to one region, trouble in Azure there will likely be GitHub's trouble too. How fast the second region grows will probably decide how steady 2027 is.
:::

### The day it was robbed

:::fact
According to BleepingComputer, GitHub disclosed on May 20, 2026 that internal repositories had been stolen. A tampered version of the VS Code extension Nx Console had reached an employee's laptop and taken the credential used by GitHub's command-line tool. The extension itself had been compromised as a consequence of the supply-chain attack on TanStack's npm packages. The count, first given as about 3,800, was revised in December to about 4,300. The attackers also ran workflows in 11 internal repositories to pull out secrets.
:::

:::fact
GitHub also runs npm. Many supply-chain attacks begin with a stolen key being used to publish a fake version. On December 14 GitHub said it aims to end direct publishing with access tokens that bypass two-factor authentication on February 28, 2027, when the tokens concerned will expire automatically. Trusted publishing, which releases from CI without a stored key, staged publishing, where a maintainer approves each release with 2FA, and direct publishing with 2FA all remain available.
:::

:::fact
Chief information security officer Alexis Wales said there was no impact on data in customers' organizations or repositories. The company revoked the signing key used for updates to GitHub Enterprise Server, the product customers run on their own servers.
:::

:::guess
The way in was an extension of the kind developers use every day and a credential sitting on a laptop. Even the company that watches over the world's supply chain can be entered by that road. What users can take from it is probably to keep credentials short-lived and narrow. It is easier to check what a stolen key cannot do than to be sure it will never be stolen.
:::

## Business model

GitHub's income comes from monthly per-person fees paid by organizations, usage charges for computing and storage, and Copilot. What individuals can use for free has widened in steps.

:::fact
A change on April 14, 2020 gave free accounts private repositories with no limit on the number of people. At the same time Team went from $9 to $4 per user per month, and Pro from $7 to $4 per month.
:::

:::fact
The pricing page and documentation, checked on December 22, 2026, list the following.

| Plan | Price (per user, per month) | Included Actions minutes (private repositories, per month) | Packages storage |
|---|---|---|---|
| Free | $0 | 2,000 | 500 MB |
| Team | $4 | 3,000 | 2 GB |
| Enterprise | $21 | 50,000 | 50 GB |

Enterprise adds SAML single sign-on, an audit log API, a choice of where data is stored and a 99.9% uptime commitment. Pro, for individuals, includes 3,000 minutes and 2 GB.
:::

### A price cut, and a notice that never went away

:::fact
In December 2025 GitHub announced changes to Actions pricing for 2026. Its own runners became up to 39% cheaper from January 1, 2026, with the new rates already including a "platform charge" of $0.002 per minute. The same $0.002 was to apply from March 1 to runners that customers host themselves, but the company soon postponed that part to take time to re-evaluate its approach. The page gives no new date. Use in public repositories stays free.
:::

:::guess
The postponed charge captures GitHub's difficulty. Even when the computing happens on a customer's machine, managing the queue, keeping the logs and showing the results remains GitHub's work. If agents push those counts up, the gap widens between fees set by headcount and costs that rise with every run. The word chosen was postponed, not withdrawn, presumably because the charge may return in another form, but the company has not said so.
:::

:::fact
COO Kyle Daigle told GeekWire that developers should treat agent access as "a fundamentally different workload" and scale APIs for agents separately from people. Daigle also said GitHub is becoming "the store for anything that needs to be coded and needs some verification." Since January 2026 Daigle has also been Microsoft's chief marketing officer for developers.
:::

## The price of gathering in one place

GitHub is strong not only because its features are good. The code, the people, the checks and the history are all in the same place. Hosts such as [Vercel](/en/articles/vercel) and [Cloudflare](/en/articles/cloudflare) start work when something is pushed to GitHub. The same holds for agents, who find both the material and the means of checking it in one spot. The more gathers there, the more convenient it gets, and the more convenient it gets, the more gathers there.

The other side of that stood out in 2026. When it stops, everyone stops, and when someone gets inside, everyone wonders how far they got. The company's stated order is availability, capacity, then new features. Its monthly reports are where to check whether it keeps to that.

What users can do to prepare is unglamorous. Git was built so that everyone holds the full history. What would hurt to lose is less the code than the things that exist only there: the discussions in Issues, the steps of the checks, the keys used for releases. On a day GitHub is down, what could you carry on with, and what would stop? Write it out once, and you will see whether you are renting space there or living in it.
