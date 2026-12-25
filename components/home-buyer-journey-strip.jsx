import { TrackedLink } from "./tracked-link";

const STEPS = [
  {
    num: "01",
    title: "Choose a topic",
    body: "Select a visa category or education topic you want to understand from publicly available information.",
    meta: "Study · Skilled · Partner · Work · Visit",
  },
  {
    num: "02",
    title: "Read a general summary",
    body: "Review neutral overviews that organise public criteria, fees pages, and official programme outlines.",
    meta: "Criteria · Fees · Sources · Timing",
  },
  {
    num: "03",
    title: "Verify official sources",
    body: "Follow Home Affairs and other institutional links and confirm current requirements yourself before acting.",
    meta: "Home Affairs · Lists · Forms · Updates",
  },
  {
    num: "04",
    title: "Seek authorised help if needed",
    body: "For advice based on your circumstances or help with an application, contact a registered migration agent or Australian legal practitioner. MinRosh does not provide immigration assistance.",
    meta: "OMARA register · Legal practitioner · Contact",
  },
];

export function HomeBuyerJourneyStrip() {
  return (
    <section className="home-section" aria-labelledby="home-journey-heading">
      <div className="home-band relative isolate mx-auto w-full min-w-0">
        <div className="relative z-10 mx-auto w-full min-w-0">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-gold)]">
            General information first
          </p>
          <h2
            id="home-journey-heading"
            className="mt-3 text-center text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl md:text-[2.15rem] md:leading-tight"
          >
            How MinRosh works
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm font-medium leading-relaxed text-[var(--muted)] sm:text-base">
            A simple sequence for finding public information and official links. This is not an eligibility assessment,
            visa recommendation, or immigration assistance.
          </p>

          <ol className="home-journey-timeline mx-auto mt-10 list-none pl-0 md:mt-12 md:grid md:grid-cols-2 md:gap-0 lg:grid-cols-4">
            {STEPS.map((step) => (
              <li key={step.num} className="home-journey-timeline__item min-w-0 border-t border-[var(--line)] pt-5 md:border-t-0 md:border-l md:px-5 md:pt-0 lg:px-6">
                <span className="block text-2xl font-semibold tracking-tight text-[var(--brand-gold)]" aria-hidden="true">
                  {step.num}
                </span>
                <h3 className="mt-3 text-base font-bold text-[var(--ink)] sm:text-lg">{step.title}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--muted)]">{step.body}</p>
                <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--brand-gold)]/90">
                  {step.meta}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-center text-sm font-medium text-[var(--muted)]">
            <TrackedLink
              id="journey-cta-information-finder"
              href="/information-finder"
              eventName="cta_click"
              eventParams={{
                cta_id: "journey_information_finder",
                cta_location: "home_journey_strip",
                destination: "/information-finder",
              }}
              className="inline-flex min-h-[44px] items-center font-bold text-[var(--brand-plum)] underline decoration-2 underline-offset-4"
            >
              Continue in the Official Information Finder
            </TrackedLink>
          </p>
        </div>
      </div>
    </section>
  );
}
