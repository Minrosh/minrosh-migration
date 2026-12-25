import articles from "../data/visa-update-articles.json";

/**
 * Dedicated late-2026 visa-update articles at `/updates/<slug>`.
 * Hub cards still live in `data/news.json`; this file holds full page bodies.
 */

export function listVisaUpdateArticles() {
  return Array.isArray(articles) ? articles : [];
}

export function listVisaUpdateArticleSlugs() {
  return listVisaUpdateArticles()
    .map((item) => String(item.slug || "").trim())
    .filter(Boolean);
}

export function getVisaUpdateArticle(slug) {
  const want = String(slug || "")
    .trim()
    .toLowerCase();
  if (!want) return null;
  return listVisaUpdateArticles().find((item) => String(item.slug || "").trim().toLowerCase() === want) || null;
}

/** Paths for sitemap / route parity (`/updates/<slug>`). */
export function visaUpdateArticleRoutes() {
  return listVisaUpdateArticleSlugs().map((slug) => `/updates/${slug}`);
}
