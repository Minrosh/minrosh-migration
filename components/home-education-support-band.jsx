import { TrackedLink } from "./tracked-link";

/** Compact education-course support band for the homepage IA sequence. */
export function HomeEducationSupportBand() {
  return (
    <section className="home-section" aria-labelledby="home-education-support-heading">
      <div className="home-band relative isolate mx-auto w-full min-w-0">
        <div className="relative z-10 mx-auto w-full min-w-0 border border-[var(--line)] bg-[var(--surface-stone)] px-5 py-8 sm:px-8 sm:py-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">
            Study &amp; education
          </p>
          <h2
            id="home-education-support-heading"
            className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl"
          >
            Education-course enquiry support
          </h2>
          <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-[var(--muted)] sm:text-base">
            Ask about course options and admissions administration support. This is separate from immigration
            assistance — we do not assess visa eligibility or lodge applications.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <TrackedLink
              href="/education-course-enquiry"
              eventName="cta_click"
              eventParams={{
                cta_id: "home_education_enquiry",
                cta_location: "home_education_band",
                destination: "/education-course-enquiry",
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--brand-plum)] px-6 text-sm font-bold text-white transition hover:bg-[var(--brand-plum-hover)]"
            >
              Education course enquiry
            </TrackedLink>
            <TrackedLink
              href="/student-visa-australia"
              eventName="cta_click"
              eventParams={{
                cta_id: "home_student_visa",
                cta_location: "home_education_band",
                destination: "/student-visa-australia",
              }}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[rgba(86,44,73,0.22)] bg-white px-6 text-sm font-bold text-[var(--brand-plum)] transition hover:border-[rgba(86,44,73,0.4)]"
            >
              Student visa information
            </TrackedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
