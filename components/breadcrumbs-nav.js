import Link from "next/link";

/** @param {string | undefined} p */
export function normalizePathname(p) {
  if (!p) return "";
  let s = String(p).trim().split("#")[0];
  if (s.length > 1 && s.endsWith("/")) s = s.slice(0, -1);
  return s;
}

/**
 * Accessible breadcrumb trail: last segment is plain text when it matches `currentPath` or `current: true`.
 * Separators sit after each preceding crumb so "/" never wraps onto its own line.
 * @param {{ items: Array<{ label: string; href?: string; current?: boolean }>; currentPath?: string; className?: string }} props
 */
export function BreadcrumbsNav({ items, currentPath = "", className = "" }) {
  if (!items?.length) return null;
  const here = normalizePathname(currentPath);
  const navClass = ["breadcrumbs", "mx-auto", "w-full", "min-w-0", "max-w-7xl", "px-4", "sm:px-6", "lg:px-8", className]
    .filter(Boolean)
    .join(" ");

  return (
    <nav className={navClass} aria-label="Breadcrumb">
      <ol className="breadcrumbs__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const href = item.href ? String(item.href).trim() : "";
          const pathMatch = Boolean(here && href && normalizePathname(href) === here);
          const asCurrent = Boolean(item.current) || (isLast && pathMatch) || (isLast && !href);
          const key = `${index}-${item.label}-${href || "here"}`;

          return (
            <li key={key} className={`breadcrumbs__item${isLast ? " breadcrumbs__item--current" : ""}`}>
              {asCurrent ? (
                <span className="breadcrumbs__current" aria-current="page">
                  {item.label}
                </span>
              ) : href ? (
                <Link href={href}>{item.label}</Link>
              ) : (
                <span className="breadcrumbs__current">{item.label}</span>
              )}
              {!isLast ? (
                <span className="breadcrumbs__sep" aria-hidden="true">
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
