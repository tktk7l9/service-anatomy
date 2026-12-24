---
service: "Granola"
title: "The AI notetaker nobody sees arrive — how Granola removed the bot and handed the duty to tell people to its users"
description: "Granola is an AI notepad that sends no bot to your meeting and transcribes your computer's audio directly. We dissect, from official documents and the outline of a complaint, how it builds on your own rough notes, its promise not to store audio, free history that disappears after 30 days, an MCP server that hands transcripts to Claude and ChatGPT, and the proposed class action filed in the United States on July 30, 2026 over recording people without telling them. The convenience and the consent problem come from the same design."
lead: "Most AI notetakers join your meeting as one more participant. Granola dropped that. It listens to the sound your computer plays and to your microphone, and nothing appears on screen. That is light for the user and invisible to everyone else. In 2026 that invisibility led both to a $1.5 billion valuation and to a proposed class action. Who tells the others that a record is being made? Granola's answer is: you do. We have not tested the product; we read the reasons for this design, and its price, from published documents."
category: productivity
tags: [ai, note-taking, productivity, subscription, privacy, mcp, aws]
publishedAt: "2026-12-22"
updatedAt: "2026-12-23"
lastVerified: "2026-12-22"
expires:
  - date: "2027-03-31"
    claim: "In what we read, no court has ruled yet in the proposed class action against Granola (Chamberlain v. Granola)"
serviceUrl: "https://www.granola.ai"
vendor: "Granola"
origin: "GB"
heroTheme: "granola"
scores: { product: 4.5, ux: 4.5, tech: 3.5, business: 4.0 }
techStack:
  - layer: "Language and server"
    name: "TypeScript / Node.js"
    confidence: confirmed
    evidence: "The official job page for backend engineers names TypeScript and Node.js as the technologies in use"
    evidenceUrl: "https://www.granola.ai/jobs/product-engineer-backend"
  - layer: "Database"
    name: "Postgres"
    confidence: confirmed
    evidence: "The same job page lists owning Postgres performance as part of the role"
    evidenceUrl: "https://www.granola.ai/jobs/product-engineer-backend"
  - layer: "Cloud"
    name: "AWS (Lambda)"
    confidence: confirmed
    evidence: "The same job page says it uses AWS with plenty of Lambda, and the security page says notes and transcripts are stored on AWS in the United States"
    evidenceUrl: "https://www.granola.ai/security"
  - layer: "Infrastructure management"
    name: "Terraform"
    confidence: confirmed
    evidence: "The official job page for backend engineers names Terraform"
    evidenceUrl: "https://www.granola.ai/jobs/product-engineer-backend"
  - layer: "Speech to text"
    name: "Deepgram / AssemblyAI"
    confidence: confirmed
    evidence: "The official security page names Deepgram and Assembly as transcription providers"
    evidenceUrl: "https://www.granola.ai/security"
  - layer: "AI models for summaries and chat"
    name: "OpenAI / Anthropic"
    confidence: confirmed
    evidence: "The official security page names OpenAI and Anthropic as AI providers"
    evidenceUrl: "https://www.granola.ai/security"
  - layer: "Desktop app"
    name: "Electron / React"
    confidence: likely
    evidence: "A past posting on an investor's job board (now closed) describes work on the Electron app for Windows and macOS and names React, Node.js and TypeScript. We have not verified what the current version uses"
    evidenceUrl: "https://jobs.firstminute.capital/companies/granola/jobs/49915456-electron-engineer-windows"
pricing:
  currency: USD
  free: true
  plans:
    - { name: "Business", monthly: 14 }
  note: "Per person. On the free plan you cannot open notes older than 30 days."
  sourceUrls:
    - "https://www.granola.ai/pricing"
