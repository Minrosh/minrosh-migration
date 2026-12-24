"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteVisasMegaMenu } from "./site-visas-mega-menu";
import { SiteDestinationsMegaMenu } from "./site-destinations-mega-menu";
import { TOPBAR_DESTINATION_LINKS } from "@/lib/destination-topbar-links";

/** Collapsed into desktop mega menu when `enableVisaMega` is true. */
const VISA_HUB_PATHS = new Set(["/skilled-migration", "/partner-visa-australia", "/student-visa-australia"]);

const MOBILE_VISA_LINKS = [
  { href: "/australian-visas-official-sources", label: "Visa list & official sources" },
  { href: "/skilled-migration", label: "Skilled migration" },
  { href: "/partner-visa-australia", label: "Partner visa" },
  { href: "/student-visa-australia", label: "Student visa" },
  { href: "/employer-sponsored-visas", label: "Employer-sponsored" },
  { href: "/visitor-visas", label: "Visitor visas" },
  { href: "/popular-routes", label: "Browse visa topics" },
];

/**
 * Primary navigation for marketing pages (SiteShell): hamburger + drawer on small
 * viewports, horizontal nav + Visas/Destinations mega menus from 921px up.
 */
export function SiteHeaderNav({ navLinks, currentPath, enableVisaMega = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);
  const navRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const menuState = menuOpen ? "open" : "closed";
    document.documentElement.dataset.menu = menuState;
    document.body.dataset.menu = menuState;
    return () => {
      document.documentElement.dataset.menu = "closed";
      document.body.dataset.menu = "closed";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const nav = navRef.current;
    const first = nav?.querySelector?.("a[href], button:not([disabled])") || null;
    window.requestAnimationFrame(() => {
      first?.focus?.();
    });
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        menuToggleRef.current?.focus?.();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    menuToggleRef.current?.focus?.();
  }

  function isActiveNavHref(href) {
    if (href === "/") return currentPath === "/";
    return currentPath === href || currentPath.startsWith(`${href}/`);
  }

  function handleNavClick(event, href) {
    closeMenu();
    if (typeof window === "undefined") return;
    if (typeof href === "string" && href.includes("#")) return;
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  return (
    <>
      <button
        ref={menuToggleRef}
        type="button"
        className="menu-toggle touch-manipulation"
        aria-expanded={menuOpen ? "true" : "false"}
        aria-controls="site-header-primary-nav"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() =>
          setMenuOpen((open) => {
            const next = !open;
            if (!next) {
              window.requestAnimationFrame(() => menuToggleRef.current?.focus?.());
            }
            return next;
          })
        }
      >
        <span />
        <span />
        <span />
      </button>
      {menuOpen ? (
        <button
          type="button"
          className="site-nav__backdrop touch-manipulation"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      ) : null}
      <nav
        ref={navRef}
        id="site-header-primary-nav"
        className={`site-nav ${menuOpen ? "is-open" : ""}`}
        aria-label="Primary"
      >
        <div className="site-nav__group site-nav__group--main">
          {navLinks.map((link) => {
            const normalizedHref = link.href;
            const isActive = isActiveNavHref(normalizedHref);
            const isVisaHub = VISA_HUB_PATHS.has(normalizedHref);
            const collapseDesktop = enableVisaMega && isVisaHub;
            const isVisasTrigger = enableVisaMega && normalizedHref === "/popular-routes";
            const isDestinationsTrigger = enableVisaMega && normalizedHref === "/destinations/australia";

            if (isVisasTrigger) {
              return (
                <Fragment key={link.href}>
                  <Link
                    href={normalizedHref}
                    scroll
                    className={`site-nav__link site-nav__link--header site-nav__link--visas-mobile touch-manipulation ${
                      isActive
                        ? "is-active bg-brand-rose/10 text-brand-rose"
                        : "text-brand-plum/80 hover:bg-brand-cream hover:text-brand-plum"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => handleNavClick(event, normalizedHref)}
                  >
                    Visas
                  </Link>
                  <div className="site-nav__mega-host site-nav__mega-host--visas">
                    <SiteVisasMegaMenu />
                  </div>
                </Fragment>
              );
            }

            if (isDestinationsTrigger) {
              return (
                <Fragment key={link.href}>
                  <Link
                    href={normalizedHref}
                    scroll
                    className={`site-nav__link site-nav__link--header site-nav__link--destinations-mobile touch-manipulation ${
                      isActive
                        ? "is-active bg-brand-rose/10 text-brand-rose"
                        : "text-brand-plum/80 hover:bg-brand-cream hover:text-brand-plum"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => handleNavClick(event, normalizedHref)}
                  >
                    Destinations
                  </Link>
                  <div className="site-nav__mega-host site-nav__mega-host--destinations">
                    <SiteDestinationsMegaMenu />
                  </div>
                </Fragment>
              );
            }

            return (
              <Fragment key={link.href}>
                <Link
                  href={normalizedHref}
                  scroll
                  className={`site-nav__link site-nav__link--header touch-manipulation ${
                    collapseDesktop ? "site-nav__link--visa-hub-collapsed-desktop " : ""
                  }${
                    isActive
                      ? "is-active bg-brand-rose/10 text-brand-rose"
                      : "text-brand-plum/80 hover:bg-brand-cream hover:text-brand-plum"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(event) => handleNavClick(event, normalizedHref)}
                >
                  {link.label}
                </Link>
              </Fragment>
            );
          })}
        </div>

        {enableVisaMega ? (
          <div className="site-nav__mobile-extra" aria-label="Visas and destinations">
            <p className="site-nav__mobile-extra-label">Visa pathways</p>
            <div className="site-nav__mobile-extra-links">
              {MOBILE_VISA_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="site-nav__mobile-extra-link touch-manipulation"
                  onClick={(event) => handleNavClick(event, item.href)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <p className="site-nav__mobile-extra-label">Destinations</p>
            <div className="site-nav__mobile-extra-links">
              {TOPBAR_DESTINATION_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="site-nav__mobile-extra-link touch-manipulation"
                  onClick={(event) => handleNavClick(event, item.href)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <p className="site-nav__mobile-extra-label">Quick links</p>
            <div className="site-nav__mobile-extra-links">
              <Link
                href="/updates"
                className="site-nav__mobile-extra-link touch-manipulation"
                onClick={(event) => handleNavClick(event, "/updates")}
              >
                Updates
              </Link>
              <Link
                href="/book-information-session"
                className="site-nav__mobile-extra-link touch-manipulation"
                onClick={(event) => handleNavClick(event, "/book-information-session")}
              >
                Book session
              </Link>
            </div>
          </div>
        ) : null}

        <div className="site-nav__toolbar">
          <div className="site-nav__cta-cluster">
            <Link
              href="/book-information-session"
              scroll
              className="btn btn-primary site-nav__cta site-nav__cta--primary touch-manipulation"
              onClick={(event) => handleNavClick(event, "/book-information-session")}
            >
              Book session
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
