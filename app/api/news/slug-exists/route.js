import { NextResponse } from "next/server";
import { getNewsArticleBySlug } from "@/lib/news-data";

export const dynamic = "force-dynamic";

/**
 * Lightweight existence check for middleware hard-404 of unknown news slugs.
 * GET ?slug=... → 204 if known, 404 if unknown.
 */
export async function GET(request) {
  const slug = String(request.nextUrl.searchParams.get("slug") || "").trim();
  if (!slug) {
    return NextResponse.json({ error: "slug required" }, { status: 400 });
  }
  const article = getNewsArticleBySlug(slug);
  if (!article) {
    return new NextResponse(null, { status: 404 });
  }
  return new NextResponse(null, { status: 204 });
}
