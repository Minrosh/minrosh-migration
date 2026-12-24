import { NextResponse } from "next/server";
import { verifyAdminSessionCookie } from "./lib/admin/session-signed-cookie";
import { getAdminSessionValueFromRequestCookies } from "./lib/admin/session-cookie";
import { isLocalAdminDevBypassFromHost } from "./lib/admin/dev-bypass";
import { buildContentSecurityPolicy } from "./lib/csp/build-csp-header";
import { getOrCreateRequestId, REQUEST_ID_HEADER } from "./lib/observability/request-id";
import { applyStagingRobotsHeader } from "./lib/seo-robots";
import { CANONICAL_HOST, buildPublicUrl } from "./lib/public-origin";

const MAINTENANCE_VALUES = new Set(["1", "true", "on", "yes"]);

function maintenanceHtml() {
  return `<!doctype html>
<html lang="en-AU">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>MinRosh Migration | Maintenance</title>
  </head>
  <body>
    <main>
      <h1>Upgrading for a better experience</h1>
      <p>MinRosh Migration is briefly undergoing maintenance. Please try again shortly.</p>
      <p>
        <a href="tel:+61478100542">Call 0478 100 542</a> |
        <a href="mailto:info@minroshmigration.com.au">Email info@minroshmigration.com.au</a>
      </p>
    </main>
  </body>
</html>`;
}

function newCspNonce() {
  const bytesToBase64 = (bytes) => {
    if (typeof btoa === "function") {
      let binary = "";
      for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
      return btoa(binary);
    }
    return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  };
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj?.getRandomValues) {
    throw new Error("Web Crypto getRandomValues is required for CSP nonces");
  }
  return bytesToBase64(cryptoObj.getRandomValues(new Uint8Array(16)));
}

/**
 * Edge middleware: maintenance gate + admin session + CSP for HTML routes.
 * Public pages use hash-friendly CSP (`'self'` + `'unsafe-inline'`) so statically cached
 * HTML script tags keep working. Admin uses per-request nonce + `strict-dynamic`.
 */
