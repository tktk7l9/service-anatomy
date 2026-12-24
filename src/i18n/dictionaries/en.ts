import type { Dictionary } from "./ja";

const en: Dictionary = {
  meta: {
    siteName: "Service Anatomy",
    title: "Service Anatomy — Dissecting popular services",
    description:
      "An analysis magazine that dissects popular services from Japan and abroad — one article per service, covering product, UX, tech stack, and business model, based on public information.",
  },
  nav: {
    home: "Articles",
    tech: "Tech Index",
    compare: "Comparisons",
    about: "About",
    switchLocale: "日本語",
    rss: "RSS",
    menu: "Menu",
    skipToContent: "Skip to content",
  },
  home: {
    tagline: "Dissecting popular services.",
    lead: "One service per article, examined from four angles: product, UX, tech stack, and business model.",
    featured: "Latest dissection",
    recent: "Recent dissections",
    viewAll: "See all {count} dissections",
    empty: "Articles are in preparation.",
    aiTrainingLink: "See which services train AI on what you put in",
    pricesLink: "See what each service costs to keep using",
    cancellationLink: "See how long each service keeps working after you cancel",
    incidentsLink: "Check whether a service you use has leaked data",
    upcomingLink: "See coming price rises, new terms and shutdowns by date",
  },
  article: {
    toc: "Contents",
    sources: "Sources & references",
    published: "Published",
    updated: "Updated",
    lastVerified: "Last verified",
    visitService: "Official site",
    affiliateAria: "Affiliate link for {service} (PR)",
    affiliatePr: "PR",
    affiliateNotice: "This article contains affiliate links (advertising).",
    affiliateNoticeLink: "Advertising & affiliate policy",
    affiliateCta: "Try {service} for free",
    affiliateNewTab: "Opens in a new tab",
    affiliateNote:
      "PR: We participate in the {program} and may earn a commission if you sign up via this link. It never affects our scores or analysis.",
    vendor: "Operated by",
    origin: "Origin",
    tagsLabel: "Tags",
    scoresTitle: "Anatomy score",
    scoresNote: "Editorial, subjective ratings out of 5",
    scoreOverall: "Overall",
    scoreAxes: {
      product: "Product",
      ux: "UX",
      tech: "Tech",
      business: "Business",
    },
    techStackTitle: "Tech stack",
    techStackNote: "Includes estimates based on public information — see the confidence labels.",
    techStackHeaders: {
      layer: "Layer",
      name: "Technology",
      confidence: "Confidence",
      evidence: "Evidence",
    },
    confidence: {
      confirmed: "Confirmed",
      likely: "Likely",
      speculative: "Speculative",
    },
    callouts: {
      fact: "Fact",
      guess: "Guess",
    },
    // Name of the scrollable region around each table in the body ({n} = table number).
    tableRegion: "Table {n}",
    accessedAt: "Accessed",
    related: "Related dissections",
    comparisons: "Comparisons featuring this service",
    comparedWith: "Compared with",
    revisionsTitle: "Re-observations",
    revisionsNote: "The score trend over time, from past dissections — each note records the evidence behind a change.",
    revisionsCurrent: "Current",
    disclaimer:
      "This is an unofficial analysis based on public information as of the time of writing, and includes speculation. All names and trademarks belong to their respective owners.",
  },
  listing: {
    categoryTitle: "Category",
    tagTitle: "Tag",
    techTitle: "Technology",
    countSuffix: "articles",
    allTitle: "All dissections",
    allLead: "Every published dissection, newest first.",
    // Meta descriptions. {services} is up to four service names, then moreServices.
    techDescription:
      "Services with {name} in their tech stack: {services}. Each one comes with the evidence and how certain it is.",
    tagDescription:
      "Dissections tagged #{name}: {services}. Each one covers the product, UX, tech stack and business model.",
    categoryDescription:
      "Dissections in the category {name}: {services}. Each one covers the product, UX, tech stack and business model.",
    serviceSeparator: ", ",
    moreServices: " and {n} more",
  },
  filter: {
    articles: "Filter by service or title",
    tech: "Filter by technology",
    comparisons: "Filter by service or title",
    count: "Showing {count}",
    empty: "Nothing matches",
  },
  tech: {
    indexTitle: "Tech Index",
    indexLead:
      "A cross-reference of the technologies confirmed or estimated in our articles. Pick a technology to see the dissections of services that use it. For confidence levels (confirmed / likely / speculative), see each article's tech stack table.",
    servicesSuffix: "services",
    evidenceTitle: "Evidence",
    evidenceNote:
      "The rows of each article's tech stack table that name this technology. They include estimates from public information.",
    // Between the layer and the technology, such as "Cache: Redis"
    layerSeparator: ": ",
  },
  compare: {
    indexTitle: "Comparisons",
    indexLead:
      "A head-to-head format that reads two services side by side on the same four-axis scores and tech stacks. Since both come from each article's structured data (scorecard, techStack), every comparison needs minimal new manual input.",
    countSuffix: "comparisons",
    techOverlapTitle: "Tech stack overlap",
    techOverlapNote: "Computed mechanically from each article's techStack frontmatter. See each article's tech stack table for confidence levels.",
    techShared: "Shared",
    techOnly: "only",
    readArticle: "Read the dissection",
  },
  aiTraining: {
    indexTitle: "Is what you put in used to train AI?",
    count: "{count} services",
    indexLead:
      "For the services we have dissected, this page lists whether your text, code and posts are used to train AI, based on their terms and help pages and on third-party trackers of those terms. The answer depends on your settings and contract, and it can change without much notice. Before you enter anything sensitive, check the current wording on the service's own pages.",
    groupingNote:
      "Services are grouped by the plan in their first row, usually the one an individual starts on. Business plans are often treated differently.",
    uses: {
      on: "On by default",
      always: "Included, no opt-out described",
      unstated: "Not stated",
      off: "Off by default",
      none: "Not used",
    },
    groups: {
      on: {
        title: "On by default, and you can turn it off",
        lead: "Your content may be used for training unless you change a setting. We note where that setting is.",
      },
      always: {
        title: "Included, with no opt-out described",
        lead: "The service says it trains on your content, and the pages we checked explain no way to decline training alone.",
      },
      unstated: {
        title: "Not clearly stated",
        lead: "From the pages we checked, we could not say whether your content is used for training or not.",
      },
      off: {
        title: "Off by default, used only with permission",
        lead: "The service says it does not train on your content unless you or an admin allow it.",
      },
      none: {
        title: "Not used for training",
        lead: "The terms or help pages say your content is not used to train AI.",
      },
    },
    boxTitle: "Your content and AI training",
    boxLink: "See how other services handle this",
  },
  pricing: {
    indexTitle: "What does it cost to keep using it?",
    count: "{count} services",
    indexLead:
      "For the services we have dissected, this page lists what one person or one family pays: by the month, by the year, and inside the phone app when that differs, plus whether you can stay on a free plan. Yen prices are for Japan. Prices change, so check the amount the service shows you before you sign up.",
    tipsTitle: "Check these before you sign up",
    tips: [
      "Choose where you sign up. Some services cost more inside the phone app, so look at the price in a browser first.",
      "Pay for a year only once you know you will stay. The unused part is often not refunded.",
      "Prices in dollars or euros change every month once converted to yen, and tax or card fees may be added.",
    ],
    cancelLink: "See how long each service keeps working after you cancel",
    markupTitle: "Costs more inside the app",
    markupLead:
      "The same plan can cost more depending on where you buy it. These are the prices in Japan, sorted by the difference over a year.",
    markupWeb: "Browser",
    markupApp: "App",
    markupExtra: "Extra a year",
    plan: "Plan",
    monthly: "Pay monthly",
    yearly: "Pay yearly",
    perMonth: "{price} a month",
    perTerm: { monthly: "{price}/mo", yearly: "{price}/yr" },
    inApp: "{price} in the app",
    notOffered: "—",
    people: "Up to {people} people",
    free: "Free plan available",
    notFree: "No free plan",
    tableCaption: "Prices of {service}",
    boxTitle: "Prices",
    boxLink: "See the prices of other services",
  },
  cancellation: {
    indexTitle: "How long does it keep working after you cancel?",
    count: "{count} services",
    indexLead:
      "For the paid plans we have dissected, this page lists how long you can keep using them once you cancel. Some stop the moment you finish cancelling, and others work until the end of the period you paid for. The rules can differ by country and by where you signed up, so check the end date the service shows you before you confirm.",
    tipsTitle: "Check these first, whatever the service",
    tips: [
      "Remember where you signed up. If it was inside a phone app, cancel on the subscriptions screen of the App Store or Google Play, not on the service's website.",
      "Deleting the app does not stop the payments.",
      "Finish by the day before the billing date, not on the day. Then see that an end date is shown.",
    ],
    groups: {
      "at-once": {
        title: "Stops as soon as you cancel",
        lead: "You lose access even if days you paid for are left. Wait until just before the renewal date.",
      },
      varies: {
        title: "Depends on where you signed up or on the contract",
        lead: "The same service ends on different days depending on how you joined.",
      },
      "period-end": {
        title: "Works until the end of the period you paid for",
        lead: "You can cancel early and still use the days that are left.",
      },
    },
    ends: {
      "at-once": "Stops at once",
      varies: "Depends on how you joined",
      "period-end": "Works to the end of the period",
    },
    refunds: {
      none: "No refund for unused days",
      conditional: "Refund in some cases",
      unstated: "Refunds not mentioned",
    },
    boxTitle: "When you cancel",
    boxLink: "See the rules of other services",
  },
  incidents: {
    indexTitle: "Has a service you use leaked your data?",
    count: "{count} incidents at {services} services",
    indexLead:
      "For the services we have dissected, this page lists the leaks, break-ins and account takeovers announced since January 2025, newest first. The numbers and the kinds of data are those given at the time of the announcement or report.",
    scopeNote:
      "A service that is not listed is not necessarily safe. The date is the day the operator announced it or, if that is unknown, the day it was reported or happened. “What you can do” mixes the operator's guidance with our own suggestions.",
    firstStepsTitle: "If you find a service you use",
    firstSteps: [
      "Do not open links in emails or texts that claim to be from it. Check in the official app or at an address you typed yourself.",
      "If you used the same password elsewhere, change it there too. Turn on two-step verification or a passkey.",
      "If you kept keys or passwords in notes or chats, make new ones instead of just deleting the text.",
    ],
    filterLabel: "Filter by service or word",
    filterCount: "{count} incidents",
    filterEmpty: "Nothing found. Not being listed does not prove that nothing leaked.",
    kinds: {
      leaked: "Leak confirmed",
      possible: "Possible leak",
      intrusion: "Break-in or tampering, no user data leak confirmed",
      takeover: "Account takeover",
    },
    via: "Through",
    advice: "What you can do",
    boxTitle: "Disclosed leaks and break-ins",
    boxLink: "See leaks at other services",
  },
  upcoming: {
    indexTitle: "What is about to change",
    count: "{count} changes at {services} services, as of {date}",
    indexLead:
      "For the services we have dissected, this page lists the price rises, new terms, shutdowns and new features that have already been announced, soonest first. Entries disappear once their date has passed.",
    scopeNote:
      "A service that is not listed may change too. Dates and prices can still be revised. “What to do” mixes the operator's guidance with our own suggestions.",
    subscribe: "Subscribe in your calendar app (new entries arrive too)",
    download: "Download the calendar file (today's entries only)",
    calendarName: "What is about to change (Service Anatomy)",
    filterLabel: "Filter by service or word",
    filterCount: "{count} shown",
    filterEmpty: "Nothing found. Not being listed does not prove that nothing will change.",
    kinds: {
      price: "Price",
      terms: "Terms",
      ending: "Ending",
      feature: "Starting",
    },
    advice: "What to do",
    boxTitle: "What is about to change",
    boxLink: "See changes at other services",
  },
  about: {
    title: "About this site",
    lead: "Service Anatomy is an unofficial analysis magazine that dissects popular services from Japan and abroad.",
    paragraphs: [
      "Each article covers a single service from four angles: (1) what the service is and why people use it, (2) UX analysis, (3) an estimated tech stack, and (4) the business model.",
      "This site is run by an individual. Apart from participating in the affiliate (referral) programs of some services, it has no financial or business relationship with the companies behind the services covered. Articles are not endorsed by those companies and are written solely from public information. Whether or not a commission is involved never affects the content or the anatomy scores.",
    ],
    methodologyTitle: "Methodology",
    methodology: [
      "Cite everything — factual claims link to sources (official sites, press releases, job postings, engineering blogs, conference talks).",
      "Separate facts from guesses — observed facts are labeled “Fact”, speculation is labeled “Guess”, and the two are never mixed.",
      "Confidence levels for tech stacks — Confirmed (primary source), Likely (strong circumstantial evidence), or Speculative (a reasonable hypothesis).",
      "Freshness — every article carries a “Last verified” date. Specs and pricing change; always check the official site for the latest.",
    ],
    dataTitle: "Open data",
    dataBody:
      "The structured data behind every article (anatomy scores, tech stacks, sources) is published as JSON. Feel free to quote or aggregate it — please credit this site with a link.",
    disclosureLink: "Read our advertising & affiliate policy",
    disclaimerTitle: "Disclaimer",
    disclaimerBody:
      "The content of this site is analysis and opinion based on public information at the time of writing, with no guarantee of accuracy or completeness. Scores are the editors' subjective ratings. All names and trademarks belong to their respective owners. Links marked \"PR\" in articles are affiliate links.",
  },
  disclosure: {
    title: "Advertising & affiliates",
    lead: "Some articles on Service Anatomy contain advertising in the form of affiliate links. This page explains which articles do, how we label them, and why commissions do not shape what we write.",
    whatTitle: "What affiliate links are",
    whatBody: [
      "An affiliate link is a link from a partner (referral) program run by the company behind a service (the advertiser). If you sign up for the service through such a link, we may receive a commission.",
      "We therefore treat any article that contains an affiliate link as an article that contains advertising, and label it so you can tell at a glance.",
    ],
    howTitle: "How we label it",
    howItems: [
      "At the top of the article, before the body, we show a “PR” label and the sentence “This article contains affiliate links (advertising).”",
      "The affiliate box at the end of the article shows “PR”, the name of the program we participate in, and that we may earn a commission.",
      "Article cards in listings also show “PR”.",
      "Comparison pages, which set two services side by side, are treated the same way when the article on either service has an affiliate link: the same label at the top, and after the body one affiliate box per service, each under the name of that service.",
      "Affiliate links carry the search-engine advertising marker (rel=\"sponsored\").",
      "Articles without affiliate links show none of these labels. The “Official site” link and the official link card in each article are not affiliate links.",
    ],
    independenceTitle: "Editorial independence",
    independenceItems: [
      "Whether or not a commission is involved never affects the anatomy scores or the content of an article.",
      "Articles are not reviewed or approved by the companies covered; they are written solely from public information.",
      "Articles with affiliate links follow the same methodology as every other article: cited sources, facts separated from guesses, and confidence labels for tech stacks.",
      "Scores are the editors' subjective ratings.",
      "We currently carry no advertising other than affiliate links — no banner ads and no articles written at a company's request or for payment.",
    ],
    programsTitle: "Programs we may use",
    programsBody: "The partner programs we join take one of these forms:",
    programsItems: [
      "Programs joined through an affiliate network or advertising network",
      "Referral (affiliate) programs run directly by the company behind a service",
    ],
    programsNote: "The affiliate box at the end of each article names the specific program involved.",
    cookiesTitle: "Cookies and tracking pixels",
    cookiesBody:
      "When you click an affiliate link, the partner program (or its tracking service) may use cookies or similar technologies on its own site to attribute the sign-up. That is governed by each company's privacy policy. This site itself sets no cookies for affiliate links.",
    pixelBody:
      "We use the ad code that affiliate networks (ASPs) provide as it is, without modifying it. That code can include a 1×1-pixel tracking image used to count how often the ad was shown. The image is loaded from the network's server only on articles that contain an affiliate link (comparison pages included), when the affiliate link box at the end of the article comes near the screen. At that point the network receives your IP address, browser information and the URL of the article you are reading, and may use cookies or similar technologies. Articles without an affiliate link do not load it.",
    contactTitle: "Contact",
    contactBody: "Questions or concerns about how we label advertising are welcome as a GitHub issue.",
    contactLink: "GitHub Issues",
    updatedLabel: "Last updated",
  },
  footer: {
    disclaimer:
      "An unofficial analysis publication. Content reflects public information at the time of writing and includes speculation.",
    trademark: "All names and trademarks belong to their respective owners.",
    github: "GitHub",
    disclosure: "Advertising & affiliates",
    aiTraining: "Who trains AI on your content",
    prices: "Prices by service",
    cancellation: "What happens after you cancel",
    incidents: "Data leaks by service",
    upcoming: "Coming changes by date",
  },
  notFound: {
    title: "Page not found",
    backHome: "Back to articles",
  },
  categories: {
    game: "Game",
    "ai-tool": "AI Tool",
    "consumer-app": "Consumer App",
    productivity: "Productivity",
    saas: "SaaS",
    "dev-tool": "Developer Tool",
    media: "Media",
  },
};

export default en;
