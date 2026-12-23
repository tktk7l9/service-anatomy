import { describe, expect, it } from "vitest";
import { outlineIssues } from "./outline";

const outline = (entry: { date: string; text: string }) => [entry.date];

describe("outlineIssues", () => {
  it("is empty when only the wording differs, or when neither language has the list", () => {
    expect(
      outlineIssues("notes", [{ date: "2026-12-23", text: "値上げ" }], [{ date: "2026-12-23", text: "rise" }], outline),
    ).toEqual([]);
    expect(outlineIssues("notes", undefined, undefined, outline)).toEqual([]);
  });

  it("reports a different number of entries once", () => {
    expect(outlineIssues("notes", [{ date: "2026-12-23", text: "値上げ" }], undefined, outline)).toEqual([
      "notes count differs between ja/en (ja=1 / en=0)",
    ]);
  });

  it("names the entries that differ", () => {
    const same = { date: "2026-12-23", text: "" };
    expect(
      outlineIssues("notes", [same, { date: "2027-01-01", text: "" }], [same, { date: "2027-01-02", text: "" }], outline),
    ).toEqual(["notes[1] differs between ja/en (ja=2027-01-01 / en=2027-01-02)"]);
  });
});
