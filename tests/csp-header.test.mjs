import { describe, expect, it } from "vitest";
import { buildContentSecurityPolicy } from "../lib/csp/build-csp-header.js";

describe("buildContentSecurityPolicy", () => {
  it("public mode allows self and inline scripts without nonce or strict-dynamic", () => {
    const csp = buildContentSecurityPolicy(null, { production: true, mode: "public" });
    expect(csp).toContain("script-src 'self' 'unsafe-inline'");
    expect(csp).not.toContain("strict-dynamic");
    expect(csp).not.toContain("nonce-");
  });

  it("public connect-src allows GA4 and Cloudflare Insights beacons", () => {
    const csp = buildContentSecurityPolicy(null, { production: true, mode: "public" });
    expect(csp).toContain("https://www.google-analytics.com");
    expect(csp).toContain("https://*.google-analytics.com");
    expect(csp).toContain("https://analytics.google.com");
    expect(csp).toContain("https://stats.g.doubleclick.net");
    expect(csp).toContain("https://www.google.com");
    expect(csp).toContain("https://www.googletagmanager.com");
    expect(csp).toContain("https://*.cloudflareinsights.com");
  });

  it("admin mode uses nonce and strict-dynamic", () => {
    const csp = buildContentSecurityPolicy("abc123", { production: true, mode: "admin" });
    expect(csp).toContain("script-src 'self' 'nonce-abc123' 'strict-dynamic'");
    expect(csp).not.toMatch(/script-src[^;]*'unsafe-inline'/);
  });
});
