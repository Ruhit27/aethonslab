import { Closer } from "./Closer";
import { PRICING_TEASER, REELS_MESSAGE, SERVICES_FAQ, SERVICES_HERO, whatsappHref } from "./content";
import { FaqSection } from "./FaqSection";
import { ExternalLink } from "./kit";
import { PageHero } from "./PageHero";
import { PageTeasers } from "./PageTeasers";
import { ReelsSection } from "./ReelsSection";
import { ServicesSection } from "./ServicesSection";
import { SiteShell } from "./SiteShell";
import { StepsSection } from "./StepsSection";
import { VideoEditingSection } from "./VideoEditingSection";

export default function ServicesPage() {
  return (
    <SiteShell>
      <PageHero hero={SERVICES_HERO}>
        <ExternalLink href={whatsappHref(REELS_MESSAGE)} className="btn btn-primary">
          Chat on WhatsApp →
        </ExternalLink>
        <a href="#services" className="btn btn-secondary">
          See what you get
        </a>
      </PageHero>
      <ServicesSection />
      <ReelsSection />
      <StepsSection />
      <VideoEditingSection />
      <PageTeasers teasers={[PRICING_TEASER]} />
      <FaqSection faq={SERVICES_FAQ} />
      <Closer />
    </SiteShell>
  );
}
