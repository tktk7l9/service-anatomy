---
service: "Rex"
title: "Closed product, open seams: the server and two escape sequences inside Rex, the terminal from Ghostty's author"
description: "Rex is a terminal released to everyone on December 3, 2026 by Superlogical, the company of Mitchell Hashimoto and his cofounders. It merges a terminal app and a multiplexer and keeps the work on a server. It promises to be free, with no account and no telemetry; its source is closed, and how the company will earn money has not been explained. From public documents, this article dissects two open protocols (OSC 7501 for program status, OSC 7577 for resuming), the relationship with the open-source libghostty, the license terms, and the objections raised by Zellij's author."
lead: "Close the laptop and the work carries on; come back and you can see which piece is waiting for you. That is all Rex promises, and tmux and Herdr have been answering the same question. What differs is who makes it and what is left open. The foundation, libghostty, is MIT-licensed and free for anyone to use. The protocols between programs and the terminal are public. The source of Rex itself is not. Using the official documents and the license agreement, this article separates what is open, what is closed, and what has not been said yet. We have not tried Rex on a real machine."
category: dev-tool
tags: [ai, terminal, developer-tools]
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
expires:
  - date: "2027-03-31"
    claim: "Rex for Windows is in alpha with a public release expected early in 2027, and work on a Linux client is planned to start in 2027"
serviceUrl: "https://superlogical.com/rex"
vendor: "Superlogical, Inc."
origin: "US"
heroTheme: "rex"
scores: { product: 4.0, ux: 4.0, tech: 4.5, business: 2.5 }
techStack:
  - layer: "Terminal emulation"
    name: "libghostty"
    confidence: confirmed
    evidence: "The official documentation describes Rex's native app as built around the libghostty core"
    evidenceUrl: "https://www.superlogical.com/rex/docs/what-is-rex"
  - layer: "Process structure"
    name: "Client / server (Rex Server)"
    confidence: confirmed
    evidence: "The official documentation says the Rex Server runs the shells and programs and keeps their screens and history, and that the Mac, iOS and Windows apps and the rex command are clients that connect to it"
    evidenceUrl: "https://www.superlogical.com/rex/docs/what-is-rex"
  - layer: "Connections"
    name: "Unix domain socket / SSH / Tailscale"
    confidence: confirmed
    evidence: "The official documentation says a client can connect to several servers over a Unix socket, SSH or Tailscale. By default every server mode listens only on a local Unix socket"
    evidenceUrl: "https://www.superlogical.com/rex/docs/linux/server-modes"
  - layer: "Configuration and scripting"
    name: "Lua (init.lua)"
    confidence: confirmed
    evidence: "The official documentation says configuration lives in a single init.lua and that Lua scripts can react to events"
    evidenceUrl: "https://www.superlogical.com/rex/docs/what-is-rex"
  - layer: "Status reporting"
    name: "OSC 7501 (Program Status Protocol)"
    confidence: confirmed
    evidence: "Mitchell Hashimoto published the reasoning behind the protocol on October 6, 2026, saying it is implemented in libghostty and Rex"
    evidenceUrl: "https://mitchellh.com/writing/program-status-osc7501"
  - layer: "Resume hints"
    name: "OSC 7577 (Program Resume Protocol)"
    confidence: confirmed
    evidence: "The official documentation carries a draft of the specification, revised from 0.1 (2026-11-18) to 0.6 (2026-12-01)"
    evidenceUrl: "https://www.superlogical.com/rex/docs/build/program-resume"
  - layer: "Control API"
    name: "Rex Server API (JSON / JSON Schema)"
    confidence: confirmed
    evidence: "The official documentation says arguments and results are JSON and that each method's input and output are described with JSON Schema. It is called with rex api from the shell and rex.call from Lua"
    evidenceUrl: "https://www.superlogical.com/rex/docs/automate/server-api"
  - layer: "macOS updates"
    name: "Sparkle"
    confidence: likely
    evidence: "The official privacy document says the Mac app checks for updates about once a day but does not name the mechanism. A detailed third-party write-up (flaviocopes.com, updated 2026-12-17) says it is Sparkle"
