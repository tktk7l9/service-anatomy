---
service: "Herdr"
title: "It stopped reading the screen and started trusting reports: the two months in which Herdr went from a tool inside the terminal to desktop and phone apps"
description: "Herdr is an open-source tool that hands coding agents, terminals and all, to a background server. In late October 2026 it published a new background program, herdr-core, and a desktop app, and in November it added apps for iPhone, iPad and Android. The terminal version that began in March (Herdr TUI) remains as a separate line. From the public repositories and official material, we dissect the shift from inferring state from screen text to using only what programs report, how telemetry is handled, the $6M raise, and the Herdr Cloud page that is no longer there."
lead: "You close the laptop and the agent that had been running for six hours is gone. Herdr started from that single problem. Its answer was the same structure as tmux, where a server owns the terminals and screens attach and detach later, plus a layer that read the screen to tell which agent had stopped. A little over half a year later, Herdr rebuilt that layer. The new Herdr does not read the screen; it trusts only what programs report about themselves. We check what changed and what stayed using only public material and source code. We have not tried the product hands-on."
category: dev-tool
tags: [ai, terminal, rust, open-source, developer-tools]
publishedAt: "2026-10-01"
updatedAt: "2026-12-24"
lastVerified: "2026-12-22"
serviceUrl: "https://herdr.dev/"
vendor: "Herdr, Inc."
origin: "TR"
heroTheme: "herdr"
scores: { product: 4.0, ux: 4.0, tech: 4.0, business: 2.5 }
techStack:
  - layer: "Implementation language"
    name: "Rust"
    confidence: confirmed
    evidence: "The public repository herdrdev/herdr is primarily Rust (about 94% by bytes per the GitHub languages API). The README also says \"one rust binary, no electron\""
    evidenceUrl: "https://github.com/herdrdev/herdr"
  - layer: "New background program"
    name: "herdr-core (hc)"
    confidence: confirmed
    evidence: "The README of the public repository herdrdev/herdr-core describes it as running programs and coding agents in terminals that stay alive after you leave, and says it draws nothing itself. It is written in Rust; the latest version is 0.1.23 of December 1, 2026"
    evidenceUrl: "https://github.com/herdrdev/herdr-core"
  - layer: "Status reporting"
    name: "OSC 7501 (Program Status Protocol)"
    confidence: confirmed
    evidence: "The herdr-core README states that it stores what is reported through OSC 7501, does not guess from screen text, and does not recognize agent brands"
    evidenceUrl: "https://github.com/herdrdev/herdr-core"
  - layer: "herdr-core API"
    name: "JSON-RPC 2.0 / OpenRPC"
    confidence: confirmed
    evidence: "schema/README.md in the repository says a connection starts as JSON-RPC 2.0 with one message per line and that the whole API is published as one OpenRPC document. Its status is \"preview\""
    evidenceUrl: "https://github.com/herdrdev/herdr-core/blob/master/schema/README.md"
  - layer: "Desktop app UI"
    name: "GPUI"
    confidence: confirmed
    evidence: "The Cargo.toml of the public repository herdrdev/herdr-app (v0.1.21) lists gpui (gpui-pre 0.3.14) as a dependency"
    evidenceUrl: "https://github.com/herdrdev/herdr-app/blob/master/Cargo.toml"
  - layer: "Desktop app extensions"
    name: "QuickJS (JavaScript mods)"
    confidence: confirmed
    evidence: "The Cargo.toml of the in-repo crate herdr-shell describes it as a scriptable mod runtime for GPUI and notes that QuickJS is the only script engine implemented"
    evidenceUrl: "https://github.com/herdrdev/herdr-app/blob/master/crates/herdr-shell/Cargo.toml"
  - layer: "TUI rendering"
    name: "ratatui / crossterm"
    confidence: confirmed
    evidence: "The v0.9.3 Cargo.toml lists ratatui 0.30 and crossterm 0.29 as dependencies"
    evidenceUrl: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/Cargo.toml"
  - layer: "Terminal emulation"
    name: "libghostty-vt (vendored)"
    confidence: confirmed
    evidence: "The Cargo.toml of the in-repo crate crates/ghostty-vt describes itself as \"Herdr's binding to its vendored libghostty-vt\". The desktop app has its own bindings to the same library, ghostty-sys"
    evidenceUrl: "https://github.com/herdrdev/herdr/blob/v0.9.3/crates/ghostty-vt/Cargo.toml"
  - layer: "PTY"
    name: "portable-pty (vendored) / ConPTY on Windows"
    confidence: confirmed
    evidence: "Cargo.toml pins portable-pty 0.9.0 and patches it to the in-repo vendor/portable-pty. For Windows, the official docs state that Herdr uses ConPTY"
    evidenceUrl: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/Cargo.toml"
  - layer: "Async runtime"
    name: "tokio"
    confidence: confirmed
    evidence: "The v0.9.3 Cargo.toml lists tokio 1 (rt-multi-thread, process, io-util and others) as a dependency"
    evidenceUrl: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/Cargo.toml"
  - layer: "Control API of the terminal version"
    name: "NDJSON over Unix domain socket / Windows named pipe"
    confidence: confirmed
    evidence: "The official docs (Socket API) state that it is newline-delimited JSON over a local socket: a Unix domain socket on Unix and a named pipe on Windows. The schema can be printed with herdr api schema"
    evidenceUrl: "https://herdr.dev/docs/socket-api/"
  - layer: "Server update without downtime"
    name: "PTY master FD transfer via SCM_RIGHTS"
    confidence: confirmed
    evidence: "The official blog (2026-05-27) states that the old server duplicates the PTY master file descriptors and sends them to the new server over a private Unix socket. The docs present it as an experimental feature, herdr update --handoff"
    evidenceUrl: "https://herdr.dev/blog/live-updates-without-killing-your-terminal-processes/"
  - layer: "Connecting machines"
    name: "SSH (OpenSSH)"
    confidence: confirmed
    evidence: "The official docs describe placing saved SSH machines in one window, requesting SSH compression, and sharing an OpenSSH connection"
    evidenceUrl: "https://herdr.dev/docs/connecting-machines/"
  - layer: "Distribution"
    name: "GitHub Releases / install.sh / Homebrew / mise / Nix"
    confidence: confirmed
    evidence: "The official docs cover the install script, Homebrew, mise, Nix, and manual download. GitHub Releases carry binaries for Linux (x86_64 / aarch64), macOS (x86_64 / aarch64), and Windows (x86_64)"
    evidenceUrl: "https://herdr.dev/docs/install/"
  - layer: "Documentation site"
    name: "Astro / Starlight"
    confidence: confirmed
    evidence: "In our own observation (2026-10-01 UTC), the HTML of herdr.dev/docs/ carried generator meta tags for Astro v5.18.1 and Starlight v0.36.3"
    evidenceUrl: "https://herdr.dev/docs/"
  - layer: "Site delivery"
    name: "Cloudflare"
    confidence: likely
    evidence: "In our own observation (2026-10-01 UTC), responses from herdr.dev returned server: cloudflare and cf-ray, and the name servers were ns.cloudflare.com. We found no official statement on which Cloudflare product serves the site"
