"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CONVERSION_PREMIUM_PRIMARY_CTA_CLASS } from "@/lib/conversion-premium-cta-class";
import { PremiumCTAGroup } from "./premium/premium-cta-group";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "skilled", label: "Skilled" },
  { id: "student", label: "Student" },
  { id: "partner", label: "Partner" },
];

const PATHWAY_LINKS = [
  {
    href: "/skilled-migration",
    title: "Skilled migration",
    body: "Points-tested subclasses (189/190/491), competitiveness and sequencing.",
    category: "skilled",
  },
  {
    href: "/student-visa-australia",
    title: "Student visas",
    body: "Subclass 500 planning: Genuine Student factors and documents.",
    category: "student",
  },
  {
    href: "/partner-visa-australia",
    title: "Partner & family",
    body: "Relationship evidence, onshore/offshore sequencing.",
    category: "partner",
  },
  {
    href: "/employer-sponsored-visas",
    title: "Employer-sponsored",
    body: "Sponsorship pathways where employer-backed routes fit.",
    category: "skilled",
  },
  {
    href: "/visitor-visas",
    title: "Visitor visas",
    body: "Short stays with clear purpose and clean paperwork.",
    category: "all",
  },
  {
    href: "/australian-visas-official-sources",
    title: "Official sources hub",
    body: "Home Affairs visa listing, Visa Finder, and related official pages.",
    category: "all",
  },
];

export function AustralianVisasHubLead() {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(() => {
    if (filter === "all") return PATHWAY_LINKS;
    return PATHWAY_LINKS.filter((item) => item.category === filter || item.category === "all");
  }, [filter]);

  return (
    <section
      className="premium-glass-card premium-surface-card px-5 py-8 sm:px-8 sm:py-10"
      aria-labelledby="aus-visas-pathways-heading"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand-rose">Australian pathways</p>
          <h2
            id="aus-visas-pathways-heading"
            className="mt-2 text-2xl font-black tracking-tight text-brand-plum sm:text-3xl"
            style={{ letterSpacing: "-0.035em" }}
          >
            Choose your route — then verify on Home Affairs
          </h2>
          <p className="mt-3 max-w-2xl text-sm font-medium leading-relaxed text-brand-plum/75 sm:text-base">
            Official visa listings stay authoritative. Filter by category family, then open a hub for plain-language
            summaries of publicly available themes with links to the official pages.
          </p>
        </div>
        <PremiumCTAGroup className="mt-0 shrink-0 lg:mt-0">
          <Link href="/book-information-session" className={`${CONVERSION_PREMIUM_PRIMARY_CTA_CLASS} w-full justify-center sm:w-auto`}>
            Book information session
          </Link>
          <Link href="/information-finder" className="btn btn-ghost inline-flex min-h-[48px] items-center justify-center rounded-full px-5">
            Official Information Finder
          </Link>
        </PremiumCTAGroup>
      </div>

      <div className="aus-visas-filter-tabs mt-8" role="toolbar" aria-label="Filter visa hubs">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="mt-6 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {visible.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group flex h-full min-h-[140px] flex-col rounded-[1.75rem] border border-brand-plum/10 bg-white p-5 shadow-[var(--shadow-lux)] transition-all duration-300 hover:border-brand-rose/25 hover:shadow-[var(--shadow-lux-lg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-rose/35 focus-visible:ring-offset-2 sm:p-6"
            >
              <span className="text-[11px] font-black uppercase tracking-wider text-brand-rose/90 transition-colors group-hover:text-brand-rose">
                Guide hub →
              </span>
              <span className="mt-2 text-lg font-black tracking-tight text-brand-plum">{item.title}</span>
              <span className="mt-2 flex-1 text-sm font-medium leading-relaxed text-brand-plum/68">{item.body}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
