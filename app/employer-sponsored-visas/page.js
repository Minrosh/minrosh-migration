import Link from "next/link";
import siteDataStatic from "../../data/site.json";
import seoPages from "../../data/seo-pages.json";
import { ContentPage } from "../../components/content-page";
import { TsmitSalaryCheck } from "../../components/tsmit-salary-check";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import { getComplianceConfig } from "../../lib/compliance";
import { getHomeSiteData } from "../../lib/home-site-data";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "../../lib/seo";

const pageData = seoPages.servicePages.employerSponsored;

export const metadata = buildMetadata({
  title: pageData.metaTitle,
  description: pageData.metaDescription,
  path: pageData.path,
  keywords: pageData.keywords,
});

function EmployerQuickFacts() {
  return (
    <section className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Quick facts">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "482 — Skills in Demand",
            body: "Temporary visa. Streams: Core Skills, Specialist Skills, Labour agreement. From AUD 4,015.00 as published (checked 1 Jan 2027).",
          },
          {
            title: "186 — Employer Nomination Scheme",
            body: "Permanent visa. Streams: Direct Entry, Temporary Residence Transition, labour agreement. From AUD 6,140.00 as published (checked 1 Jan 2027).",
          },
          {
            title: "494 — Regional provisional",
            body: "Five-year regional provisional visa; permanent residence can be applied for after 3 years. From AUD 6,140.00 as published (checked 1 Jan 2027).",
          },
        ].map((card) => (
          <article
            key={card.title}
            className="rounded-[1.25rem] border border-[#E4DCD7] bg-white p-5 shadow-sm"
          >
            <h2 className="text-base font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
              {card.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-plum/75">{card.body}</p>
          </article>
        ))}
      </div>

      <aside
        className="mt-6 rounded-[1.25rem] border border-brand-plum/15 bg-[#F7F1EC] p-5 sm:p-6"
        aria-label="Latest update"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-plum/55">
          Latest update · 18 Dec 2026
        </p>
        <h2 className="mt-2 text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
          Sponsor notifications changed on 18 December 2026
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-brand-plum/80">
          Approved work sponsors notify Home Affairs of certain events through the Sponsor Notifications
          Webform or the &quot;Notification of sponsorship changes&quot; form in ImmiAccount. The earlier
          email method was replaced. The information sponsors must provide did not change.
        </p>
        <Link
          href="/updates/sponsor-notifications-webform-december-2026"
          className="mt-3 inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-plum underline-offset-2 hover:text-brand-rose hover:underline"
        >
          Employer Sponsors: New Way to Notify Home Affairs of Changes from 18 December 2026
        </Link>
      </aside>
    </section>
  );
}

export default function EmployerSponsoredPage() {
  const siteData = getHomeSiteData(siteDataStatic);
  const compliance = getComplianceConfig(siteData);
  return (
    <SiteShell siteData={siteData} currentPath={pageData.path}>
      <StructuredData
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/australian-visas-official-sources" },
            { name: "Employer-Sponsored Visas", path: pageData.path },
          ]),
          articleJsonLd({
            title: pageData.headline,
            description: pageData.metaDescription,
            path: pageData.path,
            datePublished: "2027-01-02",
          }),
        ]}
      />
      <div className="guide-premium-shell relative min-w-0 bg-[var(--brand-cream)]">
        <div className="w-full max-w-[var(--content-max)] mx-auto px-[var(--content-pad)] pb-16">
          <ContentPage
            articleClassName="content-page--premium-guide"
            enablePremiumGuideSurfaces
            eyebrow={pageData.eyebrow || "Employer-sponsored"}
            title={pageData.headline}
            intro={pageData.intro}
            alertBanner={pageData.alertBanner}
            complianceBanner={compliance.categoryPageBanner}
            complianceFooter={compliance.categoryPageFooter}
            heroImage={{
              src: "/images/hero-brisbane-river-cbd-hd.jpg",
              alt: "Brisbane river and city skyline",
            }}
            breadcrumbs={[
              { href: "/", label: "Home" },
              { href: "/australian-visas-official-sources", label: "Guides" },
              { href: pageData.path, label: "Employer-sponsored visas" },
            ]}
            officialResources={pageData.officialResources ?? []}
            currentPath={pageData.path}
            sections={pageData.sections}
            faq={pageData.faq}
            related={pageData.related}
            belowHero={<EmployerQuickFacts />}
            asideTools={<TsmitSalaryCheck />}
          />
        </div>
      </div>
    </SiteShell>
  );
}
