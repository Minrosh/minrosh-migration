import Link from "next/link";

function formatNewsDate(iso) {
  if (!iso) return "";
  try {
    return new Intl.DateTimeFormat("en-AU", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Australia/Brisbane",
    }).format(new Date(`${iso}T12:00:00+10:00`));
  } catch {
    return iso;
  }
}

export function HomeDeferredCarousels({ newsItems = [] }) {
  if (!newsItems.length) return null;

  const featured = newsItems.slice(0, 6);
  const totalCount = Math.max(newsItems.length, featured.length);

  return (
    <section className="home-section relative isolate overflow-x-clip" aria-labelledby="home-updates-heading">
      <div className="home-band relative z-10 mx-auto w-full min-w-0">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">
              Official sources
            </p>
            <h2
              id="home-updates-heading"
              className="mt-2 text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl md:text-3xl"
            >
              Official immigration updates
            </h2>
          </div>
          <Link
            href="/updates"
            className="inline-flex min-h-[48px] touch-manipulation items-center text-sm font-bold text-[var(--brand-plum)] underline decoration-2 underline-offset-8 transition-colors hover:text-[var(--brand-plum-hover)]"
          >
            View all {totalCount} updates <span className="ml-2">→</span>
          </Link>
        </div>

        <ul className="relative z-10 grid min-w-0 list-none grid-cols-1 gap-4 pl-0 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <li key={item.id} className="min-w-0">
              <Link href={item.href} className="group block h-full">
                <div className="flex h-full flex-col border border-[var(--line)] bg-white p-5 transition-colors hover:border-[var(--brand-gold)]/40 sm:p-6">
                  <h3 className="text-base font-bold leading-tight text-[var(--ink)] transition-colors group-hover:text-[var(--brand-plum)]">
                    {item.title}
                  </h3>
                  <p className="mb-4 mt-3 line-clamp-3 flex-1 text-sm font-medium leading-relaxed text-[var(--muted)]">
                    {item.summary}
                  </p>
                  <p className="text-xs font-medium text-[var(--muted)]">
                    <span>{item.country}</span>
                    <span aria-hidden="true"> · </span>
                    <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
                  </p>
                  <div className="mt-4 flex min-h-[44px] items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-plum)]">
                    Read update <span aria-hidden="true">→</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
