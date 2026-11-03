import Image from "next/image";
import { FAN_CARDS, HERO, REELS_MESSAGE, whatsappHref } from "./content";
import { ExternalLink } from "./kit";

const ORBITS = 16;

export function HeroSection() {
  return (
    <section id="top" className="fan">
      <div className="fan-head">
        <p className="eyebrow">{HERO.eyebrow}</p>
        <h1 className="fan-title">
          {HERO.before}
          <em className="accent">{HERO.accent}</em>
          {HERO.after}
        </h1>
        <p className="fan-sub">{HERO.sub}</p>
        <div className="mt-1 flex flex-wrap items-center justify-center gap-4">
          <ExternalLink href={whatsappHref(REELS_MESSAGE)} className="btn btn-primary">
            Chat on WhatsApp
          </ExternalLink>
          <a href="#reels" className="btn btn-secondary">
            See the reels
          </a>
        </div>
      </div>

      <div className="fan-pivot" aria-hidden="true">
        <div className="fan-wheel">
          {Array.from({ length: ORBITS }, (_, index) => {
            const card = FAN_CARDS[index % FAN_CARDS.length];
            return (
              <div
                key={index}
                className="fan-orbit"
                style={{ transform: `rotateZ(${(index * 360) / ORBITS}deg)` }}
              >
                <div className="fan-card">
                  <Image
                    src={`/covers/${card.image}.webp`}
                    alt=""
                    fill
                    sizes="260px"
                    className="object-cover object-[50%_85%]"
                  />
                  <p className="fan-chip">
                    <b>{card.title}</b>
                    {card.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