sources:
  - label: "Herdr official site (home page and FAQ)"
    url: "https://herdr.dev/"
    accessedAt: "2026-12-22"
  - label: "Herdr official site: Herdr TUI"
    url: "https://herdr.dev/tui/"
    accessedAt: "2026-12-22"
  - label: "Herdr official site: Herdr for iPhone, iPad and Android"
    url: "https://herdr.dev/mobile/"
    accessedAt: "2026-12-22"
  - label: "GitHub: herdrdev/herdr-app (README, changelog, Cargo.toml)"
    url: "https://github.com/herdrdev/herdr-app"
    accessedAt: "2026-12-22"
  - label: "GitHub: docs/security.md in herdrdev/herdr-app (telemetry, updates, what mods can do)"
    url: "https://github.com/herdrdev/herdr-app/blob/master/docs/security.md"
    accessedAt: "2026-12-24"
  - label: "GitHub: herdrdev/herdr-core (README, changelog, Cargo.toml)"
    url: "https://github.com/herdrdev/herdr-core"
    accessedAt: "2026-12-22"
  - label: "GitHub: docs/security.md in herdrdev/herdr-core (trust boundary)"
    url: "https://github.com/herdrdev/herdr-core/blob/master/docs/security.md"
    accessedAt: "2026-12-24"
  - label: "DevelopersIO: trying the Herdr desktop app and herdr-core (third-party hands-on, 2026-11-04)"
    url: "https://dev.classmethod.jp/en/articles/reona-herdr-app-herdr-core/"
    accessedAt: "2026-12-22"
  - label: "Herdr official: agent-guide.md (guide for agents)"
    url: "https://herdr.dev/agent-guide.md"
    accessedAt: "2026-10-02"
  - label: "Herdr official docs: Concepts"
    url: "https://herdr.dev/docs/concepts/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Agents"
    url: "https://herdr.dev/docs/agents/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Integrations"
    url: "https://herdr.dev/docs/integrations/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Session state and restore"
    url: "https://herdr.dev/docs/session-state/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: How to work with Herdr"
    url: "https://herdr.dev/docs/how-to-work/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Connecting machines"
    url: "https://herdr.dev/docs/connecting-machines/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Agent automation"
    url: "https://herdr.dev/docs/agent-automation/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Socket API"
    url: "https://herdr.dev/docs/socket-api/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Plugins"
    url: "https://herdr.dev/docs/plugins/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Marketplace"
    url: "https://herdr.dev/docs/marketplace/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Install Herdr"
    url: "https://herdr.dev/docs/install/"
    accessedAt: "2026-10-01"
  - label: "Herdr official docs: Windows support"
    url: "https://herdr.dev/docs/windows-beta/"
    accessedAt: "2026-10-01"
  - label: "Herdr official: Compare (comparison table with other tools)"
    url: "https://herdr.dev/compare/"
    accessedAt: "2026-10-01"
  - label: "Herdr official: Herdr Cloud (a waitlist on October 1, the same content as the home page on December 22)"
    url: "https://herdr.dev/cloud/"
    accessedAt: "2026-12-22"
  - label: "Herdr official blog: Herdr is joining Y Combinator. The runtime stays open. (2026-08-06)"
    url: "https://herdr.dev/blog/herdr-is-joining-y-combinator/"
    accessedAt: "2026-10-01"
  - label: "Herdr official blog: Herdr raised a $6M seed. We're hiring. (2026-09-08)"
    url: "https://herdr.dev/blog/herdr-raised-a-seed/"
    accessedAt: "2026-10-02"
  - label: "Herdr official blog: Connecting the machines (2026-09-07)"
    url: "https://herdr.dev/blog/connecting-the-machines/"
    accessedAt: "2026-10-01"
  - label: "Herdr official blog: Ten agents, three clients, 95% less CPU (2026-08-03)"
    url: "https://herdr.dev/blog/ten-agents-three-clients-95-percent-less-cpu/"
    accessedAt: "2026-10-01"
  - label: "Herdr official blog: Live updates without killing your terminal processes (2026-05-27)"
    url: "https://herdr.dev/blog/live-updates-without-killing-your-terminal-processes/"
    accessedAt: "2026-10-01"
  - label: "Herdr official blog: Coding agents are becoming runtimes (2026-06-10)"
    url: "https://herdr.dev/blog/coding-agents-are-becoming-runtimes/"
    accessedAt: "2026-10-01"
  - label: "GitHub: herdrdev/herdr (README, license, star count)"
    url: "https://github.com/herdrdev/herdr"
    accessedAt: "2026-10-01"
  - label: "GitHub: herdrdev/herdr releases"
    url: "https://github.com/herdrdev/herdr/releases"
    accessedAt: "2026-12-21"
  - label: "GitHub: herdrdev/herdr v0.9.3 Cargo.toml"
    url: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/Cargo.toml"
    accessedAt: "2026-10-10"
  - label: "GitHub: commit \"relicense herdr under apache-2.0\" (2026-07-22)"
    url: "https://github.com/herdrdev/herdr/commit/cd5ea1be"
    accessedAt: "2026-10-02"
  - label: "GitHub: commit \"clarify dual licensing\" (2026-05-26)"
    url: "https://github.com/herdrdev/herdr/commit/cfffe659"
    accessedAt: "2026-10-02"
  - label: "GitHub: herdrdev/herdr SPONSORS.md"
    url: "https://raw.githubusercontent.com/herdrdev/herdr/v0.9.3/SPONSORS.md"
    accessedAt: "2026-10-10"
  - label: "Y Combinator: herdr (company page)"
    url: "https://www.ycombinator.com/companies/herdr"
    accessedAt: "2026-10-01"
  - label: "Homebrew Formulae: herdr"
    url: "https://formulae.brew.sh/formula/herdr"
    accessedAt: "2026-10-01"
