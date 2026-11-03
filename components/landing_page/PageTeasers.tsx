import type { Teaser } from "./content";
import { SiteLink } from "./kit";

/** Homepage cards that send people to a page of its own. */
export function PageTeasers({ teasers }: { teasers: Teaser[] }) {
  return (
    <section className="sec">
      <div className={`shell grid gap-7 ${teasers.length > 1 ? "lg:grid-cols-2" : ""}`}>
        {teasers.map((teaser) => (
          <div
            key={teaser.href}
            className="reveal card flex flex-wrap items-center justify-between gap-6 p-[clamp(24px,4vw,56px)]"
          >
            <div className="max-w-[640px]">
              <p className="eyebrow">{teaser.eyebrow}</p>
              <h2 className="h2">{teaser.title}</h2>
              <p className="lead mt-3">{teaser.body}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {teaser.chips.map((chip) => (
                  <span key={chip} className="result-see bg-transparent">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
            <SiteLink href={teaser.href} className="btn btn-primary">
              {teaser.button} →
            </SiteLink>
          </div>
        ))}
      </div>
    </section>
  );
}
