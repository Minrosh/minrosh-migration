import guides from "../data/evergreen-guides.json";

export function getEvergreenGuides() {
  return guides && typeof guides === "object" ? guides : {};
}

export function getEvergreenGuide(slug) {
  const key = String(slug || "").replace(/^\/+/, "").trim();
  return getEvergreenGuides()[key] || null;
}

export function evergreenGuideSlugs() {
  return Object.keys(getEvergreenGuides());
}

export function evergreenGuideRoutes() {
  return evergreenGuideSlugs().map((slug) => `/${slug}`);
}
