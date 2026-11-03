import Image from "next/image";
import { NO_CAMERA, WHY } from "./content";

export function WhySection() {
  return (
    <>
      <section className="sec">
        <div className="shell">
          <div className="reveal flex flex-col items-center text-center">
            <p className="eyebrow">{WHY.eyebrow}</p>
            <h2 className="h2 max-w-[960px]">
              {WHY.before}
              <span className="highlight">{WHY.highlight}</span>
              {WHY.after}
            </h2>
          </div>

          <div className="mt-[var(--s4)] grid gap-3.5 md:grid-cols-3">
            {WHY.cards.map((card) => (
              <article key={card.title} className="reveal card flex flex-col gap-3 p-[var(--pad-card)]">
                <div className="card-img aspect-square">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover"
                    style={{ objectPosition: card.imagePosition }}
                  />
                </div>
                <h3 className="card-title mt-1">{card.title}</h3>
                <p className="card-body">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="shell grid items-start gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div className="reveal">
            <p className="eyebrow">{NO_CAMERA.eyebrow}</p>
            <h2 className="h2">{NO_CAMERA.title}</h2>
            <div className="mt-5 flex flex-col gap-5">
              {NO_CAMERA.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-[length:var(--fs-base)] leading-[1.6] text-ink-2">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <figure className="reveal">
            <div className="card-img aspect-[3/2]">
              <Image
                src={NO_CAMERA.image}
                alt={NO_CAMERA.imageAlt}
                fill
                sizes="(max-width: 767px) 100vw, 45vw"
                className="object-cover object-[50%_56%]"
              />
            </div>
            <figcaption className="mono-note mt-3 text-ink-3">{NO_CAMERA.caption}</figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
