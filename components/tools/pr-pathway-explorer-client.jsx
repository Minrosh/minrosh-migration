"use client";

import { useState } from "react";

const TOPICS = {
  "skilled-independent": {
    title: "Skilled independent / points-tested categories (general)",
    summary:
      "Public information about Australia’s points-tested skilled migration categories is published by the Department of Home Affairs. Requirements, occupation lists, and invitation settings change.",
    officialLinks: [
      {
        label: "Home Affairs — Visas hub",
        href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
      },
      {
        label: "Home Affairs — Visa Finder",
        href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-finder",
      },
      {
        label: "SkillSelect overview (official)",
        href: "https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect",
      },
    ],
  },
  "state-nominated": {
    title: "State and territory nominated categories (general)",
    summary:
      "Some skilled visas involve nomination by an Australian state or territory. Each jurisdiction publishes its own nomination settings separately from federal visa criteria.",
    officialLinks: [
      {
        label: "Home Affairs — Visa listing",
        href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
      },
      {
        label: "Home Affairs — Working in Australia",
        href: "https://immi.homeaffairs.gov.au/visas/working-in-australia",
      },
    ],
  },
  "employer-sponsored": {
    title: "Employer-sponsored categories (general)",
    summary:
      "Employer-sponsored visas have separate nomination and visa stages. Confirm current subclass names, sponsorship obligations, and evidence lists on official pages.",
    officialLinks: [
      {
        label: "Home Affairs — Visa listing",
        href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
      },
      {
        label: "Home Affairs — Employing people",
        href: "https://immi.homeaffairs.gov.au/visas/employing-and-sponsoring-someone",
      },
    ],
  },
  "partner-family": {
    title: "Partner and family categories (general)",
    summary:
      "Partner and family visas are described on Home Affairs pages with relationship, identity, and character requirements that must be verified against the current official instructions.",
    officialLinks: [
      {
        label: "Home Affairs — Visa listing",
        href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
      },
      {
        label: "Home Affairs — Family visas overview",
        href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/partner-offshore",
      },
      {
        label: "MinRosh — Permanent residency guide",
        href: "/permanent-residency-australia",
      },
      {
        label: "MinRosh — Partner visa Australia hub",
        href: "/partner-visa-australia",
      },
    ],
  },
  "permanent-travel": {
    title: "Permanent residency and travel facility (general)",
    summary:
      "A permanent visa lets a person stay in Australia indefinitely, but its travel facility can expire. Home Affairs publishes Resident Return visa information for permanent residents who need to re-enter as permanent residents.",
    officialLinks: [
      {
        label: "Home Affairs — Permanent resident",
        href: "https://immi.homeaffairs.gov.au/visas/permanent-resident",
      },
      {
        label: "Home Affairs — Resident Return visa 155/157",
        href: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/resident-return-visa-155-157",
      },
      {
        label: "MinRosh — Permanent residency guide",
        href: "/permanent-residency-australia",
      },
      {
        label: "MinRosh — Resident Return visa 155/157",
        href: "/resident-return-visa-155-157",
      },
    ],
  },
};

/**
 * @param {{ disclaimer: string }} props
 */
export function PermanentMigrationInformationExplorerClient({ disclaimer }) {
  const [key, setKey] = useState("skilled-independent");
  const topic = TOPICS[key];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="Permanent migration information topics">
        {Object.entries(TOPICS).map(([id, item]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={key === id}
            onClick={() => setKey(id)}
            className={`min-h-[48px] touch-manipulation rounded-full px-5 py-2 text-sm font-bold transition ${
              key === id
                ? "bg-brand-plum text-white shadow-md"
                : "border border-brand-plum/15 bg-white text-brand-plum hover:border-brand-rose/40"
            }`}
          >
            {item.title.replace(/ \(general\)$/, "")}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border border-brand-plum/10 bg-white p-6 shadow-sm sm:p-8">
        <h2 className="text-xl font-black text-brand-plum">{topic.title}</h2>
        <p className="mt-4 text-sm leading-relaxed text-brand-plum/75">{topic.summary}</p>
        <ul className="mt-6 grid list-none gap-3 pl-0 sm:grid-cols-2">
          {topic.officialLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center rounded-2xl border border-brand-plum/10 bg-brand-cream/50 px-4 py-3 text-sm font-semibold text-brand-plum transition hover:border-brand-rose/30 hover:text-brand-rose"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm leading-relaxed text-brand-plum/70" role="note">
          {disclaimer}
        </p>
      </div>
    </div>
  );
}

/** @deprecated Use PermanentMigrationInformationExplorerClient */
export const PrPathwayExplorerClient = PermanentMigrationInformationExplorerClient;
