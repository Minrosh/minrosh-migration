import { describe, expect, it } from "vitest";
import { buildMetadata, titleWithoutBrandSuffix } from "../lib/seo.js";
import {
  buildPublicSitemapRoutes,
  newsContentLastModified,
  staticSitemapEntry,
} from "../lib/public-indexable-routes.js";

describe("document titles", () => {
  it("strips a brand suffix that the root title template will add again", () => {
    expect(titleWithoutBrandSuffix("Information and Education Support | MinRosh Migration")).toBe(
      "Information and Education Support"
    );
    const meta = buildMetadata({
      title: "Information and Education Support | MinRosh Migration",
      description: "Browse general information about Australian visa categories.",
      path: "/visa-services",
    });
    expect(meta.title).toBe("Information and Education Support");
    expect(meta.openGraph.title).toBe("Information and Education Support | MinRosh Migration");
    expect(meta.twitter.title).toBe("Information and Education Support | MinRosh Migration");
    expect(meta.alternates.canonical).toBe("/visa-services");
  });

  it("keeps a brand-first title absolute so the root template does not append the brand again", () => {
    const meta = buildMetadata({
      title: "MinRosh Migration | General Migration Information & Education Support",
      description: "Explore general Australian migration information.",
      path: "/",
    });
    expect(meta.title).toEqual({
      absolute: "MinRosh Migration | General Migration Information & Education Support",
    });
    expect(meta.openGraph.title).toBe("MinRosh Migration | General Migration Information & Education Support");
    expect(meta.twitter.title).toBe("MinRosh Migration | General Migration Information & Education Support");
  });

  it("drops a short MinRosh stub so the template can add the full brand once", () => {
    expect(titleWithoutBrandSuffix("Canada partner & family immigration | MinRosh")).toBe(
      "Canada partner & family immigration"
    );
    const meta = buildMetadata({
      title: "Australia skilled migration | 189, 190, 491 categories | MinRosh",
      description: "General information about points-tested skilled categories.",
      path: "/destinations/australia/skilled",
    });
    expect(meta.title).toBe("Australia skilled migration | 189, 190, 491 categories");
    expect(meta.openGraph.title).toBe(
      "Australia skilled migration | 189, 190, 491 categories | MinRosh Migration"
    );
  });

  it("does not append the brand again when the title already names MinRosh Migration mid-sentence", () => {
    const meta = buildMetadata({
      title: "About MinRosh Migration | Information & Education Support",
      description: "How MinRosh presents public migration and education information.",
      path: "/about",
    });
    expect(meta.title).toEqual({
      absolute: "About MinRosh Migration | Information & Education Support",
    });
    expect(meta.openGraph.title).toBe("About MinRosh Migration | Information & Education Support");
  });

  it("leaves titles that do not already include the brand unchanged", () => {
    const meta = buildMetadata({
      title: "Skilled Migration Australia 189/190/491",
      description: "General information about skilled migration categories.",
      path: "/skilled-migration",
    });
    expect(meta.title).toBe("Skilled Migration Australia 189/190/491");
    expect(meta.openGraph.title).toBe("Skilled Migration Australia 189/190/491 | MinRosh Migration");
  });
});

describe("public sitemap routes", () => {
  it("keeps destination hubs and omits consolidated section/thin routes", async () => {
    const { visaUpdateArticleRoutes } = await import("../lib/visa-update-articles.js");
    const articleRoutes = visaUpdateArticleRoutes();
    const routes = buildPublicSitemapRoutes(
      {
        australia: {},
        canada: {},
        "new-zealand": {},
        "united-kingdom": {},
      },
      articleRoutes
    );
    expect(routes).toContain("/destinations/australia");
    expect(routes).toContain("/australian-visas-official-sources");
    expect(routes).toContain("/information-finder");
    expect(routes).toContain("/education-course-enquiry");
    expect(routes).toContain("/visa-refusal-help-australia-art-review-guide");
    expect(routes).not.toContain("/destinations/australia/skilled");
    expect(routes).not.toContain("/popular-routes");
    expect(routes).not.toContain("/partner-visa-australia-guide");
    expect(routes).not.toContain("/visa-services");
    expect(routes).not.toContain("/global-pathways");
    expect(routes).not.toContain("/meet-the-team");
    expect(routes).not.toContain("/immigration-news");
    expect(routes).not.toContain("/assessment");
    expect(routes).not.toContain("/education-consultation");
    for (const path of articleRoutes) {
      expect(routes).toContain(path);
    }
    expect(articleRoutes.length).toBe(12);
    expect(routes.length).toBe(100);
  });

  it("does not stamp static routes with the current time", () => {
    const entry = staticSitemapEntry("/skilled-migration");
    expect(entry).not.toHaveProperty("lastModified");
    expect(entry.url).toBe("https://minroshmigration.com.au/skilled-migration");
    expect(entry.changeFrequency).toBe("weekly");
  });

  it("uses a news item date and omits an invalid one", () => {
    const dated = newsContentLastModified({ date: "2026-03-01", updatedAt: "2026-04-02" });
    expect(dated?.toISOString().slice(0, 10)).toBe("2026-04-02");
    expect(newsContentLastModified({ date: "not-a-date" })).toBeNull();
    expect(newsContentLastModified({})).toBeNull();
  });
});