export async function middleware(request) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const { pathname } = request.nextUrl;
  const proto = (request.headers.get("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "")).toLowerCase();

  // www → apex 301, preserving path and query (also needs www routed to this origin via Cloudflare/tunnel).
  // Build from canonical origin — request.nextUrl keeps the PM2 bind host (0.0.0.0:3000).
  if (host === "www.minroshmigration.com.au") {
    return NextResponse.redirect(buildPublicUrl(request, undefined, { hostname: CANONICAL_HOST }), 301);
  }

  // Prefer HTTPS at the edge; this is a defence-in-depth redirect when Always Use HTTPS is off.
  if (proto === "http" && (host === CANONICAL_HOST || host === `www.${CANONICAL_HOST}`)) {
    return NextResponse.redirect(buildPublicUrl(request, undefined, { hostname: CANONICAL_HOST }), 301);
  }

  // Unknown immigration-news articles: force a real HTTP 404. App Router notFound() on
  // [slug] can still stream status 200 with a not-found body (soft 404 for crawlers).
  const newsSlugMatch = pathname.match(/^\/immigration-news\/([^/]+)\/?$/);
  if (newsSlugMatch) {
    const slug = decodeURIComponent(newsSlugMatch[1] || "").trim();
    if (slug) {
      try {
        // Hit the local Node listener directly. Using the public origin here fails behind
        // Cloudflare Tunnel (fetch loops/fails → soft 200 fallthrough).
        const localOrigin = `http://127.0.0.1:${process.env.PORT || "3000"}`;
        const check = new URL("/api/news/slug-exists", localOrigin);
        check.searchParams.set("slug", slug);
        const existsRes = await fetch(check, {
          method: "GET",
          cache: "no-store",
          headers: { "x-minrosh-middleware": "news-slug-check" },
        });
        if (existsRes.status === 404) {
          return new NextResponse(
            `<!doctype html>
<html lang="en-AU">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Page not found | MinRosh Migration</title>
    <meta name="robots" content="noindex, nofollow" />
  </head>
  <body>
    <main>
      <h1>Page not found</h1>
      <p>This immigration news article is not available.</p>
      <p><a href="/immigration-news">Browse immigration news</a> · <a href="/">Home</a></p>
    </main>
  </body>
</html>`,
            {
              status: 404,
              headers: {
                "Content-Type": "text/html; charset=utf-8",
                "Cache-Control": "private, no-cache, max-age=0, must-revalidate",
                "CDN-Cache-Control": "no-store",
                "X-Robots-Tag": "noindex, nofollow",
              },
            },
          );
        }
      } catch {
        // If the check fails, fall through to the App Router page (which still calls notFound()).
      }
    }
  }

  const nonce = newCspNonce();
  const requestId = getOrCreateRequestId(request);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-csp-nonce", nonce);
  requestHeaders.set(REQUEST_ID_HEADER, requestId);

  const production = process.env.NODE_ENV === "production";
  const isAdminApp =
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname.startsWith("/api/admin/");

  const csp = buildContentSecurityPolicy(nonce, {
    production,
    mode: isAdminApp ? "admin" : "public",
  });

  function withCsp(response) {
    response.headers.set("Content-Security-Policy", csp);
    response.headers.set(REQUEST_ID_HEADER, requestId);
    return response;
  }

  function continueRequest({ htmlNoStore = false } = {}) {
    const response = withCsp(NextResponse.next({ request: { headers: requestHeaders } }));
    if (htmlNoStore) {
      response.headers.set("Cache-Control", "private, no-cache, max-age=0, must-revalidate");
      response.headers.set("CDN-Cache-Control", "no-store");
    }
    return response;
  }

  const maintenanceMode = production
    ? MAINTENANCE_VALUES.has(String(process.env.MAINTENANCE_MODE || "").toLowerCase())
    : false;
  const bypassToken = String(process.env.MAINTENANCE_BYPASS_TOKEN || "").trim();
  const reqBypassToken =
    request.nextUrl.searchParams.get("maintenance_bypass") ||
    request.headers.get("x-maintenance-bypass") ||
    request.cookies.get("maintenance_bypass")?.value ||
    "";
  const hasBypass = Boolean(bypassToken) && reqBypassToken === bypassToken;
  const maintenancePublicBypass =
    pathname === "/maintenance" ||
    pathname === "/maintenance.html" ||
    pathname === "/favicon.ico" ||
    pathname.startsWith("/admin/") ||
    pathname === "/admin";
  const maintenanceApiBypass =
    pathname.startsWith("/api/admin/") ||
    pathname.startsWith("/api/cron/") ||
    pathname.startsWith("/api/inngest") ||
    pathname.startsWith("/api/webhooks/");

  if (maintenanceMode && !hasBypass && !maintenancePublicBypass && !maintenanceApiBypass) {
    if (pathname.startsWith("/api/")) {
      const response = NextResponse.json(
        { error: "Maintenance mode is active. Please try again shortly." },
        { status: 503 }
      );
      response.headers.set("Retry-After", "120");
      response.headers.set("Cache-Control", "no-store");
      response.headers.set("X-Robots-Tag", "noindex, nofollow");
      return withCsp(response);
    }

    const response = new NextResponse(maintenanceHtml(), {
      status: 503,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
      },
    });
    response.headers.set("Retry-After", "120");
    response.headers.set("Cache-Control", "no-store");
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return withCsp(response);
  }

  if (!isAdminApp) {
    const response = continueRequest({ htmlNoStore: true });
    return applyStagingRobotsHeader(response);
  }

  if (isLocalAdminDevBypassFromHost(host)) {
    return continueRequest();
  }

  if (pathname.startsWith("/admin/login")) return continueRequest();

  if (pathname === "/api/admin/login") return continueRequest();

  /** Setup probe — no secrets; used by login page and local diagnostics. */
  if (pathname === "/api/admin/health" && request.method === "GET") return continueRequest();

  /** Public link from verification email (no session yet). */
  if (pathname === "/api/admin/verify-admin-email") return continueRequest();

  const cookieVal = getAdminSessionValueFromRequestCookies(request.cookies);
  const secret = String(process.env.ADMIN_SESSION_SECRET || "").trim();
  const signed = cookieVal && secret ? await verifyAdminSessionCookie(cookieVal, secret) : { ok: false };
  const ok = signed.ok;
  if (!ok) {
    if (pathname.startsWith("/api/admin/")) {
      return withCsp(NextResponse.json({ error: "Unauthorized" }, { status: 401 }));
    }
    const login = buildPublicUrl(request, "/admin/login");
    login.searchParams.set("from", pathname);
    return withCsp(NextResponse.redirect(login));
  }

  return continueRequest();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|woff2|txt|xml|webmanifest|pdf)$).*)",
  ],
};
