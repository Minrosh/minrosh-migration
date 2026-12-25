import Link from "next/link";
import Image from "next/image";

/** Stable hub order for international positioning */
const DESTINATION_KEYS = ["australia", "canada", "uk", "nz"];

/** Distinct editorial skyline art — one local asset per destination */
const CARD_MEDIA = {
  australia: {
    src: "/images/destinations/australia.webp",
    alt: "Brisbane River and Brisbane CBD skyline at dusk",
    imgClass: "object-cover object-center",
  },
  canada: {
    src: "/images/destinations/canada.webp",
    alt: "Vancouver harbour and city skyline, Canada",
    imgClass: "object-cover object-center",
  },
  uk: {
    src: "/images/destinations/united-kingdom.webp",
    alt: "London skyline along the River Thames, United Kingdom",
    imgClass: "object-cover object-center",
  },
  nz: {
    src: "/images/destinations/new-zealand.webp",
    alt: "Auckland harbour and city skyline, New Zealand",
    imgClass: "object-cover object-center",
  },
};

export function HomeDestinationCards({ countries }) {
  const cards = DESTINATION_KEYS.map((key) => {
    const c = countries?.[key];
    if (!c?.hubHref) return null;
    return { key, title: c.title, copy: c.copy, href: c.hubHref };
  }).filter(Boolean);

  return (
    <section className="home-section" aria-labelledby="home-destinations-heading">
      <div className="home-band relative isolate mx-auto w-full min-w-0">
        <p className="relative z-10 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-burgundy)]">
          Destination information hubs
        </p>
        <h2
          id="home-destinations-heading"
          className="relative z-10 mt-3 text-center text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl md:text-[2.15rem]"
        >
          Destinations we cover
        </h2>
        <p className="relative z-10 mx-auto mt-4 max-w-3xl text-center text-sm font-medium leading-relaxed text-[var(--muted)] sm:text-base">
          Structured hubs for Australia, Canada, the United Kingdom and New Zealand—whether you are in South Asia,
          elsewhere offshore or already in-country. Always verify current rules on each government immigration site.
        </p>

        <ul className="relative z-10 mt-8 grid min-w-0 list-none grid-cols-1 gap-6 pl-0 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {cards.map((card) => {
            const media = CARD_MEDIA[card.key];
            return (
              <li key={card.key} className="min-w-0">
                <Link
                  href={card.href}
                  className="destination-card group flex h-full min-h-[48px] flex-col overflow-hidden border border-[var(--line)] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--brand-gold)]/40"
                >
                  <div className="relative aspect-[4/3] w-full min-h-[11rem] overflow-hidden bg-[var(--surface-warm)]">
                    <Image
                      src={media.src}
                      alt={media.alt}
                      width={800}
                      height={600}
                      className={`absolute inset-0 h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] ${media.imgClass}`}
                      sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                      loading="lazy"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#1e141b]/60 via-transparent to-transparent opacity-90"
                      aria-hidden
                    />
                    <p className="absolute bottom-3 left-4 right-4 text-lg font-semibold text-white drop-shadow-sm">
                      {card.title}
                    </p>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="flex-1 text-sm font-medium leading-relaxed text-[var(--muted)]">{card.copy}</p>
                    <span className="mt-5 inline-flex min-h-[44px] items-center text-sm font-bold text-[var(--brand-plum)] underline decoration-2 underline-offset-[6px] transition-colors group-hover:text-[var(--brand-plum-hover)]">
                      Explore hub <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
