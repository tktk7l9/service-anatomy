import { afterEach, describe, expect, it, vi } from "vitest";
import { BEACON_SRC, BEACON_TOKEN } from "@/lib/analytics";
import { initAnalytics } from "./analytics";

const beacons = () => document.querySelectorAll<HTMLScriptElement>(`script[src="${BEACON_SRC}"]`);

afterEach(() => {
  vi.restoreAllMocks();
  for (const beacon of beacons()) beacon.remove();
});

describe("analytics beacon", () => {
  it("is appended only after the page has loaded, with the site token and without integrity", () => {
    vi.spyOn(document, "readyState", "get").mockReturnValue("interactive");
    initAnalytics();
    expect(beacons()).toHaveLength(0);

    window.dispatchEvent(new Event("load"));
    expect(beacons()).toHaveLength(1);
    expect(JSON.parse(beacons()[0].dataset.cfBeacon ?? "")).toEqual({ token: BEACON_TOKEN });
    // Cloudflare changes the file behind this URL, so a pinned hash would stop the beacon.
    expect(beacons()[0]).not.toHaveAttribute("integrity");
  });

  it("is appended right away when the page has already loaded", () => {
    vi.spyOn(document, "readyState", "get").mockReturnValue("complete");
    initAnalytics();
    expect(beacons()).toHaveLength(1);
  });
});
