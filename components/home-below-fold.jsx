import { HomeBuyerJourneyStrip } from "./home-buyer-journey-strip";
import { HomeDestinationCards } from "./home-destination-cards";
import { HomeServicesPathways } from "./home-services-pathways";
import { HomePlanningTools } from "./home-planning-tools";
import { HomeTrustSection } from "./home-trust-section";
import { HomeDeferredCarousels } from "./home-deferred-carousels";
import { HomeOfficialSourcesBar } from "./home-official-sources-bar";
import { HomeEducationSupportBand } from "./home-education-support-band";

/**
 * Homepage below-fold order (PR17 IA):
 * Visa categories → Destinations → Education-course support → How MinRosh works →
 * Tools → About & contact → Updates. Closing CTA is rendered outside the padded lane.
 */
export function HomeBelowFold({ countries, newsItems }) {
  return (
    <>
      <HomeServicesPathways />
      <HomeDestinationCards countries={countries} />
      <HomeEducationSupportBand />
      <HomeBuyerJourneyStrip />
      <HomeOfficialSourcesBar />
      <HomePlanningTools />
      <HomeTrustSection />
      <HomeDeferredCarousels newsItems={newsItems} />
    </>
  );
}
