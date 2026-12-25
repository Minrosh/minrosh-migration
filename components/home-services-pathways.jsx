import Link from "next/link";

const TILES = [
  {
    title: "Skilled Migration",
    body: "General information on points-tested categories against current public policy lists—verify criteria on official pages.",
    href: "/skilled-migration",
    cta: "Skilled migration hub",
  },
  {
    title: "Student Visas",
    body: "Student-category orientation with links to official requirements themes—not visa application assistance.",
    href: "/student-visa-australia",
    cta: "Student visa hub",
  },
  {
    title: "Partner & Family Visas",
    body: "General information on relationship evidence themes and partner categories from public sources.",
    href: "/partner-visa-australia",
    cta: "Partner & family hub",
  },
  {
    title: "Employer Sponsorship",
    body: "Overview of sponsorship and nomination categories as published by Home Affairs and related programs.",
    href: "/employer-sponsored-visas",
    cta: "Employer-sponsored visas",
  },
  {
    title: "Visitor Visas",
    body: "Short-stay category orientation with links to official purpose, funds, and document themes.",
    href: "/visitor-visas",
    cta: "Visitor visas",
  },
  {
    title: "Education Course Enquiry",
    body: "Course and admissions administrative support where offered. Separate from personalised visa advice.",
    href: "/education-course-enquiry",
    cta: "Education course enquiry",
  },
];

export function HomeServicesPathways() {
  return (
    <section
      className="home-section scroll-mt-[calc(var(--site-header-chrome-height,var(--header-height,88px))+16px)]"
      aria-labelledby="home-services-heading"
      id="popular-routes"
    >
      <div className="home-band relative isolate mx-auto w-full min-w-0">
        <div className="relative z-10 mx-auto w-full min-w-0">
          <div>
            <h2
              id="home-services-heading"
              className="text-center text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl md:text-4xl"
            >
              Visa categories we explain most often
            </h2>
            <p className="mx-auto mt-3 max-w-3xl text-center text-sm font-medium leading-relaxed text-[var(--muted)] sm:text-base">
              General migration information and education support led from Brisbane, with online enquiries for enquirers
              worldwide. We cite official sources and highlight what departments publish—not forum summaries alone.
            </p>
          </div>

          <ul className="mt-8 grid min-w-0 list-none grid-cols-1 gap-5 pl-0 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {TILES.map((tile, i) => (
              <li key={tile.href} className="min-w-0">
                <div className="relative flex h-full min-h-full flex-col overflow-hidden border border-[var(--line)] bg-white p-5 sm:p-7">
                  <span
                    className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="pr-2 text-lg font-bold text-[var(--ink)] sm:text-xl">{tile.title}</h3>
                  <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-[var(--muted)] sm:text-base">
                    {tile.body}
                  </p>
                  <Link
                    href={tile.href}
                    className="mt-5 inline-flex min-h-[48px] touch-manipulation items-center gap-2 font-bold text-[var(--brand-plum)] underline decoration-2 underline-offset-8 transition-all hover:gap-3 hover:text-[var(--brand-plum-hover)] sm:mt-6"
                  >
                    {tile.cta} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
