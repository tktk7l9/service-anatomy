---
service: "Signal"
title: "Two Dates Is All a Subpoena Gets — Signal's Thorough Design of Not Having"
description: "Signal, the end-to-end encrypted messenger. A dissection of the design that pared data retention down until a government request can only yield a registration date and a last-connection date, the early migration to post-quantum PQXDH, and the economics of a nonprofit run by ~50 people (as of 2023) that projects needing ~$50 million a year by 2025 — from official blogs and public records."
lead: "What Signal can hand a court subpoena is an account registration date and a last connection date — two dates. Not because it refuses, but because by design it has nothing else. This is a dissection of the nonprofit messenger run by about 50 people on donations, which moved its cryptography ahead of the quantum era before almost anyone else."
category: consumer-app
tags: [messaging, encryption, privacy, nonprofit, open-source]
publishedAt: "2026-07-21"
updatedAt: "2026-12-23"
lastVerified: "2026-12-21"
serviceUrl: "https://signal.org/"
vendor: "Signal Technology Foundation"
origin: "US"
heroTheme: "signal"
scores: { product: 4.0, ux: 4.0, tech: 5.0, business: 3.5 }
techStack:
  - layer: "Encryption protocol"
    name: "Signal Protocol (PQXDH)"
    confidence: confirmed
    evidence: "Official blog (2023-09-19) states the key agreement protocol was upgraded to PQXDH, layering post-quantum CRYSTALS-Kyber onto the existing X25519 so an attacker must break both to compute keys"
    evidenceUrl: "https://signal.org/blog/pqxdh/"
  - layer: "Post-quantum KEM"
    name: "CRYSTALS-Kyber + X25519"
    confidence: confirmed
    evidence: "Official blog states the combination defends against Harvest Now, Decrypt Later attacks (collecting ciphertext today to decrypt with future quantum computers)"
    evidenceUrl: "https://signal.org/blog/pqxdh/"
  - layer: "Post-quantum ratchet"
    name: "SPQR + ML-KEM"
    confidence: confirmed
    evidence: "Official blog (2025-10-02) states Signal introduced the Sparse Post-Quantum Ratchet (SPQR), running alongside the existing Double Ratchet and mixing both keys into a \"Triple Ratchet\"; key encapsulation uses ML-KEM 768"
    evidenceUrl: "https://signal.org/blog/spqr/"
  - layer: "Core library"
    name: "libsignal + Rust"
    confidence: confirmed
    evidence: "Verified on the official GitHub repository (signalapp/libsignal) that the primary language is Rust (2026-09-28) — the cryptographic core shared across clients"
    evidenceUrl: "https://github.com/signalapp/libsignal"
  - layer: "Server"
    name: "Signal-Server + Java"
    confidence: confirmed
    evidence: "The official GitHub repository (signalapp/Signal-Server) is public; verified its primary language is Java (2026-09-28)"
    evidenceUrl: "https://github.com/signalapp/Signal-Server"
  - layer: "Website delivery"
    name: "Cloudflare"
    confidence: confirmed
    evidence: "Our own HTTP header observation (server: cloudflare, cf-cache-status, cf-ray; observed 2026-07-21 and unchanged on re-observation 2026-09-28)"
    evidenceUrl: "https://signal.org/"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Paid backups", monthly: 1.99 }
  note: "Messages and calls are free. You pay only to back up photos and videos, up to 100 GB."
  sourceUrls:
    - "https://techcrunch.com/2025/09/08/signal-introduces-free-and-paid-backup-plans-for-your-chats"
