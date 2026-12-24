/**
 * Single source of truth for indexable public URLs: sitemap generation and primary internal links.
 * When adding a new marketing page, update STATIC_SITEMAP_ROUTES, SITEMAP_PRIORITIES, and nav arrays here.
 */

/** Static public routes (excludes destination hubs — those are derived from data). */
export const STATIC_SITEMAP_ROUTES = [
  "/",
  "/popular-routes",
  "/skilled-migration",
  "/australian-visas-official-sources",
  "/migration-sri-lanka-to-australia",
  "/partner-visa-australia",
  "/student-visa-australia",
  "/employer-sponsored-visas",
  "/visitor-visas",
  "/book-information-session",
  "/information-finder",
  "/contact",
  "/education-course-enquiry",
  "/about",
  "/faq",
  "/updates",
  "/privacy-policy",
  "/disclaimer",
  "/complaints",
  "/terms-of-use",
  "/code-of-conduct",
  "/partner-visa-australia-guide",
  "/partner-visa-820-801-guide",
  "/partner-visa-309-100-guide",
  "/student-visa-australia-requirements",
  "/skilled-migration-australia-points-guide",
  "/australia-visa-fees-and-costs-guide",
  "/australia-visa-processing-times-guide",
  "/australia-visa-document-checklist-guide",
  "/australia-vs-canada-migration-guide",
  "/visa-refusal-help-australia-art-review-guide",
  "/immigration-lawyer-australia-vs-registered-migration-agent-guide",
  "/tools",
  "/tools/student-country-cost-planner",
  "/tools/pr-pathway-explorer",
  "/referral-program",
  "/migration-for-healthcare-workers-australia",
  "/student-migration-over-25-australia",
];

export const SITEMAP_PRIORITIES = {
  "/tools": 0.55,
  "/": 1,
  "/book-information-session": 0.95,
  "/contact": 0.9,
  "/skilled-migration": 0.9,
  "/australian-visas-official-sources": 0.88,
  "/popular-routes": 0.87,
  "/destinations/australia": 0.92,
  "/partner-visa-australia": 0.9,
  "/student-visa-australia": 0.9,
  "/education-course-enquiry": 0.85,
  "/information-finder": 0.88,
  "/updates": 0.85,
};

/** Footer “Visa Overviews” column — high-value service landing pages. */
export const FOOTER_VISA_OVERVIEW_LINKS = [
  { href: "/australian-visas-official-sources", label: "Visa list & official sources" },
  { href: "/popular-routes", label: "Popular routes" },
  { href: "/skilled-migration", label: "Skilled Migration" },
  { href: "/student-visa-australia", label: "Student Visas" },
  { href: "/partner-visa-australia", label: "Partner Visa" },
  { href: "/employer-sponsored-visas", label: "Employer-Sponsored" },
  { href: "/visitor-visas", label: "Visitor Visas" },
  { href: "/education-course-enquiry", label: "Education course enquiry" },
  { href: "/updates", label: "Visa Updates" },
];

/** Footer “Guides & Tools” column. */
export const FOOTER_GUIDES_TOOLS_LINKS = [
  { href: "/australia-visa-fees-and-costs-guide", label: "Visa Fees Guide" },
  { href: "/australia-visa-document-checklist-guide", label: "Document Checklist" },
  { href: "/skilled-migration-australia-points-guide", label: "Points guide" },
  { href: "/visa-refusal-help-australia-art-review-guide", label: "Refusal & ART review guide" },
  {
    href: "/immigration-lawyer-australia-vs-registered-migration-agent-guide",
    label: "Lawyer vs Agent Guide",
  },
  { href: "/tools", label: "Tools" },
  { href: "/tools/pr-pathway-explorer", label: "PR pathway explorer" },
];

/** @deprecated Prefer FOOTER_VISA_OVERVIEW_LINKS + FOOTER_GUIDES_TOOLS_LINKS */
export const FOOTER_SERVICE_LINKS = [...FOOTER_VISA_OVERVIEW_LINKS, ...FOOTER_GUIDES_TOOLS_LINKS];

/**
 * Unified primary header nav for all marketing pages (including destination hubs).
 * Visas + Destinations expand via mega menus; CTA is Book session (not duplicated Contact).
 */
export const GLOBAL_HEADER_PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/popular-routes", label: "Visas" },
  { href: "/destinations/australia", label: "Destinations" },
  { href: "/updates", label: "Updates" },
  { href: "/information-finder", label: "Information Finder" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const SITE_ORIGIN = "https://minroshmigration.com.au";

/**
 * Full URL list for Next.js sitemap (static + destination hubs).
 * Destination section URLs and renamed/legacy paths are consolidated via 301s (see lib/ia-redirects.js).
 * @param {Record<string, unknown>} destinationsJson — e.g. data/destinations.json
 */
export function buildPublicSitemapRoutes(destinationsJson) {
  const slugs = Object.keys(destinationsJson || {});
  const hubRoutes = slugs.map((slug) => `/destinations/${slug}`);
  return [...STATIC_SITEMAP_ROUTES, ...hubRoutes];
}

export function sitemapUrlForPath(route) {
  return `${SITE_ORIGIN}${route === "/" ? "" : route}`;
}

/**
 * Static routes have no stored content-update date. Omit lastModified rather than
 * sending “now”, which would mark every URL as freshly edited on each request.
 */
export function staticSitemapEntry(route) {
  return {
    url: sitemapUrlForPath(route),
    changeFrequency: route.includes("guide") ? "monthly" : "weekly",
    priority: SITEMAP_PRIORITIES[route] || 0.8,
  };
}

/** @returns {Date | null} */
export function newsContentLastModified(item) {
  const raw = item?.updatedAt || item?.date;
  if (!raw) return null;
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
