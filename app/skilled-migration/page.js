import siteData from "../../data/site.json";
import seoPages from "../../data/seo-pages.json";
import { ContentPage } from "../../components/content-page";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import { getComplianceConfig } from "../../lib/compliance";
import { buildMetadata, breadcrumbJsonLd } from "../../lib/seo";
import { HubClusterNavigator } from "../../components/seo/hub-cluster-navigator";
import { VisaRailSkilledAu } from "../../components/visa-rail-skilled-au";
import { PageHeroStrip } from "../../components/ui/page-hero-strip";
import { CONVERSION_PREMIUM_PRIMARY_CTA_CLASS } from "../../lib/conversion-premium-cta-class";

const pageData = seoPages.servicePages.skilledMigration;
const compliance = getComplianceConfig(siteData);

export const metadata = buildMetadata({
  title: pageData.metaTitle,
  description: pageData.metaDescription,
  path: pageData.path,
  keywords: pageData.keywords,
});

export default function SkilledMigrationPage() {
  const heroStrip = (
    <PageHeroStrip
      className="guide-page-hero-strip"
      overlayClassName="guide-page-hero-strip__overlay"
      eyebrow="Skilled Migration Australia"
      title={pageData.headline}
      subtitle={pageData.intro}
      bgImage="/images/hero-brisbane-river-cbd-hd.jpg"
      bgAlt="Brisbane CBD skyline and River at dusk for Australian skilled migration guidance"
    />
  );

  return (
    <SiteShell siteData={siteData} currentPath={pageData.path}>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: pageData.title, path: pageData.path },
        ])}
      />
      <div className="guide-premium-shell relative min-w-0 bg-[var(--brand-cream)]">
        <div className="w-full max-w-[var(--content-max)] mx-auto px-[var(--content-pad)] pb-16">
          <ContentPage
            leftRail={<VisaRailSkilledAu currentPath={pageData.path} />}
            routeAccent="skilled"
            articleClassName="content-page--premium-guide"
            heroSlot={heroStrip}
            enablePremiumGuideSurfaces
            primaryCtaClassName={CONVERSION_PREMIUM_PRIMARY_CTA_CLASS}
            eligibilityChecklist={[
          "Occupation and skills assessment pathway identified against current priority lists — lists change.",
          "Points posture understood for subclasses you are considering (189/190/491 and related streams).",
          "English testing themes aligned to levels described for the official category you are reading about.",
          "State or territory nomination research captured where relevant to your timeline.",
            ]}
            howWeHelp={[
          {
            title: "Public evidence themes",
            body: "Plain-language summaries of how official materials commonly describe skills assessment and employment evidence themes.",
            icon: "documents",
          },
          {
            title: "Published process orientation",
            body: "General orientation to steps often described on official pages (assessment, EOI/ROI, nomination, visa)—not a personalised sequence for your case.",
            icon: "strategy",
          },
          {
            title: "Official-source habits",
            body: "Information stays anchored to Home Affairs instruments and departmental guidance—not forum summaries alone.",
            icon: "strategy",
          },
            ]}
            eyebrow="Skilled Migration Australia"
            title={pageData.headline}
            intro={pageData.intro}
            breadcrumbs={[
          { href: "/", label: "Home" },
          { href: pageData.path, label: "Skilled Migration" },
            ]}
            currentPath={pageData.path}
            complianceBanner={compliance.categoryPageBanner}
            complianceFooter={compliance.categoryPageFooter}
            officialResources={pageData.officialResources ?? []}
            sections={pageData.sections}
            faq={pageData.faq}
            mainLead={<HubClusterNavigator category="skilled" currentPath={pageData.path} />}
            heroImage={{
          src: "/images/hero-brisbane-river-cbd-hd.jpg",
          alt: "Brisbane CBD skyline and River at dusk for Australian skilled migration guidance",
            }}
            summary="Skilled migration allows qualified professionals to move to Australia based on their points, occupation, and state demand. Key steps include Skills Assessment, English testing, and an Expression of Interest (EOI)."
            takeaways={[
          "Verify your occupation on the latest priority list",
          "Calculate your points profile for 189/190 subclasses",
          "Map your skills assessment and English test sequence"
            ]}
            related={[
          ...pageData.relatedGuides,
          {
            href: "/skills-assessment-australia",
            title: "Skills assessment Australia",
          },
          {
            href: "/english-language-requirements-australian-visas",
            title: "English language requirements",
          },
          {
            href: "/state-nomination-australia",
            title: "State nomination Australia",
          },
          {
            href: "/migration-questions",
            title: "Migration questions answered",
          },
          {
            href: "/migration-for-healthcare-workers-australia",
            title: "Migration for healthcare workers",
          },
          {
            href: "/skilled-migration-australia-points-guide",
            title: "Points Test Guide",
          },
          {
            href: "/australia-visa-fees-and-costs-guide",
            title: "Visa Fees & Costs",
          },
          {
            href: "/australian-visas-official-sources",
            title: "Official Sources",
          },
            ]}
          />
        </div>
      </div>
    </SiteShell>
  );
}