---

Coding agents run inside terminals. With one agent, one terminal tab is enough. Line up five or ten and let them run for hours, and different problems appear. Which one is working, and which has stopped to ask for permission? Does everything die when the laptop closes? In March 2026, Herdr brought an old answer to this: a background server owns the terminals and the screen is just a client. Then in October, leaving in place the tool that had gathered 40,000 stars in half a year, it began building a second Herdr next to it.

## What the service is

Herdr is a tool for keeping AI coding agents running and finding the ones that are waiting. A background server owns real terminal processes, and clients attach to render them. Close the client or lose the SSH connection, and the processes in the terminals keep running. That core has not changed since the first release in March.

What changed is the product on top of it. Herdr now has two lines that are independent of each other.

- **herdr-core and its apps**. herdr-core is a small background program that only owns terminals and has no screen. On top of it sit a desktop app for macOS, Linux and Windows and an app for iPhone, iPad and Android. This is what the home page of the official site presents.
- **Herdr TUI**. The version from March that runs inside the terminal you already use. It has its own server, and the official site has moved it to a separate page.

:::fact
According to the FAQ on the official site and the mobile page, the two lines do not share agents. Agents started in the TUI do not appear in the app, and the phone app does not support the TUI. According to the changelogs, the first public release of herdr-core was 0.1.10 on October 23, 2026, and the desktop app's history begins with 0.1.4 on the same day. The latest versions are 0.1.23 of December 1 for herdr-core and 0.1.21 of December 8 for the app. The official X account announced the phone apps on November 9 (UTC). All three repositories are published under Apache 2.0.
:::

