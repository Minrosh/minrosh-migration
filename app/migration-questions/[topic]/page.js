import { notFound } from "next/navigation";
import { BreadcrumbsNav } from "../../../components/breadcrumbs-nav";
import { MigrationQuestionsTopicPage } from "../../../components/migration-questions/topic-page";
import { SiteShell } from "../../../components/site-shell";
import { StructuredData } from "../../../components/structured-data";
import {
  getMigrationQuestionTopic,
  migrationQuestionTopicSlugs,
} from "../../../lib/migration-questions";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from "../../../lib/seo";
import siteData from "../../../data/site.json";

export function generateStaticParams() {
  return migrationQuestionTopicSlugs().map((topic) => ({ topic }));
}

export async function generateMetadata({ params }) {
  const { topic: topicSlug } = await params;
  const topic = getMigrationQuestionTopic(topicSlug);
  if (!topic) return {};
  return buildMetadata({
    title: topic.metaTitle || `${topic.title} | MinRosh Migration`,
    description: topic.metaDescription || topic.intro,
    path: `/migration-questions/${topic.slug}`,
    keywords: topic.keywords || [],
  });
}

export default async function MigrationQuestionsTopicRoute({ params }) {
  const { topic: topicSlug } = await params;
  const topic = getMigrationQuestionTopic(topicSlug);
  if (!topic) notFound();

  const faqItems = (topic.questions || []).map((item) => ({
    question: item.question,
    answer: item.answer,
  }));

  return (
    <SiteShell siteData={siteData} currentPath={`/migration-questions/${topic.slug}`}>
      <StructuredData
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Migration questions", path: "/migration-questions" },
            { name: topic.title, path: `/migration-questions/${topic.slug}` },
          ]),
          faqJsonLd(faqItems),
        ]}
      />
      <div className="relative min-w-0 bg-[var(--brand-cream)]">
        <div className="w-full max-w-[var(--content-max)] mx-auto px-[var(--content-pad)] pt-4">
          <BreadcrumbsNav
            currentPath={`/migration-questions/${topic.slug}`}
            items={[
              { label: "Home", href: "/" },
              { label: "Migration questions", href: "/migration-questions" },
              { label: topic.title, href: `/migration-questions/${topic.slug}` },
            ]}
          />
        </div>
        <MigrationQuestionsTopicPage topic={topic} />
      </div>
    </SiteShell>
  );
}
