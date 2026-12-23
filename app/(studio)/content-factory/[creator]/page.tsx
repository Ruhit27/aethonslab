import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BuyButton } from "@/components/content-factory/BuyButton";
import { BUNDLE, CREATORS, FACELESS, creatorBySlug } from "@/components/content-factory/data";
import { CFStamp, CourseCard, Curriculum, Faq, Testimonials, money } from "@/components/content-factory/parts";
import { PaintStroke } from "@/components/site/PaintStroke";
import { TornEdge } from "@/components/site/sections";
import { Title } from "@/components/site/Title";

type Props = { params: Promise<{ creator: string }> };

// Unknown slugs reach the page and call notFound(), so they get the Content Factory 404
// (with dynamicParams = false they'd get the Aethon one instead).
export function generateStaticParams() {
  return CREATORS.map((c) => ({ creator: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = creatorBySlug((await params).creator);
  if (!c) return {};
  return {
    title: c.name,
    description: `${c.pack.name} and ${FACELESS.name}, from ${c.handle}.`,
    alternates: { canonical: `/content-factory/${c.slug}` },
  };
}

export default async function CreatorPage({ params }: Props) {
  const c = creatorBySlug((await params).creator);
  if (!c) notFound();
  const courses = [c.pack, FACELESS];
  const separate = c.pack.price + FACELESS.price;

  return (
    <main>
      {/* 1. Who is selling */}
      <section className="cf-hero" aria-labelledby="cf-title">
        <PaintStroke shape="sweep" className="cf-hero-stroke" />
        <div className="wrap cf-hero-grid">
          <div className="cf-hero-copy">
            <p className="cf-hero-who">
              <Image src={c.avatar} alt="" width={64} height={64} />
              <span className="kicker">{c.handle}</span>
            </p>
            <h1 id="cf-title" className="display cf-hero-title">
              <Title text={`Make reels like ${c.name}`} red={c.red} />
            </h1>
            <p className="cf-hero-intro">{c.intro}</p>
            <a href="#courses" className="btn btn-red btn-lg">
              See the two courses <span className="arr">↓</span>
            </a>
          </div>
          <CFStamp className="cf-hero-stamp" />
        </div>
      </section>

      {/* 2. The two courses, on the paper section */}
      <section id="courses" className="cf-courses" aria-labelledby="courses-title">
        <TornEdge position="top" seed={23} />
        <div className="wrap">
          <div className="sec-head">
            <p className="kicker">Two courses</p>
            <h2 id="courses-title" className="sec-title">
              <Title text="Pick yours or take both" red="both" />
            </h2>
          </div>
          <div className="cf-cards">
            {courses.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i + 1} creatorName={c.name} />
            ))}
          </div>
          <div className="cf-bundle">
            <div>
              <p className="label">Bundle</p>
              <p className="cf-bundle-name">
                {c.pack.name} + {FACELESS.name}
              </p>
              <p className="cf-bundle-note">{BUNDLE.note}</p>
            </div>
            <p className="cf-price cf-bundle-price">
              <PaintStroke shape="dab" tone="red" className="cf-bundle-dab" />
              {money(BUNDLE.price)}
              <span className="label">
                <s>{money(separate)}</s> save {money(separate - BUNDLE.price)}
              </span>
            </p>
            <BuyButton label="Buy both" wide />
          </div>
        </div>
        <TornEdge position="bottom" seed={61} />
      </section>

      {/* 3. What's inside */}
      <section className="sec cf-inside" aria-labelledby="inside-title">
        <div className="wrap">
          <div className="sec-head">
            <p className="kicker">The lessons</p>
            <h2 id="inside-title" className="sec-title">
              <Title text="What's inside" red="inside" />
            </h2>
          </div>
          <div className="cf-curr-grid">
            {courses.map((course) => (
              <Curriculum key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
      <Faq />
    </main>
  );
}
