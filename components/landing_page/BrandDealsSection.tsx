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

        <div className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="reveal card p-[var(--pad-card)]">
            <h3 className="text-[length:var(--fs-lg)]">{BRAND_DEALS.audienceTitle}</h3>
            <div className="mt-4 grid gap-6 sm:grid-cols-3">
              {BRAND_DEALS.audience.map((group) => (
                <div key={group.label} className="flex flex-col gap-2">
                  <h4 className="mono-note">{group.label}</h4>
                  {group.rows.map(([label, value]) => (
                    <div key={label} className="text-[length:var(--fs-xs)]">
                      <div className="flex justify-between gap-2">
                        <span>{label}</span>
                        <span className="font-semibold tabular-nums">{value}%</span>
                      </div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full border border-ink bg-paper">
                        <div className="h-full bg-coral" style={{ width: `${value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <p className="mt-5 border-t-[1.2px] border-dashed border-ink pt-3 text-[length:var(--fs-xs)] leading-[1.5] text-ink-2">
              {BRAND_DEALS.audienceNote}
            </p>
          </div>

          <div className="reveal card flex flex-col gap-4 p-[var(--pad-card)]">
            <h3 className="text-[length:var(--fs-lg)]">{BRAND_DEALS.howTitle}</h3>
            <ul className="flex flex-col gap-3 text-[length:var(--fs-xs)] leading-[1.45]">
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
      </div>
    </section>
  );
}
