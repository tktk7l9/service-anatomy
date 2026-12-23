import { describe, expect, it } from "vitest";
import { imageOrigins } from "./image-origins";
import type { ArticleFrontmatter } from "./schema";

function side({ image, impressionUrl }: { image?: string; impressionUrl?: string } = {}) {
  const affiliate: ArticleFrontmatter["affiliate"] = impressionUrl
    ? { url: "https://ad.example.net/c", program: "P", impressionUrl }
    : undefined;
  return { frontmatter: { affiliate }, ogCard: { url: "https://example.com", image } };
}

describe("imageOrigins", () => {
  it("collects the link card image and the impression pixel, without path or query", () => {
    expect(
      imageOrigins([
        side({
          image: "https://www.example.com/ogp.png?v=1",
          impressionUrl: "https://i.example.net/af/i/impression?a_id=1&p_id=2",
        }),
      ]),
    ).toEqual(["https://i.example.net", "https://www.example.com"]);
  });

  it("lists an origin shared by both sides of a comparison once", () => {
    const pixel = (id: number) => side({ impressionUrl: `https://i.example.net/p?id=${id}` });
    expect(imageOrigins([pixel(1), pixel(2)])).toEqual(["https://i.example.net"]);
  });

  it("is empty without external images", () => {
    expect(imageOrigins([side(), { frontmatter: {} }])).toEqual([]);
  });

  it.each([
    ["http", "http://i.example.com/p.gif"],
    ["data:", "data:image/gif;base64,AAAA"],
    ["a wildcard host", "https://*.example.com/p.gif"],
  ])("rejects %s, so the CSP is never widened beyond a concrete https host", (_name, image) => {
    expect(() => imageOrigins([side({ image })])).toThrow(/must be an https URL with a concrete host/);
  });

  it("rejects a protocol-relative URL copied straight from ad code", () => {
    expect(() => imageOrigins([side({ impressionUrl: "//i.example.com/af/i/impression?a_id=1" })])).toThrow();
  });
});
