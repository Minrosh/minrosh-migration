import { BreadcrumbsNav } from "../../components/breadcrumbs-nav";
import siteDataStatic from "../../data/site.json";
import { getHomeSiteData } from "../../lib/home-site-data";
import { getComplianceConfig } from "../../lib/compliance";
import seoPages from "../../data/seo-pages.json";
import { ContactLeadForm } from "../../components/contact-lead-form";
import { AgentRegistrationStrip } from "../../components/agent-registration-strip";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import { buildMetadata, breadcrumbJsonLd } from "../../lib/seo";
import readinessSignals from "../../data/book-information-session-readiness-signals.json";
import { TrackedLink } from "../../components/tracked-link";
import "../home.css";

const pageData = seoPages.servicePages.bookConsultation;

const SESSION_PATH = "/book-information-session";

export const metadata = buildMetadata({
  title: pageData.metaTitle,
  description: pageData.metaDescription,
  path: SESSION_PATH,
  keywords: pageData.keywords || [
    "general information enquiry",
    "education course enquiry",
    "MinRosh information session",
  ],
});

export default function BookInformationSessionPage() {
  const siteData = getHomeSiteData(siteDataStatic);
  const compliance = getComplianceConfig(siteData);
  const journeyRail = Array.isArray(readinessSignals?.journeyRail) ? readinessSignals.journeyRail : [];

  return (
    <SiteShell siteData={siteData} currentPath={SESSION_PATH}>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Book information session", path: SESSION_PATH },
        ])}
      />
      <div className="conversion-premium-phase1 bg-[var(--brand-cream)] pb-16 pt-8 md:pt-12">
        <div className="mx-auto w-full max-w-[var(--content-max)] px-[var(--content-pad)]">
          <section className="content-page">
            <BreadcrumbsNav
              currentPath={SESSION_PATH}
              items={[
                { label: "Home", href: "/" },
                { label: "Book information session", href: SESSION_PATH },
              ]}
            />

            {/* Intro → form → what happens next → alternatives */}
            <section className="content-hero mb-6 rounded-[2rem] border border-brand-plum/10 bg-[rgba(255,255,255,0.75)] p-6 shadow-[0_12px_40px_rgba(74,24,48,0.06)] backdrop-blur-[20px] md:p-8">
              <p className="section-label">General information / education discussion</p>
              <h1 className="[font-family:var(--font-display),Georgia,serif]">
                Book a General Information or Education Course session
              </h1>
              <p>
                Reserve a short discussion to clarify publicly available information themes or education-course
                options. This is not a visa strategy session, eligibility assessment, or immigration assistance.
              </p>
              <p className="mt-3 max-w-2xl text-sm text-brand-plum/70">
                Discussion slots are 30 minutes, with at least 24 hours&apos; notice. Available windows (Brisbane /
                AEST): Monday–Friday 7:00 pm–10:00 pm; Saturday–Sunday 9:00 am–10:00 pm (last start 9:30 pm).
              </p>
              {siteData.consultationHoursNote ? (
                <p className="content-hero__note">{siteData.consultationHoursNote}</p>
              ) : null}
              <p className="mt-3 max-w-2xl rounded-2xl border border-brand-plum/10 bg-white/70 px-4 py-3 text-sm text-brand-plum/80">
                The form may offer an introductory discussion option labelled “first 15 minutes free.” That wording
                matches the live booking option — confirm any amount shown before payment. Stripe checkout, if used,
                is only for a paid information/education discussion, never for immigration assistance.
              </p>
            </section>

            <div
              id="information-session-form"
              className="contact-form-column mb-8 rounded-[2rem] border border-brand-plum/10 bg-[rgba(255,255,255,0.75)] p-4 shadow-lux backdrop-blur-[20px] md:p-6"
            >
              <AgentRegistrationStrip brand={siteData.brand} compliance={compliance} />
              <ContactLeadForm
                mode="consultation"
                acknowledgementText={compliance.formAcknowledgementText}
              />
            </div>

            {journeyRail.length ? (
              <section className="mb-8 rounded-[2rem] border border-brand-plum/10 bg-white/80 p-5 md:p-6" aria-labelledby="book-next-heading">
                <h2 id="book-next-heading" className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
                  What happens next
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-brand-plum/80">
                  {journeyRail.map((step, index) => (
                    <li key={step.id} className="flex gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-plum text-xs font-bold text-white">
                        {index + 1}
                      </span>
                      <span>
                        <strong>{step.title}:</strong> {step.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="rounded-[2rem] border border-brand-plum/10 bg-[rgba(255,255,255,0.75)] p-5 md:p-6" aria-labelledby="book-alternatives-heading">
              <h2 id="book-alternatives-heading" className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
                Other ways to continue
              </h2>
              <ul className="feature-list mt-3">
                <li>
                  Explore official topic links in the{" "}
                  <TrackedLink href="/information-finder" className="font-semibold text-brand-plum underline">
                    Official Information Finder
                  </TrackedLink>
                </li>
                <li>
                  Send an{" "}
                  <TrackedLink href="/education-course-enquiry" className="font-semibold text-brand-plum underline">
                    education course enquiry
                  </TrackedLink>
                </li>
                <li>
                  For personalised visa advice, use a registered migration agent or Australian legal practitioner
                </li>
              </ul>
              <p className="mt-4 text-sm text-brand-plum/75">
                Share questions about public information or education courses only. Do not send passports, visa files,
                or other sensitive ID through this form.
              </p>
            </section>
          </section>
        </div>
      </div>
    </SiteShell>
  );
}
