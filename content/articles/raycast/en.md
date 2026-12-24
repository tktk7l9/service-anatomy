---
service: "Raycast"
title: "Chosen for being light, it took the heavier road — Raycast 2.0's four runtimes and AI billed by the credit"
description: "Raycast spread as a Mac launcher that calls up anything from the keyboard. With version 2.0 on August 25, 2026, it stopped being all Swift and rebuilt its interface with web technology. We dissect, from public information, why it chose neither Electron nor Tauri, its own admission that memory use rose from about 200–300 MB to 350–450 MB, how extensions are guarded, the features that became paid after the beta, September's move to credits and the users who objected, and what happens to what you type into its AI."
lead: "A launcher is a tool you call up and dismiss within seconds, so being light and fast is the value itself. Raycast was chosen in that field for its careful, Mac-only build. Then in 2026 the company replaced its own foundation. It rebuilt the interface with web technology and put a number on the extra memory it costs. What it gained was Windows, speed of development, and room for AI. What did it give up, and what is it trying to protect? We read that from the technical documents it published and from its changing prices. We have not tested the product ourselves."
category: dev-tool
tags: [ai, ai-agent, developer-tools, productivity, subscription]
publishedAt: "2026-12-22"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
expires:
  - date: "2027-03-31"
    claim: "The official manual advises Enterprise plan users not to update to v2 for now"
serviceUrl: "https://www.raycast.com"
vendor: "Raycast"
origin: "GB"
heroTheme: "raycast"
scores: { product: 4.5, ux: 4.5, tech: 4.5, business: 3.5 }
techStack:
  - layer: "macOS shell"
    name: "Swift / AppKit"
    confidence: confirmed
    evidence: "The official technical post says the macOS host app is written in Swift with AppKit"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "Windows shell"
    name: "C# / .NET 8 / WPF"
    confidence: confirmed
    evidence: "The official technical post says the Windows host app is written in C# with .NET 8 and WPF"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "Interface"
    name: "React"
    confidence: confirmed
    evidence: "The official technical post says the interface is one React and TypeScript project shared by both systems, with a separate entry point per window"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "Language (interface and backend)"
    name: "TypeScript"
    confidence: confirmed
    evidence: "The official technical post says TypeScript is used for the interface, the Node backend and extensions"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "Rendering"
    name: "WKWebView / WebView2"
    confidence: confirmed
    evidence: "The official technical post says it uses WKWebView on macOS and WebView2 on Windows"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "Backend and extensions"
    name: "Node.js"
    confidence: confirmed
    evidence: "The official technical post says one long-lived Node process handles database access and runs extensions"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
  - layer: "Shared data layer and file search"
    name: "Rust"
    confidence: confirmed
    evidence: "The official technical post says the data layer shared with the iOS app, the sync schema shared with the server, and the file indexer are written in Rust"
    evidenceUrl: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Pro", monthly: 10, yearly: 96 }
    - { name: "Pro+", monthly: 20 }
    - { name: "Max", monthly: 50 }
  note: "Clipboard history, snippets and window management stay free. You pay for the AI and for syncing."
  sourceUrls:
    - "https://manual.raycast.com/billing.md"
sources:
  - label: "Raycast: A Technical Deep Dive Into the New Raycast (2026-05-14)"
    url: "https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast.md"
    accessedAt: "2026-12-22"
  - label: "Raycast: The New Raycast (public beta announcement, 2026-05-14)"
    url: "https://www.raycast.com/blog/the-new-raycast.md"
    accessedAt: "2026-12-22"
  - label: "Raycast: macOS 2.0 changelog (2026-08-25)"
    url: "https://www.raycast.com/changelog/macos/2-0"
    accessedAt: "2026-12-22"
  - label: "Raycast: macOS changelog (through 2026-12-18)"
    url: "https://www.raycast.com/changelog/macos"
    accessedAt: "2026-12-22"
  - label: "Raycast manual: What’s New in Raycast for Mac V2"
    url: "https://manual.raycast.com/new-in-v2.md"
    accessedAt: "2026-12-22"
  - label: "Raycast: Why We’re Changing How Raycast AI Is Priced (2026-09-10)"
    url: "https://www.raycast.com/blog/changing-how-raycast-ai-is-priced"
    accessedAt: "2026-12-22"
  - label: "Raycast manual: billing"
    url: "https://manual.raycast.com/billing.md"
    accessedAt: "2026-12-22"
  - label: "Raycast manual: Raycast AI Privacy & Security"
    url: "https://manual.raycast.com/ai/raycast-ai-privacy-security.md"
    accessedAt: "2026-12-22"
  - label: "Raycast developer docs: extension security"
    url: "https://developers.raycast.com/information/security"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Raycast raises $30M (2024-09-25)"
    url: "https://techcrunch.com/2024/09/25/raycast-raises-30m-to-bring-its-mac-productivity-app-to-windows-and-ios"
    accessedAt: "2026-12-22"
  - label: "iFun.de: users angered by the new AI pricing (2026-09-14, in German)"
    url: "https://www.ifun.de/raycast-veraergert-nutzer-mit-neuem-ki-preismodell-288857/"
    accessedAt: "2026-12-22"
  - label: "MacGeneration: Raycast 2 and the users it displeases (2026-08-20, in French)"
    url: "https://www.macg.co/logiciels/2026/08/raycast-2-une-mise-jour-majeure-qui-fait-le-plein-dia-et-fache-les-puristes-310469"
    accessedAt: "2026-12-22"
  - label: "Magica: Raycast 2.0 makes AI a paid layer (2026-08-25)"
    url: "https://magica.com/news/raycast-v2-byok-local-models-pro-only"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "All plans (models provided by Raycast)"
      use: none
  note: "The official manual says what you type is not used to train AI models, and that its agreements with model providers prohibit it too. If you connect your own API key or account, the rules of that provider apply. AI features can be switched off entirely."
  sourceUrls:
    - "https://manual.raycast.com/ai/raycast-ai-privacy-security.md"