:::fact
The public repository of the terminal version, herdrdev/herdr, was created on March 27, 2026, and v0.1.0 shipped the same day. Its stars went from 41,769 on October 1 to 55,828 as shown on the official page on December 22. The same page shows "2,938,789 installs to date", "2,337 community plugins", and "22 agent CLIs detected" (how installs are counted is not stated). The latest stable release, however, is still v0.9.5 of October 14. Compared with the 59 stable releases in the half year to the end of September, the center of development since mid-October has moved to the new line.
:::

:::fact
In the official blog (2026-08-06), the author Can Celik wrote that he was "the only person behind Herdr" and announced that it was joining Y Combinator's Fall 2026 batch (F26). YC's company page lists it as founded in 2026, team size 1, located in Ankara, Turkey, with Can Celik as Founder/CEO. According to the official blog (2026-09-08), Herdr raised a $6M seed round led by Bessemer Venture Partners, with Y Combinator, e2vc, and angels including Tobi Lütke (CEO, Shopify), Dane Knecht (CTO, Cloudflare), and Görkem Yurtseven (co-founder, fal). The footer of the official site reads "© 2026 Herdr, Inc."
:::

:::pull
herdr-core draws nothing and guesses nothing. It knows only what programs have said about themselves.
:::

"A runtime for agents" is a broad phrase, so here is what it includes and does not include, according to public material.

- **Owner of the processes**. In both lines, a server owns the terminals and the screen is a client attached to it.
- **State**. The TUI sorts agents into five states, working / blocked / done / idle / unknown, and for many agents decides them from what is on the screen. herdr-core uses only the state that a program reports through a mechanism called OSC 7501.
- **An entrance for agents**. The TUI has the `herdr` CLI and a socket API; herdr-core has the `hc` CLI and an OpenRPC API. An agent can start another agent, send it instructions, and wait for it to finish.
- **Remote machines**. Both connect over SSH and list agents on distant machines next to the local ones.
- **What it does not include**. The security document of herdr-core says it is "not a sandbox or a permission broker for agents". Whoever can connect can run anything with that account's access. For plugins of the TUI too, the official docs state that Herdr "does not review or sandbox plugin code".

::scorecard

