#!/usr/bin/env node
// Last step of `npm run build`: checks the built site in dist/ for mistakes that would otherwise
// only show in production, where they are easy to miss because the page still looks fine.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const DIST = path.join(process.cwd(), "dist");
const BASE_URL = "https://serviceanatomy.com";
const MAX_REPORTED = 20;

const files = new Set(
  readdirSync(DIST, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => `/${path.relative(DIST, path.join(entry.parentPath, entry.name)).split(path.sep).join("/")}`),
);
const read = (file) => readFileSync(path.join(DIST, file), "utf8");
const problems = [];

/** True when the Worker answers this path with a file (html_handling "drop-trailing-slash"). */
function resolves(pathname) {
  return files.has(pathname) || files.has(pathname === "/" ? "/index.html" : `${pathname}.html`);
}

const imageOrigins = JSON.parse(read("/image-origins.json"));

/** Problems of one page. */
function pageProblems(file, html) {
  const found = [];
  const pathname = file.replace(/(?:index)?\.html$/, "");

  // The CSP (src/lib/csp.ts) blocks inline scripts and styles. ld+json is data, not a script.
  for (const [tag] of html.matchAll(/<script\b[^>]*>/gi)) {
    if (!/\ssrc="/.test(tag) && !tag.includes('type="application/ld+json"')) found.push(`inline script: ${tag}`);
  }
  if (/<style\b/i.test(html)) found.push("inline <style>");
  if (/<[a-z][^<>]*\sstyle=/i.test(html)) found.push("style attribute");
  if (/<[a-z][^<>]*\son[a-z]+=/i.test(html)) found.push("inline event handler");

  // The CSP allows external images only from the origins listed for the page.
  const allowed = imageOrigins[pathname.replace(/^\/(?:ja|en)(?=\/)/, "")] ?? [];
  for (const [, src] of html.matchAll(/<img\b[^>]*?\ssrc="(https?:[^"]+)"/gi)) {
    const { origin } = new URL(src);
    if (!allowed.includes(origin)) found.push(`image blocked by the CSP: ${origin}`);
  }

  for (const [, href] of html.matchAll(/\s(?:href|src)="(\/[^"#?]*)/g)) {
    if (!resolves(decodeURI(href))) found.push(`broken internal link: ${href}`);
  }

  // Structure every page needs, whichever view rendered it.
  if (html.match(/<main\b/g)?.length !== 1) found.push("needs exactly one <main>");
  if (html.match(/<h1\b/g)?.length !== 1) found.push("needs exactly one <h1>");
  if (file !== "/404.html") {
    const locale = file.startsWith("/en") ? "en" : "ja";
    if (!html.includes(`<html lang="${locale}"`)) found.push(`needs <html lang="${locale}">`);
    // Keyboard users jump past the header links with it (WCAG 2.4.1), so it comes first.
    if (!/^<a href="#main"/.test(html.match(/<a\s.*/)?.[0] ?? "")) found.push("must start with the skip link");
    if (!/<main id="main" tabindex="-1"/.test(html)) found.push("the skip link has no target");
    // "/" is the Japanese home page at a second address.
    const canonical = `<link rel="canonical" href="${BASE_URL}${pathname === "/" ? "/ja" : pathname}">`;
    if (!html.includes(canonical)) found.push(`needs ${canonical}`);
  }
  return found;
}

const pages = [...files].filter((file) => file.endsWith(".html"));
for (const file of pages) {
  for (const problem of pageProblems(file, read(file))) problems.push(`${file}: ${problem}`);
}

const sitemap = [...read("/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
for (const pathname of sitemap) if (!resolves(pathname)) problems.push(`sitemap.xml: no page at ${pathname}`);
// Every page except the 404 and "/" is meant to be found.
if (sitemap.length !== pages.length - 2) {
  problems.push(`sitemap.xml: lists ${sitemap.length} of ${pages.length - 2} pages`);
}
const articles = JSON.parse(read("/api/anatomy.json")).articles.length;
for (const feed of ["/ja/rss.xml", "/en/rss.xml"]) {
  const items = read(feed).match(/<item>/g)?.length ?? 0;
  if (items !== articles || items === 0) problems.push(`${feed}: ${items} items for ${articles} articles`);
}

if (problems.length > 0) {
  console.error(problems.slice(0, MAX_REPORTED).join("\n"));
  console.error(`${problems.length} problem(s) in dist/.`);
  process.exit(1);
}
console.log(`dist/ is fine: ${pages.length} pages, ${sitemap.length} in the sitemap, ${articles} articles in each feed.`);
