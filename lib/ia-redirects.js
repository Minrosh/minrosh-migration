/**
 * V2 audit — IA consolidation + PR14 path renames.
 * Keep in sync with next.config.mjs redirects() and sitemap exclusions.
 */

/** Thin/duplicate static routes removed from the sitemap and permanently redirected. */
export const STATIC_IA_REDIRECTS = [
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
];

/**
 * Australia destination sections map onto primary national hubs.
 * Other destination sections collapse to their country hub.
 */
export const AUSTRALIA_SECTION_REDIRECTS = {
  skilled: "/skilled-migration",
  partner: "/partner-visa-australia",
  student: "/student-visa-australia",
  education: "/education-course-enquiry",
  updates: "/updates",
  faq: "/faq",
  about: "/about",
  contact: "/contact",
};

export const DESTINATION_SECTION_REDIRECT_SLUGS = [
  "australia",
  "canada",
  "new-zealand",
  "united-kingdom",
];

/**
 * News article slugs that consolidate onto `/updates#<slug>` anchors.
 * Keep aligned with `data/news.json` slugs and NewsBoard article ids.
 */
export const IMMIGRATION_NEWS_UPDATE_ANCHOR_SLUGS = [
  "partner-visa-australia-2026-guide",
  "student-visa-australia-requirements-2026",
  "skilled-migration-australia-points-2026",
  "canada-integrity-fraud-prevention-2026",
  "canada-border-system-2026",
  "uk-eta-travel-permission-2025",
  "nz-visa-fraud-partnerships-2025",
];

/**
 * @returns {Array<{ source: string, destination: string, permanent: true }>}
 */
export function buildIaRedirectEntries() {
  const entries = STATIC_IA_REDIRECTS.map((r) => ({
    source: r.source,
    destination: r.destination,
    permanent: true,
  }));

  for (const [section, destination] of Object.entries(AUSTRALIA_SECTION_REDIRECTS)) {
    entries.push({
      source: `/destinations/australia/${section}`,
      destination,
      permanent: true,
    });
  }

  for (const slug of DESTINATION_SECTION_REDIRECT_SLUGS) {
    if (slug === "australia") continue;
    for (const section of Object.keys(AUSTRALIA_SECTION_REDIRECTS)) {
      entries.push({
        source: `/destinations/${slug}/${section}`,
        destination: `/destinations/${slug}`,
        permanent: true,
      });
    }
  }

  for (const slug of IMMIGRATION_NEWS_UPDATE_ANCHOR_SLUGS) {
    entries.push({
      source: `/immigration-news/${slug}`,
      destination: `/updates#${slug}`,
      permanent: true,
    });
  }

  return entries;
}

/**
 * Canonical in-page destination section links after consolidation.
 * @param {string} slug
 * @param {string} sectionId
 */
export function destinationSectionCanonicalHref(slug, sectionId) {
  if (slug === "australia" && AUSTRALIA_SECTION_REDIRECTS[sectionId]) {
    return AUSTRALIA_SECTION_REDIRECTS[sectionId];
  }
  return `/destinations/${slug}`;
}