---

When a tool grows, its makers have to question the foundation at some point. Raycast began as a small input field for opening apps, doing sums and looking back through what you had copied. Today conversations with AI, notes, dictation and file search all fit into the same field. The 2026 rebuild was the company's answer to the question of how to carry that weight.

## Service overview

Raycast is software you call up with a shortcut key: type a few characters into a field and you can do anything from launching an app to operating your company's internal tools. What is missing can be added with extensions that users write.

:::fact
The company started in London in 2020. Its founders are Thomas Paul Mann (CEO) and Petr Nikolaev (CTO), both former Facebook engineers. According to TechCrunch (September 25, 2024), it raised a $30 million Series B led by Atomico, after two earlier rounds totalling $17.7 million. At the time it had 30 employees, "hundreds of thousands" of daily users and more than 20,000 developers building extensions. We found no 2026 user count in the official documents we read.
:::

:::fact
Version 2.0 entered public beta on May 14, 2026 and was released on August 25. According to the official manual, it needs macOS Tahoe on Apple silicon, or Windows 10 or later. On macOS the 2.0 update replaces 1.0. Enterprise plan users are advised not to update for now.
:::

Features have kept arriving almost every week since. They head in two directions at once: having an AI of its own, and being used by other people's AI.

:::fact
According to the changelog, version 2.13 on November 18 added "Raycast MCP", which lets agents such as Claude, Codex and Cursor call Raycast's functions. Version 2.14 on November 27 let Raycast's AI control a browser: open pages, fill in forms, and read tabs and history. Version 2.18 on December 18 introduced Raycast Agents, a separate free app for handing over coding work.
:::

:::pull
What it gave up was memory; what it got was Windows. The company published the exchange with the numbers attached.
:::

::scorecard

## UX analysis

We have not tried Raycast. This is a reading of the design described in the official documents, not a review of how it feels or how fast it is.

- **One way in**. However many features are added, everything starts from the same field. In 2.0, files, folders and contacts can be found there too, and quick questions to AI and longer chats now share one form of input.
- **Hands stay on the keyboard**. You can bind a single tap of a modifier key such as `fn`, and even tell the left and right modifiers apart.
- **Copies keep their form**. Clipboard history keeps every original format, not only the text.
- **The core works for free**. Clipboard history, snippets and window management remain free. Version 2.10 on October 28 also removed the limit on the number of notes in the free plan.

:::fact
File search stopped relying on Spotlight, which is built into macOS, and moved to Raycast's own index. According to the technical post, a separate process written in Rust reads the disk directly, builds the index and follows changes. On Windows it reads the NTFS area that holds the list of files directly, and handles whole drives in seconds.
:::

:::guess
The more features are added, the more the single field becomes both a strength and a burden. If everything starts in the same place, there is little to remember. But guessing whether the characters typed are an app name, a file name or a question for AI gets harder. Version 2.16 on December 11 placed small widgets above the search results, which can be read as a try in the opposite direction from before: showing something before you type.
:::

## Tech stack

::techstack

Inside the company, the 2.0 rebuild was called "X-Ray". It has published the reasons, the options it compared and the trouble it ran into in one long article.

:::fact
According to the technical post (May 14, 2026, by Nikolaev and Mann), there were four main reasons for the rebuild: the wish to reach Windows, growing compile times, more and more screens that were hard to build with AppKit, and the difficulty of hiring people who develop for the Mac. Building separately for each system was rejected because it doubles the work, and because the future of Windows' own interface frameworks looked uncertain. Electron was passed over because fine integration with the system is hard and the company wanted to use the WebKit built into macOS; Tauri because it gives less control over the native shell and was still young at the time.
:::

What it chose was to write only the shell for each system and share the inside.

:::fact
According to the same post, the shell is Swift on macOS and C# on Windows. The interface inside is a single React project, drawn with the web view built into each system. Extensions and data access are handled by a long-lived Node process. The data layer, shared with the iOS app, and the file indexer are written in Rust. The post admits that with four runtimes, tracking down bugs has become harder.
:::

