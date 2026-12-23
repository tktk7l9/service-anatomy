import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ListFilter } from "@/components/list-filter";
import { initListFilters } from "./list-filter";

const NAMES = ["GitHub Copilot", "Cursor", "みてね", "XServer VPS"];

function renderList() {
  render(
    <>
      <ListFilter
        listId="list"
        label="Filter"
        countTemplate="Showing {count}"
        emptyMessage="Nothing matches"
      />
      <ul id="list">
        {NAMES.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </>,
  );
  initListFilters();
}

const visible = () => screen.queryAllByRole("listitem").map((item) => item.textContent);
const box = () => screen.getByRole<HTMLInputElement>("searchbox", { name: "Filter" });
const type = (value: string) => fireEvent.input(box(), { target: { value } });

beforeEach(() => {
  vi.useFakeTimers();
  window.history.replaceState(null, "", "/ja/articles");
});

afterEach(() => {
  vi.useRealTimers();
});

describe("list filter", () => {
  it("shows the whole list and no count until something is typed", () => {
    renderList();
    expect(visible()).toEqual(NAMES);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("keeps only the items that contain every word, and announces how many", () => {
    renderList();
    type("copilot github");
    expect(visible()).toEqual(["GitHub Copilot"]);
    expect(screen.getByRole("status")).toHaveTextContent("Showing 1");
    type("ミテネ");
    expect(visible()).toEqual(["みてね"]);
  });

  it("says so when nothing matches, and restores the list when cleared", () => {
    renderList();
    type("zzz");
    expect(visible()).toEqual([]);
    expect(screen.getByRole("status")).toHaveTextContent("Nothing matches");
    type("");
    expect(visible()).toEqual(NAMES);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("writes the query to the URL once typing pauses", () => {
    renderList();
    type("cur");
    type("cursor");
    expect(window.location.search).toBe("");
    vi.runAllTimers();
    expect(window.location.search).toBe("?q=cursor");
    type("");
    vi.runAllTimers();
    expect(window.location.search).toBe("");
  });

  it("writes the query right away when the box loses focus, so a followed link can return to it", () => {
    renderList();
    type("cursor");
    fireEvent.blur(box());
    expect(window.location.search).toBe("?q=cursor");
  });

  it("applies the query of the URL on load", () => {
    window.history.replaceState(null, "", "/ja/articles?q=vps");
    renderList();
    expect(box()).toHaveValue("vps");
    expect(visible()).toEqual(["XServer VPS"]);
  });
});