sources:
  - label: "Signal official blog: Signal is expensive (cost breakdown, ~$50M/year, 2023-11-16)"
    url: "https://signal.org/blog/signal-is-expensive/"
    accessedAt: "2026-09-28"
  - label: "Signal official blog: PQXDH — migrating to quantum-resistant key agreement (2023-09-19)"
    url: "https://signal.org/blog/pqxdh/"
    accessedAt: "2026-09-28"
  - label: "Signal official: Government Requests (full subpoena responses published — only registration date and last connection date available)"
    url: "https://signal.org/bigbrother/"
    accessedAt: "2026-12-21"
  - label: "Signal official blog: phone number privacy and usernames"
    url: "https://signal.org/blog/phone-number-privacy-usernames/"
    accessedAt: "2026-09-28"
  - label: "Signal official blog: Signal Protocol and Post-Quantum Ratchets (SPQR, Triple Ratchet, 2025-10-02)"
    url: "https://signal.org/blog/spqr/"
    accessedAt: "2026-09-28"
  - label: "Signal official blog: Signal is Serious About Protecting Your Privacy (defences against OS AI agents, 2026-11-20)"
    url: "https://signal.org/blog/protecting-your-privacy/"
    accessedAt: "2026-12-21"
  - label: "Help Net Security: Signal blocks AI assistants from peeking at your private messages (2026-11-23)"
    url: "https://www.helpnetsecurity.com/2026/11/23/signal-blocks-ai-assistants-screenshots/"
    accessedAt: "2026-12-21"
  - label: "Signal official blog (post index: 2026 posts on pinned messages, Automatic Key Verification and more)"
    url: "https://signal.org/blog/"
    accessedAt: "2026-12-21"
  - label: "TechCrunch: Signal introduces free and paid backup plans for your chats (2025-09-08)"
    url: "https://techcrunch.com/2025/09/08/signal-introduces-free-and-paid-backup-plans-for-your-chats"
    accessedAt: "2026-12-22"
  - label: "CyberInsider: Signal vows to leave European market if Chat Control becomes law"
    url: "https://cyberinsider.com/signal-vows-to-leave-european-market-if-chat-control-becomes-law/"
    accessedAt: "2026-12-22"
  - label: "Wikipedia: Chat Control (votes in 2026 and Regulation 2026/1881)"
    url: "https://en.wikipedia.org/wiki/Chat_Control"
    accessedAt: "2026-12-22"
  - label: "Patrick Breyer: Chat Control 2.0 Talks End Without Deal (2026-12-09, blog of a former MEP opposed to the bill)"
    url: "https://www.patrick-breyer.de/en/chat-control-2-0-talks-end-without-deal-eu-member-states-block-child-protection-law/"
    accessedAt: "2026-12-22"
  - label: "The Hacker News: FBI Warns Russian Intelligence Hackers Target Signal Backup Recovery Keys (2026-06-26)"
    url: "https://thehackernews.com/2026/06/fbi-warns-russian-intelligence-hackers.html"
    accessedAt: "2026-12-22"
  - label: "BleepingComputer: Signal adds security warnings for social engineering, phishing attacks (2026-05-12)"
    url: "https://www.bleepingcomputer.com/news/security/signal-adds-security-warnings-for-social-engineering-phishing-attacks/"
    accessedAt: "2026-12-22"
  - label: "A Digital Boom: Is Signal leaving Canada? (2026-12-17)"
    url: "https://adigitalboom.com/news/is-signal-leaving-canada/"
    accessedAt: "2026-12-22"
  - label: "CyberInsider: Canada passes controversial Bill C-22 (2026-12-10)"
    url: "https://cyberinsider.com/canada-bill-c-22-lawful-access-privacy/"
    accessedAt: "2026-12-22"
incidents:
  - date: "2026-06-26"
    kind: "takeover"
    summary: "The FBI and others warned of people posing as support who get users to paste the recovery key for their backups into a chat. An earlier warning in March said thousands of accounts worldwide had been compromised. Signal's encryption and app were not broken."
    advice: "Never give anyone the recovery key. If you did, create a new one in the settings and check \"Linked devices\" for any you do not know."
    sourceUrls:
      - "https://thehackernews.com/2026/06/fbi-warns-russian-intelligence-hackers.html"
---

## Service overview

Signal is a messenger with end-to-end encryption as the default. It is operated by the Signal Technology Foundation, a 501(c)(3) nonprofit with no advertising and no investors, funded by donations. Messages, calls, profiles, group data, contacts — the design goal is that the operator itself can access none of it.

