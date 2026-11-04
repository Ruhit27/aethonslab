import { BRAND_DEAL_MESSAGE, BRAND_DEALS, MEDIA_KIT_HREF, whatsappHref } from "./content";
import { ExternalLink, SectionHead } from "./kit";
import { TabPanel } from "./TabPanel";

export function BrandDealsSection() {
  return (
    <section id="brand-deals" className="sec">
      <div className="shell">
        <SectionHead eyebrow={BRAND_DEALS.eyebrow} title={BRAND_DEALS.title} lead={BRAND_DEALS.lead} center />
        <TabPanel tabs={BRAND_DEALS.tabs} label="Brand deal options" />

        <dl className="mt-7 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
          {BRAND_DEALS.stats.map((stat) => (
            <div key={stat.label} className="reveal card flex flex-col-reverse justify-end gap-2 rounded-[var(--r-lg)] p-4">
              <dt className="mono-note">{stat.label}</dt>
              <dd className="font-display text-[length:var(--fs-h2)] font-bold leading-none">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="reveal card mt-7 flex flex-col gap-4 p-[var(--pad-card)]">
          <h3 className="text-[length:var(--fs-lg)]">{BRAND_DEALS.howTitle}</h3>
          <ul className="grid gap-3 text-[length:var(--fs-xs)] leading-[1.45] md:grid-cols-2 md:gap-x-10">
            {BRAND_DEALS.how.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="pkg-check" aria-hidden="true">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mono-note mt-auto">{BRAND_DEALS.ratesNote}</p>
          <div className="flex flex-wrap gap-3.5">
            <ExternalLink href={whatsappHref(BRAND_DEAL_MESSAGE)} className="btn btn-primary">
              Ask for rates
            </ExternalLink>
            <ExternalLink href={MEDIA_KIT_HREF} className="btn btn-secondary">
              Get the media kit
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
