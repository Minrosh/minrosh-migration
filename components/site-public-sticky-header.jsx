"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Sticky marketing/portal header: absolute media layer (clipped) + measured chrome height for mobile nav offset.
 * @param {{ backdropModifier: string, className?: string, children: import("react").ReactNode }} props
 */
export function SitePublicStickyHeader({ backdropModifier, className = "", children }) {
  const headerRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    function sync() {
      const h = Math.ceil(el.getBoundingClientRect().height);
      // Expose height on :root so siblings of <header> (e.g. main.portal-main) see the same value.
      document.documentElement.style.setProperty("--site-header-chrome-height", `${h}px`);
    }
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      ro.disconnect();
      document.documentElement.style.removeProperty("--site-header-chrome-height");
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    function onScroll() {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const next = window.scrollY > 18;
        setScrolled((prev) => (prev === next ? prev : next));
      });
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const tone = backdropModifier.includes("neutral")
    ? "neutral"
    : backdropModifier.includes("none")
      ? "none"
      : "au";

  return (
    <header
      ref={headerRef}
      data-cta-location="header"
      className={`site-header site-header--backdrop ${backdropModifier} ${scrolled ? "is-scrolled" : ""} ${className}`.trim()}
    >
      {tone !== "none" && (
        <div className={`site-header__media site-header__media--${tone}`} aria-hidden />
      )}
      <div className="site-header__chrome">{children}</div>
    </header>
  );
}
