import Link from "next/link";
import Image from "next/image";
import siteData from "../data/site.json";
import { SiteShell } from "../components/site-shell";

export { metadata } from "../lib/not-found-metadata";

export default function NotFound() {
  return (
    <SiteShell siteData={siteData} currentPath="/404">
      <section className="not-found-premium">
        <div className="not-found-premium__card">
          <Image
            src="/images/minrosh-globe-mark.webp"
            alt="MinRosh Migration"
            width={64}
            height={64}
            className="not-found-premium__mark mx-auto mb-5 h-16 w-16 object-cover"
            priority
          />
          <p className="not-found-premium__404" aria-hidden="true">
            404
          </p>
          <h1>Page not found</h1>
          <p>
            The page you requested may have moved or may no longer be available. You can browse our general
            information pages, visit the Education Course Enquiry page, or return to the homepage.
          </p>
          <div className="not-found-premium__actions mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-primary min-h-[48px] rounded-full px-6">
              Return Home
            </Link>
            <Link href="/australian-visas-official-sources" className="btn btn-ghost min-h-[48px] rounded-full px-6">
              Browse General Information
            </Link>
            <Link href="/education-course-enquiry" className="btn btn-ghost min-h-[48px] rounded-full px-6">
              Education Course Enquiry
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
