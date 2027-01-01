import data from "../data/migration-questions.json";

export function getMigrationQuestionsHub() {
  return data.hub;
}

export function getMigrationQuestionTopics() {
  return Array.isArray(data.topics) ? data.topics : [];
}

export function getMigrationQuestionTopic(slug) {
  const key = String(slug || "").trim();
  return getMigrationQuestionTopics().find((topic) => topic.slug === key) || null;
}

export function migrationQuestionTopicSlugs() {
  return getMigrationQuestionTopics().map((topic) => topic.slug);
}

/** Flat search index for client-side filtering. */
export function migrationQuestionsSearchIndex() {
  const rows = [];
  for (const topic of getMigrationQuestionTopics()) {
    for (const item of topic.questions || []) {
      rows.push({
        id: item.id || `${topic.slug}-${item.question}`,
        question: item.question,
        answer: item.answer,
        topicSlug: topic.slug,
        topicTitle: topic.title,
        keywords: item.keywords || [],
        href: `/migration-questions/${topic.slug}#${item.id || ""}`,
        guideHref: topic.guideHref,
      });
    }
  }
  return rows;
}

export function migrationQuestionRoutes() {
  return ["/migration-questions", ...migrationQuestionTopicSlugs().map((slug) => `/migration-questions/${slug}`)];
}
