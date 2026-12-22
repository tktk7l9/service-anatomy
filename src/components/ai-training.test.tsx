import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { AiTraining } from "@/engine/articles/ai-training";
import en from "@/i18n/dictionaries/en";
import { AiTrainingBox } from "./ai-training";

const alpha: AiTraining = {
  plans: [
    { name: "Free", use: "on" },
    { name: "Enterprise", use: "none" },
  ],
  note: "Turn it off in the settings.",
  sourceUrls: ["https://example.com"],
};
const beta: AiTraining = { ...alpha, plans: [{ name: "All plans", use: "none" }], note: "Nothing to change." };

describe("AiTrainingBox", () => {
  it("shows one service's plans and note, and links to the index", () => {
    render(<AiTrainingBox sides={[{ service: "Alpha", training: alpha }]} locale="en" dict={en} />);
    expect(screen.getByRole("region", { name: en.aiTraining.boxTitle })).toBeVisible();
    expect(screen.getByText("Free").closest("li")).toHaveTextContent(en.aiTraining.uses.on);
    expect(screen.getByText("Enterprise").closest("li")).toHaveTextContent(en.aiTraining.uses.none);
    expect(screen.getByText("Turn it off in the settings.")).toBeVisible();
    // The article is about this one service, so its name is not repeated.
    expect(screen.queryByText("Alpha")).toBeNull();
    expect(screen.getByRole("link", { name: /See how other services/ })).toHaveAttribute("href", "/en/ai-training");
  });

  it("names both services when two are compared", () => {
    render(
      <AiTrainingBox
        sides={[
          { service: "Alpha", training: alpha },
          { service: "Beta", training: beta },
        ]}
        locale="en"
        dict={en}
      />,
    );
    expect(screen.getByText("Alpha")).toBeVisible();
    expect(screen.getByText("Beta")).toBeVisible();
    expect(screen.getByText("Nothing to change.")).toBeVisible();
  });
});
