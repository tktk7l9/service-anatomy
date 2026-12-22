---
service: "Tailscale"
title: "It keeps the roster, not the traffic — what Tailscale held on to after opening its client and its relays"
description: "Tailscale joins your own computers, servers and cloud machines into something like one private network. The devices talk to each other directly; the company holds only the public keys and the rules on who may connect to what. We dissect the NAT traversal built on WireGuard, the DERP relays, the April 2026 move to per-seat pricing, nine partial outages in one month, 19 security bulletins, Aperture for AI agents, and tailcat, which works without an account, all from public information."
lead: "Say VPN company and people picture a business that carries your traffic. Tailscale is built the other way around, to carry as little as possible. Devices connect directly, and only when they cannot does the traffic pass through a relay that is unable to read it. The source of both the client and the relay is public. So what do customers pay for? The answer is the roster: who owns which device, and what each may reach. In August 2026 the company even gave away a tool that does without that roster. We go through what it let go of and what it kept. We have not tested the product ourselves."
category: dev-tool
tags: [vpn, security, identity, developer-tools, ai-agent]
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
lastVerified: "2026-12-22"
expires:
  - date: "2027-04-07"
    claim: "Customers from before the April 8, 2026 pricing change keep their plan and price for at least 12 months; check the notice on what follows"
serviceUrl: "https://tailscale.com"
vendor: "Tailscale Inc."
origin: "CA"
heroTheme: "tailscale"
scores: { product: 4.5, ux: 4.5, tech: 4.5, business: 4.0 }
techStack:
  - layer: "Encryption and tunnels"
    name: "WireGuard (wireguard-go)"
    confidence: confirmed
    evidence: "The official blog says the data plane is built on WireGuard, using wireguard-go, the userspace version written in Go"
    evidenceUrl: "https://tailscale.com/blog/how-tailscale-works"
  - layer: "Client language"
    name: "Go"
    confidence: confirmed
    evidence: "Security bulletin TS-2026-013 says client v1.104.2 was rebuilt with Go 1.27.3"
    evidenceUrl: "https://www.tailscale.com/security-bulletins"
  - layer: "Direct connections"
    name: "STUN / ICE (NAT traversal)"
    confidence: confirmed
    evidence: "The official blog says it uses STUN and ICE to connect nodes behind NATs that have no open inbound ports"
    evidenceUrl: "https://tailscale.com/blog/how-tailscale-works"
  - layer: "Relays"
    name: "DERP (Designated Encrypted Relay for Packets)"
    confidence: confirmed
    evidence: "The official blog describes these as its own relays for when UDP is blocked: they forward already encrypted traffic over HTTPS and have no way to decrypt it"
    evidenceUrl: "https://tailscale.com/blog/how-tailscale-works"
  - layer: "Customer-run relays"
    name: "Tailscale Peer Relays"
    confidence: confirmed
    evidence: "The official blog (February 18, 2026) announces general availability of a feature that turns any node into a relay"
    evidenceUrl: "https://tailscale.com/blog/peer-relays-ga"
  - layer: "Sign-in"
    name: "OAuth 2.0 / OpenID Connect / SAML (external identity providers)"
    confidence: confirmed
    evidence: "The official blog says login is outsourced to OAuth2, OIDC or SAML providers"
    evidenceUrl: "https://tailscale.com/blog/how-tailscale-works"
  - layer: "Kubernetes integration"
    name: "Tailscale Kubernetes operator"
    confidence: confirmed
    evidence: "Security bulletins TS-2026-018 and TS-2026-019 cover the API server proxy of its Kubernetes operator"
    evidenceUrl: "https://www.tailscale.com/security-bulletins"