:::fact
Signal's official government-requests page publishes the subpoenas and search warrants it has received, with its responses, in full — from the first documented case in 2016 to grand jury subpoenas from the US District Court for the District of Columbia in March and November 2026. It states that due to end-to-end encryption and data minimization, all Signal can provide under legal compulsion is the date and time an account registered and the last date it connected. Operating costs are also disclosed on the official blog (November 2023). As of 2023, annual costs were $1.3M for storage, $2.9M for servers, $2.8M for bandwidth and about $6M for SMS registration — about $14M for infrastructure in total — plus about $19M in labor for roughly 50 full-time staff. On top of that, the blog projects Signal will need roughly $50 million a year to operate by 2025.
:::

:::pull
Not "won't hand it over" — "doesn't have it." That a subpoena response shrinks to two dates is not a policy; it is a consequence of the architecture.
:::

Correction (December 22, 2026). Earlier versions said Signal had no paid tier, which was wrong. A paid backup at $1.99 a month, which also keeps photos and videos, began in September 2025.

Correction (September 28, 2026). The first version presented the storage, server, bandwidth, SMS and labor figures as the breakdown of "roughly $50 million a year by 2025," which was wrong. The blog's breakdown is annual cost as of 2023, and roughly $50 million is the projection for 2025 (the breakdown does not add up to $50 million). We also removed a comparison with other companies' headcount that we could not source.

::scorecard

## UX analysis

Signal's UX aims to make security something you never have to think about. Encryption is a premise, not a setting, and the experience matches an ordinary messenger.

- **Encryption is default, not opt-in.** Refusing to make security an "advanced setting" is what moved encrypted messaging from a specialist's tool to an everyday one.
- **It holds up as a normal app.** Stickers, voice and video calls, stories — Signal tracks mainstream messengers on features, rejecting the classic "secure but inconvenient" trade-off as product policy.
- **It is gradually letting go of the phone number.** With usernames, conversations can start without revealing a number — rebalancing the ease of contact-book sync against the exposure of a personal identifier.
- **The cost of metadata minimization shows.** Read receipts and profile sync sometimes behave more conservatively than competitors; the design of not-having occasionally surfaces as a lag in convenience.

:::fact
In a November 20, 2026 blog post, Signal announced defences against AI agents built into operating systems. According to Help Net Security, on iOS 27 a new "Block Siri AI" setting stops screenshots inside the app so Siri's AI cannot read messages, and on Android Signal turns on its "Screen security" setting automatically when an AI assistant such as Gemini tries to read the screen. On macOS, where the operating system offers no reliable way to block this, it advises excluding Signal in the Siri settings. President Meredith Whittaker wrote that AI agents integrated into the OS without such safeguards represent "an existential threat to privacy at the application layer."
:::

## Tech stack

::techstack

:::fact
In September 2023, Signal upgraded its key agreement to PQXDH, layering post-quantum CRYSTALS-Kyber over the existing X25519 curve so that an attacker must defeat both to compute keys — a preemptive move against Harvest Now, Decrypt Later attacks that collect ciphertext today for future quantum decryption.

In October 2025 the official blog went further, announcing a gradual rollout of the "Triple Ratchet," which runs a post-quantum Sparse Post-Quantum Ratchet (SPQR, using ML-KEM 768 for key encapsulation) alongside the existing Double Ratchet and mixes both keys — extending quantum resistance from the initial key agreement to the keys that keep updating throughout a conversation.

In August 2026 it added "Automatic Key Verification," which checks that no unexpected party sits in an end-to-end encrypted session, alongside comparing safety numbers. The implementations are public: libsignal, the cryptographic core shared across clients, is written in Rust, and Signal-Server in Java, both verifiable on the official GitHub.
:::

:::guess
Being among the first major messengers to move to post-quantum cryptography suggests Signal's true product is not the app but trust in the protocol. Since credibility with the cryptographic community is the source of both donations and adoption, falling behind on a cryptographic generation change would be a business risk in itself. Consolidating the core in Rust likewise reads as a choice dictated by this organization's particular risk structure: a single memory-safety flaw could destroy the trust everything rests on.
:::