sources:
  - label: "Granola: Pricing"
    url: "https://www.granola.ai/pricing"
    accessedAt: "2026-12-22"
  - label: "Granola: Security"
    url: "https://www.granola.ai/security"
    accessedAt: "2026-12-22"
  - label: "Granola blog: model training policy by plan (2026-10-16)"
    url: "https://www.granola.ai/blog/does-granola-train-ai-models-on-your-meetings-model-training-policy-by-plan"
    accessedAt: "2026-12-22"
  - label: "Granola Help: security, privacy and data FAQs"
    url: "https://docs.granola.ai/help-center/consent-security-privacy/security-privacy-data-faqs"
    accessedAt: "2026-12-22"
  - label: "Granola Help: sharing controls"
    url: "https://docs.granola.ai/help-center/consent-security-privacy/sharing-controls.md"
    accessedAt: "2026-12-22"
  - label: "Granola Help: sharing notes"
    url: "https://docs.granola.ai/help-center/sharing/sharing-notes.md"
    accessedAt: "2026-12-22"
  - label: "Granola Help: features that tell participants"
    url: "https://docs.granola.ai/help-center/consent-security-privacy/transparency-solutions/introduction"
    accessedAt: "2026-12-22"
  - label: "Granola Help: features that tell participants (settings for individuals)"
    url: "https://docs.granola.ai/help-center/consent-security-privacy/transparency-solutions/for-individuals.md"
    accessedAt: "2026-12-22"
  - label: "Granola Help: multiple languages"
    url: "https://docs.granola.ai/help-center/customising-granola/multi-language.md"
    accessedAt: "2026-12-22"
  - label: "Granola: MCP"
    url: "https://www.granola.ai/mcp"
    accessedAt: "2026-12-22"
  - label: "Granola: list of updates (through 2026-12-01)"
    url: "https://granola.ai/updates"
    accessedAt: "2026-12-22"
  - label: "Granola: backend engineer job page"
    url: "https://www.granola.ai/jobs/product-engineer-backend"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Granola debuts an AI notepad for meetings (2024-05-22)"
    url: "https://techcrunch.com/2024/05/22/granola-debuts-an-ai-notepad-for-meetings"
    accessedAt: "2026-12-22"
  - label: "TechCrunch: Granola raises $125M (2026-03-25)"
    url: "https://techcrunch.com/2026/03/25/granola-raises-125m-hits-1-5b-valuation-as-it-expands-from-meeting-notetaker-to-enterprise-ai-app/"
    accessedAt: "2026-12-22"
  - label: "Platformer: interview with the CEO (2026-07-30)"
    url: "https://platformer.news/granola-chris-pedregal-interview"
    accessedAt: "2026-12-22"
  - label: "Complaint: Chamberlain v. Granola, Inc. (N.D. Cal., 2026-07-30)"
    url: "https://storage.courtlistener.com/recap/gov.uscourts.cand.475308/gov.uscourts.cand.475308.1.0.pdf"
    accessedAt: "2026-12-22"
  - label: "Computerworld: the lawsuit against Granola (2026-08-06)"
    url: "https://www.computerworld.com/?p=4206255"
    accessedAt: "2026-12-22"
  - label: "Pipedot: excerpt of The Verge's article (2026-04-02)"
    url: "https://pipedot.org/74PAV"
    accessedAt: "2026-12-22"
  - label: "Baird Holm: core claims against Otter.ai survive (2026-08-24)"
    url: "https://www.bairdholm.com/blog/core-privacy-claims-against-ai-note-taking-platform-survive-dismissal/"
    accessedAt: "2026-12-22"
aiTraining:
  plans:
    - name: "Basic (free)"
      use: on
    - name: "Business"
      use: on
    - name: "Enterprise"
      use: off
  note: "Granola uses anonymized data to improve its own models and features. On Basic and Business this is on from the start, and each person turns it off in Settings → Preferences → Data & sharing. Turning it off does not guarantee that data used before then is excluded. On Enterprise it is off from the start. Outside providers such as OpenAI and Anthropic are barred by contract from training on the data on every plan."
  sourceUrls:
    - "https://www.granola.ai/blog/does-granola-train-ai-models-on-your-meetings-model-training-policy-by-plan"
    - "https://docs.granola.ai/help-center/consent-security-privacy/security-privacy-data-faqs"
---

Let a machine take the minutes and the mood of a meeting shifts a little. An unfamiliar name joins the participant list, and someone asks, "What is that?" Granola began by removing that moment. The bot was not the only thing that went with it.

## Service overview

Granola takes the rough notes you type during a meeting and, using the transcript, works them up into finished ones. It is not a fully automatic set of minutes; a few words written by a person sit at the core.

:::fact
The company was founded in London in March 2023. Its founders are Chris Pedregal (CEO), who built Socratic, an app for asking about homework problems with a photo, and sold it to Google, and Sam Stephenson, who came from the note-taking app Ideaflow. According to TechCrunch, when the Mac version launched on May 22, 2024, the first 25 meetings were free and it cost $10 a month after that.
:::