sources:
  - label: "Tailscale: How Tailscale works (2020-03-20)"
    url: "https://tailscale.com/blog/how-tailscale-works"
    accessedAt: "2026-12-22"
  - label: "Tailscale: Control and data planes (docs)"
    url: "https://tailscale.com/docs/concepts/control-data-planes"
    accessedAt: "2026-12-22"
  - label: "Tailscale: NAT traversal improvements, part 1 (2025-10-15)"
    url: "https://tailscale.com/blog/nat-traversal-improvements-pt-1"
    accessedAt: "2026-12-22"
  - label: "Tailscale: Peer Relays general availability (2026-02-18)"
    url: "https://tailscale.com/blog/peer-relays-ga"
    accessedAt: "2026-12-22"
  - label: "Tailscale: Making Tailscale faster (2026-09-22)"
    url: "https://tailscale.com/blog/making-tailscale-faster"
    accessedAt: "2026-12-22"
  - label: "Tailscale: Hypergrowth isn’t always easy (on the outages, 2026-01-21)"
    url: "https://tailscale.com/blog/hypergrowth-isnt-always-easy"
    accessedAt: "2026-12-22"
  - label: "Tailscale: what is open source (David Crawshaw, 2022-09-20)"
    url: "https://tailscale.com/blog/opensource"
    accessedAt: "2026-12-22"
  - label: "Tailscale: Tailcat (Brad Fitzpatrick, 2026-08-31)"
    url: "https://tailscale.com/blog/tailcat"
    accessedAt: "2026-12-22"
  - label: "Tailscale: privacy and anonymity (Avery Pennarun, 2025-08-06)"
    url: "https://tailscale.com/blog/tailscale-privacy-anonymity"
    accessedAt: "2026-12-22"
  - label: "Tailscale: Security Bulletins"
    url: "https://www.tailscale.com/security-bulletins"
    accessedAt: "2026-12-22"
  - label: "CIRCL: TS-2025-004 (tailnets on shared domains, 2025-05-27)"
    url: "https://cve.circl.lu/vuln/ts-2025-004"
    accessedAt: "2026-12-22"
  - label: "Tailscale: Pricing v4 (2026-04-08)"
    url: "https://tailscale.com/blog/pricing-v4"
    accessedAt: "2026-12-22"
  - label: "Tailscale: pricing page"
    url: "https://tailscale.com/pricing/"
    accessedAt: "2026-12-22"
  - label: "Tailscale: pricing FAQ"
    url: "https://tailscale.com/docs/reference/faq/pricing"
    accessedAt: "2026-12-22"
  - label: "Tailscale: Aperture general availability (2026-08-26)"
    url: "https://tailscale.com/blog/aperture-ga"
    accessedAt: "2026-12-22"
  - label: "Tailscale: Series C announcement (2025-04-08)"
    url: "https://tailscale.com/blog/series-c"
    accessedAt: "2026-12-22"
  - label: "BetaKit: Tailscale nears 40,000 paid business customers (2026-07-21)"
    url: "https://betakit.com/?p=408034"
    accessedAt: "2026-12-22"
  - label: "Dealroom: Avery Pennarun on Tank Talks (2026-12-04)"
    url: "https://dealroom.co/news/talk-1JOYQ1956Ug-tailscales-avery-pennarun-ai-agents-now-sign-up-for-tailscale-on-their-o/"
    accessedAt: "2026-12-22"
  - label: "Wikipedia: Tailscale (founders and funding history)"
    url: "https://en.wikipedia.org/wiki/Tailscale"
    accessedAt: "2026-12-22"
---

You want to reach your home PC while you are out. You want to use the company database without putting it on the internet. Both are old wishes, and the answer has long been a VPN. What Tailscale changed is not the strength of the encryption: its foundation, WireGuard, is open source that anyone can use. What it changed is who takes on the chore of handing out the keys. This article looks at how it takes that on, and at the responsibility that came with it.

## Service overview

Tailscale joins the devices you register into something like one private network. The network for each user or company is called a "tailnet". Install the app on a PC, a phone, a server or a cloud machine, sign in, and it can reach the other devices in the same tailnet wherever they are.

:::fact
Tailscale is a company in Toronto, Canada, that started in 2019. Wikipedia lists four founders: Avery Pennarun, David Crawshaw, David Carney and Brad Fitzpatrick. The name is said to come from Google's 2013 paper "The Tail at Scale". Pennarun is the CEO.
:::

:::fact
According to BetaKit (July 21, 2026), it was nearing 40,000 paid business customers, about double the number in November 2025. It has two million monthly active users and about 300 employees. It does not disclose revenue, but its CEO says sales are on track to double in 2026, as they have every year since the 2019 launch.
:::

It shares the word VPN with [NordVPN](/en/articles/nordvpn) and [Surfshark](/en/articles/surfshark) but not the purpose. Those send your traffic through the company's servers so the sites you visit do not learn where you are. Tailscale connects your own devices to each other, and it is not a tool for hiding who you are.

:::fact
In an official blog post of August 6, 2025, Pennarun wrote that Tailscale is not an anonymity tool but an "identity-centric network". What the company can see is your login identity, device names, IP addresses, and which device connected to which and when. What it cannot see is the content of the traffic, or DNS queries other than internal names. Diagnostic logs are sent by default and can be stopped with the `--no-logs-no-support` option, at the cost of less help from support. For anonymity, the post points readers to other tools such as Tor.
:::

