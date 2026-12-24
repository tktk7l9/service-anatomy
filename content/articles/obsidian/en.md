---
service: "Obsidian"
title: "Files Outlive Apps — How a Small Team Built Obsidian, the Notes You Actually Own"
description: "Obsidian stores everything in local Markdown files, took no investor money, and became a global note-taking app with a team of fewer than ten. We dissect the 'file over app' philosophy and the free-core + Sync/Publish revenue structure."
lead: "In a decade when note-taking apps rushed to the cloud, Obsidian bet the other way. Your data stays on your disk as plain Markdown files the company cannot read. We dissect how a zero-investor team of fewer than ten built a global product out of that one conviction."
category: productivity
tags: [markdown, local-first, electron, plugins, note-taking]
publishedAt: "2026-07-16"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://obsidian.md/"
vendor: "Obsidian"
origin: "CA"
heroTheme: "obsidian"
scores: { product: 4.5, ux: 4.0, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Desktop app"
    name: "Electron"
    confidence: confirmed
    evidence: "Official changelog continuously records installer Electron updates (e.g., v1.15.1 on November 12, 2026 updated to Electron v43.8.9)"
    evidenceUrl: "https://obsidian.md/changelog"
  - layer: "Editor engine"
    name: "CodeMirror"
    confidence: confirmed
    evidence: "Official changelog records updates (e.g., v1.13.1 'Upgraded CodeMirror to the latest version')"
    evidenceUrl: "https://obsidian.md/changelog"
  - layer: "Data format"
    name: "Local Markdown files"
    confidence: confirmed
    evidence: "Official principles state data is stored on your device, inaccessible to the company"
    evidenceUrl: "https://obsidian.md/about"
  - layer: "Extensibility"
    name: "Community plugin API (JavaScript)"
    confidence: confirmed
    evidence: "Official community plugin directory"
    evidenceUrl: "https://obsidian.md/plugins"
  - layer: "Sync"
    name: "Obsidian Sync (E2E encryption)"
    confidence: confirmed
    evidence: "Pricing page states end-to-end encryption and version history"
    evidenceUrl: "https://obsidian.md/pricing"
  - layer: "Official site delivery"
    name: "Cloudflare / Fastly"
    confidence: confirmed
    evidence: "Our own HTTP header observation (cf-ray coexisting with x-served-by: cache-nrt… / via: varnish; 2026-07-16, unchanged when re-observed on 2026-09-28)"
    evidenceUrl: "https://obsidian.md/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Sync (between devices)", yearly: 48 }
    - { name: "Publish (one site)", yearly: 96 }
  note: "The app itself is free, even for work. You pay only for syncing and publishing."
  sourceUrls:
    - "https://obsidian.md/pricing"
sources:
  - label: "Obsidian official site"
    url: "https://obsidian.md/"
    accessedAt: "2026-09-28"
  - label: "Obsidian About (team, principles, funding policy)"
    url: "https://obsidian.md/about"
    accessedAt: "2026-12-21"
  - label: "Obsidian Pricing (free scope, Sync/Publish/Catalyst/Commercial)"
    url: "https://obsidian.md/pricing"
    accessedAt: "2026-12-21"
  - label: "Obsidian Changelog (primary record of Electron/CodeMirror updates)"
    url: "https://obsidian.md/changelog"
    accessedAt: "2026-12-21"
  - label: "Elastic Security Labs: Phantom in the vault (2026-04-14)"
    url: "https://www.elastic.co/security-labs/phantom-in-the-vault"
    accessedAt: "2026-12-22"
  - label: "Obsidian Help: Plugin security"
    url: "https://obsidian.md/help/plugin-security"
    accessedAt: "2026-12-22"
  - label: "Obsidian: Privacy"
    url: "https://obsidian.md/privacy"
    accessedAt: "2026-12-22"
  - label: "Is It Training on Me?: Obsidian (checked 2026-12-13)"
    url: "https://isittrainingonme.com/app/obsidian/opt-out/"
    accessedAt: "2026-12-22"
  - label: "GIGAZINE: Obsidian overhauls plugin distribution and review (2026-05-13)"
    url: "https://www.gigazine.net/gsc_news/en/20260513-obsidian-plugin-future"
    accessedAt: "2026-12-23"
  - label: "Obsidian blog: Sync audits by Cure53 and Trail of Bits (2026-05-13)"
    url: "https://obsidian.md/ja/blog/cure53-tob-sync-audits/"
    accessedAt: "2026-12-23"
aiTraining:
  plans:
    - name: "Local notes, and Sync with its default encryption"
      use: none
    - name: "Sync with standard encryption"
      use: unstated
  note: "Notes stay on your device and the company cannot read them. If you use a plugin that connects to an outside AI, that service's terms apply."
  sourceUrls:
    - "https://obsidian.md/privacy"
    - "https://isittrainingonme.com/app/obsidian/opt-out/"
---

While Notion and Evernote spent a decade moving everything into the cloud, Obsidian chose the opposite — keep everything in files on your own machine — and became a global product for it. This is a dissection of a note-taking app run by fewer than ten people (plus one office cat) with zero venture capital.

## Service Overview

Obsidian manages local Markdown files in a plain folder called a Vault. Notes connect through `[[links]]`, growing into a networked graph of knowledge.

