import { describe, expect, it } from "vitest";
import { formatDate, formatDayOrMonth } from "./date";

describe("formatDate", () => {
  it("ja uses year-month-day kanji format (no zero padding)", () => {
    expect(formatDate("2026-07-01", "ja")).toBe("2026年7月1日");
    expect(formatDate("2026-12-31", "ja")).toBe("2026年12月31日");
  });

  it("en uses Month D, YYYY format", () => {
    expect(formatDate("2026-07-01", "en")).toBe("July 1, 2026");
    expect(formatDate("2026-01-09", "en")).toBe("January 9, 2026");
  });
});

describe("formatDayOrMonth", () => {
  it("shows a month without a day when only the month is known", () => {
    expect(formatDayOrMonth("2027-02", "ja")).toBe("2027年2月");
    expect(formatDayOrMonth("2027-02", "en")).toBe("February 2027");
  });

  it("shows a full date as formatDate does", () => {
    expect(formatDayOrMonth("2027-02-01", "ja")).toBe(formatDate("2027-02-01", "ja"));
    expect(formatDayOrMonth("2027-02-01", "en")).toBe("February 1, 2027");
  });
});