:::pull
What it carries is keys and permissions, not traffic. So when it stops, the devices already connected keep talking.
:::

::scorecard

## UX analysis

We have not tried Tailscale. This is a reading of the design described in the official documents, not a review of how it feels to use.

- **No new password to remember**. Sign-in is left to an account you already have: Google, Apple, GitHub, or the identity service your company uses. You never create a password for Tailscale.
- **The e-mail domain decides whether you are personal or business**. According to the pricing FAQ, a public domain such as Gmail or Apple puts you on the free Personal plan, while a custom domain is treated as business use and starts a 14-day Enterprise trial.
- **It does not ask how to connect**. The app tries the options and decides whether to go direct or through a relay. As a rule, there is no moment when you open your router's settings.
- **The free plan is the size of a family**. Since the April 2026 change, the free Personal plan covers up to six people. The number of devices is not limited. It is for non-commercial use only.

Telling organizations apart by domain cuts the work of signing up, but it also opened an unexpected hole.

:::fact
According to security bulletin TS-2025-004 (May 27, 2025), at e-mail providers the company did not know to be public, users who were strangers to each other were put into one tailnet as if they worked for the same company. A Reddit post on May 22 brought it to light. Of the 166,488 domains it had seen, 664 were affected, and 534 of those had been split up earlier. The company said it was not aware of any abuse. It turned on user approval by default for new tailnets, so an administrator has to accept each person who joins.
:::

:::guess
The shortcut "same domain, same company" is right almost every time, as long as you keep a list of the big providers such as Gmail and Outlook. The hole was in the small e-mail services missing from the list. What a convenient assumption leaves open when it fails appears to be a question that any design built on identity has to face.
:::

## Tech stack

::techstack

Tailscale combines a mesh with a star. The traffic is a mesh; the management is a star.

:::fact
According to the official post "How Tailscale works" (March 20, 2020), devices connect directly to each other through encrypted tunnels. Setting that up by hand for 10 devices takes 90 separate endpoint configurations. So only the exchange of keys is gathered in one place. Each device makes its own pair of keys and leaves just the public one with the "coordination server". The post calls this server "a shared drop box for public keys" and says it carries virtually no traffic. The private key "never, ever leaves its node".
:::

The hard part is connecting devices directly when they sit behind home routers or company firewalls.

:::fact
According to the official blog (October 15, 2025), every connection starts through the company's own relay, DERP, while the client looks for a direct path in the background and switches when it finds one. In typical conditions, well over 90% of connections end up direct (an internal measurement; the conditions are not described in detail). DERP runs over HTTPS, so it gets through most networks. What it relays is already encrypted, and it has no way to decrypt it.
:::

:::fact
When a direct connection is impossible, speed depends on where the relay is and how much it can carry. Peer Relays, generally available since February 18, 2026, let customers turn their own devices into relays, on every plan including the free Personal one. The base speed is improving too: the official blog (September 22, 2026) says a change in how small packets are handled made many configurations about 5% faster.
:::

:::guess
Letting customers place their own relays appears to bring speed to them and lighter costs to the company. Traffic that cannot go direct used to pass through the company's relays, and the busier those got, the heavier each additional free user became. It can be read as extending the design of not carrying traffic to the remaining share of under 10%.
:::

### When the control tower stops

If traffic does not pass through the company's servers, does an outage there matter? The answer: what is connected stays connected, but nothing can be changed.

:::fact
In an official blog post of January 21, 2026, Pennarun acknowledged nine periods of partial downtime, or perhaps slowness, in the previous month. Most were resolved within an hour. In the example of January 5, part of the servers was taken offline during maintenance, and for about 24 minutes a small number of tailnets saw delays and could not perform administrative actions. Devices already connected hold their peers' information themselves and keep communicating. What stops working is adding or removing devices, changing permissions, and logging in to the admin console. "This was an outage, and we're not trying to downplay it," the post says.
:::

:::fact
The weak point was that a device restarted during an outage lost its peers' information and could not connect. According to the official blog of September 22, each device now also keeps the list of peers on disk, so a device that starts while the control plane is slow or unreachable can still connect.
:::

### Where the fixes cluster

