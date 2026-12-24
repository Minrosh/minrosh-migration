/**
 * V2 audit PR2 — IA consolidation 301 map.
 * Keep in sync with next.config.mjs redirects() and sitemap exclusions.
 */

/** Thin/duplicate static routes removed from the sitemap and permanently redirected. */
export const STATIC_IA_REDIRECTS = [
  { source: "/visa-services", destination: "/popular-routes" },
  { source: "/global-pathways", destination: "/destinations/australia" },
  { source: "/meet-the-team", destination: "/about" },
];

/**
 * Australia destination sections map onto primary national hubs.
 * Other destination sections collapse to their country hub.
 */
export const AUSTRALIA_SECTION_REDIRECTS = {
  skilled: "/skilled-migration",
  partner: "/partner-visa-australia",
  student: "/student-visa-australia",
  education: "/education-consultation",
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