:::fact
On March 25, 2026, it raised $125 million in a round led by Index Ventures, at a valuation of $1.5 billion. The round in May of the previous year had valued it at $250 million. According to TechCrunch, the company names Vanta, Gusto, Asana, Cursor and Mistral AI among its customers. The CEO said in a July interview that it has roughly 70 to 80 employees.
:::

In 2026 the places it can be used widened quickly.

:::fact
According to the official list of updates, an Android version came out on July 1 and an Apple Watch version on July 28. On September 2 the number of supported languages reached 32. The help pages say Japanese is among them, and that on a computer several languages can be transcribed in one meeting. On a phone, one language is picked per meeting. There is no live translation.
:::

:::pull
It was not only the bot's name that vanished. The sign that says "this is being recorded" went with it.
:::

::scorecard

## UX analysis

We have not tested Granola. What follows is an analysis of the design described in official documents and reporting, not a judgment of its accuracy or feel.

- **Neither a blank page nor full delegation**. Type just "10K" during a meeting, and afterwards it is fleshed out into something like "Photography budget can go up to 10K." A person decides what matters; the AI fills in around it.
- **Color shows who wrote what**. According to the 2024 launch article, your words are black and the AI's are gray, and you can trace AI sentences back to the transcript.
- **The same behavior in every meeting app**. Because it listens to the computer's audio, it does not distinguish between [Zoom](/en/articles/zoom), Google Meet, Teams, Slack and Webex. It also works for meetings in person.
- **It turns up before the meeting too**. Briefs, added on May 20, sums up who you are about to meet and what you discussed last time (paid plans).
- **The people you share with can ask questions**. Anyone who opens a shared link can read the summary and ask the AI about that meeting. The full transcript is not shown.

:::guess
The clever part is presumably that it did not become "minutes written by AI." When a fully automatic summary is wrong, nobody knows whose mistake it is. With your own jottings at the core, rereading connects to memory and errors are easier to notice. Leaving a little of the work of writing in place appears to be what the trust rests on.
:::

## Tech stack

::techstack

The key to Granola's technology is less the AI model than where it takes the sound from.

:::fact
According to the security page, on macOS and Windows audio is transcribed on the spot and not stored. On phones it is held temporarily during the meeting, transcribed afterwards and then deleted. What remains is the transcript and the notes, stored encrypted on AWS in the United States. There is no option to keep data in the EU or the UK. By default they stay with no time limit until the user deletes them.
:::

:::fact
It relies on Deepgram and Assembly for transcription, and on OpenAI and Anthropic for summaries and chat. According to the job page, the server side is TypeScript and Node.js with plenty of AWS Lambda, and data goes into Postgres. The work includes comparing and swapping in new voice models and building the machinery that lets the AI do long-running work.
:::

:::guess
If both the speech recognition and the models belong to others, Granola's own strengths are how it captures sound and the shape of its notes. Companies that make operating systems or meeting apps could reach both if they chose to. TechCrunch writes that AI meeting notes are becoming a commodity. So the company appears to be trying to make the accumulated record of meetings, rather than the notes from any one of them, into the thing of value.
:::

### Handing the record to other AIs

:::fact
The MCP server introduced in February 2026 lets you search your meeting records from Claude, ChatGPT, Gemini, Cursor and others. It can also write: adding an agenda to a note, or filing notes into folders. The free plan covers only your own notes from the last 30 days; Business covers the full history and transcripts. On Enterprise it is off at first, and admins decide its scope. On November 11 it added an "agent brief," a daily summary of your work meant for AI agents.
:::

:::fact
This door was also put in order after a backlash. According to TechCrunch, a change in how the app stored its local database broke the AI agents of users who had been reading it directly, and a partner at the investment firm a16z was among those who complained. Pedregal explained that the company had not meant to lock data in, and promised a way to get it out in bulk. The APIs released alongside the March funding are that answer.
:::

## Business model

You start free, and it becomes paid when you want to reread something more than 30 days old.

:::fact
According to the official pricing page (checked December 22, 2026), Basic is free, Business is $14 per user per month, and Enterprise starts at $35 per user per month. Basic shows 30 days of history. Business removes that limit and adds connections to Notion, HubSpot and others, the API, and pre-meeting briefs. Enterprise has single sign-on (50 seats or more), admin limits on sharing, and an environment that supports HIPAA. Startups and students who are accepted get 12 months of Business free.
:::

