/**
 * Single source of truth for indexable public URLs: sitemap generation and primary internal links.
 * When adding a new marketing page, update STATIC_SITEMAP_ROUTES, SITEMAP_PRIORITIES, and nav arrays here.
 */

/** Static public routes (excludes destination hubs — those are derived from data). */
export const STATIC_SITEMAP_ROUTES = [
  "/",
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
  "/australian-visas-official-sources": 0.92,
  "/destinations/australia": 0.92,
  "/partner-visa-australia": 0.9,
  "/student-visa-australia": 0.9,
  "/education-course-enquiry": 0.85,
  "/information-finder": 0.88,
  "/updates": 0.85,
};

/** Footer “Visas” column. */
export const FOOTER_VISA_OVERVIEW_LINKS = [
  { href: "/australian-visas-official-sources", label: "Australian visas" },
  { href: "/skilled-migration", label: "Skilled migration" },
  { href: "/migration-for-healthcare-workers-australia", label: "Healthcare workers" },
  { href: "/migration-sri-lanka-to-australia", label: "Sri Lanka → Australia" },
  { href: "/student-visa-australia", label: "Student visas" },
  { href: "/partner-visa-australia", label: "Partner visa" },
  { href: "/employer-sponsored-visas", label: "Employer-sponsored" },
  { href: "/visitor-visas", label: "Visitor visas" },
];

/** Footer “Study & Education” column. */
export const FOOTER_STUDY_EDUCATION_LINKS = [
  { href: "/student-visa-australia", label: "Student visa (500)" },
  { href: "/student-visa-australia-requirements", label: "Student requirements" },
  { href: "/student-migration-over-25-australia", label: "Studying over 25" },
  { href: "/education-course-enquiry", label: "Education course enquiry" },
  { href: "/tools/student-country-cost-planner", label: "Student cost planner" },
];

/** Footer “Guides & Tools” column. */
export const FOOTER_GUIDES_TOOLS_LINKS = [
  { href: "/information-finder", label: "Official Information Finder" },
  { href: "/australia-visa-fees-and-costs-guide", label: "Visa fees" },
  { href: "/australia-visa-processing-times-guide", label: "Processing times" },
  { href: "/australia-visa-document-checklist-guide", label: "Document checklist" },
  { href: "/tools", label: "All tools" },
  { href: "/updates", label: "Updates" },
  { href: "/faq", label: "FAQ" },
];

/** @deprecated Prefer FOOTER_VISA_OVERVIEW_LINKS + FOOTER_GUIDES_TOOLS_LINKS */
export const FOOTER_SERVICE_LINKS = [...FOOTER_VISA_OVERVIEW_LINKS, ...FOOTER_GUIDES_TOOLS_LINKS];

/**
 * Unified primary header nav for all marketing pages.
 * Dropdown triggers are matched by href in SiteHeaderNav.
 */
export const GLOBAL_HEADER_PRIMARY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/australian-visas-official-sources", label: "Visas", mega: "visas" },
  { href: "/student-visa-australia", label: "Study & Education", mega: "study" },
  { href: "/destinations/australia", label: "Destinations", mega: "destinations" },
  { href: "/tools", label: "Guides & Tools", mega: "guides" },
  { href: "/about", label: "About", mega: "about" },
];

/** Visas mega-menu columns (desktop). */
export const VISAS_MEGA_COLUMNS = [
  {
    title: "Australian visas",
    badge: "A",
    links: [{ href: "/australian-visas-official-sources", label: "Australian visas hub" }],
    hint: "Official sources overview",
  },
  {
    title: "Skilled",
    badge: "S",
    links: [
      { href: "/skilled-migration", label: "Skilled migration" },
      { href: "/skilled-migration-australia-points-guide", label: "Points guide" },
      { href: "/migration-for-healthcare-workers-australia", label: "Healthcare workers" },
      { href: "/migration-sri-lanka-to-australia", label: "Sri Lanka → Australia" },
    ],
    hint: "189 · 190 · 491 · SkillSelect / EOI",
  },
  {
    title: "Partner",
    badge: "P",
    links: [
      { href: "/partner-visa-australia", label: "Partner visa Australia" },
      { href: "/partner-visa-820-801-guide", label: "820 / 801 onshore" },
      { href: "/partner-visa-309-100-guide", label: "309 / 100 offshore" },
    ],
    hint: "Evidence themes and category overviews",
  },
  {
    title: "Work, visit & reviews",
    badge: "W",
    links: [
      { href: "/employer-sponsored-visas", label: "Employer-sponsored" },
      { href: "/visitor-visas", label: "Visitor visas" },
      { href: "/visa-refusal-help-australia-art-review-guide", label: "Visa refusal & ART" },
      {
        href: "/immigration-lawyer-australia-vs-registered-migration-agent-guide",
        label: "Lawyer vs migration agent",
      },
    ],
    hint: "Sponsorship, travel purpose, review rights",
  },
];

/** Study & Education mega-menu links. */
export const STUDY_MEGA_LINKS = [
  { href: "/student-visa-australia", label: "Student visa (subclass 500)" },
  { href: "/student-visa-australia-requirements", label: "Student requirements" },
  { href: "/student-migration-over-25-australia", label: "Studying over 25" },
  { href: "/education-course-enquiry", label: "Education course enquiry" },
  { href: "/tools/student-country-cost-planner", label: "Student cost planner" },
];

/** Guides & Tools mega-menu links. */
export const GUIDES_TOOLS_MEGA_LINKS = [
  { href: "/information-finder", label: "Official Information Finder" },
  { href: "/australia-visa-fees-and-costs-guide", label: "Visa fees" },
  { href: "/australia-visa-processing-times-guide", label: "Processing times" },
  { href: "/australia-visa-document-checklist-guide", label: "Document checklist" },
  { href: "/tools", label: "All tools" },
  { href: "/updates", label: "Updates" },
  { href: "/faq", label: "FAQ" },
];

/** About mega-menu links. */
export const ABOUT_MEGA_LINKS = [
  { href: "/about", label: "About MinRosh" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/referral-program", label: "Referral program" },
];

const SITE_ORIGIN = "https://minroshmigration.com.au";

/**
 * Full URL list for Next.js sitemap (static + destination hubs + dedicated update articles).
 * Destination section URLs and renamed/legacy paths are consolidated via 308s (see lib/ia-redirects.js).
 * @param {Record<string, unknown>} destinationsJson — e.g. data/destinations.json
 * @param {string[]} [extraRoutes] — optional extra paths (e.g. `/updates/<slug>` articles)
 */
export function buildPublicSitemapRoutes(destinationsJson, extraRoutes = []) {
  const slugs = Object.keys(destinationsJson || {});
  const hubRoutes = slugs.map((slug) => `/destinations/${slug}`);
  const extras = Array.isArray(extraRoutes)
    ? extraRoutes.map((r) => String(r || "").trim()).filter((r) => r.startsWith("/"))
    : [];
  return [...STATIC_SITEMAP_ROUTES, ...hubRoutes, ...extras];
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
