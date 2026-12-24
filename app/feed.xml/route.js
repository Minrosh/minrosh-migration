import { getNewsData } from "../../../lib/news-data";
import { NEWS_PUBLIC_BASE } from "../../../lib/news-store";
import { sitemapUrlForPath } from "../../../lib/public-indexable-routes";

export const revalidate = 300;

function escapeXml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/**
 * Minimal RSS 2.0 feed for immigration news (linked from root metadata alternates).
 */
export async function GET() {
  const site = "https://minroshmigration.com.au";
  const items = getNewsData()
    .filter((n) => n?.slug && n?.title)
    .slice(0, 40)
    .map((n) => {
      const link = sitemapUrlForPath(`${NEWS_PUBLIC_BASE}/${n.slug}`);
      const pubDate = n.date || n.updatedAt || "";
      let rfc822 = "";
      if (pubDate) {
        const d = new Date(pubDate);
        if (!Number.isNaN(d.getTime())) rfc822 = d.toUTCString();
      }
      return `    <item>
      <title>${escapeXml(n.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(n.summary || n.title)}</description>
      ${rfc822 ? `<pubDate>${escapeXml(rfc822)}</pubDate>` : ""}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>MinRosh Migration — Immigration news</title>
    <link>${site}${NEWS_PUBLIC_BASE}</link>
    <description>General immigration information notes compiled from publicly available sources. Not immigration assistance or legal advice.</description>
    <language>en-AU</language>
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
