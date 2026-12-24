import { afterEach, describe, expect, it } from "vitest";
import {
  CANONICAL_HOST,
  CANONICAL_ORIGIN,
  buildPublicUrl,
  getPublicOrigin,
  isUnsafeBindHostname,
} from "../lib/public-origin.js";

function makeRequest({
  url = "http://0.0.0.0:3000/",
  host = "minroshmigration.com.au",
  forwardedHost = null,
  pathname = "/",
  search = "",
} = {}) {
  const headers = new Headers();
  if (host) headers.set("host", host);
  if (forwardedHost) headers.set("x-forwarded-host", forwardedHost);
  const nextUrl = new URL(pathname + search, url);
  return {
    url,
    headers,
    nextUrl,
  };
}

describe("isUnsafeBindHostname", () => {
  it("flags only listen/bind hosts (not loopback)", () => {
    expect(isUnsafeBindHostname("0.0.0.0")).toBe(true);
    expect(isUnsafeBindHostname("::")).toBe(true);
    expect(isUnsafeBindHostname("127.0.0.1")).toBe(false);
    expect(isUnsafeBindHostname("localhost")).toBe(false);
    expect(isUnsafeBindHostname(CANONICAL_HOST)).toBe(false);
  });
});

describe("getPublicOrigin / buildPublicUrl", () => {
  const prevSite = process.env.NEXT_PUBLIC_SITE_URL;
  const prevPublic = process.env.PUBLIC_SITE_URL;

  afterEach(() => {
    if (prevSite === undefined) delete process.env.NEXT_PUBLIC_SITE_URL;
    else process.env.NEXT_PUBLIC_SITE_URL = prevSite;
    if (prevPublic === undefined) delete process.env.PUBLIC_SITE_URL;
    else process.env.PUBLIC_SITE_URL = prevPublic;
  });

  it("never leaks 0.0.0.0:3000 when Host is the public apex", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    delete process.env.PUBLIC_SITE_URL;
    const request = makeRequest({
      url: "http://0.0.0.0:3000/visa-services?x=1",
      host: CANONICAL_HOST,
      pathname: "/visa-services",
      search: "?x=1",
    });
    expect(getPublicOrigin(request)).toBe(CANONICAL_ORIGIN);
    expect(buildPublicUrl(request).href).toBe(`${CANONICAL_ORIGIN}/visa-services?x=1`);
  });

  it("www Host and forced apex redirect stay on canonical https origin", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    const request = makeRequest({
      url: "http://0.0.0.0:3000/about",
      host: `www.${CANONICAL_HOST}`,
      pathname: "/about",
    });
    expect(getPublicOrigin(request)).toBe(CANONICAL_ORIGIN);
    expect(buildPublicUrl(request, undefined, { hostname: CANONICAL_HOST }).href).toBe(
      `${CANONICAL_ORIGIN}/about`,
    );
  });

  it("prefers trusted x-forwarded-host over bind request.url", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    const request = makeRequest({
      url: "http://0.0.0.0:3000/",
      host: "0.0.0.0:3000",
      forwardedHost: CANONICAL_HOST,
    });
    expect(getPublicOrigin(request)).toBe(CANONICAL_ORIGIN);
    expect(buildPublicUrl(request).href).toBe(`${CANONICAL_ORIGIN}/`);
  });

  it("uses NEXT_PUBLIC_SITE_URL when Host is not trusted", () => {
    process.env.NEXT_PUBLIC_SITE_URL = "https://minroshmigration.com.au";
    const request = makeRequest({
      url: "http://0.0.0.0:3000/",
      host: "0.0.0.0:3000",
    });
    expect(getPublicOrigin(request)).toBe(CANONICAL_ORIGIN);
  });

  it("keeps localhost origin for local admin redirects", () => {
    delete process.env.NEXT_PUBLIC_SITE_URL;
    const request = makeRequest({
      url: "http://127.0.0.1:3100/admin",
      host: "127.0.0.1:3100",
      pathname: "/admin",
    });
    expect(getPublicOrigin(request)).toBe("http://127.0.0.1:3100");
    expect(buildPublicUrl(request, "/admin/login").href).toBe(
      "http://127.0.0.1:3100/admin/login",
    );
  });
});
