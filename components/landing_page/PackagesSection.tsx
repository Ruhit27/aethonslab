import { PACKAGES, whatsappHref } from "./content";
import { ExternalLink } from "./kit";

export function PackagesSection() {
  return (
    <section id="packages" className="sec">
      <div className="shell">
        <div className="reveal mb-7 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow">{PACKAGES.eyebrow}</p>
            <h2 className="h2">{PACKAGES.title}</h2>
          </div>
          <p className="mono-note">{PACKAGES.note}</p>
        </div>

        <div className="grid items-stretch gap-[26px] md:grid-cols-3 md:gap-5">
          {PACKAGES.plans.map((plan) => (
            <article
              key={plan.name}
              className="reveal card card-hover relative flex flex-col gap-3 rounded-[var(--r-lg)] p-4 md:p-[18px]"
            >
              {plan.badge && <span className="pkg-badge">{plan.badge}</span>}
              <h3 className="text-[length:var(--fs-h3)] leading-[1.05] tracking-[-0.01em]">{plan.name}</h3>
              <p className="flex items-baseline gap-2.5">
                <span className="font-display text-[length:var(--fs-h2)] font-bold leading-none tracking-[-0.02em]">
                  {plan.price}
                </span>
                <span className="mono-note">/month</span>
              </p>
              <p className="text-[length:var(--fs-xs)] text-ink-2">{plan.cadence}</p>
              <ul className="flex flex-col gap-[7px] text-[length:var(--fs-xs)]">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2">
                    <span className="pkg-star" aria-hidden="true">
                      ✦
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>
              <p className="mt-auto border-t-[1.2px] border-dashed border-ink pt-3 font-mono text-[length:var(--fs-2xs)] text-ink-2">
                {plan.who}
              </p>
              <ExternalLink
                href={whatsappHref(
                  `Hi Aethon Lab! I'm interested in the ${plan.name} package (${plan.price}/month). My product is: `,
                )}
                className="btn btn-secondary mt-3 w-full justify-start"
              >
                Start with {plan.name} →
              </ExternalLink>
            </article>
          ))}
        </div>

        <div className="reveal card mt-7 grid gap-4 p-[var(--pad-card)] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)] md:gap-[var(--s4)]">
          <div className="border-b-[1.5px] border-dashed border-ink pb-3 md:border-r-[1.5px] md:border-b-0 md:pb-0 md:pr-6">
            <h3 className="text-[length:var(--fs-lg)] leading-[1.15]">{PACKAGES.includedTitle}</h3>
            <p className="mt-2 text-[length:var(--fs-sm)] leading-[1.5] text-ink-2">{PACKAGES.includedSub}</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-3.5">
            {PACKAGES.included.map((item) => (
              <li key={item} className="flex items-center gap-3.5 text-[length:var(--fs-xs)] font-medium leading-[1.4]">
                <span className="pkg-check" aria-hidden="true">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
