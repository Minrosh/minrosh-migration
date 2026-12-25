import Link from "next/link";

const PROVIDES = [
  "Public information summaries organised in plain English",
  "Navigation to official government immigration sources",
  "Education-course enquiry and admissions administrative support where offered",
];

const REQUIRES = [
  "Eligibility assessments based on your personal circumstances",
  "Visa recommendations or strategy tailored to you",
  "Preparing or lodging visa applications",
  "Representing you to immigration authorities",
];

/**
 * Calm two-column scope panel — factual, no scare-copy.
 * @param {{ className?: string, headingId?: string }} props
 */
export function ScopeTransparencyPanel({ className = "", headingId = "scope-transparency-heading" }) {
  return (
    <section className={`home-section ${className}`.trim()} aria-labelledby={headingId}>
      <div className="home-band mx-auto w-full min-w-0">
        <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">
          Scope transparency
        </p>
        <h2
          id={headingId}
          className="mt-3 text-center text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl"
        >
          What MinRosh provides — and what requires an authorised practitioner
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-medium leading-relaxed text-[var(--muted)] sm:text-base">
          Clear boundaries help you choose the right next step. MinRosh is not a registered migration agent and does not
          provide immigration assistance.
        </p>

        <div className="mt-8 grid gap-0 border border-[var(--line)] bg-white md:grid-cols-2">
          <div className="border-b border-[var(--line)] p-5 sm:p-7 md:border-b-0 md:border-r">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--brand-burgundy)]">
              What MinRosh provides
            </h3>
            <ul className="mt-4 list-none space-y-3 pl-0">
              {PROVIDES.map((item) => (
                <li key={item} className="flex gap-3 text-sm font-medium leading-relaxed text-[var(--ink)]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand-gold)]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-5 sm:p-7">
            <h3 className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--brand-burgundy)]">
              What requires an authorised practitioner
            </h3>
            <ul className="mt-4 list-none space-y-3 pl-0">
              {REQUIRES.map((item) => (
                <li key={item} className="flex gap-3 text-sm font-medium leading-relaxed text-[var(--ink)]">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--line-strong)]" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-medium text-[var(--muted)]">
              Find a registered migration agent via the{" "}
              <a
                href="https://portal.mara.gov.au/search-the-register-of-migration-agents/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[var(--brand-plum)] underline underline-offset-4"
              >
                OMARA Register
              </a>
              .
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-sm">
          <Link
            href="/disclaimer"
            className="font-bold text-[var(--brand-plum)] underline decoration-2 underline-offset-4"
          >
            Read the general information disclaimer
          </Link>
        </p>
      </div>
    </section>
  );
}
