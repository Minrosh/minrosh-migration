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
  "/migration-questions",
  "/migration-questions/citizenship",
  "/migration-questions/english-tests",
  "/migration-questions/skills-assessment-and-occupations",
  "/migration-questions/bridging-visas",
  "/migration-questions/parent-and-family-visas",
  "/migration-questions/graduate-visa-485",
  "/migration-questions/partner-visas",
  "/migration-questions/family-visas",
  "/migration-questions/permanent-residency",
  "/migration-questions/visitor-visas",
  "/migration-questions/skilled-visas",
  "/migration-questions/student-visas",
  "/migration-questions/skillselect-eoi",
  "/migration-questions/visa-conditions-vevo",
  "/migration-questions/health-character",
  "/migration-questions/fees-processing-refusals",
  "/migration-questions/regional-migration",
  "/migration-questions/employer-sponsored",
  "/migration-questions/other-work-visas",
  "/migration-questions/refusals-and-review",
  "/migration-questions/migration-agents",
  "/migration-questions/new-zealand",
  "/migration-questions/united-kingdom",
  "/migration-questions/canada",
  "/australian-citizenship",
  "/english-language-requirements-australian-visas",
  "/skills-assessment-australia",
  "/bridging-visas-australia",
  "/parent-visa-australia",
  "/temporary-graduate-visa-485",
  "/working-holiday-visa-australia",
  "/state-nomination-australia",
  "/settling-in-australia-checklist",
  "/prospective-marriage-visa-300",
  "/other-family-visas-australia",
  "/resident-return-visa-155-157",
  "/permanent-residency-australia",
  "/visitor-visa-australia",
  "/skilled-points-table-australia",
  "/immiaccount-vevo-visa-conditions",
  "/health-and-character-requirements-australia",
  "/skilled-regional-visa-491-494-191",
  "/student-guardian-visa-590",
  "/other-work-visas-australia",
  "/new-zealand-skilled-and-student-visas",
  "/uk-skilled-student-family-visas",
  "/canada-express-entry-study-pgwp",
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
  "/migration-questions": 0.9,
  "/australian-citizenship": 0.88,
  "/english-language-requirements-australian-visas": 0.88,
  "/skills-assessment-australia": 0.88,
  "/bridging-visas-australia": 0.86,
  "/parent-visa-australia": 0.88,
  "/temporary-graduate-visa-485": 0.88,
  "/working-holiday-visa-australia": 0.86,
  "/state-nomination-australia": 0.86,
  "/settling-in-australia-checklist": 0.85,
  "/prospective-marriage-visa-300": 0.88,
  "/other-family-visas-australia": 0.86,
  "/resident-return-visa-155-157": 0.88,
  "/permanent-residency-australia": 0.9,
  "/visitor-visa-australia": 0.86,
  "/skilled-points-table-australia": 0.88,
  "/immiaccount-vevo-visa-conditions": 0.86,
  "/health-and-character-requirements-australia": 0.86,
  "/skilled-regional-visa-491-494-191": 0.88,
  "/student-guardian-visa-590": 0.86,
  "/other-work-visas-australia": 0.86,
  "/new-zealand-skilled-and-student-visas": 0.88,
  "/uk-skilled-student-family-visas": 0.88,
  "/canada-express-entry-study-pgwp": 0.88,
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
  { href: "/parent-visa-australia", label: "Parent visas" },
  { href: "/prospective-marriage-visa-300", label: "Prospective Marriage 300" },
  { href: "/other-family-visas-australia", label: "Child & other family" },
  { href: "/bridging-visas-australia", label: "Bridging visas" },
  { href: "/permanent-residency-australia", label: "Permanent residency" },
  { href: "/resident-return-visa-155-157", label: "Resident Return 155/157" },
  { href: "/skilled-regional-visa-491-494-191", label: "Regional 491 / 494 / 191" },
  { href: "/other-work-visas-australia", label: "Other work visas" },
  { href: "/temporary-graduate-visa-485", label: "Temporary Graduate 485" },
  { href: "/australian-citizenship", label: "Australian citizenship" },
];