:::fact
The official security bulletins page lists 19 entries numbered for 2026 as of December 2. Sorted by subject by this site, six concern Tailscale SSH, four concern Serve and Funnel, which expose services on a device, and two concern the Kubernetes integration: 12 in all. TS-2026-009 of July 13, for example, let someone use a username starting with "-" to get a root SSH session that the rules forbade. TS-2026-019 of December 2 allowed one device to pose as another in the Kubernetes integration, and was fixed in 1.106.3.
:::

:::guess
The number does not by itself mean danger. A company that numbers and publishes every problem it finds will have a longer list. What can be read from it is where the entries lean: the fixes cluster less in the encrypted tunnels than in the features added on top, which log people in by identity and expose internal services. Organizations that use Tailscale SSH or Serve appear to have more reason to apply updates early.
:::

## Business model

Revenue is a monthly fee based on the number of people. On April 8, 2026, it moved from charging by usage to charging by seat.

:::fact
According to the official pricing page (checked December 22, 2026), Personal is free for up to six people, for non-commercial use. Standard is $8 per user per month, Premium $18, and Enterprise is quoted individually. No plan limits the number of devices that people use. Devices tied to a role rather than a person, such as servers, are included up to 50, then cost $1 a month each. Using Mullvad's VPN exits is an add-on at $5 a month per five devices.
:::

:::fact
According to the official blog and the pricing FAQ, the change ended Personal Plus, the paid plan for individuals, and folded it into the free Personal plan, and turned Starter into Standard. The price per seat rose slightly from Starter, while Premium stayed the same. Existing customers can keep their plan and price for at least 12 months. The reasons given are that customers want bills they can predict, and that buyers compare it with competitors that charge by seat.
:::

:::fact
The money comes from investors. The Series C of April 8, 2025, led by Accel, raised $160 million. A write-up of a podcast interview puts the valuation at $1.5 billion. According to BetaKit, the company could become profitable in under a year on its current balance sheet, but is considering raising more to grow faster.
:::

### Users who never take a seat

In the very year it moved to seats, users who never take a seat multiplied: AI agents.

:::fact
Aperture gathers the paths that people and agents at a company use to reach AI into one place, and became generally available on August 26, 2026. Users no longer need to be handed API keys, and which models and tools each may use is decided by the same access rules as the tailnet. What agents do is logged. Model usage can be bought inside Aperture, or you can bring your own subscriptions and keys.
:::

:::fact
According to a write-up of an interview published on December 4, Pennarun said that agents have begun signing up for Tailscale on their own, and that in October alone 12,000 companies with their own domains became paying customers (the company's account, not confirmed by a third party). A single prompt can bring 10,000 agents to life for a short time, and per-seat pricing breaks down there, he said. The pricing page already counts "minutes" for short-lived devices: Personal and Standard include 1,000 a month, and Premium 10,000.
:::

:::guess
The April change tidied pricing into counting people. Barely half a year later, the CEO himself is talking about the limits of that count. The item that counts short-lived devices by the minute can be read as the seed of the next pricing. It may be heading for two meters, seats for people and time for agents, but the company has not announced that.
:::

## What it let go of, and what it did not

Finally, the line between open and closed. Tailscale has put a good part of its business where anyone can use it.

:::fact
According to the official blog of September 20, 2022, the core of the client and DERP are open source, and the Linux and Android apps are open down to the interface. Closed are the interface parts for Windows, macOS and iOS, and the coordination server. The reasons given for not opening the server are that it holds a lot of experimental and old code that is costly to maintain, and that the company wants to run it so customers do not have to. As for Headscale, an independent reimplementation of that server by outsiders, the post says the company hired its principal maintainer and will keep supporting it.
:::

:::fact
On August 31, 2026, Brad Fitzpatrick released tailcat. It uses only Tailscale's data path to pass data between two devices, with no account, login or administrator. You give the other side a short address containing a public key by some other means. When a direct connection is impossible, it uses a relay that the company provides at limited speed, or one you run yourself. The official blog calls it "Tailscale without Tailscale, by Tailscale".
:::

:::guess
Tailcat shows from behind what the product is. The technology for connecting can be given away. To connect two machines once, handing over an address is enough. A roster becomes necessary when people come and go, devices multiply, and someone has to explain later who may enter where. The coordination server the company kept appears to be less the core of the technology than the place where that chore is taken on.
:::

Whether to choose Tailscale is not settled by comparing encryption. The foundation is open WireGuard, which you can set up yourself, and with Headscale you can run the management yourself too. The question is whether you can hand over the roster. The one you would hand it to publishes the number of its outages and the numbers of the holes it has fixed. Whether that reads as reassuring or worrying is something to weigh against the work of running the same thing yourself.
