import { notFound, permanentRedirect } from "next/navigation";
import { getNewsArticleBySlug } from "../../../lib/news-data";
import { getVisaUpdateArticle } from "../../../lib/visa-update-articles";
import { NEWS_PUBLIC_BASE } from "../../../lib/news-store";

export const revalidate = 60;

/**
 * Legacy `/immigration-news/<slug>` surface.
 * Dedicated late-2026 notes live at `/updates/<slug>`; older notes stay as `/updates#<slug>` anchors.
 */
export default async function ImmigrationNewsArticleRedirect({ params }) {
  const { slug } = await params;
  if (getVisaUpdateArticle(slug)) {
    permanentRedirect(`${NEWS_PUBLIC_BASE}/${slug}`);
  }
  const article = getNewsArticleBySlug(slug);
  if (article?.slug) {
    permanentRedirect(`${NEWS_PUBLIC_BASE}#${article.slug}`);
  }
  notFound();
}