## UX analysis

We did not install or try Herdr. What follows is an analysis of the design as written in the official docs, the README, and the official blog — not an evaluation of how it feels to use.

### The desktop and phone apps

- **What is waiting goes to the top**. The sidebar of the desktop app puts the agents of all machines in one list and separates working, blocked, done, and idle. An agent started by another agent is listed under the one that started it.
- **You ask an agent to rebuild the screen**. The official site's line is "Made for your agents. Remade by them." Layouts, keys, themes, and extensions (mods) are ordinary files under `~/.config/herdr-app`, and a guide for agents sits in the same place. If an edit is broken, the last working version stays.
- **The phone is a screen for replying**. The phone app has an inbox that orders the agents of all machines as needs you, done, working, and idle. You can open the real terminal and answer with text, a screenshot, or your voice.
- **It connects only to your own machines**. According to the mobile page, the app connects over SSH directly to herdr-core on each machine, without a Herdr account or a server run by the company. Away from home, you use Tailscale or another VPN. The page says there are no ads, tracking, or analytics.

:::fact
The list of states assumes that the other program reports through OSC 7501. The FAQ on the official site says that agents without it still run but show no status. A hands-on article by DevelopersIO (2026-11-04, third party) says Claude Code has supported OSC 7501 since 2.1.295, and also reports that at the first-run prompt asking whether to trust a folder, the status stayed empty, so the app could not show that it was waiting.
:::

:::fact
Release builds of the desktop app have usage telemetry on by default. According to the security document in the repository, the app sends a small daily report with a random install ID, covering app and OS versions, usage time and counts rounded into ranges, the names of known agents, and similar items. It says terminal text, prompts, file contents, and folder paths are not included. You can inspect the report and turn it off under "Privacy" in the settings. Mods can run programs and read files without a permission prompt, so the same document asks you to read one before installing it, as you would a shell script you run yourself.
:::

### The terminal version (Herdr TUI)

- **Usable without learning any keys**. According to the guide for agents, panes, tabs, workspaces, split borders, and right-click menus are all clickable, and no keybindings are required. For people who want the keyboard, the same `ctrl+b` prefix as tmux is the default.
- **You do not hunt for the stuck one**. According to the docs (Agents), Herdr finds the agent's process in each pane and matches the live bottom of the pane against detection rules (a manifest) to decide the state. It notifies you when an agent finishes or needs you.
- **Motion is used only for change**. According to the official blog (2026-08-03), every working agent used to get a spinner. After users said that with twenty of them it became harder to tell which one was waiting, v0.8.0 replaced the spinner with a static coloured mark.
- **From a phone, you open it over SSH**. The official phone apps do not support the TUI. The docs describe opening the same session from an SSH client on your phone, and the TUI adapts to narrow screens.
- **One line to install, nothing else changes**. Installation is the single line `curl -fsSL https://herdr.dev/install.sh | sh`, with Homebrew, mise, and Nix also supported. It does not replace your terminal app; it runs inside the one you already use.

Deciding state from the screen also has limits, which the project documents itself.

:::fact
According to the docs (Agents), for agents whose state is read from the screen, blocked detection is "deliberately strict": Herdr marks blocked only when the screen matches known approval, question, or permission UI. An unusual new prompt may show as idle until Herdr learns that screen shape. Codex falls back to unknown when no rule matches, because its screen can look the same during an active turn and after a response. The docs explain that a misclassification affects only the visible status and waits, and should not make Herdr send input or take destructive action.
:::

:::fact
The support table in the same docs lists dedicated integrations (`herdr integration install <name>`) for 18 agents, including Claude Code, Codex, GitHub Copilot CLI, Cursor Agent CLI, OpenCode, Pi, Devin CLI, and Grok CLI. An integration tells Herdr which session the agent is in, so that the same conversation can be resumed after a server restart. OpenCode, Pi, Kimi Code CLI, Kilo Code CLI and some others also report their own state, in which case Herdr uses those reports instead of reading the screen. Amp, Kiro CLI, Gemini CLI, Cline and others are supported for state detection only.
:::

