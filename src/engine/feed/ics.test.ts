import { describe, expect, it } from "vitest";
import { buildCalendar, type CalendarEvent } from "./ics";

const event: CalendarEvent = {
  uid: "demo-2027-01-31-price@example.com",
  date: "2027-01-31",
  title: "Demo: the price goes up",
  description: "From 5 to 6 dollars.\nhttps://example.com/en/articles/demo",
  url: "https://example.com/en/articles/demo",
  updatedAt: "2026-12-23",
};

function lines(calendar: string): string[] {
  return calendar.replaceAll("\r\n ", "").split("\r\n");
}

describe("buildCalendar", () => {
  it("writes one all-day entry per event, ending on the following day", () => {
    const calendar = buildCalendar({ name: "Changes", events: [event] });
    expect(lines(calendar)).toEqual([
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Service Anatomy//Upcoming changes//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "X-WR-CALNAME:Changes",
      "BEGIN:VEVENT",
      "UID:demo-2027-01-31-price@example.com",
      "DTSTAMP:20261223T000000Z",
      "DTSTART;VALUE=DATE:20270131",
      "DTEND;VALUE=DATE:20270201",
      "SUMMARY:Demo: the price goes up",
      "DESCRIPTION:From 5 to 6 dollars.\\nhttps://example.com/en/articles/demo",
      "URL:https://example.com/en/articles/demo",
      "TRANSP:TRANSPARENT",
      "END:VEVENT",
      "END:VCALENDAR",
      "",
    ]);
  });

  it("escapes the characters that are special in a text value", () => {
    const calendar = buildCalendar({ name: "a, b; c", events: [{ ...event, title: "1,000 \\ 2; 3\r\n4" }] });
    expect(lines(calendar)).toContain("X-WR-CALNAME:a\\, b\\; c");
    expect(lines(calendar)).toContain("SUMMARY:1\\,000 \\\\ 2\\; 3\\n4");
  });

  it("folds lines at 75 octets without cutting a multi-byte character", () => {
    const title = "標準プランの月額が、契約の更新から上がる。".repeat(5);
    const calendar = buildCalendar({ name: "x", events: [{ ...event, title }] });
    const encoder = new TextEncoder();
    for (const line of calendar.split("\r\n")) {
      expect(encoder.encode(line).length).toBeLessThanOrEqual(75);
    }
    expect(lines(calendar)).toContain(`SUMMARY:${title}`);
    expect(calendar).not.toContain("\uFFFD");
  });

  it("is a valid empty calendar without events", () => {
    expect(buildCalendar({ name: "x", events: [] })).toMatch(/^BEGIN:VCALENDAR\r\n[^]*END:VCALENDAR\r\n$/);
  });
});
