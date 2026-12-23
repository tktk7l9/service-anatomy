import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Incident } from "@/engine/articles/incidents";
import en from "@/i18n/dictionaries/en";
import { IncidentsBox } from "./incidents";

const older: Incident = {
  date: "2025-10-03",
  kind: "leaked",
  via: "a contractor",
  summary: "Names leaked.",
  advice: "Beware of fake emails.",
  sourceUrls: ["https://example.com"],
};
const newer: Incident = {
  date: "2026-12-10",
  kind: "intrusion",
  summary: "Some servers were broken into.",
  sourceUrls: ["https://example.com"],
};

describe("IncidentsBox", () => {
  it("shows the newest first, with the optional parts only where they are stated", () => {
    render(<IncidentsBox incidents={[older, newer]} locale="en" dict={en} />);
    const box = screen.getByRole("region", { name: en.incidents.boxTitle });
    const [first, second] = within(box).getAllByRole("listitem");

    expect(first).toHaveTextContent("December 10, 2026");
    expect(first).toHaveTextContent(en.incidents.kinds.intrusion);
    expect(first).toHaveTextContent(newer.summary);
    expect(first).not.toHaveTextContent(en.incidents.via);
    expect(first).not.toHaveTextContent(en.incidents.advice);

    expect(second).toHaveTextContent("October 3, 2025");
    expect(second).toHaveTextContent(en.incidents.kinds.leaked);
    expect(second).toHaveTextContent("Through: a contractor");
    expect(second).toHaveTextContent("What you can do: Beware of fake emails.");
  });

  it("links to the list of all services", () => {
    render(<IncidentsBox incidents={[newer]} locale="en" dict={en} />);
    expect(screen.getByRole("link", { name: /See leaks at other services/ })).toHaveAttribute("href", "/en/incidents");
  });
});