:::fact
It published memory figures too. In a typical scenario, 1.0 used about 200–300 MB and 2.0 uses about 350–450 MB. With the main window hidden, the breakdown is about 120–200 MB for the web view, 150–200 MB for Node and 40 MB for the Swift shell. The company measures with macOS's `phys_footprint` value and explains that Activity Monitor counts shared parts twice.
:::

Left alone, an interface written with web technology behaves like a web page. The work of hiding that takes up the second half of the post.

:::fact
WebKit on macOS slows down windows that cannot be seen. Instead of closing its window, Raycast makes it transparent and keeps it waiting as if it were visible, so that it appears at once when called. To avoid blank areas when the window grows, the web view inside is kept at the expanded size from the start. The post goes down to loading the emoji font at launch so that the emoji list is not late.
:::

:::guess
The post appears to double as an explanation to users and a call to developers. The objection that "building with the web makes it heavy and unnatural" could be foreseen before the release. MacGeneration in France reported on August 20 that some users worry about smoothness and memory. By giving the added memory as a number first, and writing out one by one the steps that remove the unnatural feel, the company presumably meant to hold that debate on its own ground.
:::

### How extensions are guarded

:::fact
According to the developer documentation, every extension is open source and is listed only after staff and volunteers have reviewed it. When running, each gets its own separated environment inside a single Node process and talks to Raycast only through a defined interface. But file access and networking are "not further sandboxed". Places such as the Documents folder or screen recording follow the permission that macOS has given to Raycast. Automated analysis for dangerous code is described as planned.
:::

:::guess
The center of the protection appears to be openness and human eyes more than a technical wall. Put the other way, the wider the permission you give Raycast, the wider the one you hand to the extensions you install, because permission is granted per app and not per extension. Removing extensions you no longer use is probably the surest protection on the user's side.
:::

## Business model

The field is free; AI and sync are paid. In 2026 both the boundary and the way of counting moved.

:::fact
According to the official manual (checked December 22, 2026), there are four levels for individuals: Free, Pro ($10 a month, $96 a year), Pro+ ($20 a month) and Max ($50 a month). Monthly AI credits are, in order, none, 500, 3,000 and 7,500. For teams there are Pro at $15 per person a month, Pro+ at $25 and Max at $65, plus a free plan with up to five shared commands. Unused credits disappear after 60 days.
:::

:::fact
With the release of August 25, dictation and AI chat, free during the beta, became Pro features. According to a Magica article of the same day, bringing your own API key is part of Pro as well. Free users received a one-time allowance of 2,000 words of dictation in version 2.15 on December 3.
:::

On September 10, the way AI is counted changed.

:::fact
According to the official blog, AI moved from flat-rate use to spending monthly credits. Subscription prices stayed the same, the former Advanced AI add-on was renamed Pro+, and Max was added. The reasons given are that requests to AI have changed from single questions to work in many steps, which costs more, and that the company cannot absorb the cost the way large model makers can. On Pro you can also connect your own Claude or ChatGPT subscription.
:::

:::fact
Germany's iFun.de (September 14, 2026) reported the objections: the terms changed in the middle of annual subscriptions, people who already pay a model company still need a paid Raycast plan, and some reported using 1,000 credits in under 24 hours. The company said annual subscribers would get 50% more credits until their term ends.
:::

:::guess
The same move has run through companies that build developer tools on other companies' models, such as [Warp](/en/articles/warp) and [Cursor](/en/articles/cursor): start at a flat rate, then count by volume once use gets heavy. The difficulty particular to Raycast may be that the field itself is useful enough for free. People who do not accept the AI terms can stay and simply not use the AI. Writing that AI "can be completely disabled" is considerate, and it also appears to keep those people on as free users.
:::

## Where what you give the AI stays

People type anything into that field. So there is more reason than with other tools to care where the text you hand to AI goes.

:::fact
The official manual says "Your data is not used to train AI models", and that for the models Raycast provides, its agreements prohibit the providers from training on it. Raycast does not log what you type and keeps only information such as the amount used. As a rule nothing stays with the providers either, with exceptions: Mistral AI and xAI keep content for 30 days, and so do Anthropic's Claude Fable 5.1 and 5.2 and Claude Opus 5.6. The page does not describe what happens when you connect your own API key.
:::

:::guess
Listing the exceptions down to the model name helps the person choosing: if you put work into it, you can choose a model by the days it keeps your text, not only by how clever or cheap it is. But if you connect your own subscription to save credits, the protection changes to that of the subscription. That a way of saving money is also the point where the promise changes hands is easy to overlook.
:::

For Raycast, 2026 was a year of showing the maker's own constraints without hiding them: it had to get heavier to reach Windows, and it could not absorb the cost of AI. Neither is welcome news to users, but the reasons and the numbers are public. The question that remains is how many people feel the field has become useful enough to be worth the extra 150 MB and the credits.
