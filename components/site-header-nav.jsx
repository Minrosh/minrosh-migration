"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteVisasMegaMenu } from "./site-visas-mega-menu";
import { SiteDestinationsMegaMenu } from "./site-destinations-mega-menu";
import { SiteSimpleMegaMenu } from "./site-simple-mega-menu";
import { TOPBAR_DESTINATION_LINKS } from "@/lib/destination-topbar-links";
import {
  ABOUT_MEGA_LINKS,
  GUIDES_TOOLS_MEGA_LINKS,
  STUDY_MEGA_LINKS,
  VISAS_MEGA_COLUMNS,
} from "@/lib/public-indexable-routes";

const MOBILE_VISA_LINKS = VISAS_MEGA_COLUMNS.flatMap((col) => col.links);

/**
 * Primary navigation for marketing pages (SiteShell): hamburger + drawer on small
 * viewports, horizontal nav + mega menus from 921px up.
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

  function linkClass(isActive) {
    return `site-nav__link site-nav__link--header touch-manipulation ${
      isActive
        ? "is-active bg-brand-rose/10 text-brand-rose"
        : "text-brand-plum/80 hover:bg-brand-cream hover:text-brand-plum"
    }`;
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
            const mega = enableVisaMega ? link.mega : null;

            if (mega === "visas") {
              return (
                <Fragment key={link.href}>
                  <Link
                    href={normalizedHref}
                    scroll
                    className={`${linkClass(isActive)} site-nav__link--visas-mobile`}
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

            if (mega === "study") {
              return (
                <Fragment key={link.href}>
                  <Link
                    href={normalizedHref}
                    scroll
                    className={`${linkClass(isActive)} site-nav__link--study-mobile`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => handleNavClick(event, normalizedHref)}
                  >
                    Study &amp; Education
                  </Link>
                  <div className="site-nav__mega-host site-nav__mega-host--destinations">
                    <SiteSimpleMegaMenu
                      label="Study & Education"
                      ariaLabel="Study and education"
                      links={STUDY_MEGA_LINKS}
                    />
                  </div>
                </Fragment>
              );
            }

            if (mega === "destinations") {
              return (
                <Fragment key={link.href}>
                  <Link
                    href={normalizedHref}
                    scroll
                    className={`${linkClass(isActive)} site-nav__link--destinations-mobile`}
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

            if (mega === "guides") {
              return (
                <Fragment key={link.href}>
                  <Link
                    href={normalizedHref}
                    scroll
                    className={`${linkClass(isActive)} site-nav__link--guides-mobile`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => handleNavClick(event, normalizedHref)}
                  >
                    Guides &amp; Tools
                  </Link>
                  <div className="site-nav__mega-host site-nav__mega-host--destinations">
                    <SiteSimpleMegaMenu
                      label="Guides & Tools"
                      ariaLabel="Guides and tools"
                      links={GUIDES_TOOLS_MEGA_LINKS}
                    />
                  </div>
                </Fragment>
              );
            }

            if (mega === "about") {
              return (
                <Fragment key={link.href}>
                  <Link
                    href={normalizedHref}
                    scroll
                    className={`${linkClass(isActive)} site-nav__link--about-mobile`}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => handleNavClick(event, normalizedHref)}
                  >
                    About
                  </Link>
                  <div className="site-nav__mega-host site-nav__mega-host--destinations">
                    <SiteSimpleMegaMenu label="About" ariaLabel="About MinRosh" links={ABOUT_MEGA_LINKS} />
                  </div>
                </Fragment>
              );
            }

            return (
              <Fragment key={link.href}>
                <Link
                  href={normalizedHref}
                  scroll
                  className={linkClass(isActive)}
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
          <div className="site-nav__mobile-extra" aria-label="More navigation">
            <p className="site-nav__mobile-extra-label">Visas</p>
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
            <p className="site-nav__mobile-extra-label">Study &amp; Education</p>
            <div className="site-nav__mobile-extra-links">
              {STUDY_MEGA_LINKS.map((item) => (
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
            <p className="site-nav__mobile-extra-label">Guides &amp; Tools</p>
            <div className="site-nav__mobile-extra-links">
              {GUIDES_TOOLS_MEGA_LINKS.map((item) => (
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
            <p className="site-nav__mobile-extra-label">About</p>
            <div className="site-nav__mobile-extra-links">
              {ABOUT_MEGA_LINKS.map((item) => (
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
              Book a session
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
