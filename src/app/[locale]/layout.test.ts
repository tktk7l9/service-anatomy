import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/config";
import { dynamicParams, generateMetadata, generateStaticParams } from "./layout";

describe("locale layout", () => {
  // With dynamicParams = false a one-segment path that is not a locale (bot probes like
  // /xmlrpc.php) answers 404 without rendering the page in the Worker.
  it("prerenders exactly the supported locales and 404s any other first segment", () => {
    expect(dynamicParams).toBe(false);
    expect(generateStaticParams()).toEqual(locales.map((locale) => ({ locale })));
  });

  // Anything set here is inherited by every page without its own openGraph object.
  it("leaves the shared title, description and URL to each page, and names the image", async () => {
    const { openGraph, twitter } = await generateMetadata({ params: Promise.resolve({ locale: "en" }) });
    for (const card of [openGraph, twitter]) {
      expect(card).not.toHaveProperty("title");
      expect(card).not.toHaveProperty("description");
    }
    expect(openGraph).toMatchObject({ url: "./", locale: "en_US", images: [{ url: "/opengraph-image" }] });
    // An image here would replace the article's own on the X card.
    expect(twitter).not.toHaveProperty("images");
  });
});
