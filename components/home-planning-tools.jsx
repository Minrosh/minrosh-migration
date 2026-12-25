import Link from "next/link";

export function HomePlanningTools() {
  return (
    <section className="home-section" aria-labelledby="home-tools-heading">
      <div className="home-band relative isolate mx-auto w-full min-w-0">
        <div className="relative z-10 mx-auto w-full min-w-0">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">
            General information tools
          </p>
          <h2
            id="home-tools-heading"
            className="mt-3 text-center text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl md:text-4xl"
          >
            Organise costs and official sources
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-center text-sm font-medium leading-relaxed text-[var(--muted)] sm:text-base">
            These tools organise publicly available cost bands and official links.{" "}
            <strong className="font-bold text-[var(--ink)]">
              They do not assess eligibility, recommend a visa, or provide immigration assistance.
            </strong>
          </p>

          <ul className="mt-8 grid min-w-0 list-none grid-cols-1 gap-5 pl-0 md:mt-10 md:grid-cols-2 md:gap-6">
            <li className="min-w-0">
              <Link
                href="/tools/student-country-cost-planner"
                className="flex h-full min-h-[48px] flex-col border border-[var(--line)] bg-white p-6 transition-colors hover:border-[var(--brand-gold)]/40 sm:p-7"
              >
                <h3 className="text-xl font-bold text-[var(--ink)]">Student country cost planner</h3>
                <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-[var(--muted)]">
                  Compare indicative tuition and living-cost bands across Australia, Canada, the UK and New Zealand using
                  publicly discussed ranges.
                </p>
                <span className="mt-5 inline-flex min-h-[48px] items-center font-bold text-[var(--brand-plum)] underline decoration-2 underline-offset-4">
                  Open cost planner <span className="ml-2">→</span>
                </span>
              </Link>
            </li>
            <li className="min-w-0">
              <Link
                href="/tools/pr-pathway-explorer"
                className="flex h-full min-h-[48px] flex-col border border-[var(--line)] bg-white p-6 transition-colors hover:border-[var(--brand-gold)]/40 sm:p-7"
              >
                <h3 className="text-xl font-bold text-[var(--ink)]">Permanent Migration Information Explorer</h3>
                <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-[var(--muted)]">
                  Browse general permanent and long-term visa category topics with links to official Home Affairs sources.
                </p>
                <span className="mt-5 inline-flex min-h-[48px] items-center font-bold text-[var(--brand-plum)] underline decoration-2 underline-offset-4">
                  Browse topics <span className="ml-2">→</span>
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
