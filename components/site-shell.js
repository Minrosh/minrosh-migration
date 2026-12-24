import Link from "next/link";
import Image from "next/image";
import { SiteFooter } from "./site-footer";
import { SiteHeaderNav } from "./site-header-nav";
import { SitePublicStickyHeader } from "./site-public-sticky-header";
import { SiteHeaderMobileUtilities } from "./site-header-mobile-utilities";
import { SiteMobileTabBar } from "./site-mobile-tab-bar";
import { GLOBAL_HEADER_PRIMARY_LINKS } from "../lib/public-indexable-routes";
import { buildWhatsAppUrl, WHATSAPP_LEAD_MESSAGE } from "../lib/whatsapp-prefill";
import { MarketingHeadExtras } from "./marketing-head-extras";

const globalPrimaryLinks = GLOBAL_HEADER_PRIMARY_LINKS;

/**
 * Unified marketing chrome for all public pages (including destination hubs).
 * Destination-local section links live in {@link DestinationSectionSubnav}, not the global header.
 *
 * @param {object} props
 * @param {{ slug: string, name: string } | null} [props.destinationContext] — reserved for page context; does not swap primary nav
 * @param {"au" | "neutral" | "none"} [props.headerBackdrop] — ignored; premium glass header is always used
 */
export function SiteShell({
  siteData,
  currentPath,
  children,
  destinationContext: _destinationContext = null,
  headerBackdrop: _headerBackdrop = "none",
}) {
  const primaryWhatsAppUrl = buildWhatsAppUrl(siteData.brand.whatsapp, WHATSAPP_LEAD_MESSAGE);
  const publicBrand = { ...siteData.brand, email: "" };
  const navLinks = globalPrimaryLinks;
  const brandHref = "/";
  const brandAria = "Go to MinRosh homepage";

  const isPremiumHome = currentPath === "/";
  const backdropModifier = "site-header--backdrop-none";

  const shellClassName = [
    "portal-shell",
    "portal-shell--mobile-tab-bar",
    isPremiumHome ? "portal-shell--premium-home" : "",
    "portal-shell--premium-header",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      <MarketingHeadExtras siteData={siteData} />
      <div className={shellClassName}>
      <SitePublicStickyHeader
        backdropModifier={backdropModifier}
        className="site-header--marketing"
      >
        <div className="site-header__inner">
          <Link
            href={brandHref}
            className="brand hover:scale-105 transition-transform duration-300"
            aria-label={brandAria}
          >
            <span className="brand__mark" aria-hidden="true">
              <Image
                src="/images/minrosh-logo.v2.webp"
                alt="MinRosh Migration logo"
                width={60}
                height={60}
                priority={!isPremiumHome}
                {...(isPremiumHome ? {} : { fetchPriority: "high" })}
                sizes="(max-width: 720px) 44px, 52px"
              />
            </span>
            <span className="brand__text">
              <strong className="brand__name text-brand-plum">
                {siteData.brand.name}
              </strong>
              <span className="brand__tagline">
                Independent migration information and education support.
              </span>
            </span>
          </Link>
          <SiteHeaderNav
            navLinks={navLinks}
            currentPath={currentPath}
            enableVisaMega
          />
        </div>
        <SiteHeaderMobileUtilities brand={publicBrand} whatsappHref={primaryWhatsAppUrl} />
      </SitePublicStickyHeader>

      <main id="main-content" className="portal-main portal-main--immersive">
        {children}
      </main>
      <SiteFooter siteData={siteData} />
      <SiteMobileTabBar />
    </div>
    </>
  );
}
