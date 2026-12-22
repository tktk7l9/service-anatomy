import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MobileNav } from "@/components/mobile-nav";
import ja from "@/i18n/dictionaries/ja";
import { initMobileNav } from "./mobile-nav";

describe("mobile nav", () => {
  it("toggles with the button and closes on link click and Escape", () => {
    render(<MobileNav locale="ja" path="" labels={ja.nav} />);
    initMobileNav();
    const button = screen.getByRole("button", { name: ja.nav.menu });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation")).toBeNull();

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    const panel = screen.getByRole("navigation");
    expect(panel).toBeInTheDocument();
    expect(screen.getByText(ja.nav.compare)).toHaveAttribute("href", "/ja/compare");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(button).toHaveFocus();

    fireEvent.click(button);
    fireEvent.click(screen.getByText(ja.nav.tech));
    expect(screen.queryByRole("navigation")).toBeNull();
  });

  it("does nothing on a page without the menu", () => {
    expect(() => initMobileNav()).not.toThrow();
  });
});
