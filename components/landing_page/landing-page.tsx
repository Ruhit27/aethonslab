import { Closer } from "./Closer";
import { BRAND_DEALS_TEASER, PRICING_TEASER, SERVICES_TEASER } from "./content";
import { FaqSection } from "./FaqSection";
import { HeroSection } from "./HeroSection";
import { PageTeasers } from "./PageTeasers";
import { ProblemsSection } from "./ProblemsSection";
import { ReelsSection } from "./ReelsSection";
import { ResultsSection } from "./ResultsSection";
import { SiteShell } from "./SiteShell";
import { StepsSection } from "./StepsSection";
import { WhySection } from "./WhySection";

export default function LandingPage() {
  return (
    <SiteShell>
      <HeroSection />
      <ResultsSection />
      <ProblemsSection />
      <PageTeasers teasers={[SERVICES_TEASER]} />
      <ReelsSection />
      <WhySection />
      <StepsSection />
      <PageTeasers teasers={[PRICING_TEASER, BRAND_DEALS_TEASER]} />
      <FaqSection />
      <Closer />
    </SiteShell>
  );
}