/** Footer “Study & Education” column. */
export const FOOTER_STUDY_EDUCATION_LINKS = [
  { href: "/student-visa-australia", label: "Student visa (500)" },
  { href: "/student-visa-australia-requirements", label: "Student requirements" },
  { href: "/student-guardian-visa-590", label: "Student Guardian 590" },
  { href: "/student-migration-over-25-australia", label: "Studying over 25" },
  { href: "/education-course-enquiry", label: "Education course enquiry" },
  { href: "/tools/student-country-cost-planner", label: "Student cost planner" },
];

/** Footer “Guides & Tools” column. */
export const FOOTER_GUIDES_TOOLS_LINKS = [
  { href: "/information-finder", label: "Official Information Finder" },
  { href: "/migration-questions", label: "Migration questions" },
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
  { href: "/migration-questions", label: "Migration questions" },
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
      { href: "/skilled-points-table-australia", label: "Points table" },
      { href: "/skills-assessment-australia", label: "Skills assessment" },
      { href: "/english-language-requirements-australian-visas", label: "English requirements" },
      { href: "/state-nomination-australia", label: "State nomination" },
      { href: "/skilled-regional-visa-491-494-191", label: "Regional 491 / 494 / 191" },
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
      { href: "/prospective-marriage-visa-300", label: "Prospective Marriage 300" },
      { href: "/parent-visa-australia", label: "Parent visas" },
      { href: "/other-family-visas-australia", label: "Child & other family" },
      { href: "/bridging-visas-australia", label: "Bridging visas" },
    ],
    hint: "Evidence themes and category overviews",
  },
  {
    title: "Work, visit & reviews",
    badge: "W",
    links: [
      { href: "/employer-sponsored-visas", label: "Employer-sponsored" },
      { href: "/other-work-visas-australia", label: "Other work visas" },
      { href: "/visitor-visas", label: "Visitor visas" },
      { href: "/visitor-visa-australia", label: "Visitor visa guide" },
      { href: "/working-holiday-visa-australia", label: "Working Holiday" },
      { href: "/temporary-graduate-visa-485", label: "Temporary Graduate 485" },
      { href: "/permanent-residency-australia", label: "Permanent residency" },
      { href: "/resident-return-visa-155-157", label: "Resident Return 155/157" },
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
  { href: "/student-guardian-visa-590", label: "Student Guardian 590" },
  { href: "/temporary-graduate-visa-485", label: "Temporary Graduate 485" },
  { href: "/student-migration-over-25-australia", label: "Studying over 25" },
  { href: "/english-language-requirements-australian-visas", label: "English requirements" },
  { href: "/education-course-enquiry", label: "Education course enquiry" },
  { href: "/tools/student-country-cost-planner", label: "Student cost planner" },
];

/** Guides & Tools mega-menu links. */
export const GUIDES_TOOLS_MEGA_LINKS = [
  { href: "/information-finder", label: "Official Information Finder" },
  { href: "/migration-questions", label: "Migration questions" },
  { href: "/australian-citizenship", label: "Australian citizenship" },
  { href: "/english-language-requirements-australian-visas", label: "English requirements" },
  { href: "/skills-assessment-australia", label: "Skills assessment" },
  { href: "/bridging-visas-australia", label: "Bridging visas" },
  { href: "/parent-visa-australia", label: "Parent visas" },
  { href: "/temporary-graduate-visa-485", label: "Temporary Graduate 485" },
  { href: "/working-holiday-visa-australia", label: "Working Holiday" },
  { href: "/state-nomination-australia", label: "State nomination" },
  { href: "/settling-in-australia-checklist", label: "Settling in Australia" },
  { href: "/skilled-points-table-australia", label: "Skilled points table" },
  { href: "/permanent-residency-australia", label: "Permanent residency" },
  { href: "/resident-return-visa-155-157", label: "Resident Return 155/157" },
  { href: "/immiaccount-vevo-visa-conditions", label: "ImmiAccount & VEVO" },
  { href: "/health-and-character-requirements-australia", label: "Health & character" },
  { href: "/new-zealand-skilled-and-student-visas", label: "New Zealand visas" },
  { href: "/uk-skilled-student-family-visas", label: "UK visas" },
  { href: "/canada-express-entry-study-pgwp", label: "Canada Express Entry" },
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
  { href: "/migration-questions", label: "Migration questions" },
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