## The encryption holds; people are deceived

:::fact
Warnings about hijacked Signal accounts kept coming in 2026. According to The Hacker News, the FBI and CISA said in March that phishing by attackers tied to Russian intelligence had already compromised thousands of accounts worldwide, and on June 26 they described a change in method. Someone posing as Signal support walks the target through turning on backups and pasting the recovery key into a chat. With that key, an attacker can read past messages and may take over the account. Neither Signal's encryption nor its app has been broken. Anyone who has shared a key is advised to generate a new one in Settings and to check Linked Devices for anything they do not recognize.
:::

:::fact
Signal responded on the screen as well. According to BleepingComputer, in May it added a "Name not verified" label for people who message directly, a label showing that there are no groups in common, and a confirmation before accepting a message from someone new. The app says on the spot that Signal will never ask for a registration code, PIN or recovery key.
:::

:::guess
The recovery key came with the backups introduced in 2025. The convenience of getting conversations back after losing a phone is the other side of the fact that anyone holding the key can get them back. The more consistently the operator holds nothing, the more the last line of defense gathers in the key in the user's hands, and attacks appear to be heading there.
:::

## Business model

Signal lives mainly on donations. It has no ads and sells no data. Its only paid feature is extra backup storage, introduced in September 2025.

:::fact
The official blog (November 2023) published a full cost breakdown, projecting roughly $50 million a year by 2025. In the 2023 breakdown, SMS verification alone runs about $6 million a year — far exceeding storage ($1.3M) or bandwidth ($2.8M). The organization runs on about 50 full-time staff, with labor costs around $19 million a year (both as of 2023).
:::

:::fact
In September 2025 Signal released its first paid feature. According to TechCrunch, it is a backup encrypted with a 64-character key made on the device before it is stored. The free tier keeps text (up to 100MB) and the last 45 days of photos and videos; for $1.99 a month, up to 100GB of all photos and videos can be kept. Signal says it charges in order to cover the cost of storage.
:::

:::guess
Publishing the entire cost structure is itself, arguably, the sales activity of a donation model. Having rejected surveillance advertising, transparency is the only lever left for creating a reason to pay — the offered exchange is "we don't monetize your data; in return you get to see our books." Whether $50 million a year can be sustained on donations is an open question, though: bandwidth and verification costs scale with users, meaning growth itself becomes a financial risk — a tension peculiar to nonprofit infrastructure.
:::

## When the law asks it to have

:::fact
In the EU, debate continues over what is commonly called "Chat Control," proposals to have messages scanned in order to find images of child sexual abuse. According to CyberInsider, Signal has said it will leave the European market if a law forces encrypted conversations to be scanned. According to Wikipedia's account of 2026, the temporary rule that lets providers scan voluntarily lapsed on April 3, returned in July as a new regulation (2026/1881), and runs until April 3, 2028. Negotiations on a permanent law ended without agreement on the night of December 8, 2026, according to the blog of Patrick Breyer, a former member of the European Parliament who opposes it, and may resume in 2027.
:::

:::fact
The same question has become real in Canada. On December 16, 2026, a law (Bill C-22) received Royal Assent there, allowing the government, among other things, to require designated providers to keep communications records for up to six months. According to A Digital Boom (December 17), Signal vice-president Udbhav Tiwari had told a House of Commons committee in June: "If we are ever forced to choose between betraying the people who rely on us and leaving a market, we will leave." The site found no new statement since the law passed, and there is no start date yet for the part that sets out providers' duties.
:::

:::guess
For Signal this debate appears to be less about price or features than about whether the product can exist. "We cannot hand it over because we do not have it" stops working the moment the law requires having it. The declaration that it would leave reads less as a threat than as the only answer left to an organization that decided first that it would not change the design.
:::

If our X vs. Bluesky comparison framed "transparency you can view" against "transparency you can exit," Signal's answer is a third kind: there is nothing to view in the first place. Pare the data down until a subpoena yields two dates, publish the books in full, move the cryptography ahead of the quantum era. Thorough not-having is the hardest form a promise can take — trust proven by architecture.