sources:
  - label: "Rex official site (product page)"
    url: "https://superlogical.com/rex"
    accessedAt: "2026-12-22"
  - label: "Superlogical: Rex is available to everyone (2026-12-03)"
    url: "https://www.superlogical.com/updates/rex-available-to-everyone"
    accessedAt: "2026-12-22"
  - label: "Superlogical: Public testing is beginning (2026-10-05)"
    url: "https://www.superlogical.com/updates/public-testing-beginning"
    accessedAt: "2026-12-22"
  - label: "Superlogical: Vision"
    url: "https://superlogical.com/vision"
    accessedAt: "2026-12-22"
  - label: "Rex documentation: What is Rex"
    url: "https://www.superlogical.com/rex/docs/what-is-rex"
    accessedAt: "2026-12-22"
  - label: "Rex documentation: Session restore"
    url: "https://www.superlogical.com/rex/docs/features/session-restore"
    accessedAt: "2026-12-22"
  - label: "Rex documentation: Program Resume Protocol (draft of OSC 7577)"
    url: "https://www.superlogical.com/rex/docs/build/program-resume"
    accessedAt: "2026-12-22"
  - label: "Rex documentation: Server API"
    url: "https://www.superlogical.com/rex/docs/automate/server-api"
    accessedAt: "2026-12-22"
  - label: "Rex documentation: Server modes"
    url: "https://www.superlogical.com/rex/docs/linux/server-modes"
    accessedAt: "2026-12-22"
  - label: "Rex documentation: Privacy (list of network endpoints)"
    url: "https://www.superlogical.com/rex/docs/security/privacy"
    accessedAt: "2026-12-22"
  - label: "Rex documentation: Adopt Rex at work (progress on SOC 2 and others)"
    url: "https://www.superlogical.com/rex/docs/security/adopt-rex-at-work"
    accessedAt: "2026-12-22"
  - label: "Superlogical: Rex license agreement (EULA, updated 2026-12-18)"
    url: "https://www.superlogical.com/terms"
    accessedAt: "2026-12-22"
  - label: "Mitchell Hashimoto: Superlogical (2026-07-29)"
    url: "https://mitchellh.com/writing/superlogical"
    accessedAt: "2026-12-22"
  - label: "Mitchell Hashimoto: OSC 7501 — Program Status (2026-10-06)"
    url: "https://mitchellh.com/writing/program-status-osc7501"
    accessedAt: "2026-12-22"
  - label: "Notable Capital: Backing Mitchell Hashimoto again (2026-08-29)"
    url: "https://notablecap.com/blog/backing-mitchell-hashimoto-again-12-years-later"
    accessedAt: "2026-12-22"
  - label: "Zellij: on Rex being closed source (Aram Drevekenin, 2026-12-08)"
    url: "https://zellij.dev/news/rex-closed-source/"
    accessedAt: "2026-12-22"
  - label: "Zellij 0.46 release article (support for OSC 7501, 2026-11-11)"
    url: "https://zellij.dev/news/terminal-inbox-session-previews/"
    accessedAt: "2026-12-22"
  - label: "GitHub: herdrdev/herdr-app README (support for OSC 7577)"
    url: "https://github.com/herdrdev/herdr-app"
    accessedAt: "2026-12-22"
  - label: "GitHub: herdrdev/herdr-core README (support for OSC 7501)"
    url: "https://github.com/herdrdev/herdr-core"
    accessedAt: "2026-12-22"
  - label: "Flavio Copes: a detailed look at Rex (third party, updated 2026-12-17)"
    url: "https://flaviocopes.com/rex/"
    accessedAt: "2026-12-22"
---

Whenever a new terminal appears, people compare speed and looks. That is not where Rex gets interesting. The part that draws the screen is open source that anyone can use, the conventions between programs and the terminal are public specifications, and the same person is behind both. The product assembled from them, however, does not publish its source. Where does the shared property end and the company's begin? This article follows that line.

## Service overview

Rex combines a terminal app and a multiplexer (a tool that switches between several terminals on one screen and keeps work alive after you disconnect) in one product. The official documentation calls it a new type of terminal. It is made by a company called Superlogical. One of its cofounders is Mitchell Hashimoto, who also cofounded HashiCorp and wrote [Ghostty](/en/articles/ghostty).

:::fact
According to the official documentation, Rex has two parts. The Rex Server runs the shells and programs, keeps each terminal's screen and history, and carries on with no app connected. The clients are the apps for Mac, iOS and Windows (alpha) and the `rex` command. One client can connect to several servers. Work is organized into sessions, which group related work; windows, which are tabs; and blocks, which are panes. Each has an ID that does not change.
:::

