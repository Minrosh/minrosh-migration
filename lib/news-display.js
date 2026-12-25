/** Client-safe helpers (no Node `fs` — safe for `"use client"` components). */

/** Canonical public surface for news notes (legacy `/immigration-news` 308s here). */
export const NEWS_PUBLIC_BASE = "/updates";

function slugifyTitleClient(title, max = 80) {
  const s = String(title || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max)
    .replace(/-+$/g, "");
  return s || "news-item";
}

export function articleSlugForNewsItem(item, index = 0) {
  if (item?.slug && String(item.slug).trim()) return String(item.slug).trim();
  return slugifyTitleClient(`${item?.date || ""}-${item?.title || "update"}`) || `item-${index}`;
}

/** True when the card opens a dedicated `/updates/<slug>` article page. */
export function isDedicatedUpdateHref(href) {
  const h = String(href || "").trim();
  return h.startsWith(`${NEWS_PUBLIC_BASE}/`) && !h.includes("#");
}

/**
 * URL for a news note: dedicated `/updates/<slug>`, a guide/hub path, or a legacy `/updates#slug` anchor.
 */
export function minRoshGuideHref(item, index = 0) {
  const h = String(item?.href || "").trim();
  if (h && /^https?:\/\//i.test(h)) return h;
  if (h.startsWith("/immigration-news/")) {
    const slug = h.slice("/immigration-news/".length).split(/[?#]/)[0];
    return slug ? `${NEWS_PUBLIC_BASE}#${slug}` : NEWS_PUBLIC_BASE;
  }
  if (h && h.startsWith("/") && h !== "/updates" && !h.startsWith("/updates#")) return h;
  if (h.startsWith("/updates#")) return h;
  const slug = item?.slug && String(item.slug).trim();
  if (slug) return `${NEWS_PUBLIC_BASE}#${slug}`;
  return `${NEWS_PUBLIC_BASE}#${articleSlugForNewsItem(item, index)}`;
}
