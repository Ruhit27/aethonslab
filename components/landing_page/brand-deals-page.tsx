import { BrandDealsSection } from "./BrandDealsSection";
import { Closer } from "./Closer";
import {
  BRAND_DEAL_MESSAGE,
  BRAND_DEALS_CLOSER,
  BRAND_DEALS_FAQ,
  BRAND_DEALS_HERO,
  MEDIA_KIT_HREF,
  whatsappHref,
} from "./content";
import { FaqSection } from "./FaqSection";
import { ExternalLink } from "./kit";
import { PageHero } from "./PageHero";
import { ResultsSection } from "./ResultsSection";
import { SiteShell } from "./SiteShell";

export default function BrandDealsPage() {
  return (
    <SiteShell>
      <PageHero hero={BRAND_DEALS_HERO}>
        <ExternalLink href={whatsappHref(BRAND_DEAL_MESSAGE)} className="btn btn-primary">
          Ask for rates →
        </ExternalLink>
        <ExternalLink href={MEDIA_KIT_HREF} className="btn btn-secondary">
          Get the media kit
        </ExternalLink>
      </PageHero>
      <BrandDealsSection />
      <ResultsSection />
      <FaqSection faq={BRAND_DEALS_FAQ} />
      <Closer content={BRAND_DEALS_CLOSER} />
    </SiteShell>
  );
}
