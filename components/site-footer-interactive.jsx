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
          <span className="brand__mark" aria-hidden="true">
            <PublicFileImg src="/images/minrosh-logo.v2.webp" alt="MinRosh Migration logo" width={60} height={60} />
          </span>
          <span className="brand__text">
            <strong>{brand.name}</strong>
            <span>Unlock New Horizons for a better tomorrow</span>
          </span>
        </Link>
        <p className="site-footer__summary">
          General migration information from public sources, plus education-course enquiry support. Not immigration
          assistance or legal advice.
        </p>
        <div className="site-footer__quick-contact">
          <Link href="/contact" aria-label="Open contact page for email enquiries">
            Email support via contact page
          </Link>
          {brand.phone ? (
            <a href={telHref(brand.phone)} aria-label={`Phone ${brand.phone}`}>
              {brand.phone}
            </a>
          ) : null}
        </div>
        <SiteSocialIcons brand={brand} variant="footer" />
      </div>

      {children}

      <div className="site-footer__newsletter">
        <strong>Newsletter</strong>
        <p>Get migration and visa updates by email.</p>
        <NewsletterForm />
      </div>
    </>
  );
}
