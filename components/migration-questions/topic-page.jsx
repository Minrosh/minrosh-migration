import Link from "next/link";

/**
 * Topic Q&A list for /migration-questions/<topic>.
 */
export function MigrationQuestionsTopicPage({ topic }) {
  if (!topic) return null;
  return (
    <article className="migration-questions-topic mx-auto w-full max-w-[720px] min-w-0 px-4 pb-16 pt-2 sm:px-6 md:px-8">
      <header>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-plum/55">Migration questions</p>
        <h1 className="mt-3 text-[1.65rem] font-bold leading-tight tracking-tight text-brand-plum [font-family:var(--font-display),Georgia,serif] sm:text-[2rem]">
          {topic.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-brand-plum/85">{topic.intro}</p>
        {topic.guideHref ? (
          <p className="mt-4">
            <Link
              href={topic.guideHref}
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-plum underline-offset-2 transition hover:text-brand-rose hover:underline"
            >
              Read the related guide: {topic.guideTitle || topic.guideHref}
            </Link>
          </p>
        ) : null}
      </header>

      <div className="mt-10 space-y-6">
        {(topic.questions || []).map((item) => (
          <section
            key={item.id || item.question}
            id={item.id || undefined}
            className="scroll-mt-28 rounded-[1.5rem] border border-[#E4DCD7] bg-white p-5 shadow-sm sm:p-6"
            aria-labelledby={`${item.id || "q"}-heading`}
          >
            <h2
              id={`${item.id || "q"}-heading`}
              className="text-base font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif] sm:text-lg"
            >
              {item.question}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-brand-plum/80 sm:text-base">{item.answer}</p>
            {item.officialSource?.href ? (
              <p className="mt-4 text-sm text-brand-plum/70">
                Official source:{" "}
                <a
                  href={item.officialSource.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-semibold text-brand-plum underline-offset-2 hover:text-brand-rose hover:underline"
                >
                  {item.officialSource.label || item.officialSource.href}
                </a>
              </p>
            ) : null}
            {item.relatedGuide?.href ? (
              <p className="mt-2 text-sm text-brand-plum/70">
                Read more:{" "}
                <Link
                  href={item.relatedGuide.href}
                  className="font-semibold text-brand-plum underline-offset-2 hover:text-brand-rose hover:underline"
                >
                  {item.relatedGuide.title || item.relatedGuide.href}
                </Link>
              </p>
            ) : null}
            {item.lastChecked ? (
              <p className="mt-2 text-xs text-brand-plum/50">Last checked: {item.lastChecked}</p>
            ) : null}
          </section>
        ))}
      </div>

      <nav className="mt-10 border-t border-[#E4DCD7] pt-8" aria-label="Related">
        <Link
          href="/migration-questions"
          className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-plum underline-offset-2 hover:text-brand-rose hover:underline"
        >
          ← All migration questions
        </Link>
      </nav>
    </article>
  );
}
