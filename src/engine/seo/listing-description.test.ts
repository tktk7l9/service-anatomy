import { describe, expect, it } from "vitest";
import en from "@/i18n/dictionaries/en";
import ja from "@/i18n/dictionaries/ja";
import { listingDescription } from "./listing-description";

describe("listingDescription", () => {
  it("names the subject and every service of a short list", () => {
    expect(listingDescription("{name}: {services}.", "Redis", ["GitHub", "Slack"], en.listing)).toBe(
      "Redis: GitHub, Slack.",
    );
    expect(listingDescription("{name}（{services}）", "Redis", ["GitHub", "Slack"], ja.listing)).toBe(
      "Redis（GitHub、Slack）",
    );
  });

  it("names four services and counts the rest", () => {
    const services = ["A", "B", "C", "D", "E", "F"];
    expect(listingDescription("{services}", "x", services, en.listing)).toBe("A, B, C, D and 2 more");
    expect(listingDescription("{services}", "x", services, ja.listing)).toBe("A、B、C、Dほか2件");
    expect(listingDescription("{services}", "x", services.slice(0, 4), en.listing)).toBe("A, B, C, D");
  });

  it("inserts names as they are", () => {
    expect(listingDescription("{name}/{services}", "$&", ["$1"], en.listing)).toBe("$&/$1");
  });
});
