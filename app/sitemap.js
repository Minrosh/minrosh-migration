import destinations from "../data/destinations.json";
import {
  buildPublicSitemapRoutes,
  staticSitemapEntry,
} from "../lib/public-indexable-routes";
import { visaUpdateArticleRoutes } from "../lib/visa-update-articles";

/** Refresh sitemap frequently so deploy/content updates are reflected sooner. */
export const revalidate = 300;

export default function sitemap() {
  const routes = buildPublicSitemapRoutes(destinations, visaUpdateArticleRoutes());
  // Legacy /immigration-news/* 308s stay off the sitemap; dedicated /updates/<slug> pages are listed.
  return routes.map((route) => staticSitemapEntry(route));
}
