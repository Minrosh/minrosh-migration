import { getNewsData } from "../../lib/news-data";
import { sitemapUrlForPath } from "../../lib/public-indexable-routes";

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
 * Minimal RSS 2.0 feed for immigration notes.
 * Dedicated articles use `/updates/<slug>`; older notes keep `/updates#slug` anchors.
 */
export async function GET() {
  const site = "https://minroshmigration.com.au";
  const items = getNewsData()
    .filter((n) => n?.slug && n?.title)
    .slice(0, 40)
    .map((n) => {
      const href = String(n.href || "").trim();
      const link =
        href.startsWith("/updates/") && !href.includes("#")
          ? sitemapUrlForPath(href.split(/[?#]/)[0])
          : `${sitemapUrlForPath("/updates")}#${n.slug}`;
      const pubDate = n.date || n.updatedAt || "";
      let rfc822 = "";
      if (pubDate) {
        const d = new Date(pubDate);
        if (!Number.isNaN(d.getTime())) rfc822 = d.toUTCString();
      }
      return `    <item>
      <title>${escapeXml(n.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="false">${escapeXml(link)}</guid>
      <description>${escapeXml(n.summary || n.title)}</description>
      ${rfc822 ? `<pubDate>${escapeXml(rfc822)}</pubDate>` : ""}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>MinRosh Migration — Visa updates</title>
    <link>${site}/updates</link>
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
