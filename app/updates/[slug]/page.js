import { notFound } from "next/navigation";
import siteDataStatic from "../../../data/site.json";
import { BreadcrumbsNav } from "../../../components/breadcrumbs-nav";
import { SiteShell } from "../../../components/site-shell";
import { StructuredData } from "../../../components/structured-data";
import { VisaUpdateArticle } from "../../../components/updates/visa-update-article";
import { getHomeSiteData } from "../../../lib/home-site-data";
import {
  getVisaUpdateArticle,
  listVisaUpdateArticleSlugs,
} from "../../../lib/visa-update-articles";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "../../../lib/seo";

export const revalidate = 300;

function breadcrumbArticleLabel(title) {
  const t = String(title || "").trim();
  if (t.length <= 58) return t;
  return `${t.slice(0, 57)}…`;
}

export function generateStaticParams() {
  return listVisaUpdateArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getVisaUpdateArticle(slug);
  if (!article) notFound();
  return buildMetadata({
    title: article.title,
    description: String(article.metaDescription || article.lead || "").slice(0, 160),
    path: `/updates/${slug}`,
    keywords: [article.country, "visa updates", "Home Affairs", article.category].filter(Boolean),
  });
}

export default async function VisaUpdateArticlePage({ params }) {
  const { slug } = await params;
  const article = getVisaUpdateArticle(slug);
  if (!article) notFound();

  const siteData = getHomeSiteData(siteDataStatic);
  const path = `/updates/${slug}`;

  return (
    <SiteShell siteData={siteData} currentPath={path} headerBackdrop="neutral">
      <StructuredData
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Visa updates", path: "/updates" },
            { name: article.title, path },
          ]),
          articleJsonLd({
            title: article.title,
            description: article.metaDescription || article.lead,
            path,
            datePublished: article.date,
          }),
        ]}
      />
      <div className="bg-[#FAF8F5]">
        <div className="mx-auto w-full max-w-[720px] min-w-0 px-4 pt-4 sm:px-6 md:px-8">
          <BreadcrumbsNav
            currentPath={path}
            items={[
              { label: "Home", href: "/" },
              { label: "Visa updates", href: "/updates" },
              { label: breadcrumbArticleLabel(article.title), current: true },
            ]}
          />
        </div>
        <VisaUpdateArticle article={article} />
      </div>
    </SiteShell>
  );
}
