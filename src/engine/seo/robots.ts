import { BASE_URL } from "@/engine/site";

/** Crawlers collecting training data or producing AI summaries.
 *
 *  The site has some 3,000 pages, and each listing page inlines one HeroArt SVG per article, so
 *  aggressive crawlers cost real transfer.
 *
 *  Googlebot / Bingbot are allowed to keep search traffic.
 *  Google-Extended only controls use for Gemini training and does not affect the search index. */
const DISALLOWED_AI_CRAWLERS = [
  "AI2Bot",
  "Amazonbot",
  "anthropic-ai",
  "Applebot-Extended",
  "Bytespider",
  "CCBot",
  "ChatGPT-User",
  "Claude-Web",
  "ClaudeBot",
  "cohere-ai",
  "Diffbot",
  "FacebookBot",
  "Google-Extended",
  "GPTBot",
  "ImagesiftBot",
  "Meta-ExternalAgent",
  "meta-externalagent",
  "OAI-SearchBot",
  "omgili",
  "PerplexityBot",
  "Perplexity-User",
  "Timpibot",
  "YouBot",
];

/** robots.txt */
export function buildRobots(): string {
  const groups = [
    "User-Agent: *\nAllow: /",
    ...DISALLOWED_AI_CRAWLERS.map((userAgent) => `User-Agent: ${userAgent}\nDisallow: /`),
    `Sitemap: ${BASE_URL}/sitemap.xml`,
  ];
  return `${groups.join("\n\n")}\n`;
}
