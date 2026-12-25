import Link from "next/link";

/** In-page anchors shared by destination hubs (avoids looping section-route tabs). */
const HUB_ANCHORS = [
  { id: "pathways", label: "Pathways" },
  { id: "study", label: "Study" },
  { id: "official-sources", label: "Official sources" },
  { id: "living", label: "Living" },
];

/**
 * Destination hub in-page strip — anchors only (no 9-tab section loop).
 * Works for Australia and non-Australia hubs; section pages link back to hub anchors.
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
        {HUB_ANCHORS.map(({ id, label: anchorLabel }) => (
          <Link
            key={id}
            href={`${hubHref}#${id}`}
            className="destination-section-subnav__link touch-manipulation"
          >
            {anchorLabel}
          </Link>
        ))}
      </div>
    </nav>
  );
}
