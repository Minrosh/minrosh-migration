import siteData from "../../data/site.json";
import seoPages from "../../data/seo-pages.json";
import { ContentPage } from "../../components/content-page";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "../../lib/seo";

const guideData = seoPages.guidePages.visaRefusalAppealGuide;

export const metadata = buildMetadata({
  title: guideData.metaTitle,
  description: guideData.metaDescription,
  path: guideData.path,
  keywords: guideData.keywords,
});

export default function VisaRefusalAppealGuidePage() {
  return (
    <SiteShell siteData={siteData} currentPath={guideData.path}>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Guides", path: "/australian-visas-official-sources" },
          { name: guideData.title, path: guideData.path },
        ])}
      />
      <StructuredData
        data={articleJsonLd({
          title: guideData.title,
          description: guideData.metaDescription,
          path: guideData.path,
          datePublished: guideData.published,
        })}
      />
      <div className="guide-premium-shell relative min-w-0 bg-[var(--brand-cream)]">
        <div className="w-full max-w-[var(--content-max)] mx-auto px-[var(--content-pad)] pb-16">
      <ContentPage
        articleClassName="content-page--premium-guide"
        enablePremiumGuideSurfaces
        eyebrow="Refusal and Appeal Guide"
        title={guideData.headline}
        intro={guideData.intro}
        heroImage={{
          src: "/images/brand-atmosphere.webp",
          alt: "Calm Brisbane atmosphere for visa refusal and ART review general information",
        }}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: guideData.path, label: "Refusal and Appeal Guide" },
        ]}
        officialResources={guideData.officialResources ?? []}
        currentPath={guideData.path}
        sections={guideData.sections}
        faq={guideData.faq}
        related={[
          guideData.relatedService,
          { href: "/migration-questions/refusals-and-review", title: "Visa refusal and review questions" },
          { href: "/migration-questions/fees-processing-refusals", title: "Fees, processing and refusals questions" },
          { href: "/bridging-visas-australia", title: "Bridging visas Australia" },
          {
            href: "/immigration-lawyer-australia-vs-registered-migration-agent-guide",
            title: "Lawyer vs migration agent",
          },
          { href: "/updates/bridging-visa-reform-december-2026", title: "Bridging visa reform (Dec 2026)" },
          { href: "/contact", title: "Contact MinRosh Migration" },
          { href: "/book-information-session", title: "Book a session" },
        ]}
      />
        </div>
      </div>
    </SiteShell>
  );
}