:::fact
According to the official announcements, public testing began on October 5, 2026, and on December 3 Rex became available to everyone with no waitlist, invitation or account. The announcement says that just under 140,000 people had been invited by then and that tens of thousands use it daily (both are the company's own figures, with no explanation of how they were counted). It requires macOS 15 or later, or iOS 26 or later on iPhone and iPad. The server also runs on Linux, FreeBSD and Windows. The Windows app is in alpha with a public release expected early in 2027, and work on a Linux app is planned to start in the new year.
:::

:::fact
Hashimoto announced the company on July 29, 2026 and wrote that its first product would be a terminal multiplexer. The official Vision page lists the other cofounders as Jack Pearkes, HashiCorp's first employee and later its VP of Engineering; Alasdair Monk, formerly VP of Design at Vercel; and Hector Simpson. Its slogan is "the multiplexer for all work," and it sets out an order: build an excellent multiplexer, make it composable, then make it safe to operate in production.
:::

:::pull
The part that draws the screen is open. The conventions with programs are open. What is closed is only the product assembled from the two.
:::

::scorecard

## UX analysis

We have not installed or tried Rex. What follows is an analysis of the design described in the official documents, not an assessment of how it feels or how fast it is.

- **"Which one is waiting" is the axis of the list**. According to the product page, sessions are sorted into working, waiting on you, and done. The list is organized by whether a person is needed, not by tab order.
- **A distant machine is treated like the local one**. You connect to a remote server over SSH or [Tailscale](/en/articles/tailscale), and the page describes a shared clipboard, file transfer by drag and drop, and port forwarding.
- **No account to create**. Neither the client nor the server needs an account, and the server sits on your own machine. Your work is not entrusted to the company's servers.
- **There is an iPhone and iPad app**. The October test started on the Mac, but the iOS app became available together with the general release in December. It connects to the same server and opens the same sessions.

The sorting does not come from reading text on the screen and guessing. Programs report their own state. This is the center of Rex's design.

:::fact
In an article dated October 6, 2026, Hashimoto described OSC 7501, an escape sequence with which a program inside a terminal reports its own state. The states include idle, working, done, blocked (because of a permission, a question or authentication) and error, and the article says it is implemented in libghostty and Rex. The same article cites Herdr as an example of the existing approach of inferring state from what is on the screen, and explains that the protocol is meant to make such inference unnecessary.
:::

The documents are also detailed about what comes back after a restart.

:::fact
According to the official documentation (Session restore), closing and reopening an app brings sessions back as they were, with their full history. When the server restarts, sessions, tabs and panes return with their labels; only programs that reported how to resume, or that match a resume rule, are started again, and the rest open a shell in the last working directory. Claude Code resumes if you have installed the hook with `rex skill setup`. For Codex, OpenCode, Gemini CLI, Copilot CLI and Crush, the document says rules exist but nothing reports yet, so they do not resume at present. Rex tries to resume a program only once.
:::

:::fact
The same document says that saved session files are readable only by the server's account, but that they are not encrypted and that saved commands may contain secrets. Encryption is described as planned.
:::

:::guess
Putting what you can expect and what does not work yet on the same page appears helpful to readers who want to entrust long-running work to a tool. At the same time, both the sorting and the resuming depend on other programs reporting to the terminal. How well Rex works is presumed to depend not only on Rex itself but on how widely the surrounding programs adopt these conventions.
:::

## Tech stack

::techstack

:::fact
The official documentation says Rex's native app is built around the libghostty core. libghostty is Ghostty's terminal emulation and rendering split out as a library, published under the MIT license. In his July article, Hashimoto wrote that Superlogical would build on the same MIT-licensed components available to everyone and would contribute shared terminal improvements upstream. The official documents we read do not say which language Rex itself is written in.
:::

There are three ways to run the server. The difference is whether one person uses it, a team shares one workspace, or several people log in to one machine with their own accounts.

:::fact
According to the official documentation (Server modes), a Personal server runs as your own account and needs no root privileges. A Shared server runs as a dedicated `rex` account, and everyone in the group can see and type into every session. A Login server runs as root, identifies people by their local account or Tailscale login, and passes only permitted people through to a server under their own account; out of the box, nobody can log in. By default, all modes listen only on a local Unix socket. Windows supports only the Personal server.
:::

:::fact
The other public specification is OSC 7577, the Program Resume Protocol. According to the draft in the official documentation, a program tells the terminal the command that would resume it, and the terminal can run that command after a restart. The terminal hands each program a secret token through an environment variable, and reports must carry a hash that mixes in the token, so that displayed text or a remote host cannot create resume records on its own. The specification says that resumption "is a hint, not a guarantee."
:::

:::fact
The official privacy document says Rex has no usage analytics, no crash reporting of its own, and no account or license checks, and it lists the hosts Rex contacts. With default settings, the server and the `rex` command make no outbound connections. The Mac and Windows apps check for updates about once a day, which sends the IP address and a user agent to the company's server. The document also says that update checks on the Mac cannot be turned off.
:::

:::fact
The specifications are already used outside Rex. Zellij added an "attention inbox" that collects OSC 7501 reports in version 0.46 on November 11, 2026. [Herdr](/en/articles/herdr), which works in the same field, says in the README of its new background program herdr-core that it uses only the states reported through OSC 7501 and does not guess from screen text. The README of Herdr's desktop app links to Rex's official documentation to explain OSC 7577.
:::

:::guess
Spreading the two specifications more widely than the product appears to make sense. When a terminal reads the screen and guesses, it has to be fixed each time another program's screen changes. If the reporting side and the receiving side share the same convention, that work disappears. A convention, though, is useful only once many programs use it. Adoption by competing terminals is presumed to benefit Rex as well.
:::

## Business model

Rex is free, and how the company will earn money has not been shown yet. What is public is what it will not earn from.

:::fact
The October 5 announcement says "Rex is and will always be free" and that the clients and servers themselves will not be directly monetized. On commercialization, it says "We're not ready to share our commercialization plan today" and that the company would talk more about it before the stable public release. The December 3 announcement answers the question of price with "Nothing. Rex is free and always will be." In what we read, we found no explanation of how the company will earn revenue.
:::

:::fact
The money comes from investors. In an article dated August 29, 2026, Notable Capital wrote that it led the seed round. The Vision page also names Amplify Partners and individuals including Armon Dadgar (cofounder of HashiCorp), Patrick Collison (Stripe), Tobias Lütke (Shopify), Guillermo Rauch (Vercel) and Aaron Levie (Box). Neither page gives an amount.
:::

:::fact
The license agreement (EULA, updated December 18, 2026) allows you to install and use Rex on your devices for any lawful purpose, personal or commercial. It also describes the source code as the company's trade secret, and does not allow using the software to build a competing product or distributing it to third parties for commercial purposes. Its section on fees sets payment terms for choosing a "Paid Upgrade," but as of our check we could not find a product that corresponds to one. The governing law is that of California.
:::

Preparation for companies is under way. The official documentation has a chapter on adopting Rex at work, which lists the progress of each item: SOC 2 is in progress, an independent review is in progress, and policy configuration through device management (MDM) is complete.

:::guess
Free clients and servers, preparation for corporate administration and audits, and the third stage of the Vision, "safe to operate in production": put side by side, these suggest a model that earns not from individuals but from administration and access control when an organization runs Rex on many machines. HashiCorp, the company Hashimoto cofounded earlier, also layered enterprise features on top of open-source tools. This is an inference from how the public documents line up; the company has not announced it.
:::

## Between the open parts and the closed product

The release of Rex also drew questions from others working in the same field. Both sides have written publicly, so here they are next to each other.

:::fact
In an article dated December 8, 2026, Zellij's author Aram Drevekenin pointed out that Rex is closed source, is backed by venture capital, and has not presented a business plan. The article also argues that because the person with the final say over libghostty is a founder of the company that makes Rex, the nonprofit structure alone cannot prevent the library's direction from leaning toward the company's needs. The same article gives credit for OSC 7501. Zellij is itself a terminal multiplexer, so this is the view of a competitor.
:::

:::fact
Hashimoto's side of the explanation is in the July article that announced the company. It says that Ghostty was donated to a nonprofit in 2025, that "its mission, governance, license, technical goals, and roadmap do not change," and that "I have no intention of ever commercializing Ghostty." It also describes libghostty as a shared component also used by software outside Superlogical, such as Turborepo. Neither that article nor the official Rex documents we read say whether Rex's source will be published.
:::

:::guess
The two explanations do not necessarily contradict each other. Ghostty's trademark and intellectual property have moved to a nonprofit, and libghostty remains under the MIT license. The concern appears to be less about ownership than about priorities, meaning which features get built first. The evidence an outsider can check is presumed to be how libghostty's development proceeds in public from here, and how many of the improvements Rex needed make their way back upstream.
:::

For users, the summary is simple. What you entrust to Rex is a terminal running on your own machine, not a company's server. There is no telemetry, and if you stop, you can go back to another terminal. In exchange, there is currently no path to inspect what is inside, or to take it over if development stops. The next thing to watch is when, and in what form, the company presents its plan for revenue.
