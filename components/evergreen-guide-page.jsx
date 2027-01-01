import { ContentPage } from "./content-page";
import { SiteShell } from "./site-shell";
import { StructuredData } from "./structured-data";
import { articleJsonLd, breadcrumbJsonLd } from "../lib/seo";
import siteData from "../data/site.json";
import Link from "next/link";

/**
 * Shared shell for Phase 1 evergreen guides loaded from data/evergreen-guides.json.
 */
export function EvergreenGuidePage({ guide }) {
  if (!guide) return null;
  const path = guide.path;
  const related = [
    ...(guide.related || []),
    ...(guide.relatedUpdates || []).map((item) => ({
      href: item.href,
      title: item.title,
    })),
    guide.topicQuestionsHref
      ? { href: guide.topicQuestionsHref, title: "Questions about this topic" }
      : null,
  ].filter(Boolean);

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: guide.eyebrow || "Guides", path: "/migration-questions" },
    { name: guide.title, path },
  ];

  const lastReviewedNote = guide.lastReviewed
    ? {
        title: "Last reviewed",
        body: `Summary reviewed ${guide.lastReviewed}. Figures and rules can change — always check the linked official pages.`,
      }
    : null;

  return (
    <SiteShell siteData={siteData} currentPath={path}>
      <StructuredData
        data={[
          breadcrumbJsonLd(breadcrumbItems),
          articleJsonLd({
            title: guide.title,
            description: guide.metaDescription,
            path,
            datePublished: guide.published || "2027-01-01",
          }),
        ]}
      />
      <div className="guide-premium-shell relative min-w-0 bg-[var(--brand-cream)]">
        <div className="w-full max-w-[var(--content-max)] mx-auto px-[var(--content-pad)] pb-16">
          <ContentPage
            articleClassName="content-page--premium-guide"
            enablePremiumGuideSurfaces
            eyebrow={guide.eyebrow || "Guide"}
            title={guide.title}
            intro={guide.intro}
            alertBanner={lastReviewedNote}
            heroImage={{
              src: "/images/hero-brisbane-river-cbd-hd.jpg",
              alt: "Brisbane river and city skyline",
            }}
            breadcrumbs={[
              { href: "/", label: "Home" },
              { href: "/migration-questions", label: "Migration questions" },
              { href: path, label: guide.eyebrow || "Guide" },
            ]}
            officialResources={guide.officialResources || []}
            currentPath={path}
            sections={guide.sections || []}
            faq={guide.faq || []}
            related={related}
            mainTrail={
              guide.topicQuestionsHref ? (
                <div className="mx-auto mt-10 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="rounded-[1.5rem] border border-[#E4DCD7] bg-white p-5 sm:p-6">
                    <h2 className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
                      Questions about this topic
                    </h2>
                    <p className="mt-2 text-sm text-brand-plum/70">
                      Browse short plain-English answers with links to the official sources.
                    </p>
                    <Link
                      href={guide.topicQuestionsHref}
                      className="mt-4 inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-plum underline-offset-2 hover:text-brand-rose hover:underline"
                    >
                      Open the Q&amp;A topic page
                    </Link>
                  </div>
                </div>
              ) : null
            }
          />
        </div>
      </div>
    </SiteShell>
  );
}
