"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/client-analytics";

const BOOK_PATH = "/book-information-session";

function slugify(value) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 80);
}

function closestAnchor(target) {
  if (!(target instanceof Element)) return null;
  return target.closest("a[href]");
}

function resolveHref(anchor) {
  const raw = anchor.getAttribute("href") || "";
  if (!raw || raw.startsWith("#") || /^javascript:/i.test(raw)) return null;
  try {
    return new URL(raw, window.location.origin);
  } catch {
    return null;
  }
}

function deriveCtaLocation(anchor) {
  const marked = anchor.closest("[data-cta-location]");
  if (marked) {
    const value = marked.getAttribute("data-cta-location");
    if (value) return value;
  }
  if (anchor.closest("header")) return "header";
  if (anchor.closest("footer")) return "footer";
  if (anchor.closest(".site-mobile-tab-bar, [data-component='site-mobile-tab-bar']")) {
    return "mobile_bar";
  }
  if (
    anchor.closest(
      ".home-hero-premium, [data-hero], [data-cta-location='hero'], #home-hero, .portal-shell--premium-home .home-hero-premium"
    )
  ) {
    return "hero";
  }
  if (window.location.pathname === "/contact" || window.location.pathname.startsWith("/contact/")) {
    return "contact_page";
  }
  return "body";
}

function deriveCtaId(anchor, fallback) {
  const explicit =
    anchor.getAttribute("data-cta-id") ||
    anchor.id ||
    anchor.getAttribute("aria-label") ||
    anchor.textContent;
  return slugify(explicit) || fallback;
}

function classifyEnquiryLink(url) {
  const protocol = (url.protocol || "").toLowerCase();
  const host = (url.hostname || "").toLowerCase();

  if (protocol === "tel:") {
    return { eventName: "phone_click", destination: "tel" };
  }
  if (protocol === "mailto:") {
    return { eventName: "email_click", destination: "mailto" };
  }
  if (host === "wa.me" || host.endsWith(".wa.me") || host === "whatsapp.com" || host.endsWith(".whatsapp.com")) {
    return { eventName: "whatsapp_clicked", destination: "whatsapp" };
  }
  if (url.pathname === BOOK_PATH || url.pathname.startsWith(`${BOOK_PATH}/`)) {
    return { eventName: "consultation_booking_clicked", destination: BOOK_PATH };
  }
  return null;
}

function countMqSearchResults() {
  const input = document.getElementById("mq-search");
  if (!input) return 0;
  const section = input.closest("section") || input.parentElement;
  if (!section) return 0;
  const list = section.querySelector("ul[role='list']");
  if (!list) return 0;
  const items = [...list.querySelectorAll(":scope > li")];
  if (items.length === 1 && /no matching questions/i.test(items[0].textContent || "")) {
    return 0;
  }
  return items.length;
}

/**
 * Site-wide GA4 enquiry tracking: one delegated click listener + MQ search results.
 * Mount once in the root layout; waits for gtag/minroshTrack when present.
 */
export function GaEnquiryTracking() {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    if (window.location.pathname.startsWith("/admin")) return undefined;

    function onClick(event) {
      if (event.defaultPrevented) return;
      // Avoid modified clicks that open a new browsing context without navigating this tab
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        // still track — enquiry intent happened
      }
      const anchor = closestAnchor(event.target);
      if (!anchor) return;
      const url = resolveHref(anchor);
      if (!url) return;
      const classified = classifyEnquiryLink(url);
      if (!classified) return;

      const pagePath = window.location.pathname || "/";
      trackEvent(classified.eventName, {
        page_path: pagePath,
        cta_location: deriveCtaLocation(anchor),
        cta_id: deriveCtaId(anchor, classified.eventName),
        destination: classified.destination,
        transport_type: "beacon",
      });
    }

    let searchTimer = 0;
    let lastSearchKey = "";
    function onSearchInput(event) {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || target.id !== "mq-search") return;
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        const term = String(target.value || "").trim();
        if (term.length < 2) return;
        // Wait a frame so React can paint result count
        window.requestAnimationFrame(() => {
          const resultsCount = countMqSearchResults();
          const key = `${term.toLowerCase()}|${resultsCount}|${window.location.pathname}`;
          if (key === lastSearchKey) return;
          lastSearchKey = key;
          trackEvent("view_search_results", {
            search_term: term.slice(0, 100),
            results_count: resultsCount,
            page_path: window.location.pathname || "/migration-questions",
            transport_type: "beacon",
          });
        });
      }, 800);
    }

    document.addEventListener("click", onClick, true);
    document.addEventListener("input", onSearchInput, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("input", onSearchInput, true);
      window.clearTimeout(searchTimer);
    };
  }, []);

  return null;
}