Another notable UX point is that the project publishes a table of what survives and what does not. According to the docs (Session state and restore), detaching the client leaves the processes running as they are. Restarting the TUI's server loses the original processes; what comes back is the layout, the working directories, and the conversations of agents that have an integration installed. The README also says that "the original processes do not survive". Stating up front what can be expected is an honest way to present a tool that people will trust with long-running jobs. The new line does not bring back this much yet. The official site explains that after a machine reboots, panes reopen as a shell in the same folder and agents are not resumed. The exception is a program that tells the terminal how to resume it (one that supports OSC 7577; the README names Pi).

## Tech stack

::techstack

The new line is divided by role: herdr-core, which owns the terminals; the app, which draws the window; and JavaScript mods, which decide what is inside the app.

:::fact
The README of herdr-core says "Core draws nothing" and describes it as something to use from a shell, an agent, or your own app. On state, it says that core stores what is reported through OSC 7501 and "does not guess from screen text or recognize agent brands". The API is JSON-RPC 2.0; the whole of it is published as one OpenRPC document, and a test fails on any change that would break a released version. Its status is "preview".
:::

:::fact
The desktop app is built on GPUI, a Rust UI library, and uses a vendored libghostty-vt for terminals. Mods are written in JavaScript and run by QuickJS embedded in the app. As of December 22, the official site showed 899 shared layouts, 1,812 mods, and 1,545 people.
:::

:::fact
According to the v0.9.3 Cargo.toml, the terminal version is a single Rust crate (described as a "terminal workspace manager for AI coding agents") that uses ratatui and crossterm for the TUI, tokio for async, and portable-pty (patched to a copy vendored in the repository) for PTYs. Terminal emulation goes through the in-repo crate ghostty-vt, which calls a vendored libghostty-vt. On Linux it uses zbus to receive the systemd-logind shutdown warning and save the session before the host stops. The README says "one rust binary, no electron".
:::

:::fact
According to the official docs (Socket API), a running server can be controlled over a local socket; the protocol is newline-delimited JSON, over a Unix domain socket on Unix and a named pipe on Windows. The docs (Agent automation) divide control into three primitives — layout, pane, and agent — and provide commands such as `agent start` (start an agent), `agent prompt` (submit a prompt), and `agent wait` (wait for a state change). If the agent is already blocked, `agent prompt` returns `agent_blocked` without sending anything to the terminal. There is no separate SDK for plugins; the official docs say that "the entire Herdr CLI is the plugin API".
:::

:::fact
According to the official blog (2026-05-27), Herdr can keep pane processes alive while the server binary is replaced. It does not move the child processes; it passes the master-side file descriptors of the PTYs those processes are attached to, via SCM_RIGHTS over a Unix socket, to the new server. The docs present this as an experimental feature, `herdr update --handoff`, and as "best effort": processes keep running only if the handoff succeeds.
:::

:::fact
According to the official blog (2026-09-07), from v0.9 Herdr's outer UI is rendered on the client. Before that, one client attached to one server and everything on screen was rendered on that server. By keeping each server in charge of its own sessions and letting the client bring several independent servers into one TUI, the workspaces and agents of SSH machines added with `herdr machine add <host>` now sit alongside the local ones. The same post also says that the agent CLI still works within one server and does not yet see agents on other machines.
:::

