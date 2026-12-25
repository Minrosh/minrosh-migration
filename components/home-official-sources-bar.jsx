const INFORMATION_SOURCES = [
  {
    label: "Home Affairs — Visa listing",
    href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
  },
  {
    label: "Visa Finder",
    href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-finder",
  },
  {
    label: "SkillSelect",
    href: "https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect",
  },
  {
    label: "Study Australia",
    href: "https://www.studyaustralia.gov.au/",
  },
  {
    label: "GOV.UK Visas & Immigration",
    href: "https://www.gov.uk/browse/visas-immigration",
  },
  {
    label: "IRCC (Canada.ca)",
    href: "https://www.canada.ca/en/services/immigration-citizenship.html",
  },
  {
    label: "Immigration New Zealand",
    href: "https://www.immigration.govt.nz/",
  },
];

const AUTHORISED_HELP = [
  {
    label: "OMARA Register",
    href: "https://portal.mara.gov.au/search-the-register-of-migration-agents/",
  },
  {
    label: "OMARA Code of Conduct",
    href: "https://www.mara.gov.au/tools-for-registered-agents/code-of-conduct",
  },
];

function SourceList({ sources, className = "" }) {
  return (
    <ul
      className={`mt-3 flex list-none flex-wrap items-center justify-center gap-x-5 gap-y-3 pl-0 sm:gap-x-7 ${className}`.trim()}
    >
      {sources.map((source) => (
        <li key={source.href} className="min-w-0">
          <a
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center text-xs font-medium text-[var(--muted)] underline-offset-4 transition-colors hover:text-[var(--ink)] hover:underline sm:text-sm"
          >
            {source.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function HomeOfficialSourcesBar() {
  return (
    <section className="home-section home-section--compact" aria-labelledby="home-official-sources-heading">
      <div className="home-band border-y border-[var(--line)] bg-[var(--surface-stone)] py-5 sm:py-6">
        <p
          id="home-official-sources-heading"
          className="text-center text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)] sm:text-[11px]"
        >
          Official government sources
        </p>
        <SourceList sources={INFORMATION_SOURCES} />
        <p className="mt-5 text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--muted)] sm:text-[10.5px]">
          Find authorised help
        </p>
        <SourceList sources={AUTHORISED_HELP} className="mt-2" />
      </div>
    </section>
  );
}
