import { describe, expect, it } from "vitest";
import {
  AUSTRALIA_SECTION_REDIRECTS,
  buildIaRedirectEntries,
  destinationSectionCanonicalHref,
  IMMIGRATION_NEWS_UPDATE_ANCHOR_SLUGS,
  STATIC_IA_REDIRECTS,
} from "../lib/ia-redirects.js";

describe("IA consolidation redirects", () => {
  it("maps thin static routes permanently", () => {
    expect(STATIC_IA_REDIRECTS).toEqual(
      expect.arrayContaining([
        { source: "/visa-services", destination: "/australian-visas-official-sources" },
        { source: "/popular-routes", destination: "/australian-visas-official-sources" },
        { source: "/partner-visa-australia-guide", destination: "/partner-visa-australia" },
        { source: "/global-pathways", destination: "/destinations/australia" },
        { source: "/meet-the-team", destination: "/about" },
        { source: "/immigration-news", destination: "/updates" },
        { source: "/assessment", destination: "/information-finder" },
        { source: "/education-consultation", destination: "/education-course-enquiry" },
        {
          source: "/visa-refusal-help-australia-and-aat-migration-appeal-guide",
          destination: "/visa-refusal-help-australia-art-review-guide",
        },
        { source: "/destinations/uk", destination: "/destinations/united-kingdom" },
      ])
    );
  });

  it("maps Australia sections onto national hubs", () => {
    expect(AUSTRALIA_SECTION_REDIRECTS.skilled).toBe("/skilled-migration");
    expect(AUSTRALIA_SECTION_REDIRECTS.education).toBe("/education-course-enquiry");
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
        expect.objectContaining({
          source: "/assessment",
          destination: "/information-finder",
        }),
        expect.objectContaining({
          source: `/immigration-news/${IMMIGRATION_NEWS_UPDATE_ANCHOR_SLUGS[0]}`,
          destination: `/updates#${IMMIGRATION_NEWS_UPDATE_ANCHOR_SLUGS[0]}`,
        }),
        expect.objectContaining({
          source: "/popular-routes",
          destination: "/australian-visas-official-sources",
        }),
        expect.objectContaining({
          source: "/partner-visa-australia-guide",
          destination: "/partner-visa-australia",
        }),
      ])
    );
    expect(entries).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: "/destinations/uk",
          destination: "/destinations/united-kingdom",
        }),
      ])
    );
    // 10 static + 8 AU + 3 countries × 8 sections + news anchors
    expect(entries.length).toBe(10 + 8 + 24 + IMMIGRATION_NEWS_UPDATE_ANCHOR_SLUGS.length);
  });
});
