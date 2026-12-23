import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { UpcomingChange } from "@/engine/articles/upcoming";
import en from "@/i18n/dictionaries/en";
import { UpcomingBox } from "./upcoming";

const passed: UpcomingChange = {
  date: "2026-12-01",
  kind: "terms",
  title: "New terms",
  summary: "The terms changed.",
  sourceUrls: ["https://example.com"],
};
const monthOnly: UpcomingChange = {
  date: "2027-03",
  kind: "ending",
  title: "The API ends",
  summary: "The public API is withdrawn.",
  sourceUrls: ["https://example.com"],
};
const day: UpcomingChange = {
  date: "2027-02-01",
  kind: "price",
  title: "The price goes up",
  summary: "From $5 to $6.",
  advice: "Pay yearly before then.",
  sourceUrls: ["https://example.com"],
};

describe("UpcomingBox", () => {
  it("shows what is ahead, soonest first, with the day until which it is worth showing", () => {
    render(<UpcomingBox changes={[passed, monthOnly, day]} today="2026-12-23" locale="en" dict={en} />);
    const box = screen.getByRole("region", { name: en.upcoming.boxTitle });
    expect(box).toHaveAttribute("data-until", "2027-03-31");
    const items = within(box).getAllByRole("listitem");
    expect(items).toHaveLength(2);

    expect(items[0]).toHaveAttribute("data-until", "2027-02-01");
    expect(items[0]).toHaveTextContent("February 1, 2027");
    expect(items[0]).toHaveTextContent(en.upcoming.kinds.price);
    expect(items[0]).toHaveTextContent(day.title);
    expect(items[0]).toHaveTextContent("What to do: Pay yearly before then.");

    expect(items[1]).toHaveAttribute("data-until", "2027-03-31");
    expect(items[1]).toHaveTextContent("March 2027");
    expect(items[1]).not.toHaveTextContent(en.upcoming.advice);
  });

  it("links to the list of all services", () => {
    render(<UpcomingBox changes={[day]} today="2026-12-23" locale="en" dict={en} />);
    expect(screen.getByRole("link", { name: /See changes at other services/ })).toHaveAttribute("href", "/en/upcoming");
  });

  it.each([
    ["none are stated", undefined],
    ["all have passed", [passed]],
  ])("renders nothing when %s", (_name, changes) => {
    const { container } = render(<UpcomingBox changes={changes} today="2026-12-23" locale="en" dict={en} />);
    expect(container).toBeEmptyDOMElement();
  });
});
