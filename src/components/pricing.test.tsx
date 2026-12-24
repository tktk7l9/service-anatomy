import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Pricing } from "@/engine/articles/pricing";
import en from "@/i18n/dictionaries/en";
import { PricingBox } from "./pricing";

const alpha: Pricing = {
  currency: "JPY",
  free: true,
  plans: [
    { name: "Solo", monthly: 1280, yearly: 12800, inApp: { monthly: 1680 } },
    { name: "Family", monthly: 2280, people: 6 },
  ],
  note: "Sign up in a browser.",
  sourceUrls: ["https://example.com"],
};
const beta: Pricing = { ...alpha, currency: "USD", free: false, plans: [{ name: "Pro", yearly: 47.88 }], note: "Per person." };

const cells = (row: HTMLElement) => within(row).getAllByRole("cell").map((cell) => cell.textContent);

describe("PricingBox", () => {
  it("shows each plan by the month, by the year and in the app, and links to the index", () => {
    render(<PricingBox sides={[{ service: "Alpha", pricing: alpha }]} locale="en" dict={en} />);
    const box = screen.getByRole("region", { name: en.pricing.boxTitle });
    expect(within(box).getByText(en.pricing.free)).toBeVisible();
    expect(within(box).getByText(alpha.note)).toBeVisible();

    const table = within(box).getByRole("table", { name: "Prices of Alpha" });
    expect(cells(within(table).getByRole("row", { name: /^Solo/ }))).toEqual([
      "¥1,280¥1,680 in the app",
      "¥12,800¥1,067 a month",
    ]);
    const family = within(table).getByRole("row", { name: /^Family/ });
    expect(within(family).getByRole("rowheader")).toHaveTextContent("Up to 6 people");
    expect(cells(family)).toEqual(["¥2,280", en.pricing.notOffered]);
    expect(within(box).getByRole("link", { name: /See the prices/ })).toHaveAttribute("href", "/en/prices");
  });

  it("names both services when two are compared", () => {
    render(
      <PricingBox
        sides={[
          { service: "Alpha", pricing: alpha },
          { service: "Beta", pricing: beta },
        ]}
        locale="en"
        dict={en}
      />,
    );
    expect(screen.getByText("Alpha")).toBeVisible();
    expect(screen.getByText("Beta")).toBeVisible();
    expect(screen.getByText(en.pricing.notFree)).toBeVisible();
    // Beta sells by the year only, so there is no column for paying monthly.
    const table = screen.getByRole("table", { name: "Prices of Beta" });
    expect(within(table).queryByRole("columnheader", { name: en.pricing.monthly })).toBeNull();
    expect(cells(within(table).getByRole("row", { name: /^Pro/ }))).toEqual(["$47.88$3.99 a month"]);
  });
});
