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
  "/assessment",
  "/contact",
  "/education-consultation",
  "/about",
  "/faq",
  "/updates",
  "/immigration-news",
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
  "/visa-refusal-help-australia-and-aat-migration-appeal-guide",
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
  "/education-consultation": 0.85,
  "/updates": 0.85,
  "/immigration-news": 0.82,
};

/** Footer “Services” column — keep aligned with high-value service landing pages. */
export const FOOTER_SERVICE_LINKS = [
  { href: "/australian-visas-official-sources", label: "Visa list & official sources" },
  { href: "/popular-routes", label: "Popular routes" },
  { href: "/skilled-migration", label: "Skilled Migration" },
  { href: "/migration-sri-lanka-to-australia", label: "Sri Lanka → Australia" },
  { href: "/student-visa-australia", label: "Student Visas" },
  { href: "/partner-visa-australia", label: "Partner Visa" },
  { href: "/employer-sponsored-visas", label: "Employer-Sponsored" },
  { href: "/visitor-visas", label: "Visitor Visas" },
  { href: "/education-consultation", label: "Education course enquiry" },
  { href: "/updates", label: "Visa Updates" },
  { href: "/immigration-news", label: "Immigration news" },
  { href: "/referral-program", label: "Referral program" },
  { href: "/australia-visa-fees-and-costs-guide", label: "Visa Fees Guide" },
  { href: "/australia-visa-document-checklist-guide", label: "Document Checklist" },
  { href: "/visa-refusal-help-australia-and-aat-migration-appeal-guide", label: "Refusal & ART/AAT Guide" },
  {
    href: "/immigration-lawyer-australia-vs-registered-migration-agent-guide",
    label: "Lawyer vs Agent Guide",
  },
];

/**
 * Unified primary header nav for all marketing pages (including destination hubs).
 * Kept intentionally short so the bar does not crowd the logo on medium widths — deeper pages stay in Visas mega, footer, and sitemap.
 */
export const GLOBAL_HEADER_PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/australian-visas-official-sources", label: "Australian visas" },
  { href: "/popular-routes", label: "Visas" },
  { href: "/assessment", label: "Information Finder" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const SITE_ORIGIN = "https://minroshmigration.com.au";

/**
 * Full URL list for Next.js sitemap (static + destination hubs).
 * Destination section URLs are consolidated via 301s (see lib/ia-redirects.js) and omitted here.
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
