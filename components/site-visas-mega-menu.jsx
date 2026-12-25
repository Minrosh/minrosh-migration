"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { VISAS_MEGA_COLUMNS } from "../lib/public-indexable-routes";

/**
 * Desktop mega menu: Australian visa pathways (hidden below 921px via CSS).
 */
export function SiteVisasMegaMenu() {
  const menuRef = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      const root = menuRef.current;
      if (!root || !root.open) return;
      if (!root.contains(event.target)) {
        root.open = false;
      }
    }

    function closeOnEscape(event) {
      const root = menuRef.current;
      if (!root || !root.open) return;
      if (event.key === "Escape") {
        root.open = false;
      }
    }

    function closeOnMenuLinkClick(event) {
      const root = menuRef.current;
      if (!root || !root.open) return;
      const target = event.target;
      if (target instanceof Element && target.closest("a")) {
        root.open = false;
      }
    }

    const root = menuRef.current;
    document.addEventListener("mousedown", closeOnOutsideClick);
    document.addEventListener("touchstart", closeOnOutsideClick, { passive: true });
    window.addEventListener("keydown", closeOnEscape);
    root?.addEventListener("click", closeOnMenuLinkClick);

    return () => {
      document.removeEventListener("mousedown", closeOnOutsideClick);
      document.removeEventListener("touchstart", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
      root?.removeEventListener("click", closeOnMenuLinkClick);
    };
  }, []);

  return (
    <details ref={menuRef} className="visas-mega">
      <summary className="visas-mega__summary">
        Visas
        <span className="visas-mega__chevron" aria-hidden="true" />
      </summary>
      <div className="visas-mega__panel" role="region" aria-label="Australian visa pathways">
        <div className="visas-mega__hero">
          <p className="visas-mega__hero-label">Visa pathways</p>
          <h3 className="visas-mega__hero-title">Browse categories with official-source clarity</h3>
          <p className="visas-mega__hero-copy">
            Choose the lane that matches your intent, then continue with public information and a
            practical next step — not personalised visa advice.
          </p>
        </div>
        <div className="visas-mega__grid">
          {VISAS_MEGA_COLUMNS.map((col) => (
            <div key={col.title} className="visas-mega__column">
              <p className="visas-mega__column-title">
                <span className="visas-mega__column-badge" aria-hidden="true">
                  {col.badge}
                </span>
                <span>{col.title}</span>
              </p>
              <ul className="visas-mega__list">
                {col.links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="visas-mega__link">
                      <span>{item.label}</span>
                      <span className="visas-mega__link-arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {col.hint ? <p className="visas-mega__hint">{col.hint}</p> : null}
            </div>
          ))}
        </div>
        <div className="visas-mega__footer">
          <Link href="/australian-visas-official-sources" className="visas-mega__home-popular-link">
            Australian visas hub →
          </Link>
          <p className="visas-mega__footer-proof">
            Start with official sources, then enquire about education support or seek an authorised professional for
            personalised visa advice.
          </p>
          <div className="visas-mega__actions">
            <Link href="/information-finder" className="visas-mega__footer-cta">
              Official Information Finder
            </Link>
            <Link href="/book-information-session" className="visas-mega__footer-cta visas-mega__footer-cta--ghost">
              Book a session
            </Link>
          </div>
          <p className="visas-mega__disclaimer">
            Topic tools provide general public information only and do not assess eligibility or provide immigration assistance.
          </p>
        </div>
      </div>
    </details>
  );
}
