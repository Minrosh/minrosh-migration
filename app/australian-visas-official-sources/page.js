import siteData from "../../data/site.json";
import seoPages from "../../data/seo-pages.json";
import { AustralianVisasHubLead } from "../../components/australian-visas-hub-lead";
import { ContentPage } from "../../components/content-page";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import { PremiumPageShell } from "../../components/premium";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "../../lib/seo";
import "../home.css";

const guideData = seoPages.guidePages.australianVisasOfficialSources;

export const metadata = buildMetadata({
  title: guideData.metaTitle,
  description: guideData.metaDescription,
  path: guideData.path,
  keywords: guideData.keywords,
});

export default function AustralianVisasOfficialSourcesPage() {
  return (
    <SiteShell siteData={siteData} currentPath={guideData.path}>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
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
      <PremiumPageShell className="page-aus-visas-official-shell" contentClassName="premium-public-page__content--guide">
        <ContentPage
          eyebrow="Australian visas"
          title={guideData.headline}
          intro={guideData.intro}
          heroImage={{
            src: "/images/hero-brisbane-river-cbd-hd.jpg",
            alt: "Brisbane River and CBD skyline at dusk for Australian visa planning guidance",
          }}
          belowHero={<AustralianVisasHubLead />}
          articleClassName="content-page--aus-visas-hub content-page--premium-public"
          enablePremiumGuideSurfaces
          officialResources={guideData.officialResources ?? []}
          sections={guideData.sections}
          faq={guideData.faq}
          currentPath={guideData.path}
          related={[
            guideData.relatedService,
            { href: "/migration-questions", title: "Migration questions answered" },
            { href: "/skilled-migration", title: "Skilled migration Australia" },
            { href: "/partner-visa-australia", title: "Partner visa Australia" },
            { href: "/student-visa-australia", title: "Student visa Australia" },
            { href: "/temporary-graduate-visa-485", title: "Temporary Graduate 485" },
            { href: "/bridging-visas-australia", title: "Bridging visas" },
            { href: "/parent-visa-australia", title: "Parent visas" },
            { href: "/australian-citizenship", title: "Australian citizenship" },
            { href: "/employer-sponsored-visas", title: "Employer-sponsored visas" },
            { href: "/visitor-visas", title: "Visitor visas" },
            { href: "/information-finder", title: "Official Information Finder" },
            { href: "/tools", title: "Planning tools" },
          ]}
        />
      </PremiumPageShell>
    </SiteShell>
  );
}
