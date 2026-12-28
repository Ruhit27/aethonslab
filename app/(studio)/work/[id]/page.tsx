import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { PaintStroke } from "@/components/site/PaintStroke";
import { Title } from "@/components/site/Title";
import { TornEdge } from "@/components/site/sections";
import { Breadcrumb, ClosingCta } from "@/components/site/service-page";
import { isPlaceholder, PROJECTS, projectHref, WORK_FILTERS } from "@/components/site/work";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return {};
  const title = `${p.title} | Work | Aethons Lab`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.id}` },
    openGraph: { title, description: p.summary, url: `/work/${p.id}`, images: [`/work/${p.id}.webp`] },
  };
}

const HERO_STROKES = ["skim", "cross", "sweep", "hook"] as const;
const RESULT_STROKES = ["dab", "wedge", "double"] as const;

const pad = (n: number) => String(n).padStart(2, "0");
const seconds = (rt: string) => rt.split(":").reduce((acc, x) => acc * 60 + Number(x), 0);
const tc = (s: number) => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;

export default async function CaseStudy({ params }: Props) {
  const { id } = await params;
  const i = PROJECTS.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const p = PROJECTS[i];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const tags = p.tags.map((t) => WORK_FILTERS.find((f) => f.slug === t)!.name);
  const dur = seconds(p.runtime);
  const aspect = `a-${p.aspect.replace(":", "x")}`;

  return (
    <>
      <Nav />
      <main>
        <section className="page-hero cs-hero" aria-labelledby="cs-title">
          <PaintStroke shape={HERO_STROKES[i % HERO_STROKES.length]} className={`hero-stroke hero-stroke-${i % 3}`} />
          <div className="wrap">
            <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Work", href: "/work" }, { label: p.title }]} />
            <p className="kicker svc-kicker">
              Case study {pad(i + 1)} of {pad(PROJECTS.length)} <span aria-hidden="true">/</span> {tags.join(" · ")}
            </p>
            <h1 id="cs-title" className="page-title">
              <Title text={p.title} red={p.red} />
            </h1>
            <p className="page-lede">{p.summary}</p>
            <ul className="slate page-slate" aria-label="At a glance">
              <li>
                <span className="take">T1</span>
                <strong>{p.client ? p.client.name : "In-house"}</strong>
                <span>{p.client ? "Client" : "Our own work"}</span>
              </li>
              <li>
                <span className="take">T2</span>
                <strong>
                  {p.aspect} · {p.runtime}
                </strong>
                <span>Format and length</span>
              </li>
              <li>
                <span className="take">T3</span>
                <strong>{p.tools}</strong>
                <span>How we made it</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="cs-film-sec" aria-label="The film">
          <PaintStroke shape="arc" className="stroke-cs" />
          <div className="wrap">
            <div className={`cs-film ${aspect}`}>
              <video src={`/work/${p.id}.mp4`} poster={`/work/${p.id}.webp`} controls playsInline preload="metadata" aria-label={`${p.title}, film`} />
            </div>
            <p className="label cs-film-cap">{p.sound ? "Sound on" : "No sound"} · {p.runtime}</p>
          </div>
        </section>

        <section className="sec cs-notes" aria-label="The project">
          <div className="wrap">
            <dl className="cs-rows">
              <div>
                <dt>
                  <span className="label">01</span> The brief
                </dt>
                <dd>
                  <p>{p.brief}</p>
                </dd>
              </div>
              <div>
                <dt>
                  <span className="label">02</span> What we made
                </dt>
                <dd>
                  <ul className="included">
                    {p.made.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              {/* The result only shows once it's a real number, not a [placeholder]. */}
              {!isPlaceholder(p.result) && (
              <div>
                <dt>
                  <span className="label cs-result-n">
                    <PaintStroke shape={RESULT_STROKES[i % RESULT_STROKES.length]} tone="red" scroll />
                    03
                  </span>{" "}
                  The result
                </dt>
                <dd>
                  <p>{p.result}</p>
                </dd>
              </div>
              )}
            </dl>
          </div>
        </section>

        <section className="contact" aria-labelledby="bts-title">
          <TornEdge position="top" seed={7 + i} />
          <div className="wrap">
            <div className="contact-head">
              <h2 id="bts-title" className="sec-title">
                <Title text="Behind the scenes" />
              </h2>
              <ul className="contact-notes">
                {p.behind.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <ol className={`contact-sheet ${aspect}`} aria-label="Six frames from the film">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <li key={n}>
                  {n === (i % 5) + 2 && <PaintStroke shape="ring" tone="red" className="contact-ring" scroll />}
                  <span className="contact-frame">
                    <Image src={`/work/frames/${p.id}-${n}.webp`} alt={`Frame at ${tc((dur * (n - 0.5)) / 6)}`} fill sizes="(max-width: 640px) 45vw, 16vw" />
                  </span>
                  <span className="contact-tc">
                    {pad(n)}A <span>{tc((dur * (n - 0.5)) / 6)}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <TornEdge position="bottom" seed={19 + i} />
        </section>

        <section className="cs-next" aria-label="Next project">
          <div className="wrap">
            <Link href={projectHref(next)} className="cs-next-link">
              <span className="kicker cs-next-k">Next project</span>
              <span className="cs-next-title">
                <Title text={next.title} red={next.red} />
              </span>
              <span className="cs-next-who label">
                {next.client ? next.client.name : "In-house"} · {next.aspect} · {next.runtime}
              </span>
              <span className="cs-next-poster">
                <Image src={`/work/${next.id}.webp`} alt="" fill sizes="240px" />
              </span>
              <span className="cs-next-go" aria-hidden="true">
                →
              </span>
            </Link>
            <Link className="ulink cs-all" href="/work">
              All work <span className="arr">→</span>
            </Link>
          </div>
        </section>

        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
