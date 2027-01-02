/**
 * Split plain text into glossary-ready segments that also turn URLs and site paths into links.
 * Used by GlossaryParagraph so official sources are clickable and wrap on mobile.
 */

const URL_OR_PATH =
  /(https?:\/\/[^\s<>"'）\]>,;]+)|(?:^|[\s(])(\/(?:updates|migration-questions|employer-sponsored-visas|skilled-regional-visa-491-494-191|immigration-lawyer-australia-vs-registered-migration-agent-guide|visa-refusal-help-australia-art-review-guide|code-of-conduct|australian-visas-official-sources|skilled-migration|other-work-visas-australia|english-language-requirements-australian-visas|skills-assessment-australia|permanent-residency-australia|contact|information-finder|book-information-session)(?:\/[a-z0-9\-]+)*)/gi;

function trimTrailingPunctuation(href) {
  return String(href || "").replace(/[.,;:)+]+$/g, "");
}

function labelForHref(href) {
  const clean = trimTrailingPunctuation(href);
  if (clean.startsWith("http")) {
    try {
      const u = new URL(clean);
      if (u.hostname.includes("legislation.gov.au")) return "Federal Register of Legislation";
      if (u.hostname.includes("homeaffairs.gov.au") || u.hostname.includes("immi.homeaffairs.gov.au")) {
        return "Home Affairs";
      }
      if (u.hostname.includes("mara.gov.au") || u.hostname.includes("portal.mara.gov.au")) return "OMARA";
      if (u.hostname.includes("art.gov.au")) return "Administrative Review Tribunal";
      return u.hostname.replace(/^www\./, "");
    } catch {
      return "Official source";
    }
  }
  if (clean.startsWith("/updates/")) return "Read the related update";
  return clean;
}

/**
 * @param {string} text
 * @returns {{ type: 'text' | 'link'; text: string; href?: string }[]}
 */
export function linkifyPlainText(text) {
  const raw = String(text || "");
  if (!raw) return [{ type: "text", text: "" }];

  /** @type {{ type: 'text' | 'link'; text: string; href?: string }[]} */
  const out = [];
  let last = 0;
  const re = new RegExp(URL_OR_PATH.source, URL_OR_PATH.flags);
  let match;
  while ((match = re.exec(raw)) !== null) {
    const url = match[1];
    const path = match[2];
    const full = url || path;
    if (!full) continue;
    const start = match.index + (url ? 0 : match[0].indexOf(path));
    if (start > last) {
      out.push({ type: "text", text: raw.slice(last, start) });
    }
    const href = trimTrailingPunctuation(full);
    const trailing = full.slice(href.length);
    out.push({ type: "link", text: labelForHref(href), href });
    if (trailing) out.push({ type: "text", text: trailing });
    last = start + full.length;
  }
  if (last < raw.length) out.push({ type: "text", text: raw.slice(last) });
  return out.length ? out : [{ type: "text", text: raw }];
}
