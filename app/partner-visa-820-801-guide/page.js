import siteData from "../../data/site.json";
import seoPages from "../../data/seo-pages.json";
import { ContentPage } from "../../components/content-page";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "../../lib/seo";

const guideData = seoPages.guidePages.partnerVisaOnshoreGuide;

export const metadata = buildMetadata({
  title: guideData.metaTitle,
  description: guideData.metaDescription,
  path: guideData.path,
  keywords: guideData.keywords,
});

export default function PartnerVisaOnshoreGuidePage() {
  return (
    <SiteShell siteData={siteData} currentPath={guideData.path}>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Partner Visa Australia", path: "/partner-visa-australia" },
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
        eyebrow="Partner Visa Onshore Guide"
        title={guideData.headline}
        intro={guideData.intro}
        heroImage={{
          src: "/images/hero-brisbane-river-cbd-hd.jpg",
          alt: "Brisbane CBD skyline and River at dusk for onshore partner visa guidance",
        }}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/partner-visa-australia", label: "Partner Visa" },
          { href: guideData.path, label: "820/801 Guide" },
        ]}
        officialResources={guideData.officialResources ?? []}
        currentPath={guideData.path}
        sections={guideData.sections}
        faq={guideData.faq}
        related={[
          guideData.relatedService,
          { href: "/partner-visa-309-100-guide", title: "309/100 offshore partner guide" },
          { href: "/prospective-marriage-visa-300", title: "Prospective Marriage visa 300" },
          { href: "/bridging-visas-australia", title: "Bridging visas Australia" },
          { href: "/migration-questions/partner-visas", title: "Partner visa questions answered" },
          { href: "/australia-visa-fees-and-costs-guide", title: "Visa fees and costs guide" },
          { href: "/book-information-session", title: "Book a session" },
        ]}
      />
        </div>
      </div>
    </SiteShell>
  );
}
