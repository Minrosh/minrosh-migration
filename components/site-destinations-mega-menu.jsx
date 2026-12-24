"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { TOPBAR_DESTINATION_LINKS } from "@/lib/destination-topbar-links";

/**
 * Compact Destinations dropdown for desktop primary nav (≥921px via CSS host).
 */
export function SiteDestinationsMegaMenu() {
  const menuRef = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      const root = menuRef.current;
      if (!root || !root.open) return;
      if (!root.contains(event.target)) root.open = false;
    }
    function closeOnEscape(event) {
      const root = menuRef.current;
      if (!root || !root.open) return;
      if (event.key === "Escape") root.open = false;
    }
    function closeOnMenuLinkClick(event) {
      const root = menuRef.current;
      if (!root || !root.open) return;
      if (event.target instanceof Element && event.target.closest("a")) root.open = false;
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
    <details ref={menuRef} className="destinations-mega">
      <summary className="destinations-mega__summary">
        Destinations
        <span className="destinations-mega__chevron" aria-hidden="true" />
      </summary>
      <div className="destinations-mega__panel" role="region" aria-label="Destination hubs">
        <ul className="destinations-mega__list">
          {TOPBAR_DESTINATION_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="destinations-mega__link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
