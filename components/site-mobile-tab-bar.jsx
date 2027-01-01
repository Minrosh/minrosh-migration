"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Thumb-zone: five primary destinations (48px+ tap targets via CSS). */
const TABS = [
  {
    href: "/",
    label: "Home",
    aria: "Home",
    isActive: (p) => p === "/",
  },
  {
    href: "/australian-visas-official-sources",
    label: "Visas",
    aria: "Australian visas",
    isActive: (p) =>
      p === "/australian-visas-official-sources" ||
      p.startsWith("/australian-visas-official-sources/") ||
      p === "/skilled-migration" ||
      p === "/partner-visa-australia" ||
      p === "/employer-sponsored-visas" ||
      p === "/visitor-visas",
  },
  {
    href: "/student-visa-australia",
    label: "Study",
    aria: "Student visa Australia",
    isActive: (p) =>
      p === "/student-visa-australia" ||
      p.startsWith("/student-visa-australia") ||
      p === "/education-course-enquiry" ||
      p === "/student-migration-over-25-australia",
  },
  {
    href: "/book-information-session",
    label: "Book",
    aria: "Book a session",
    isActive: (p) => p === "/book-information-session" || p.startsWith("/book-information-session/"),
  },
  {
    href: "/contact",
    label: "Contact",
    aria: "Contact",
    isActive: (p) => p === "/contact" || p.startsWith("/contact/"),
  },
];

function IconHome({ active }) {
  const stroke = active ? "var(--brand-gold-bright, #D8B97E)" : "var(--brand-plum, #562C49)";
  return (
    <svg className="size-[22px] shrink-0 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconVisas({ active }) {
  const stroke = active ? "var(--brand-gold-bright, #D8B97E)" : "var(--brand-plum, #562C49)";
  return (
    <svg className="size-[22px] shrink-0 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 4h8a2 2 0 012 2v14l-3-2-3 2-3-2-3 2V6a2 2 0 012-2z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconBook({ active }) {
  const stroke = active ? "var(--brand-gold-bright, #D8B97E)" : "var(--brand-plum, #562C49)";
  return (
    <svg className="size-[22px] shrink-0 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 6h11v14a2 2 0 01-2 2H8V6zM8 6H5a2 2 0 00-2 2v12a2 2 0 002 2h3"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconCalendar({ active }) {
  const stroke = active ? "var(--brand-gold-bright, #D8B97E)" : "var(--brand-plum, #562C49)";
  return (
    <svg className="size-[22px] shrink-0 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 4v2M17 4v2M4 9h16M6 6h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconMail({ active }) {
  const stroke = active ? "var(--brand-gold-bright, #D8B97E)" : "var(--brand-plum, #562C49)";
  return (
    <svg className="size-[22px] shrink-0 motion-reduce:transition-none" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 6h16v12H4V6zm0 0l8 7 8-7"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const ICONS = [IconHome, IconVisas, IconBook, IconCalendar, IconMail];

/**
 * Fixed bottom tab navigation for marketing shell viewports &lt;= 920px (aligned with header nav breakpoint).
 */
export function SiteMobileTabBar() {
  const pathname = usePathname() || "";

  return (
    <nav
      className="site-mobile-tab-bar hidden max-[920px]:flex"
      aria-label="Primary mobile navigation"
      data-component="site-mobile-tab-bar"
      data-cta-location="mobile_bar"
    >
      <div className="site-mobile-tab-bar__inner">
        {TABS.map((tab, index) => {
          const active = tab.isActive(pathname);
          const Icon = ICONS[index] ?? IconHome;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              scroll
              className={`site-mobile-tab-bar__link touch-manipulation motion-safe:transition-colors motion-safe:duration-200 ${
                active ? "site-mobile-tab-bar__link--active" : "text-brand-plum/80"
              }`}
              aria-current={active ? "page" : undefined}
              aria-label={tab.aria}
            >
              <Icon active={active} />
              <span className="site-mobile-tab-bar__label">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
