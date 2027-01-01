"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

function matchesQuery(row, q) {
  if (!q) return true;
  const hay = `${row.question} ${row.answer} ${(row.keywords || []).join(" ")} ${row.topicTitle}`.toLowerCase();
  return q.split(/\s+/).filter(Boolean).every((token) => hay.includes(token));
}

/**
 * Client-side search + topic cards for /migration-questions.
 */
export function MigrationQuestionsHubClient({ topics = [], index = [], mostAsked = [] }) {
  const [query, setQuery] = useState("");
  const normalised = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalised) return [];
    return index.filter((row) => matchesQuery(row, normalised)).slice(0, 40);
  }, [index, normalised]);

  return (
    <div className="migration-questions-hub mx-auto w-full max-w-[720px] min-w-0 px-4 pb-16 pt-2 sm:px-6 md:px-8">
      <section aria-labelledby="mq-search-heading" className="mt-2">
        <h2 id="mq-search-heading" className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
          Search questions
        </h2>
        <label className="sr-only" htmlFor="mq-search">
          Search a question, visa or keyword
        </label>
        <input
          id="mq-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a question, visa or keyword (e.g. 485, citizenship test, bridging visa)"
          className="mt-3 w-full min-h-[48px] rounded-2xl border border-[#E4DCD7] bg-white px-4 text-sm text-brand-plum shadow-sm outline-none transition focus:border-brand-plum/40 focus:ring-2 focus:ring-brand-plum/15"
        />
        {normalised ? (
          <ul className="mt-4 list-none space-y-3 pl-0" role="list">
            {results.length === 0 ? (
              <li className="rounded-2xl border border-dashed border-brand-plum/15 bg-white/70 px-4 py-5 text-sm text-brand-plum/70">
                No matching questions. Try another keyword, or browse by topic below.
              </li>
            ) : (
              results.map((row) => (
                <li key={row.id} className="rounded-2xl border border-[#E4DCD7] bg-white px-4 py-4 shadow-sm">
                  <Link
                    href={row.href}
                    className="text-sm font-semibold text-brand-plum underline-offset-2 transition hover:text-brand-rose hover:underline"
                  >
                    {row.question}
                  </Link>
                  <p className="mt-1 text-xs text-brand-plum/55">{row.topicTitle}</p>
                </li>
              ))
            )}
          </ul>
        ) : null}
      </section>

      <section aria-labelledby="mq-topics-heading" className="mt-10">
        <h2 id="mq-topics-heading" className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
          Browse by topic
        </h2>
        <ul className="mt-4 grid list-none gap-3 pl-0 sm:grid-cols-2">
          {topics.map((topic) => (
            <li key={topic.slug}>
              <Link
                href={`/migration-questions/${topic.slug}`}
                className="flex min-h-[88px] flex-col justify-center rounded-[1.25rem] border border-[#E4DCD7] bg-white px-4 py-4 transition hover:border-brand-plum/25 hover:shadow-sm"
              >
                <span className="text-sm font-semibold text-brand-plum">{topic.title}</span>
                <span className="mt-1 text-xs text-brand-plum/55">
                  {(topic.questions || []).length} questions
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {!normalised && mostAsked.length ? (
        <section aria-labelledby="mq-most-asked-heading" className="mt-10">
          <h2 id="mq-most-asked-heading" className="text-lg font-bold text-brand-plum [font-family:var(--font-display),Georgia,serif]">
            Most asked questions
          </h2>
          <ul className="mt-4 list-none space-y-2 pl-0">
            {mostAsked.map((item) => (
              <li key={item.question}>
                <Link
                  href={item.href}
                  className="flex min-h-[48px] items-center rounded-2xl border border-brand-plum/10 bg-[#F2ECE8]/40 px-4 py-3 text-sm font-semibold text-brand-plum transition hover:border-brand-plum/25 hover:text-brand-rose"
                >
                  {item.question}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
