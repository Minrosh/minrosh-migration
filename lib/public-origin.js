/**
 * Public HTTPS origin for edge redirects behind PM2 / cloudflared.
 * Never use request.url bind addresses (0.0.0.0, ::) as the redirect Location.
 */

export const CANONICAL_HOST = "minroshmigration.com.au";
export const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`;

const TRUSTED_PUBLIC_HOSTS = new Set([
  CANONICAL_HOST,
  `www.${CANONICAL_HOST}`,
]);

/**
 * True for Node listen/bind addresses that must never appear in Location headers.
 * Loopback (localhost / 127.0.0.1) is allowed for local admin redirects.
 *
 * @param {string | null | undefined} hostname
 * @returns {boolean}
 */
export function isUnsafeBindHostname(hostname) {
  const host = String(hostname || "")
    .toLowerCase()
    .split(":")[0]
    .replace(/^\[|\]$/g, "");
  if (!host) return true;
  return host === "0.0.0.0" || host === "::";
}

/**
 * @param {string | null | undefined} raw
 * @returns {string}
 */
function firstHostname(raw) {
  return String(raw || "")
    .split(",")[0]
    .trim()
    .toLowerCase()
    .split(":")[0]
    .replace(/^\[|\]$/g, "");
}

/**
 * @param {string} hostname
 * @returns {boolean}
 */
function isLocalDevHostname(hostname) {
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

/**
 * Resolve the public site origin for redirects and absolute URLs.
 * Prefers trusted x-forwarded-host / Host, then NEXT_PUBLIC_SITE_URL /
 * PUBLIC_SITE_URL, then the canonical production origin.
 * Local Host values keep the request origin (including port).
 *
 * @param {Request} request
 * @returns {string} origin without trailing slash (e.g. https://minroshmigration.com.au)
 */
export function getPublicOrigin(request) {
  const forwarded = firstHostname(request.headers.get("x-forwarded-host"));
  const hostHeader = firstHostname(request.headers.get("host"));

  for (const candidate of [forwarded, hostHeader]) {
    if (!candidate || isUnsafeBindHostname(candidate)) continue;
    if (!TRUSTED_PUBLIC_HOSTS.has(candidate)) continue;
    const apex = candidate === `www.${CANONICAL_HOST}` ? CANONICAL_HOST : candidate;
    return `https://${apex}`;
  }

  if (isLocalDevHostname(hostHeader) || isLocalDevHostname(forwarded)) {
    try {
      const local = new URL(request.url);
      if (isLocalDevHostname(local.hostname)) {
        return local.origin;
      }
    } catch {
      /* fall through */
    }
  }

  const envSite = String(
    process.env.NEXT_PUBLIC_SITE_URL || process.env.PUBLIC_SITE_URL || "",
  ).trim();
  if (envSite) {
    try {
      const parsed = new URL(envSite);
      if (!isUnsafeBindHostname(parsed.hostname)) {
        return parsed.origin;
      }
    } catch {
      /* fall through */
    }
  }

  return CANONICAL_ORIGIN;
}

/**
 * Build an absolute public URL that never leaks the Node bind address.
 *
 * @param {Request & { nextUrl?: URL }} request
 * @param {string} [pathnameWithSearch] defaults to current path + query
 * @param {{ hostname?: string }} [options] force hostname (e.g. apex for www→apex)
 * @returns {URL}
 */
export function buildPublicUrl(request, pathnameWithSearch, options = {}) {
  const path =
    pathnameWithSearch ??
    `${request.nextUrl?.pathname || "/"}${request.nextUrl?.search || ""}`;

  if (options.hostname) {
    const safeHost = isUnsafeBindHostname(options.hostname)
      ? CANONICAL_HOST
      : options.hostname;
    const apex =
      safeHost === `www.${CANONICAL_HOST}` ? CANONICAL_HOST : safeHost;
    const url = new URL(path, `https://${apex}`);
    url.protocol = "https:";
    url.hostname = apex;
    url.port = "";
    return url;
  }

  const origin = getPublicOrigin(request);
  const url = new URL(path, origin.endsWith("/") ? origin : `${origin}/`);
  if (isUnsafeBindHostname(url.hostname)) {
    url.protocol = "https:";
    url.hostname = CANONICAL_HOST;
    url.port = "";
  }
  return url;
}
