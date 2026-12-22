import { fireEvent, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { IntentLink } from "./intent-link";

// The real next/link prefetches only inside a mounted app router, so record the prop it receives.
const prefetchProps: unknown[] = [];
vi.mock("next/link", () => ({
  default: ({ prefetch, ...props }: ComponentProps<"a"> & { prefetch?: unknown }) => {
    prefetchProps.push(prefetch);
    return <a {...props} />;
  },
}));

beforeEach(() => {
  prefetchProps.length = 0;
});

describe("IntentLink", () => {
  it("does not prefetch when rendered", () => {
    render(<IntentLink href="/ja/tech">Tech</IntentLink>);
    expect(screen.getByRole("link", { name: "Tech" })).toHaveAttribute("href", "/ja/tech");
    expect(prefetchProps).toEqual([false]);
  });

  it.each([
    ["hover", fireEvent.mouseEnter, "onMouseEnter"],
    ["touch", fireEvent.touchStart, "onTouchStart"],
    ["keyboard focus", fireEvent.focus, "onFocus"],
  ] as const)("prefetches the default way on %s and still calls the caller's handler", (_, fire, prop) => {
    const handler = vi.fn();
    render(
      <IntentLink href="/ja/tech" {...{ [prop]: handler }}>
        Tech
      </IntentLink>,
    );
    fire(screen.getByRole("link", { name: "Tech" }));
    expect(prefetchProps.at(-1)).toBeNull();
    expect(handler).toHaveBeenCalledTimes(1);
  });
});
