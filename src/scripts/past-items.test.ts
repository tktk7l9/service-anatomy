import { afterEach, describe, expect, it } from "vitest";
import { removePastItems } from "./past-items";

afterEach(() => {
  document.body.innerHTML = "";
});

describe("removePastItems", () => {
  it("removes what ended before today and keeps today and later", () => {
    document.body.innerHTML = `
      <ul>
        <li data-until="2027-01-31">over</li>
        <li data-until="2027-02-01">today</li>
        <li data-until="2027-02-02">ahead</li>
        <li>no date</li>
      </ul>`;
    removePastItems(new Date(2027, 1, 1, 0, 5));
    expect([...document.querySelectorAll("li")].map((item) => item.textContent)).toEqual([
      "today",
      "ahead",
      "no date",
    ]);
  });

  it("uses the current day by default", () => {
    document.body.innerHTML = `<p data-until="2020-01-01">over</p><p data-until="9999-12-31">ahead</p>`;
    removePastItems();
    expect(document.body.textContent).toBe("ahead");
  });
});
