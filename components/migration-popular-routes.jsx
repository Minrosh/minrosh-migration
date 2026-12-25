"use client";

import Link from "next/link";
import { useRef } from "react";
import { PublicFileImg } from "./public-file-img";

const ROUTES = [
  {
    href: "/skilled-migration",
    title: "Skilled migration",
    description: "Points-tested subclasses, skills assessment sequencing, and nomination strategy.",
    image: { src: "/images/visual-strip-planning.jpg", alt: "Planning documents and pathway context for skilled migration" },
  },
  {
    href: "/student-visa-australia",
    title: "Student visa",
    description: "Subclass 500 planning with Genuine Student evidence and course alignment.",
    image: { src: "/images/destinations/australia.jpg", alt: "Australian study destination context for student visa planning" },
  },
  {
    href: "/partner-visa-australia",
    title: "Partner & family",
    description: "Relationship evidence and onshore/offshore sequencing for partner pathways.",
    image: { src: "/images/visual-strip-destinations.jpg", alt: "Destination collage — partner and family pathway planning" },
  },
  {
    href: "/employer-sponsored-visas",
    title: "Employer-sponsored",
    description: "Where employer-backed nomination fits alongside your occupation story.",
    image: {
      src: "/images/brochure-passport-compass.png",
      alt: "Passport and compass on a map — employer-sponsored pathway planning",
    },
  },
];

export function MigrationPopularRoutes() {
  const trackRef = useRef(null);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".migration-popular-routes__card");
    const amount = (card?.getBoundingClientRect().width || 280) + 18;
    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section className="migration-popular-routes" aria-labelledby="migration-popular-routes-heading">
      <div className="migration-popular-routes__head">
        <p className="section-label">Popular routes</p>
        <h2 id="migration-popular-routes-heading">Explore pathways often paired with Sri Lanka → Australia planning</h2>
        <p>
          These hubs explain sequencing and evidence habits in plain language. Always confirm current criteria on{" "}
          <a href="https://immi.homeaffairs.gov.au/" target="_blank" rel="noreferrer">
            immi.homeaffairs.gov.au
          </a>{" "}
          before lodging.
        </p>
      </div>

      <div className="migration-popular-routes__shell">
        <button
          type="button"
          className="migration-popular-routes__nav migration-popular-routes__nav--prev"
          aria-label="Previous pathway cards"
          onClick={() => scrollByCard(-1)}
        >
          ‹
        </button>
        <div className="migration-popular-routes__track no-scrollbar" role="list" ref={trackRef}>
          {ROUTES.map((route) => (
            <Link key={route.href} href={route.href} className="migration-popular-routes__card" role="listitem">
              <div className="migration-popular-routes__thumb">
                <PublicFileImg
                  src={route.image.src}
                  alt={route.image.alt}
                  width={640}
                  height={400}
                  className="h-full w-full object-cover"
                  sizes="300px"
                />
              </div>
              <div className="migration-popular-routes__body">
                <h3>{route.title}</h3>
                <p>{route.description}</p>
              </div>
              <span className="migration-popular-routes__cta">Open hub →</span>
            </Link>
          ))}
        </div>
        <button
          type="button"
          className="migration-popular-routes__nav migration-popular-routes__nav--next"
          aria-label="Next pathway cards"
          onClick={() => scrollByCard(1)}
        >
          ›
        </button>
        <div className="migration-popular-routes__fade" aria-hidden />
      </div>

      <div className="migration-popular-routes__grid" role="list">
        {ROUTES.map((route) => (
          <Link key={`grid-${route.href}`} href={route.href} className="migration-popular-routes__card" role="listitem">
            <div className="migration-popular-routes__thumb">
              <PublicFileImg
                src={route.image.src}
                alt={route.image.alt}
                width={640}
                height={400}
                className="h-full w-full object-cover"
                sizes="(max-width: 900px) 50vw, 25vw"
              />
            </div>
            <div className="migration-popular-routes__body">
              <h3>{route.title}</h3>
              <p>{route.description}</p>
            </div>
            <span className="migration-popular-routes__cta">Open hub →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
