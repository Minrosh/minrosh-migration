import destinations from "../data/destinations.json";
import {
  buildPublicSitemapRoutes,
  staticSitemapEntry,
} from "../lib/public-indexable-routes";

/** Refresh sitemap frequently so deploy/content updates are reflected sooner. */
export const revalidate = 300;

export default function sitemap() {
  const routes = buildPublicSitemapRoutes(destinations);
  // News notes live as anchors on /updates (legacy /immigration-news/* 308s). Do not list redirecting URLs.
  return routes.map((route) => staticSitemapEntry(route));
}
