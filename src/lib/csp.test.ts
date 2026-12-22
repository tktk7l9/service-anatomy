import { describe, expect, it } from "vitest";
import { contentSecurityPolicy } from "./csp";

describe("contentSecurityPolicy", () => {
  const policy = contentSecurityPolicy();

  it("allows no inline script or style, no eval and no 'strict-dynamic'", () => {
    // With 'strict-dynamic' the browser ignores 'self' and host sources, which stops every script.
    expect(policy).not.toMatch(/unsafe-|nonce-|strict-dynamic/);
  });

  it("allows the two origins needed by the Cloudflare Web Analytics beacon", () => {
    // The beacon is loaded from static.cloudflareinsights.com and POSTs measurements to
    // cloudflareinsights.com. If either is missing the page still looks fine while only the
    // beacon is silently blocked. Pinned including the trailing ; so a loose value appended
    // to the directive fails.
    expect(policy).toContain("script-src 'self' https://static.cloudflareinsights.com;");
    expect(policy).toContain("connect-src 'self' https://cloudflareinsights.com;");
  });

  it("allows only the given external image origins", () => {
    expect(policy).toContain("img-src 'self' data:;");
    expect(contentSecurityPolicy([])).toBe(policy);
    expect(contentSecurityPolicy(["https://cdn.example.com", "https://img.example.org"])).toContain(
      "img-src 'self' data: https://cdn.example.com https://img.example.org;",
    );
  });

  it("locks down everything else", () => {
    expect(policy.split("; ")).toEqual(
      expect.arrayContaining([
        "default-src 'self'",
        "style-src 'self'",
        "font-src 'self'",
        "manifest-src 'self'",
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
        "upgrade-insecure-requests",
      ]),
    );
  });
});