:::guess
The 30-day line appears to be well placed. Meeting notes are needed less in the week they were written than months later, when you ask what was said back then. The more you use it for free, the more records pile up that you cannot read. The price seems to be attached less to features than to the right to look back.
:::

It sells to companies, and says it will not simply do as they ask.

:::fact
In an interview with Platformer (July 30, 2026), the CEO said that executives ask to see everyone's transcripts and that he refuses. Notes belong to the person who wrote them, and a backdoor for managers is "not a future we want to build towards." The help pages likewise say that Enterprise admins can forbid public links but cannot view an individual's private notes.
:::

:::guess
That line makes sense for a product that spread from employees upward. Nobody writes honestly in a notepad the boss can read. But the one protected is the person who wrote the note. What others said in the same meeting also stays, as that person's note. Who may see it, and when it is deleted, is decided by the one who wrote it down, not by the one who spoke.
:::

## Who tells them it is being recorded?

:::fact
On July 30, 2026, a Florida resident sued Granola in the federal district court for the Northern District of California. The suit asks to proceed as a class action on behalf of people across the United States whose communications were recorded. The complaint argues that not telling participants by default is "by design," and quotes the marketing line that other people in the room "won't know it's there." It also objects that training on data is on from the start and that opting out does not reach back to earlier data. It rests on laws including the federal wiretapping statute and California's rule requiring everyone's consent to record a conversation. All of this is the plaintiff's allegation and has not been established as fact.
:::

:::fact
Granola has two features for telling people: one posts a message in the meeting chat saying Granola is transcribing, and the other puts a mark on your own video. The official help pages say individuals choose them in settings and Enterprise admins can enforce them for everyone. Computerworld (August 6) describes them as optional, and reported that the company did not respond to its request for comment on the suit.
:::

:::fact
The CEO's explanation is in the Platformer article, published the same day the suit was filed. He does not like bots that join meetings, which he calls "inelegant, dehumanizing." In exchange, the others do not notice they are being transcribed, so the user has to tell them. Zoom and Google Meet offer no interface for obtaining consent, he said, so the company built its own way to put a mark on the video.
:::

:::guess
With bots, the reason they were disliked and the reason they were useful sat in the same place. They stood out, which was annoying; they stood out, which was notice. Granola removed the annoyance and, at the same time, moved the work of giving notice from the product to the user. It provided the features but leaves their use to you. A product sold on convenience will find it hard to turn on, from the start, a setting that takes a little of that convenience away. What is in dispute is presumably how far "leaving it to you" is allowed to go.
:::

:::fact
At Otter.ai, a competitor sued earlier, part of an answer came in August 2026. According to the law firm Baird Holm (August 24), the same court declined to dismiss the main claims, including those under California's wiretapping rules and federal law, and let the case continue. The reasoning is that if Otter is alleged to have used conversation data to develop its own models, plaintiffs can argue that it eavesdropped as a third party, rather than acting only as a contractor for the meeting's host. The court did not find that the allegations are true.
:::

:::guess
If that reasoning extends to Granola, the dividing line would be less whether there is a recording or a bot than whether the company uses the data for its own training. Having training on from the start on the free and Business plans is a source of better results and, at the same time, could become a weak point in court.
:::

### What "private" means

:::fact
On April 2, 2026, The Verge reported that by default anyone with the link could view a Granola note (according to an excerpt on Pipedot), and pointed out that this did not match the official page's description of notes as private by default. The current help pages say that notes are private by default and that a share link has three levels: private, only people at your company, and anyone with the link. The pages we read did not say at which level the link of a new note starts.
:::

:::guess
What the company meant by "private" was presumably that nobody gets the note unless you hand over the link. What users hear is that nobody else can open it. If you use it, it is worth checking two settings first: "Default link sharing" and the one that allows training.
:::

What a user can do is not hard. Turn on the automatic chat message, and say a word at the start of the meeting. The suit is based on United States law, and we have not examined how this would be treated in Japan, but as courtesy it applies in any country.

Granola was chosen because it erased the presence of the machine from meeting notes. The question it faces next is whether some of that presence should not have been erased.
