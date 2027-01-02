import Link from "next/link";
import siteData from "../../data/site.json";
import { ContentPage } from "../../components/content-page";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import { articleJsonLd, breadcrumbJsonLd, buildMetadata } from "../../lib/seo";

const PATH = "/code-of-conduct";

export const metadata = buildMetadata({
  title: "OMARA Code of Conduct for registered migration agents",
  description:
    "Plain-English summary of the OMARA Code of Conduct for registered migration agents, including the 16 December 2026 amendments. MinRosh is not a registered migration agent.",
  path: PATH,
});

const sections = [
  {
    id: "what-the-code-covers",
    legacyIds: ["why-this-code-matters-0"],
    title: "What the OMARA Code of Conduct covers",
    body: "Registered migration agents in Australia are subject to professional standards published by OMARA. The Code covers honesty, transparency and clear client communication. If you need personalised immigration assistance, engage an authorised professional and read the standards that apply to them.",
  },
  {
    id: "changes-from-16-december-2026",
    legacyIds: ["official-code-reference-2"],
    title: "Changes from 16 December 2026",
    body: "The Migration (Migration Agents Code of Conduct) Amendment Regulations 2026 started on 16 December 2026. They replace the former section 19 duty about \"futile\" immigration assistance. The new duty stops registered migration agents giving certain kinds of immigration assistance on a visa application with no reasonable prospect of being granted, and on review applications with no reasonable prospect of a favourable outcome. A transition period runs until 15 March 2027. The previous rules still apply to assistance with substantive visa and merits review applications made before the end of that period.",
    links: [
      {
        label: "Changes to the Migration Agents Code of Conduct from 16 December 2026",
        href: "/updates/migration-agents-code-of-conduct-december-2026",
      },
      {
        label: "Federal Register of Legislation — F2026L01744",
        href: "https://www.legislation.gov.au/F2026L01744/asmade",
      },
    ],
  },
  {
    id: "checking-a-registered-migration-agent",
    title: "Checking a registered migration agent",
    body: "Anyone wanting a migration agent should use an agent registered with OMARA. The Register of Migration Agents can be searched by location, name, or migration agent registration number (MARN), including agents working outside Australia. Registered migration agents are distinct from Australian legal practitioners; both can lawfully provide immigration assistance in Australia when they meet the published rules. Compare roles in the lawyer versus agent guide.",
    links: [
      {
        label: "Search the Register of Migration Agents",
        href: "https://portal.mara.gov.au/search-the-register-of-migration-agents/",
      },
      {
        label: "Immigration lawyer vs registered migration agent",
        href: "/immigration-lawyer-australia-vs-registered-migration-agent-guide",
      },
      {
        label: "Home Affairs — Using a migration agent",
        href: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/using-a-migration-agent",
      },
    ],
  },
  {
    id: "what-minrosh-provides",
    legacyIds: ["what-minrosh-provides-1"],
    title: "What MinRosh provides",
    body: "MinRosh Migration is an independent migration information and education support service. We help readers find and understand publicly available migration and education information. We do not provide immigration assistance, legal advice, eligibility assessments, or visa preparation or lodgement. MinRosh is not a registered migration agent and is not regulated by OMARA.",
  },
];

const faq = [
  {
    question: "Who does the OMARA Code of Conduct apply to?",
    answer:
      "The Code of Conduct applies to registered migration agents. OMARA publishes the Code and maintains the Register of Migration Agents. Confirm current standards on the official OMARA Code of Conduct page.",
  },
  {
    question: "Is MinRosh a registered migration agent?",
    answer:
      "No. MinRosh is not a registered migration agent. MinRosh Migration provides general migration information and education support only and is not regulated by OMARA.",
  },
  {
    question: "How can I check whether someone is a registered migration agent?",
    answer:
      "Search the official Register of Migration Agents by location, name, or MARN before engaging anyone for immigration assistance. Official register: https://portal.mara.gov.au/search-the-register-of-migration-agents/",
  },
  {
    question: "What changed on 16 December 2026?",
    answer:
      "The amended Code replaces the former rule against \"futile\" immigration assistance. Registered migration agents must not give certain kinds of assistance on applications with no reasonable prospect of a grant or a favourable review outcome. A transition period runs until 15 March 2027. Read more: /updates/migration-agents-code-of-conduct-december-2026",
  },
];