:::fact
According to the official blog (2026-08-03), removing the spinner, skipping rendering for panes nobody can see, and skipping repaints of unchanged frames cut total CPU for the server and its attached clients by 89 to 95 percent in workloads dominated by unnecessary rendering. With one agent working and nothing else on screen, CPU went from 1.467% to 0.133% on Linux and from 3.280% to 0.265% on macOS (all figures are Herdr's own measurements).
:::

:::guess
The technical bet of the TUI appears to have been reading agents from the outside rather than wrapping them. Because it infers state from processes and what is drawn on screen, without modifying each vendor's CLI, adding support for more agents is relatively easy. In exchange, the detection rules need fixing whenever an agent's UI changes, and the official blog itself said that fixes for agent detection were frequent. The 59 stable releases in half a year may have reflected that burden of keeping up.
:::

:::guess
herdr-core can be read as a choice to put that burden down. OSC 7501, published on October 6 by the author of [Ghostty](/en/articles/ghostty), named Herdr as an example of inferring state from the screen and offered a way for programs to report their own. The first public release of herdr-core came 17 days later. Public material does not show whether the design was decided in response to that article. The price is that nothing is known about the state of an agent that does not support OSC 7501. A tool whose strength was working with any CLI has moved to the side that depends on the other party's cooperation.
:::

The site itself is light. In our observation on October 1 (UTC), herdr.dev responded with `server: cloudflare`, and the only script the home page loads via a src attribute was Cloudflare's email-obfuscation script. The docs are generated with Astro and Starlight and come in English, Japanese, and Simplified Chinese. The site also serves an `llms.txt` for agents to read and an `agent-guide.md` that lets an agent introduce the tool to a human. The sitemap has no pricing, terms, or privacy policy page; opening `/pricing`, `/terms`, and `/privacy` returned the same content as the home page.

## Business model

As of December 22, 2026, we found no Herdr product with a price on it. The terminal version, herdr-core, and the desktop app are all Apache 2.0, and the phone apps are free. The FAQ on the official site answers "Is it free?" with a plain "Yes".

:::fact
The license wording was rewritten twice, and the license itself changed once. According to the repository's commit history, the initial release (March 2026) was AGPL-3.0; a commit on May 26, 2026 stated that it was dual-licensed under "AGPL-3.0-or-later, plus commercial licenses for organizations that cannot comply with AGPL"; and a commit on July 22, 2026 switched it to Apache 2.0. In the official blog (2026-08-06), Can Celik gave the reason as "I want everyone to use Herdr freely" and wrote that "the runtime, what you use right now, stays free. Apache-2.0." According to SPONSORS.md in the repository, the sponsorship program is closed to new sponsors and the file only lists past backers.
:::

:::fact
What had looked likely to become the paid product was "Herdr Cloud". On October 1, the official site listed it as coming soon, described it as "Same machines. No SSH setup." and "You bring the machines. We connect them.", and took signups for a waitlist. The official blog (2026-09-07) also named connecting any machine anywhere through one account as the next goal. When we opened the same address on December 22, it returned the same content as the home page, with no mention of Herdr Cloud. In what we read, we found no announcement of a cancellation or delay.
:::

:::fact
The development version of herdr-core contains a change that offers a clue. On December 22, the Cargo.toml on the master branch lists new dependencies on iroh, a library for connecting devices directly even when they sit behind NAT; iroh-relay, its relay component; and qrcode, which generates QR codes. They are not in the released 0.1.23 and are not yet described in the changelog.
:::

:::fact
Adoption starts on developers' own machines. According to Homebrew's public analytics, herdr was installed 11,925 times in the past 30 days (retrieved 2026-10-01). According to the official docs (Marketplace), the plugin index is collected automatically every 30 minutes from public repositories tagged with the GitHub topic `herdr-plugin`; it is not reviewed, and a listing does not mean Herdr vetted it. YC's company page says the marketplace passed 500 community plugins in its first month.
:::

:::guess
The promise to remove SSH setup appears to have changed form rather than disappeared. The dependencies in development suggest a direction in which devices are paired by QR code and connected directly, inside herdr-core itself. If so, the earlier idea of selling the act of connecting is hard to sustain as it was. The remaining candidates for revenue would be providing relays or management features for organizations, but the company has announced none of these. There is no public information about revenue, and our assessment of the business at this point rests on the spread of usage and the expectations implied by the $6M raise.
:::

:::guess
The line against competitors is also being redrawn. In October, the official comparison page placed tmux and Zellij on the side that keeps terminals alive without knowing agent state. But [Zellij](/en/articles/zellij) in November and [Rex](/en/articles/rex), released to everyone in December, accept the same OSC 7501 reports and have a screen that gathers what is waiting. Knowing the state is no longer a feature of Herdr alone. The difference is presumed to be moving to letting agents rebuild the screen, being able to reply from a phone, and, against Rex, having published source.
:::

Next to a tool that gathered 40,000 stars in half a year, the same company has placed another tool that does not connect to it. For users this is a source of confusion, but public material suggests the reason. A design that reads screens grows heavier with every program it has to read. The new Herdr stopped chasing changes on the screen and bet instead on programs identifying themselves. Two questions come next. When and how will users of the TUI be brought over? And in place of the first idea, selling the act of connecting, what will carry a price?
