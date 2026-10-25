import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { metadata } from "../lib/not-found-metadata.js";

const homepageTitle = "MinRosh Migration | General Migration Information & Education Support";
const homepageDescription =
  "Explore general Australian migration information from publicly available sources and receive education-course enquiry support. MinRosh does not provide immigration assistance or legal advice.";

describe("404 metadata", () => {
  it("uses a noindex title and does not inherit the homepage canonical or social URL", () => {
    expect(metadata.title).toBe("Page not found");
    expect(metadata.description).not.toBe(homepageDescription);
    expect(metadata.robots).toEqual({ index: false, follow: false });
    expect(metadata.alternates.canonical).toBeNull();
    expect(metadata.openGraph.title).toBe("Page not found | MinRosh Migration");
    expect(metadata.openGraph.url).toBeNull();
    expect(metadata.openGraph.description).not.toBe(homepageDescription);
    expect(metadata.twitter.title).toBe("Page not found | MinRosh Migration");
    expect(metadata.twitter.title).not.toBe(homepageTitle);
  });

  it("keeps the public shell, one H1, and a homepage link", () => {
    const source = fs.readFileSync(path.join(process.cwd(), "app/not-found.js"), "utf8");
    expect(source).toContain("<SiteShell");
    expect(source).toContain("<h1>Page not found</h1>");
    expect(source).toContain('href="/"');
    expect(source).toContain('src="/images/hero-brisbane-river-cbd-hd.jpg"');
    expect(source).toContain("../lib/not-found-metadata");
  });
});