function CodeQuickFacts() {
  return (
    <section className="mx-auto mt-8 w-full max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Quick facts">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Who the Code covers",
            body: "The OMARA Code of Conduct applies to registered migration agents.",
          },
          {
            title: "Where to verify",
            body: "OMARA publishes the Code and maintains the Register of Migration Agents.",
          },
          {
            title: "What MinRosh does",
            body: "MinRosh provides general information and education support only. MinRosh is not a registered migration agent.",
          },
        ].map((card) => (
          <article
            key={card.title}
            className="rounded-[1.25rem] border border-[#E4DCD7] bg-white p-5 shadow-sm"
          >
            <h2 className="text-base font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
              {card.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-brand-plum/75">{card.body}</p>
          </article>
        ))}
      </div>

      <aside
        className="mt-6 rounded-[1.25rem] border border-brand-plum/15 bg-[#F7F1EC] p-5 sm:p-6"
        aria-label="Latest update"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-plum/55">
          Latest update · 16 Dec 2026
        </p>
        <h2 className="mt-2 text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
          Changes from 16 December 2026
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-brand-plum/80">
          The amended Code replaces the former rule against &quot;futile&quot; immigration assistance.
          Registered migration agents must not give certain kinds of assistance on applications with no
          reasonable prospect of a grant or a favourable review outcome. A transition period runs until 15
          March 2027. The previous rules still apply to assistance with substantive visa and merits review
          applications made before the end of that period.
        </p>
        <Link
          href="/updates/migration-agents-code-of-conduct-december-2026"
          className="mt-3 inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-plum underline-offset-2 hover:text-brand-rose hover:underline"
        >
          Changes to the Migration Agents Code of Conduct from 16 December 2026
        </Link>
      </aside>
    </section>
  );
}

export default function CodeOfConductPage() {
  return (
    <SiteShell siteData={siteData} currentPath={PATH}>
      <StructuredData
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "OMARA Code of Conduct", path: PATH },
          ]),
          articleJsonLd({
            title: "OMARA Code of Conduct for registered migration agents",
            description:
              "Summary of the OMARA Code of Conduct and the 16 December 2026 amendments. MinRosh is not a registered migration agent.",
            path: PATH,
            datePublished: "2027-01-02",
          }),
        ]}
      />
      <div className="guide-premium-shell relative min-w-0 bg-[var(--brand-cream)]">
        <div className="w-full max-w-[var(--content-max)] mx-auto px-[var(--content-pad)] pb-16">
          <ContentPage
            articleClassName="content-page--premium-guide"
            enablePremiumGuideSurfaces
            eyebrow="Information"
            title="OMARA Code of Conduct for registered migration agents"
            intro="This page summarises publicly available information about the OMARA Code of Conduct for people seeking authorised migration help. MinRosh Migration is an independent migration information and education support service. We are not registered migration agents and are not regulated by OMARA. MinRosh is not a registered migration agent."
            alertBanner={{
              title: "Last reviewed 2 Jan 2027",
              body: "Code standards and OMARA guidance can change. Always check the linked official OMARA and Home Affairs pages.",
            }}
            heroImage={{
              src: "/images/hero-brisbane-river-cbd-hd.jpg",
              alt: "Brisbane river and city skyline",
            }}
            breadcrumbs={[
              { href: "/", label: "Home" },
              { href: PATH, label: "OMARA Code of Conduct" },
            ]}
            officialResources={[
              {
                label: "OMARA — Code of Conduct",
                href: "https://www.mara.gov.au/tools-for-registered-agents/code-of-conduct",
              },
              {
                label: "Search the Register of Migration Agents",
                href: "https://portal.mara.gov.au/search-the-register-of-migration-agents/",
              },
              {
                label: "Home Affairs — Using a migration agent",
                href: "https://immi.homeaffairs.gov.au/help-support/who-can-help-with-your-application/using-a-migration-agent",
              },
              {
                label: "Federal Register — F2026L01744 (Dec 2026 amendment)",
                href: "https://www.legislation.gov.au/F2026L01744/asmade",
              },
            ]}
            currentPath={PATH}
            sections={sections}
            faq={faq}
            related={[
              {
                href: "/updates/migration-agents-code-of-conduct-december-2026",
                title: "Code of Conduct changes (Dec 2026)",
              },
              {
                href: "/migration-questions/migration-agents",
                title: "Migration agent questions",
              },
              {
                href: "/immigration-lawyer-australia-vs-registered-migration-agent-guide",
                title: "Lawyer vs registered migration agent",
              },
              {
                href: "/visa-refusal-help-australia-art-review-guide",
                title: "Visa refusal and ART review",
              },
              { href: "/contact", title: "Contact MinRosh" },
              { href: "/information-finder", title: "Official Information Finder" },
            ]}
            belowHero={<CodeQuickFacts />}
          />
        </div>
      </div>
    </SiteShell>
  );
}
