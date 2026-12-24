import Link from "next/link";
import { DESTINATION_SECTION_IDS, getDestinationSectionLabel } from "@/lib/destination-nav";

/**
 * In-page destination section strip — used after the unified global header so
 * destination hubs keep local section navigation without swapping the site chrome.
 *
 * @param {{ slug: string, name?: string, currentSection?: string | null }} props
 */
export function DestinationSectionSubnav({ slug, name = "", currentSection = null }) {
  const hubHref = `/destinations/${slug}`;
  const label = name ? `${name} sections` : "Destination sections";

  return (
    <nav className="destination-section-subnav" aria-label={label}>
      <div className="destination-section-subnav__inner">
        <Link
          href={hubHref}
          className={`destination-section-subnav__link touch-manipulation ${
            !currentSection ? "is-active" : ""
          }`}
          aria-current={!currentSection ? "page" : undefined}
        >
          Overview
        </Link>
        {DESTINATION_SECTION_IDS.map((id) => {
          const href = `${hubHref}/${id}`;
          const active = currentSection === id;
          return (
            <Link
              key={id}
              href={href}
              className={`destination-section-subnav__link touch-manipulation ${
                active ? "is-active" : ""
              }`}
              aria-current={active ? "page" : undefined}
            >
              {getDestinationSectionLabel(id)}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
