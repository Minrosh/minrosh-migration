import { describe, expect, it } from "vitest";
import {
  AUSTRALIA_SECTION_REDIRECTS,
  buildIaRedirectEntries,
  destinationSectionCanonicalHref,
  STATIC_IA_REDIRECTS,
} from "../lib/ia-redirects.js";

describe("IA consolidation redirects", () => {
  it("maps thin static routes permanently", () => {
    expect(STATIC_IA_REDIRECTS).toEqual(
      expect.arrayContaining([
        { source: "/visa-services", destination: "/popular-routes" },
        { source: "/global-pathways", destination: "/destinations/australia" },
        { source: "/meet-the-team", destination: "/about" },
      ])
    );
  });

  it("maps Australia sections onto national hubs", () => {
    expect(AUSTRALIA_SECTION_REDIRECTS.skilled).toBe("/skilled-migration");
    expect(AUSTRALIA_SECTION_REDIRECTS.education).toBe("/education-consultation");
    expect(destinationSectionCanonicalHref("australia", "partner")).toBe("/partner-visa-australia");
  });

  it("collapses non-Australia sections to the destination hub", () => {
    expect(destinationSectionCanonicalHref("canada", "skilled")).toBe("/destinations/canada");
    expect(destinationSectionCanonicalHref("united-kingdom", "faq")).toBe(
      "/destinations/united-kingdom"
    );
  });

  it("emits permanent redirect entries for config", () => {
    const entries = buildIaRedirectEntries();
    expect(entries.every((e) => e.permanent === true)).toBe(true);
    expect(entries).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: "/destinations/australia/skilled",
          destination: "/skilled-migration",
        }),
        expect.objectContaining({
          source: "/destinations/canada/student",
          destination: "/destinations/canada",
        }),
        expect.objectContaining({
          source: "/meet-the-team",
          destination: "/about",
        }),
      ])
    );
    // 3 static + 8 AU + 3 countries × 8 sections = 35
    expect(entries.length).toBe(3 + 8 + 24);
  });
});
