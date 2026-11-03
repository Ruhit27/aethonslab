import Image from "next/image";
import { RESULT_CARDS, RESULTS } from "./content";
import { ExternalLink, SectionHead } from "./kit";

export function ResultsSection() {
  return (
    <section id="results" className="sec">
      <div className="shell">
        <SectionHead eyebrow={RESULTS.eyebrow} title={RESULTS.title} lead={RESULTS.lead} />

        <div className="mt-[var(--s4)] grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {RESULT_CARDS.map((card) => (
            <article
              key={card.name}
              className="reveal card card-hover flex flex-col items-center gap-4 p-[var(--pad-card)]"
            >
              <ExternalLink href={card.href} className="result-see">
                {card.linkLabel} →
              </ExternalLink>
              <h3 className="result-head">
                <em className="accent">{card.accent}</em>
                {card.rest}
              </h3>

              <div className="result-box">
                <div className="flex items-center gap-3.5">
                  <span className="relative h-[76px] w-[76px] flex-none overflow-hidden rounded-full border-[1.2px] border-ink bg-sky/30">
                    <Image src={card.image} alt="" fill sizes="76px" className="object-cover object-top" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[length:var(--fs-base)] font-bold leading-tight">
                      {card.name}
                    </span>
                    <span className="mono-note mt-1 block">{card.detail}</span>
                  </span>
                </div>

                <dl className="flex flex-col gap-2 text-[length:var(--fs-sm)]">
                  {card.stats.map((stat) => (
                    <div key={stat.label} className="flex items-baseline justify-between gap-4">
                      <dt className="text-ink-2">{stat.label}</dt>
                      <dd className="font-semibold tabular-nums">{stat.value}</dd>
                    </div>
                  ))}
                </dl>

                <span className="result-chip">{card.chip}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
