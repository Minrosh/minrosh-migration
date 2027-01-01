import Link from "next/link";
import { Suspense } from "react";
import { headers } from "next/headers";
import { BreadcrumbsNav } from "../../components/breadcrumbs-nav";
import siteData from "../../data/site.json";
import { SiteShell } from "../../components/site-shell";
import { OfficialInformationFinder } from "../../components/official-information-finder";
import { StructuredData } from "../../components/structured-data";
import { buildMetadata, breadcrumbJsonLd } from "../../lib/seo";
import { TrackedLink } from "../../components/tracked-link";
import {
  PremiumGlassCard,
  PremiumPageHero,
  PremiumPageShell,
  PremiumSectionHeader,
} from "../../components/premium";
import { PREMIUM_BADGE_CLASS } from "../../lib/premium-page-classes";
import { getComplianceConfig } from "@/lib/compliance";
import "../home.css";

export const metadata = buildMetadata({
  title: "Official Information Finder | MinRosh Migration",
  description:
    "Choose a topic to see a short plain-English summary and the official links for Australian migration and study information.",
  path: "/information-finder",
  keywords: [
    "Australian visa official information",
    "Home Affairs visa links",
    "migration information finder",
  ],
});

function FinderFallback() {
  return (
    <div
      className="rounded-[2rem] border border-brand-plum/10 bg-[rgba(255,255,255,0.55)] p-6 shadow-inner min-h-[280px] motion-safe:animate-pulse"
      aria-busy="true"
      aria-label="Loading Official Information Finder"
    />
  );
}

const howItWorks = [
  {
    number: 1,
    title: "Choose an information topic",
    description: "Select the visa category or education topic you want to read about.",
  },
  {
    number: 2,
    title: "Review a general summary",
    description: "Read a neutral overview compiled from public sources.",
  },
  {
    number: 3,
    title: "Verify with the official source",
    description: "Follow official links and check current criteria, forms, fees and processing information yourself.",
  },
  {
    number: 4,
    title: "Seek authorised advice if needed",
    description:
      "For advice based on your circumstances or help with an application, contact a registered migration agent or Australian legal practitioner.",
  },
];

export default async function AssessmentPage() {
  const nonce = String((await headers()).get("x-csp-nonce") || "").trim();
  const compliance = getComplianceConfig(siteData);

  return (
    <SiteShell siteData={siteData} currentPath="/information-finder">
      <StructuredData
        nonce={nonce}
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Official Information Finder", path: "/information-finder" },
        ])}
      />

      <PremiumPageShell className="page-assessment-shell">
        <BreadcrumbsNav
          currentPath="/information-finder"
          items={[
            { label: "Home", href: "/" },
            { label: "Information Finder", href: "/information-finder" },
          ]}
        />

        <PremiumPageHero
          eyebrow="Topic navigation"
          title="Official Information Finder"
          lead={compliance.aiInformationFinderNotice}
        >
          <div className="mt-5 flex flex-wrap gap-2" role="list">
            <span className={PREMIUM_BADGE_CLASS} role="listitem">
              Official links first
            </span>
            <span className={PREMIUM_BADGE_CLASS} role="listitem">
              Plain-English summaries
            </span>
            <span className={PREMIUM_BADGE_CLASS} role="listitem">
              Last-checked dates
            </span>
          </div>
        </PremiumPageHero>

        <div className="mt-6 md:mt-8">
          <Suspense fallback={<FinderFallback />}>
            <OfficialInformationFinder />
          </Suspense>
        </div>

        <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-brand-plum/80">
          <TrackedLink
            href="/book-information-session"
            className="font-semibold text-brand-rose underline-offset-2 hover:underline"
            eventName="cta_click"
            eventParams={{ cta_id: "finder_book_session", destination: "/book-information-session" }}
          >
            Book a session
          </TrackedLink>
          <TrackedLink
            href="/education-course-enquiry"
            className="font-semibold text-brand-rose underline-offset-2 hover:underline"
            eventName="cta_click"
            eventParams={{ cta_id: "finder_education", destination: "/education-course-enquiry" }}
          >
            Education course enquiry
          </TrackedLink>
        </p>

        <section className="mt-12 md:mt-16" aria-labelledby="finder-how-heading">
          <PremiumSectionHeader
            id="finder-how-heading"
            eyebrow="How it works"
            title="Four steps to public information"
            lead="This tool returns deterministic topic links. It does not score confidence, rank visas, or apply migration law to your facts."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {howItWorks.map((step) => (
              <PremiumGlassCard key={step.number} className="flex h-full flex-col p-6 md:p-7">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#5C515A]">Step {step.number}</p>
                <h3 className="mt-3 text-xl font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-brand-plum/80">{step.description}</p>
              </PremiumGlassCard>
            ))}
          </div>
        </section>

        <p className="mb-4 mt-12 text-base leading-relaxed text-brand-plum/75">
          Prefer browsing by category?{" "}
          <Link href="/australian-visas-official-sources" className="font-semibold text-brand-rose underline-offset-2 hover:underline">
            Australian visas hub
          </Link>
          . Looking for short Q&amp;A with official links?{" "}
          <Link href="/migration-questions" className="font-semibold text-brand-rose underline-offset-2 hover:underline">
            Migration questions answered
          </Link>
          .
        </p>
      </PremiumPageShell>
    </SiteShell>
  );
}
