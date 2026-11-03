import { Closer } from "./Closer";
import {
  PRICING_DETAILS,
  PRICING_EDITING,
  PRICING_FAQ,
  PRICING_HERO,
  PRICING_SPONSOR,
  REELS_MESSAGE,
  SERVICES,
  whatsappHref,
} from "./content";
import { FaqSection } from "./FaqSection";
import { ExternalLink, SectionHead, SiteLink } from "./kit";
import { PackagesSection } from "./PackagesSection";
import { PageHero } from "./PageHero";
import { SiteShell } from "./SiteShell";

export default function PricingPage() {
  return (
    <SiteShell>
      <PageHero hero={PRICING_HERO}>
        <ExternalLink href={whatsappHref(REELS_MESSAGE)} className="btn btn-primary">
          Chat on WhatsApp →
        </ExternalLink>
        <a href="#packages" className="btn btn-secondary">
          See the packages
        </a>
      </PageHero>

      <PackagesSection />

      <section className="sec">
        <div className="shell">
          <SectionHead
            eyebrow={PRICING_DETAILS.eyebrow}
            title={PRICING_DETAILS.title}
            lead={PRICING_DETAILS.lead}
          />
          <div className="mt-8 flex max-w-[840px] flex-col gap-7">
            {SERVICES.tabs.map((stage) => (
              <div key={stage.label} className="reveal">
                <h3 className="card-title">{stage.title}</h3>
                <p className="mt-2 text-[length:var(--fs-base)] leading-[1.6] text-ink-2">{stage.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell grid gap-[var(--s5)] md:grid-cols-2">
          {[PRICING_EDITING, PRICING_SPONSOR].map((offer) => {
            const OfferLink = offer.href.startsWith("http") ? ExternalLink : SiteLink;
            return (
              <div key={offer.title} className="reveal">
                <p className="eyebrow">{offer.eyebrow}</p>
                <h2 className="h2">{offer.title}</h2>
                <p className="lead">{offer.body}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {offer.chips.map((chip) => (
                    <span key={chip} className="result-see bg-transparent">
                      {chip}
                    </span>
                  ))}
                </div>
                <OfferLink href={offer.href} className="btn btn-secondary mt-6">
                  {offer.button} →
                </OfferLink>
              </div>
            );
          })}
        </div>
      </section>

      <FaqSection faq={PRICING_FAQ} />
      <Closer />
    </SiteShell>
  );
}
