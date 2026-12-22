import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GITHUB_URL } from "@/engine/site";
import { getDictionary } from "@/i18n/dictionaries";
import { DisclosureView, disclosureMeta } from "./disclosure";

describe("disclosure page", () => {
  it.each(["ja", "en"] as const)("%s: renders every policy section from the dictionary", async (locale) => {
    const dict = await getDictionary(locale);
    const d = dict.disclosure;
    const { container } = render(<DisclosureView locale={locale} dict={dict} />);
    expect(container.querySelector("h1")).toHaveTextContent(d.title);
    const headings = [...container.querySelectorAll("h2")].map((h) => h.textContent);
    expect(headings).toEqual([
      d.whatTitle,
      d.howTitle,
      d.independenceTitle,
      d.programsTitle,
      d.cookiesTitle,
      d.contactTitle,
    ]);
    expect(container).toHaveTextContent(d.cookiesBody);
    expect(container).toHaveTextContent(d.pixelBody);
    const items = [...container.querySelectorAll("li")].map((li) => li.textContent);
    expect(items).toEqual([...d.howItems, ...d.independenceItems, ...d.programsItems]);
    expect(container.querySelector(`a[href="${GITHUB_URL}/issues"]`)).toHaveAttribute("rel", "noopener noreferrer");
    expect(container.querySelector("time")?.getAttribute("dateTime")).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it.each(["ja", "en"] as const)("%s: metadata names this page", async (locale) => {
    const dict = await getDictionary(locale);
    expect(disclosureMeta(dict)).toEqual({
      path: "/disclosure",
      title: dict.disclosure.title,
      description: dict.disclosure.lead,
    });
  });
});
