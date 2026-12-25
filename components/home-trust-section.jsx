import { TrackedLink } from "./tracked-link";

const TRUST_ITEMS = [
  {
    title: "Official-source first",
    body: "We point you to public Home Affairs and institutional pages—not hype or outcome promises.",
  },
  {
    title: "Clear scope boundaries",
    body: "General information and education-course support only. Immigration assistance stays with authorised practitioners.",
  },
  {
    title: "Plain-English summaries",
    body: "Complex public criteria organised so you can read calmly before you spend time or money.",
  },
  {
    title: "Transparent process",
    body: "You see what information we share, what happens next, and where decisions sit with departments.",
  },
  {
    title: "Privacy-first handling",
    body: "Contact and document flows follow consent logging and retention practices you can review.",
  },
  {
    title: "Real Brisbane contact",
    body: "Reach a Brisbane-based desk by phone, email, or WhatsApp when you want a human reply.",
  },
];

export function HomeTrustSection() {
  return (
    <section className="home-section" aria-labelledby="home-trust-heading">
      <div className="home-band relative isolate mx-auto w-full min-w-0">
        <div className="relative z-10 mx-auto w-full min-w-0">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">
            Why read with MinRosh
          </p>
          <h2
            id="home-trust-heading"
            className="mt-3 text-center text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl"
          >
            Clear information before you spend money
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-medium leading-relaxed text-[var(--muted)] sm:text-base">
            Compare published study, work and PR category information in plain English. Make informed decisions using
            official sources—before fees are paid.
          </p>

          <ul className="mt-8 grid min-w-0 list-none grid-cols-1 gap-4 pl-0 sm:grid-cols-2 lg:grid-cols-3">
            {TRUST_ITEMS.map((item) => (
              <li
                key={item.title}
                className="min-w-0 border border-[var(--line)] bg-white p-5 transition-colors hover:border-[var(--brand-gold)]/35"
              >
                <h3 className="text-base font-bold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--muted)]">{item.body}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <TrackedLink
              href="/contact"
              eventName="cta_click"
              eventParams={{ cta_id: "trust_contact", cta_location: "home_trust", destination: "/contact" }}
              className="inline-flex min-h-[48px] items-center justify-center border border-[var(--line)] bg-white px-6 py-3 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--brand-gold)]/40"
            >
              info@minroshmigration.com.au
            </TrackedLink>
            <TrackedLink
              href="tel:+61478100542"
              eventName="cta_click"
              eventParams={{ cta_id: "trust_phone", cta_location: "home_trust", destination: "tel" }}
              className="inline-flex min-h-[48px] items-center justify-center border border-[var(--line)] bg-white px-6 py-3 text-sm font-bold text-[var(--ink)] transition hover:border-[var(--brand-gold)]/40"
            >
              0478 100 542
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
