import Image from "next/image";
import { HERO_BRISBANE_BLUR_DATA_URL } from "@/lib/marketing/hero-brisbane-blur";
import { TrackedAnchor, TrackedLink } from "../tracked-link";

/** LCP hero: Brisbane River, CBD skyline, CityCat (see `/public/images/hero-brisbane-river-cbd-hd.jpg`). */
const HERO_BRISBANE_IMAGE = {
  src: "/images/hero-brisbane-river-cbd-hd.jpg",
  alt: "Brisbane CBD skyline and Brisbane River view from high-rise",
};

const plumDark = "#1F1020";
const plumMid = "#8B1D41";
const charcoal = "#1F1020";
const iconSoft = "#F5EAF0";

function IconLocationPin({ className = "h-5 w-5", stroke = plumDark }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.35 7-11a7 7 0 10-14 0c0 6.65 7 11 7 11z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="10" r="2.5" stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

function IconBriefcase({ className = "h-[22px] w-[22px]", stroke = plumDark }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="5" y="8" width="14" height="11" rx="2" stroke={stroke} strokeWidth="2" />
      <path d="M9 8V7a2 2 0 012-2h2a2 2 0 012 2v1" stroke={stroke} strokeWidth="2" />
      <path d="M12 12v3" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconShieldCheck({ className = "h-[22px] w-[22px]", stroke = plumDark }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s8-4 8-10V6l-8-3-8 3v5c0 6 8 10 8 10z"
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M9.5 12l2 2 4-4" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconGlobe({ className = "h-5 w-5", stroke = plumDark }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke={stroke} strokeWidth="2" />
      <path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18" stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

function IconPeople({ className = "h-5 w-5", stroke = plumDark }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="9" cy="8" r="3" stroke={stroke} strokeWidth="2" />
      <circle cx="17" cy="9" r="2.5" stroke={stroke} strokeWidth="2" />
      <path
        d="M4 20v-1a4 4 0 014-4h2a4 4 0 014 4v1M14 20v-1a3 3 0 013-3"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconTrustedBadge({ className = "h-5 w-5", stroke = plumDark }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="11" r="6" stroke={stroke} strokeWidth="2" />
      <path d="M12 17v4M9 21h6" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
      <path d="M12 9v2.5" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const FEATURES = [
  {
    title: "Public information",
    text: "Plain-language summaries with official source links",
    Icon: IconBriefcase,
  },
  {
    title: "Clear explanations",
    text: "General information based on publicly available sources — not personalised advice",
    Icon: IconShieldCheck,
  },
];

const TRUST_PILLARS = [
  {
    title: "Brisbane-based",
    body: "Local team with multi-destination information",
    Icon: IconLocationPin,
  },
  {
    title: "Official sources",
    body: "Home Affairs and institutional links first",
    Icon: IconGlobe,
  },
  {
    title: "Category overviews",
    body: "Student, skilled, partner, family information",
    Icon: IconPeople,
  },
  {
    title: "Education support",
    body: "Course enquiry and admissions administration",
    Icon: IconTrustedBadge,
  },
];

/**
 * Premium Brisbane hero: viewport-wide left fog (white → clear), copy in content lane, bottom glass stats bar.
 *
 * @param {{ whatsappHref: string }} props
 */
export function HomeHeroPremium({ whatsappHref }) {
  return (
    <section
      className="home-hero-premium-section home-hero-premium-section--viewport-fit relative flex w-full min-w-0 flex-col overflow-x-clip"
      aria-labelledby="home-hero-heading"
    >
      <div className="relative flex min-h-0 w-full flex-col">
        <div className="pointer-events-none absolute inset-0 z-0">
          <Image
            src={HERO_BRISBANE_IMAGE.src}
            alt={HERO_BRISBANE_IMAGE.alt}
            fill
            className="object-cover object-[center_42%]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 1600px, 100vw"
            decoding="async"
            placeholder="blur"
            blurDataURL={HERO_BRISBANE_BLUR_DATA_URL}
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/[0.04] via-transparent to-black/15 lg:from-transparent lg:to-black/20"
            aria-hidden
          />
        </div>

        {/* Linear white fade + masked blur: strongest at viewport left, clear toward river/CBD center */}
        <div className="home-hero-premium__fog-layer pointer-events-none absolute inset-y-0 z-[1]" aria-hidden>
          <div className="home-hero-premium__fog-gradient h-full w-full" />
        </div>

        <div className="home-hero-premium__content-column relative z-[2] flex min-h-0 w-full flex-col">
          <div className="home-hero-premium__lane mx-auto flex w-full min-w-0 max-w-[var(--content-max)] flex-col px-[var(--content-pad)]">
            <div className="home-hero-premium__upper flex min-h-0 flex-col pb-3 lg:pb-0">
              <div className="home-hero-premium__glass-wrap hero__content home-hero-premium__content-card min-w-0">
                <div className="hero__glass home-hero-premium__glass-inner relative px-0 py-6 sm:py-8 lg:px-0 lg:py-9">
                  <p className="home-hero-premium__badge relative z-10 mb-4 inline-flex max-w-full flex-nowrap items-center gap-2 rounded-full border border-white/45 bg-white/60 px-3 py-2 text-left text-[0.6875rem] font-semibold leading-none shadow-sm sm:mb-7 sm:max-w-[36rem] sm:gap-2.5 sm:px-4 sm:py-3 sm:text-[0.9375rem] backdrop-blur-[20px]">
                    <span
                      className="flex shrink-0 items-center justify-center rounded-full p-1 sm:p-1.5"
                      style={{ backgroundColor: iconSoft }}
                      aria-hidden
                    >
                      <IconLocationPin className="h-3.5 w-3.5 sm:h-[18px] sm:w-[18px]" stroke={plumMid} />
                    </span>
                    <span className="min-w-0 shrink whitespace-nowrap tracking-wide" style={{ color: charcoal }}>
                      <strong className="font-bold" style={{ color: plumMid }}>
                        PUBLIC INFORMATION
                      </strong>
                      <span className="font-semibold"> • CLEAR EXPLANATIONS</span>
                    </span>
                  </p>

                  <h1
                    id="home-hero-heading"
                    className="home-hero-premium__heading relative z-10 max-w-none text-balance font-bold leading-[1.08] tracking-[-0.02em]"
                    style={{ color: plumDark }}
                  >
                    Explore Australian Migration Information with{" "}
                    <span className="font-bold" style={{ color: plumMid }}>
                      Greater Clarity
                    </span>
                  </h1>

                  <p className="relative z-10 mt-3 max-w-xl text-sm leading-relaxed sm:mt-4 sm:text-base" style={{ color: charcoal }}>
                    We organise and explain publicly available information so you can better understand visa
                    categories, official requirements and education options. We do not provide immigration
                    assistance, legal advice or personalised visa recommendations.
                  </p>

                  <div
                    className="home-hero-premium__accent-line mt-3 h-1.5 w-14 rounded-full sm:mt-5 sm:w-16 lg:h-2 lg:w-[4.25rem]"
                    style={{ backgroundColor: plumMid }}
                    aria-hidden
                  />

                  <div className="relative z-10 mt-5 flex max-w-2xl flex-col gap-2.5 sm:mt-7 sm:gap-3">
                    <div className="flex w-full flex-col gap-2.5 lg:flex-row lg:flex-wrap lg:items-stretch">
                      <TrackedLink
                        id="hero-cta-assessment"
                        href="/information-finder"
                        eventName="cta_click"
                        eventParams={{
                          cta_id: "hero_explore_information",
                          cta_location: "home_hero",
                          destination: "/information-finder",
                        }}
                        aria-label="Explore general information"
                        className="home-hero-premium__cta inline-flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white px-7 py-3.5 text-center text-base font-bold text-white shadow-[0_14px_36px_rgba(136,19,55,0.28)] outline-none ring-offset-2 ring-offset-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_18px_44px_rgba(136,19,55,0.35)] focus-visible:ring-2 focus-visible:ring-[#881337]/45 lg:w-auto lg:min-w-[260px]"
                        style={{ backgroundColor: plumMid }}
                      >
                        Explore General Information →
                      </TrackedLink>

                      <TrackedLink
                        id="hero-cta-education"
                        href="/education-course-enquiry"
                        eventName="cta_click"
                        eventParams={{
                          cta_id: "hero_education_enquiry",
                          cta_location: "home_hero",
                          destination: "/education-course-enquiry",
                        }}
                        aria-label="Education course enquiry"
                        className="home-hero-premium__cta home-hero-premium__cta--secondary inline-flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-brand-plum/25 bg-white/90 px-6 py-3 text-center text-sm font-bold text-brand-plum backdrop-blur-sm transition hover:bg-white lg:w-auto lg:min-w-[220px]"
                      >
                        Education Course Enquiry
                      </TrackedLink>
                    </div>

                    <p className="max-w-xl text-sm leading-relaxed" style={{ color: charcoal }}>
                      For personal migration advice or help with a visa application, use a registered migration
                      agent or Australian legal practitioner.
                    </p>

                    <TrackedAnchor
                      id="hero-cta-whatsapp"
                      href={whatsappHref}
                      eventName="whatsapp_clicked"
                      eventParams={{ cta_id: "hero_whatsapp", cta_location: "home_hero", destination: "whatsapp" }}
                      aria-label="Ask a general information question on WhatsApp"
                      className="inline-flex min-h-11 w-fit items-center text-sm font-semibold text-[#881337] underline decoration-[#881337]/35 underline-offset-4 outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-[#881337]/40"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Ask a General Information Question
                    </TrackedAnchor>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="home-hero-premium__lane mx-auto w-full min-w-0 max-w-[var(--content-max)] px-[var(--content-pad)] pb-2">
            <div
              className="home-hero-premium__bottom-bar w-full shrink-0"
              role="region"
              aria-label="Information highlights and trust signals"
            >
              <ul className="home-hero-premium__bottom-bar-list">
                {FEATURES.map((item) => {
                  const FeatureIcon = item.Icon;
                  return (
                    <li
                      key={item.title}
                      className="home-hero-premium__bottom-bar-item"
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full shadow-inner sm:h-10 sm:w-10"
                        style={{ backgroundColor: iconSoft }}
                        aria-hidden
                      >
                        <FeatureIcon className="h-[18px] w-[18px] sm:h-[22px] sm:w-[22px]" stroke={plumMid} />
                      </div>
                      <div className="min-w-0">
                        <p className="home-hero-premium__trust-title">{item.title}</p>
                        <p className="home-hero-premium__trust-body">{item.text}</p>
                      </div>
                    </li>
                  );
                })}
                {TRUST_PILLARS.map((pillar) => {
                  const PillarIcon = pillar.Icon;
                  return (
                    <li
                      key={pillar.title}
                      className="home-hero-premium__bottom-bar-item"
                    >
                      <div
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10"
                        style={{ backgroundColor: iconSoft }}
                        aria-hidden
                      >
                        <PillarIcon className="h-[18px] w-[18px] sm:h-[22px] sm:w-[22px]" stroke={plumMid} />
                      </div>
                      <div className="min-w-0">
                        <p className="home-hero-premium__trust-title">{pillar.title}</p>
                        <p className="home-hero-premium__trust-body">{pillar.body}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
      </div>
    </section>
  );
}
