import siteDataStatic from "../../data/site.json";
import seoPages from "../../data/seo-pages.json";
import { buildWhatsAppUrl, WHATSAPP_LEAD_MESSAGE } from "../../lib/whatsapp-prefill";
import { telHref } from "../../lib/phone";
import { getHomeSiteData } from "../../lib/home-site-data";
import { ContactLeadForm } from "../../components/contact-lead-form";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import { buildMetadata, breadcrumbJsonLd } from "../../lib/seo";
import { SiteSocialIcons } from "../../components/site-social-icons";
import { TrackedLink } from "../../components/tracked-link";
import readinessSignals from "../../data/contact-readiness-signals.json";
import {
  PremiumContentGrid,
  PremiumCTAGroup,
  PremiumPageHero,
  PremiumPageShell,
  PremiumSectionHeader,
} from "../../components/premium";
import { CONVERSION_PREMIUM_PRIMARY_CTA_CLASS } from "@/lib/conversion-premium-cta-class";
import { getComplianceConfig } from "@/lib/compliance";
import "../home.css";

const pageData = seoPages.servicePages.contact;

export const metadata = buildMetadata({
  title: pageData.metaTitle,
  description: pageData.metaDescription,
  path: pageData.path,
  keywords: pageData.keywords,
});

function LockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export default function ContactPage() {
  const siteData = getHomeSiteData(siteDataStatic);
  const compliance = getComplianceConfig(siteData);
  const supportEmailLabel = String(siteData?.brand?.email || "info@minroshmigration.com.au").trim();
  const waPrimary = buildWhatsAppUrl(siteData.brand.whatsapp, WHATSAPP_LEAD_MESSAGE);
  const trustSignals = Array.isArray(readinessSignals?.trustSignals) ? readinessSignals.trustSignals : [];

  return (
    <SiteShell siteData={siteData} currentPath={pageData.path}>
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: pageData.path },
        ])}
      />
      <PremiumPageShell id="contact-page" className="page-contact-shell contact-page--flush-top">
        <PremiumPageHero
          eyebrow="Get in touch"
          title="Contact MinRosh"
          lead="Ask a general information question or send an education-course enquiry. Online enquiries — Brisbane (AEST) response window."
        >
          {trustSignals.length ? (
            <ul className="mt-6 grid list-none gap-0 border border-[var(--line)] bg-white pl-0 sm:grid-cols-3">
              {trustSignals.slice(0, 3).map((item, idx) => (
                <li
                  key={item.id}
                  className={`min-w-0 px-4 py-4 ${idx > 0 ? "border-t border-[var(--line)] sm:border-t-0 sm:border-l" : ""}`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">
                    {item.value}
                  </p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--muted)]">{item.label}</p>
                </li>
              ))}
            </ul>
          ) : null}

          <aside
            className="mt-5 flex gap-3 border border-[var(--line)] bg-[var(--surface-stone)] px-4 py-3 text-sm font-medium leading-relaxed text-[var(--ink)]"
            role="note"
          >
            <span className="mt-0.5 shrink-0 text-[var(--brand-gold)]">
              <LockIcon />
            </span>
            <p>
              Please do not send passports or sensitive ID documents. Share only non-sensitive enquiry detail — we
              never ask for visa application packs through this form.
            </p>
          </aside>
        </PremiumPageHero>

        <PremiumContentGrid className="mt-8 md:mt-10">
          <div className="border border-[var(--line)] bg-white p-5 md:p-7">
            <PremiumSectionHeader
              eyebrow="Connect now"
              title="WhatsApp, email, phone, and social"
              description="Choose the channel that fits your urgency. For structured enquiries, use the form — it helps us route you faster."
            />
            <PremiumCTAGroup>
              <a
                href={waPrimary}
                target="_blank"
                rel="noreferrer"
                data-cta-id="contact_panel_whatsapp"
                data-cta-location="contact_page"
                aria-label="Chat on WhatsApp from contact panel"
                className={`${CONVERSION_PREMIUM_PRIMARY_CTA_CLASS} w-full justify-center sm:w-auto`}
              >
                Chat on WhatsApp
              </a>
              <TrackedLink
                href="/book-information-session"
                data-cta-id="contact_panel_book"
                data-cta-location="contact_page"
                className="btn btn-ghost min-h-[48px] rounded-full px-5"
              >
                Book information discussion
              </TrackedLink>
            </PremiumCTAGroup>

            <div className="mt-6 grid gap-0 border border-[var(--line)] sm:grid-cols-2">
              <div className="border-b border-[var(--line)] p-4 sm:border-b-0 sm:border-r">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">Email</p>
                <a
                  href={`mailto:${supportEmailLabel}`}
                  data-cta-id="contact_panel_email"
                  data-cta-location="contact_page"
                  className="mt-1 block text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--brand-plum)]"
                >
                  {supportEmailLabel}
                </a>
              </div>
              {siteData.brand.phone ? (
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">Phone</p>
                  <a
                    href={telHref(siteData.brand.phone)}
                    data-cta-id="contact_panel_phone"
                    data-cta-location="contact_page"
                    className="mt-1 block text-sm font-medium text-[var(--ink)] transition-colors hover:text-[var(--brand-plum)]"
                  >
                    {siteData.brand.phone}
                  </a>
                </div>
              ) : null}
              <div className="border-t border-[var(--line)] p-4 sm:col-span-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">Social</p>
                <div className="mt-2">
                  <SiteSocialIcons brand={siteData.brand} variant="contact" includeWhatsApp={false} />
                </div>
              </div>
            </div>
          </div>

          <div
            id="contact-enquiry-form"
            className="contact-form-column premium-contact-shell border border-[var(--line)] bg-white p-4 md:p-6 lg:sticky lg:top-[calc(var(--site-header-chrome-height,88px)+16px)]"
          >
            <PremiumSectionHeader
              eyebrow="Enquiry form"
              title="Send your details"
              description="Choose general information or an education-course enquiry. Two enquiry types only."
            />
            <ContactLeadForm
              className="premium-contact-form mt-4"
              acknowledgementText={compliance.formAcknowledgementText}
            />
          </div>
        </PremiumContentGrid>
      </PremiumPageShell>
    </SiteShell>
  );
}
