"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/**
 * Compact dropdown for desktop primary nav (≥921px via CSS host).
 * Reused for Study, Guides & Tools, and About menus.
 */
export function SiteSimpleMegaMenu({ label, ariaLabel, links, className = "destinations-mega" }) {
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
    <details ref={menuRef} className={className}>
      <summary className={`${className}__summary`}>
        {label}
        <span className={`${className}__chevron`} aria-hidden="true" />
      </summary>
      <div className={`${className}__panel`} role="region" aria-label={ariaLabel || label}>
        <ul className={`${className}__list`}>
          {links.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={`${className}__link`}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
