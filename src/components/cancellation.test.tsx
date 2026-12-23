import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Cancellation } from "@/engine/articles/cancellation";
import en from "@/i18n/dictionaries/en";
import { CancellationBox } from "./cancellation";

const alpha: Cancellation = {
  plan: "Premium",
  ends: "at-once",
  refund: "none",
  note: "Wait until the end of the month.",
  sourceUrls: ["https://example.com"],
};
const beta: Cancellation = { ...alpha, plan: "Plus", ends: "period-end", refund: "unstated", note: "Cancel any day." };

describe("CancellationBox", () => {
  it("shows one service's plan, answers and note, and links to the index", () => {
    render(<CancellationBox sides={[{ service: "Alpha", cancellation: alpha }]} locale="en" dict={en} />);
    expect(screen.getByRole("region", { name: en.cancellation.boxTitle })).toBeVisible();
    for (const text of ["Premium", en.cancellation.ends["at-once"], en.cancellation.refunds.none, alpha.note]) {
      expect(screen.getByText(text)).toBeVisible();
    }
    // The article is about this one service, so its name is not repeated.
    expect(screen.queryByText("Alpha")).toBeNull();
    expect(screen.getByRole("link", { name: /See the rules/ })).toHaveAttribute("href", "/en/cancel");
  });

  it("names both services when two are compared", () => {
    render(
      <CancellationBox
        sides={[
          { service: "Alpha", cancellation: alpha },
          { service: "Beta", cancellation: beta },
        ]}
        locale="en"
        dict={en}
      />,
    );
    for (const text of ["Alpha", "Beta", en.cancellation.ends["period-end"], en.cancellation.refunds.unstated]) {
      expect(screen.getByText(text)).toBeVisible();
    }
  });
});
