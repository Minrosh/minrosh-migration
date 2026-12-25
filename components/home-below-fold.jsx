import { HomeBuyerJourneyStrip } from "./home-buyer-journey-strip";
import { HomeDestinationCards } from "./home-destination-cards";
import { HomeServicesPathways } from "./home-services-pathways";
import { HomePlanningTools } from "./home-planning-tools";
import { HomeTrustSection } from "./home-trust-section";
import { HomeDeferredCarousels } from "./home-deferred-carousels";
import { HomeFinalCta } from "./home-final-cta";
import { HomeOfficialSourcesBar } from "./home-official-sources-bar";
import { ScopeTransparencyPanel } from "./scope-transparency-panel";

export function HomeBelowFold({ countries, newsItems }) {
  return (
    <>
      <HomeOfficialSourcesBar />
      <HomeBuyerJourneyStrip />
      <HomeDestinationCards countries={countries} />
      <HomeServicesPathways />
      <HomePlanningTools />
      <HomeTrustSection />
      <ScopeTransparencyPanel />
      <HomeDeferredCarousels newsItems={newsItems} />
      <HomeFinalCta />
    </>
  );
}
