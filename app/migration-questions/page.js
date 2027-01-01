import { BreadcrumbsNav } from "../../components/breadcrumbs-nav";
import { MigrationQuestionsHubClient } from "../../components/migration-questions/hub-client";
import { SiteShell } from "../../components/site-shell";
import { StructuredData } from "../../components/structured-data";
import {
  getMigrationQuestionsHub,
  getMigrationQuestionTopics,
  migrationQuestionsSearchIndex,
} from "../../lib/migration-questions";
import { breadcrumbJsonLd, buildMetadata } from "../../lib/seo";
import siteData from "../../data/site.json";
import Link from "next/link";

const hub = getMigrationQuestionsHub();

export const metadata = buildMetadata({
  title: hub.metaTitle,
  description: hub.metaDescription,
  path: hub.path,
  keywords: ["migration faq", "australia visa questions", "migration questions answered"],
});

export default function MigrationQuestionsHubPage() {
  const topics = getMigrationQuestionTopics();
  const index = migrationQuestionsSearchIndex();

  return (
    <SiteShell siteData={siteData} currentPath="/migration-questions">
      <StructuredData
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Migration questions", path: "/migration-questions" },
        ])}
      />
      <div className="relative min-w-0 bg-[var(--brand-cream)]">
        <div className="w-full max-w-[var(--content-max)] mx-auto px-[var(--content-pad)] pt-4">
          <BreadcrumbsNav
            currentPath="/migration-questions"
            items={[
              { label: "Home", href: "/" },
              { label: "Migration questions", href: "/migration-questions" },
            ]}
          />
        </div>
        <header className="mx-auto w-full max-w-[720px] min-w-0 px-4 pt-2 sm:px-6 md:px-8">
          <h1 className="text-[1.65rem] font-bold leading-tight tracking-tight text-brand-plum [font-family:var(--font-display),Georgia,serif] sm:text-[2rem] md:text-[2.15rem]">
            {hub.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-brand-plum/85">{hub.intro}</p>
        </header>

        <MigrationQuestionsHubClient topics={topics} index={index} mostAsked={hub.mostAsked || []} />

        <section
          aria-labelledby="mq-official-heading"
          className="mx-auto w-full max-w-[720px] min-w-0 px-4 pb-16 sm:px-6 md:px-8"
        >
          <h2
            id="mq-official-heading"
            className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]"
          >
            Official question pages
          </h2>
          <ul className="mt-4 list-none space-y-3 pl-0">
            {(hub.officialPages || []).map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-plum underline-offset-2 hover:text-brand-rose hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-brand-plum/70">
            Looking for company FAQs? See our{" "}
            <Link href="/faq" className="font-semibold underline-offset-2 hover:underline">
              About MinRosh FAQ
            </Link>
            .
          </p>
        </section>
      </div>
    </SiteShell>
  );
}
