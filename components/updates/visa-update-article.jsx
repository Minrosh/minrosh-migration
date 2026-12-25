import Link from "next/link";

function SectionBody({ body }) {
  const blocks = String(body || "")
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  return blocks.map((para, i) => (
    <p key={i} className="mt-3 text-base leading-relaxed text-brand-plum/80 first:mt-0">
      {para}
    </p>
  ));
}

/**
 * Calm, information-only article layout for verified Australian visa-update notes.
 * Footer "Important notice" carries the full compliance boundary — no stacked banners here.
 */
export function VisaUpdateArticle({ article }) {
  return (
    <article className="visa-update-article mx-auto w-full max-w-[720px] min-w-0 px-4 pb-16 pt-2 sm:px-6 md:px-8">
      <header className="visa-update-article__hero">
        <p className="inline-flex rounded-full border border-brand-plum/15 bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-plum">
          {article.country || "Australia"}
        </p>
        {article.category ? (
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-brand-plum/55">
            {article.category}
          </p>
        ) : null}
        <h1 className="mt-3 text-[1.65rem] font-bold leading-tight tracking-tight text-brand-plum [font-family:var(--font-display),Georgia,serif] sm:text-[2rem] md:text-[2.15rem]">
          {article.title}
        </h1>
        <p className="mt-3 text-sm text-brand-plum/60">
          <span>Official update: {article.officialUpdateLabel}</span>
          <span aria-hidden="true"> · </span>
          <span>Summary reviewed: {article.summaryReviewed}</span>
        </p>
        <p className="mt-5 text-base leading-relaxed text-brand-plum/85 sm:text-[1.05rem]">{article.lead}</p>
      </header>

      <section className="mt-8 rounded-[1.5rem] border border-[#E4DCD7] bg-white p-5 shadow-sm sm:p-6" aria-labelledby="key-changes-heading">
        <h2 id="key-changes-heading" className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
          Key changes
        </h2>
        <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-brand-plum/80 sm:text-base">
          {(article.keyChanges || []).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      {(article.sections || []).map((section) => (
        <section key={section.title} className="mt-8 border-t border-[#E4DCD7] pt-8">
          <h2 className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif] sm:text-xl">
            {section.title}
          </h2>
          <div className="mt-3">
            <SectionBody body={section.body} />
          </div>
        </section>
      ))}

      <section
        className="mt-10 rounded-[1.5rem] border border-brand-plum/10 bg-[#F2ECE8]/60 p-5 sm:p-6"
        aria-labelledby="official-sources-heading"
      >
        <h2 id="official-sources-heading" className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
          Official sources
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-brand-plum/70">
          Always verify the current official information before acting.
        </p>
        <ul className="mt-4 list-none space-y-3 pl-0">
          {(article.officialSources || []).map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand-plum underline-offset-2 transition-colors hover:text-brand-rose hover:underline"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <nav className="mt-10 border-t border-[#E4DCD7] pt-8" aria-labelledby="related-pages-heading">
        <h2 id="related-pages-heading" className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
          Related pages
        </h2>
        <ul className="mt-4 grid list-none gap-2 pl-0 sm:grid-cols-2">
          {(article.related || []).map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex min-h-[48px] items-center rounded-2xl border border-brand-plum/10 bg-white px-4 py-3 text-sm font-semibold text-brand-plum transition-colors hover:border-brand-plum/25 hover:text-brand-rose"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
