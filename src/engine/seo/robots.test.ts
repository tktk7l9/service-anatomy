import { expect, it } from "vitest";
import { buildRobots } from "./robots";

it("robots.txt allows search engines, blocks AI crawlers and names the sitemap", () => {
  const robots = buildRobots();
  expect(robots.startsWith("User-Agent: *\nAllow: /\n\n")).toBe(true);
  expect(robots).toContain("User-Agent: GPTBot\nDisallow: /\n");
  expect(robots).not.toMatch(/Googlebot|Bingbot/i);
  expect(robots.endsWith("Sitemap: https://serviceanatomy.com/sitemap.xml\n")).toBe(true);
});