:::fact
According to the official About page, the company was founded in 2020 by Shida Li and Erica Xu, with Steph Ango (kepano) as the current CEO. The page lists seven team members (as of December 21, 2026: two co-founders, the CEO, three in engineering, and one in customer success), and the site states it is "100% supported by our users, not investors." Its five principles are Yours / Durable / Private / Malleable / Independent, including the statement that your data is stored on your device, inaccessible to the company. The app is free for both personal and commercial use.
:::

:::fact
That your notes are local files also matters for AI training. The official privacy page says all data is saved on your device and never sent to its servers. With Sync, the default end-to-end encryption means even the Obsidian team cannot read your notes. According to Is It Training on Me? (checked December 13, 2026), if you choose standard encryption instead, the company holds the key, and its documents do not mention training. If you add a plugin that connects to an outside AI, that service's terms apply.
:::

:::pull
Apps eventually die. Files remain — Obsidian's value proposition is not a feature but a redefinition of ownership.
:::

::scorecard

## UX Analysis

Obsidian's UX cannot be measured with the usual "ease of use" ruler.

- **Ownership is the core of the UX.** Notes are not records in a vendor's database; they are .md files on your disk. The anxieties of shutdowns, price hikes, and terms changes are structurally absent — and that trust in the tool is what produces decade-scale usage.
- **Local speed.** Search, links, and the graph respond instantly, offline. Against network-bound note apps, the difference becomes decisive past a few thousand notes.
- **Malleability.** Community plugins and themes let users rebuild it into their own instrument — from task management to Zettelkasten. Software rarely offers the experience of a tool that its user cultivates.
- **The weakness is the steep entrance.** Raw Markdown, countless settings, an ocean of plugins — for beginners it can be a tool that "doesn't tell you what to do." Paid cloud sync is also friction for mobile-first casual users.

Obsidian deliberately abandons universal comfort and goes all-in on people who want to grow their tools — and that very trade-off produces its intensely devoted community.

## Tech Stack

::techstack

:::fact
The desktop app is built on Electron and the editor on CodeMirror — both verifiable in the official changelog's update records. As of December 21, 2026 the latest desktop release is 1.16.1 (December 9), and since October the app has added a Kanban view for Bases (1.14), a reworked Mermaid renderer (1.15), a reader view built on Defuddle, the same content extraction engine as Web Clipper (1.16.0), and a native mobile interface (1.16.0). The Sync add-on states end-to-end encryption, meaning plaintext notes never sit on the company's servers. Our observation of the official site found Cloudflare and Fastly (varnish/cache-nrt) traces coexisting.
:::

:::guess
Storing data as plain Markdown files reads less like a technical choice than a business strategy: deliberately driving switching costs toward zero (any other tool can open your notes at any time) and retaining users through trust instead of lock-in. Opening the plugin API in JavaScript likewise functions as leverage — thousands of community developers compensating for a small development team.
:::

## When a tool you can reshape becomes the way in

:::fact
On April 14, 2026, Elastic Security Labs described a method that abuses Obsidian plugins to deliver remote-control malware it calls PhantomPulse. The targets were people in finance and cryptocurrency. The attackers posed as an investment firm, made contact on LinkedIn, moved the conversation to a Telegram group and had the target log in to a shared vault. If the target then turned on syncing of community plugins, commands planted in the legitimate Shell Commands plugin ran when the vault was opened. According to Elastic, the attack does not exploit a flaw in Obsidian but abuses features as intended. Syncing a vault cannot by itself install a plugin, and the one intrusion Elastic observed was stopped partway. According to the official help, Obsidian starts in Restricted Mode, which does not run community plugins, and a plugin that has been turned on can read files on the computer, connect to the internet and even install other programs.
:::

:::fact
A month later, in May 2026, Obsidian rebuilt how plugins are distributed (GIGAZINE, May 13, 2026). Since 2020 the community had made more than 4,000 plugins and themes with over 120 million downloads, and manual review by a small team could no longer keep up. Every submission, and every new version, now goes through automated checks for policy, code quality, known vulnerabilities and malware, and each plugin page shows a safety scorecard. A label showing whether a plugin uses the network, files or the clipboard is planned.

The company has also published two outside audits of its Sync service (official blog, May 13, 2026). Cure53's audit, finished in October 2024, found one medium and four low-severity issues. Trail of Bits' audit, finished in December 2025, found 11. The auditors verified the fixes, and three remaining issues are documented, with what is left explained.
:::

:::guess
Plugins that can go as far as running commands are what makes Obsidian a tool of one's own, and the same power serves abuse just as well. In practice, not turning them on in a vault handed over by someone else is probably the line that protects.
:::

## Business Model

The core stays free; the operation runs entirely on optional purchases.

:::fact
Per the pricing page: the app is free for personal and commercial use. Paid offerings are Sync for cross-device synchronization ($4/month billed annually), Publish for hosting notes as websites ($8/site/month billed annually), Catalyst for early beta access ($25 one-time), and an optional commercial license ($50/user/year).
:::

:::guess
The structure appears designed so that agreement with the philosophy is itself the reason to pay. Sync and Publish pinpoint exactly the weaknesses of local-first (multi-device, sharing) without competing with the free core. The absence of VC money constrains growth speed, but as collateral for the principle of answering to no one but users, it converts into competitive strength. Working backwards from a team of fewer than ten, the P&L plausibly sustains itself on hundreds of thousands of paying users — no more needed.
:::

Files outlive apps. To the growing anxiety of the AI era — where should my knowledge live? — Obsidian gives the most conservative answer, which is precisely what makes it the most forward-looking one.
