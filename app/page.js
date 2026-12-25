import siteDataStatic from "../data/site.json";
import newsData from "../data/news.json";
import "./home.css";
import { SiteShell } from "../components/site-shell";
import { HomeBelowFold } from "../components/home-below-fold";
import { HomeFinalCta } from "../components/home-final-cta";
import { HomeHeroPremium } from "../components/home/home-hero-premium";
import { HomeQuizEntrySection } from "../components/home/home-quiz-entry-section";
import { getHomePagePreparedData } from "../lib/home-site-data";
import { buildMetadata } from "../lib/seo";

const { siteData, homeHeroWhatsAppHref } = getHomePagePreparedData(siteDataStatic);

export const metadata = buildMetadata({
  title: "MinRosh Migration | General Migration Information & Education Support",
  description:
    "Explore general Australian migration information from publicly available sources and receive education-course enquiry support. MinRosh does not provide immigration assistance or legal advice.",
  path: "/",
  keywords: [
    "Australian migration information",
    "official visa information",
    "education course support",
    "study in Australia information",
    "MinRosh Migration",
  ],
});

export default function HomePage() {
  return (
    <SiteShell siteData={siteData} currentPath="/">
      <div className="relative z-10 w-full min-w-0">
        <HomeHeroPremium whatsappHref={homeHeroWhatsAppHref} />

        <div className="w-full max-w-[var(--content-max)] mx-auto px-[var(--content-pad)]">
          <HomeQuizEntrySection />
          <HomeBelowFold countries={siteData.countries} newsItems={newsData} />
        </div>

        {/* Full-bleed dark CTA into footer — outside content pad so no cream side gutters */}
        <div className="home-final-cta-bleed w-full">
          <HomeFinalCta />
        </div>
      </div>
    </SiteShell>
  );
}
