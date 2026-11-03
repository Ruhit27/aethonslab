import Image from "next/image";

/** The opening of every page except the homepage: text and buttons beside an image. */
export function PageHero({
  hero,
  children,
}: {
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    note: string;
    image: string;
    imageAlt: string;
    imagePosition: string;
  };
  children: React.ReactNode;
}) {
  return (
    <section className="sec">
      <div className="shell grid items-center gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="mt-3 text-[clamp(38px,5vw,64px)] leading-[1.02] tracking-[-0.02em] [text-wrap:balance]">
            {hero.title}
          </h1>
          <p className="mt-4 max-w-[60ch] text-[length:var(--fs-base)] leading-[1.45] text-ink-2">{hero.body}</p>
          <div className="mt-6 flex flex-wrap gap-4">{children}</div>
          <p className="mono-note mt-5 flex items-center gap-2">
            <span className="text-coral" aria-hidden="true">
              ✦
            </span>
            {hero.note}
          </p>
        </div>

        <div className="card-img aspect-[3/2]">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(max-width: 767px) 100vw, 45vw"
            className="object-cover"
            style={{ objectPosition: hero.imagePosition }}
          />
        </div>
      </div>
    </section>
  );
}
