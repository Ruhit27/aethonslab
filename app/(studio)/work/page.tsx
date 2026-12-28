import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { PaintStroke } from "@/components/site/PaintStroke";
import { Title } from "@/components/site/Title";
import { Breadcrumb, ClosingCta } from "@/components/site/service-page";
import { WorkCard } from "@/components/site/WorkCard";
import { activeFilters, FEATURED_ID, PROJECTS, projectHref } from "@/components/site/work";

export const metadata: Metadata = {
  title: "Work | Aethons Lab",
  description: "Brand stories, product ads, social ads and walkthroughs, each with how we made it and who it was for.",
  alternates: { canonical: "/work" },
};

const pad = (n: number) => String(n).padStart(2, "0");

export default async function WorkPage({ searchParams }: { searchParams: Promise<{ type?: string | string[] }> }) {
  const raw = (await searchParams).type;
  const filters = activeFilters();
  const active = filters.find((f) => f.slug === raw) ?? null;

  const featured = PROJECTS.find((p) => p.id === FEATURED_ID)!;
  const shown = active ? PROJECTS.filter((p) => p.tags.includes(active.slug)) : PROJECTS.filter((p) => p !== featured);

  return (
    <>
      <Nav />
      <main>
        <section className="page-hero work-hero" aria-labelledby="work-title">
          <div className="wrap">
            <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Work" }]} />
            <h1 id="work-title" className="page-title">
              <Title text="Work" />
            </h1>
            <div className="work-count">
              <span className="work-count-n">
                <PaintStroke shape="swipe" tone="red" />
                <span>{pad(PROJECTS.length)}</span>
              </span>
              <p>
                projects. Each one shows who it was for, how we made it and what happened. Open any of them for the full case
                study.
              </p>
            </div>
          </div>
        </section>

        <nav className="wfilters" aria-label="Filter work">
          <ul className="wrap">
            <li>
              <Link href="/work" scroll={false} aria-current={active ? undefined : "page"}>
                All <sup>{pad(PROJECTS.length)}</sup>
              </Link>
            </li>
            {filters.map((f) => (
              <li key={f.slug}>
                <Link href={`/work?type=${f.slug}`} scroll={false} aria-current={active?.slug === f.slug ? "page" : undefined}>
                  {f.name} <sup>{pad(f.count)}</sup>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="work-stage">
          <PaintStroke shape="sweep" className="stroke-1" />
          <PaintStroke shape="arc" className="stroke-2" />
          <PaintStroke shape="drag" className="stroke-3" />

          {!active && (
            <section className="featured" aria-labelledby="featured-title">
              <div className="wrap featured-grid">
                <div className="featured-mount">
                  <PaintStroke shape="cross" tone="red" className="featured-stroke" scroll />
                  <div className={`featured-film a-${featured.aspect.replace(":", "x")}`}>
                    <video
                      src={`/work/${featured.id}.mp4`}
                      poster={`/work/${featured.id}.webp`}
                      controls
                      playsInline
                      preload="none"
                      aria-label={`${featured.title}, film`}
                    />
                  </div>
                </div>
                <div className="featured-copy">
                  <span className="kicker">Featured client film</span>
                  {featured.client && (
                    <span className="featured-client">
                      <Image src={featured.client.logo} alt="" width={40} height={40} />
                      {featured.client.name}
                    </span>
                  )}
                  <h2 id="featured-title" className="featured-title">
                    <Title text={featured.title} red={featured.red} />
                  </h2>
                  <p className="featured-sum">{featured.summary}</p>
                  <dl className="featured-spec">
                    <div>
                      <dt className="label">Format</dt>
                      <dd>{featured.aspect}</dd>
                    </div>
                    <div>
                      <dt className="label">Length</dt>
                      <dd>{featured.runtime}</dd>
                    </div>
                    <div>
                      <dt className="label">How</dt>
                      <dd>{featured.tools}</dd>
                    </div>
                  </dl>
                  <Link className="btn btn-ghost btn-lg" href={projectHref(featured)}>
                    Read the case study <span className="arr">→</span>
                  </Link>
                </div>
              </div>
            </section>
          )}

          <section className="wgrid-sec" aria-labelledby="grid-title">
            <div className="wrap">
              <h2 id="grid-title" className="kicker wgrid-head">
                {active ? `${active.name}: ${pad(shown.length)} of ${pad(PROJECTS.length)}` : "More work"}
              </h2>
              <ul className="wgrid">
                {shown.map((p) => (
                  <li key={p.id}>
                    <WorkCard p={p} n={PROJECTS.indexOf(p) + 1} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
