"use client";

import Link from "next/link";
import { telHref } from "../lib/phone";
import { PublicFileImg } from "./public-file-img";
import { NewsletterForm } from "./newsletter-form";
import { SiteSocialIcons } from "./site-social-icons";

/**
 * Public footer brand column. Operational counts stay off this surface.
 */
export function SiteFooterInteractive({ brand, children }) {
  return (
    <>
      <div className="site-footer__brand-col">
        <Link href="/" className="brand footer-brand" aria-label="Go to MinRosh homepage">
          <span className="brand__mark brand__mark--globe brand__mark--medallion">
            <PublicFileImg
              src="/images/minrosh-globe-mark-medallion.webp"
              alt="MinRosh Migration"
              width={48}
              height={48}
              sizes="48px"
              priority
              className="brand__mark-img h-12 w-12 object-cover"
            />
          </span>
          <span className="brand__text">
            <strong>MinRosh Migration</strong>
            <span>Independent migration information and education support.</span>
          </span>
        </Link>
        <p className="site-footer__summary">
          General migration information from public sources, plus education-course enquiry support. Not immigration
          assistance or legal advice.
        </p>
        <div className="site-footer__quick-contact">
          <a href="mailto:info@minroshmigration.com.au" aria-label="Email info@minroshmigration.com.au">
            info@minroshmigration.com.au
          </a>
          {brand.phone ? (
            <a href={telHref(brand.phone)} aria-label={`Phone ${brand.phone}`}>
              {brand.phone}
            </a>
          ) : null}
          <Link href="/contact" aria-label="Open contact page">
            Contact form
          </Link>
        </div>
        <SiteSocialIcons brand={brand} variant="footer" />
      </div>

      {children}

      <div className="site-footer__newsletter">
        <div className="site-footer__newsletter-copy">
          <strong>Newsletter</strong>
          <p>Get migration and visa updates by email.</p>
        </div>
        <NewsletterForm />
      </div>
    </>
  );
}
