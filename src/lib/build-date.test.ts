import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.useRealTimers();
  vi.resetModules();
});

/** The module reads the clock when it is loaded, as it does once per build. */
async function buildDateAt(utc: string): Promise<string> {
  vi.useFakeTimers({ now: new Date(utc) });
  vi.resetModules();
  return (await import("./build-date")).BUILD_DATE;
}

describe("BUILD_DATE", () => {
  it("is already the next day in Japan from 15:00 UTC", async () => {
    expect(await buildDateAt("2026-12-31T14:59:59Z")).toBe("2026-12-31");
    expect(await buildDateAt("2026-12-31T15:00:00Z")).toBe("2027-01-01");
  });
});
