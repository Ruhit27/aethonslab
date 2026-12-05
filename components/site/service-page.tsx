import Image from "next/image";
import Link from "next/link";
import { PaintStroke } from "./PaintStroke";
import { Title } from "./Title";
import { ServicePrice, TierSwitch } from "./PriceToggle";
import { PRICES, SERVICE_GROUPS, SERVICES, serviceHref, type Service } from "./content";
import type { Demo, Spec, Step } from "./service-details";
import { PROJECTS } from "./work";
import { Reels3DStrip } from "./Reels3D";
import { REELS_3D } from "./reels-3d";

const pad = (n: number) => String(n).padStart(2, "0");

export function Breadcrumb({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav className="crumbs kicker" aria-label="Breadcrumb">
      <ol>
        {trail.map((t, i) => (
          <li key={t.label}>
            {t.href ? <Link href={t.href}>{t.label}</Link> : <span aria-current="page">{t.label}</span>}
            {i < trail.length - 1 && <span aria-hidden="true"> / </span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

const HERO_STROKES = ["hook", "sweep", "cross", "arc", "skim"] as const;
const STEP_STROKES = ["wedge", "dab", "swipe"] as const;
const PRICE_STROKES = ["double", "scrub", "slash", "swipe"] as const;

/* ---------- 1. Title, outcome, two calls to action ---------- */
export function ServiceHero({ service, specs }: { service: Service; specs: Spec[] }) {
  const n = SERVICES.indexOf(service) + 1;
  const group = SERVICE_GROUPS.find((g) => g.id === service.group)!;
  return (
    <section className="page-hero svc-hero" aria-labelledby="svc-title">
      <span className="svc-bignum" aria-hidden="true">
        {pad(n)}
      </span>
      <PaintStroke shape={HERO_STROKES[(n - 1) % HERO_STROKES.length]} className={`hero-stroke hero-stroke-${n % 3}`} />
      <div className="wrap">
        <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]} />
        <p className="kicker svc-kicker">
          {group.name} · {group.job} <span aria-hidden="true">/</span> Svc {pad(n)} of {pad(SERVICES.length)}
        </p>
        <h1 id="svc-title" className="page-title">
          <Title text={service.title} red={service.red} />
        </h1>
        <p className="page-lede">{service.outcome}</p>
        <div className="page-ctas">
          <Link className="btn btn-red btn-lg" href="/#start">
            Get 7 Free Samples <span className="arr">→</span>
          </Link>
          <a className="btn btn-ghost btn-lg" href="#pricing">
            See Pricing <span className="arr">→</span>
          </a>
        </div>
        <ul className="slate page-slate" aria-label="At a glance">
          {specs.slice(0, 3).map((s, i) => (
            <li key={s.label}>
              <span className="take">T{i + 1}</span>
              <strong>{s.label}</strong>
              <span>{s.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 2. The demo: before → after. Real examples only; empty frames until then. ---------- */
function Frame({ tag, text, wide }: { tag: string; text: string; wide?: boolean }) {
  return (
    <figure className={`demo-frame${wide ? " is-wide" : ""}`}>
      <div className="demo-gate">
        <i />
        <i />
        <i />
        <i />
        <p className="demo-empty">{text}</p>
      </div>
      <figcaption className="label">{tag}</figcaption>
    </figure>
  );
}

export function DemoSection({ demo }: { demo: Demo }) {
  const heading = {
    ad: "Before and after",
    search: "Before and after",
    web: "A site we built",
    growth: "Before and after",
  }[demo.kind];
  return (
    <section className="sec demo" aria-labelledby="demo-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">The demo</span>
          <h2 id="demo-title" className="sec-title">
            <Title text={heading} />
          </h2>
        </div>
        {demo.kind === "web" ? (
          <div className="demo-row">
            <Frame tag="Live preview" text={demo.before} wide />
          </div>
        ) : (
          <div className="demo-row">
            <Frame tag="Before" text={demo.before} />
            <span className="demo-arrow" aria-hidden="true">
              →
            </span>
            <Frame tag="After" text={demo.after} />
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------- 2b. For the 3D service: our own reels in place of the before/after ---------- */
export function ReelsSection() {
  return (
    <section className="sec demo r3d-sec" aria-labelledby="reels-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">The work</span>
          <h2 id="reels-title" className="sec-title">
            <Title text={`${REELS_3D.length} stories, all ours`} red="ours" />
          </h2>
          <p className="sec-sub">Made for our own pages, @clutch.miles and @oneprompt.fix. Tap a reel to hear it.</p>
        </div>
      </div>
      <Reels3DStrip />
    </section>
  );
}

/* ---------- 3. What you get: a spec sheet ---------- */
export function WhatYouGet({ specs, included }: { specs: Spec[]; included: string[] }) {
  return (
    <section className="sec get" aria-labelledby="get-title">
      <PaintStroke shape="fall" className="get-stroke" scroll />
      <div className="wrap get-grid">
        <div className="sec-head">
          <span className="kicker">Spec sheet</span>
          <h2 id="get-title" className="sec-title">
            <Title text="What you get" />
          </h2>
        </div>
        <div>
          <dl className="spec">
            {specs.map((s) => (
              <div key={s.label}>
                <dt className="label">{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="included">
            {included.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. How it works: three marks on a timeline ---------- */
export function StepsLine({ steps, n = 1 }: { steps: Step[]; n?: number }) {
  return (
    <section className="sec" aria-labelledby="steps-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">How it works</span>
          <h2 id="steps-title" className="sec-title">
            <Title text="Three steps" />
          </h2>
        </div>
        <ol className="timeline">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="tl-n">
                <span>
                  {i === 0 && <PaintStroke shape={STEP_STROKES[n % 3]} tone="red" scroll />}
                  {pad(i + 1)}
                </span>
              </span>
              <span className="tl-tick" aria-hidden="true" />
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 5. Pricing, with the Personal / Business toggle ---------- */
export function ServicePricing({ service }: { service: Service }) {
  return (
    <section id="pricing" className="sec pricing-sec" aria-labelledby="price-title">
      <div className="wrap price-grid">
        <div className="sec-head">
          <span className="kicker">Pricing</span>
          <h2 id="price-title" className="sec-title">
            <Title text="One fixed price" />
          </h2>
          <p className="sec-sub">
            Fixed prices, no day rates. Half up front, half on delivery. Excludes local sales tax.
          </p>
        </div>
        <div className="price-card">
          <div className="price-top">
            <span className="label">{service.title}</span>
            <TierSwitch />
          </div>
          <ServicePrice
            price={PRICES[service.slug]}
            isAd={service.group === "ads"}
            stroke={PRICE_STROKES[SERVICES.indexOf(service) % PRICE_STROKES.length]}
          />
          <Link className="ulink" href="/pricing">
            Every price, in your currency <span className="arr">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Proof: related projects ---------- */
export function Proof({ ids }: { ids: string[] }) {
  const projects = ids.map((id) => PROJECTS.find((w) => w.id === id)).filter((w) => w !== undefined);
  return (
    <section className="sec proof-sec" aria-labelledby="proof-title">
      <PaintStroke shape="long" className="proof-sec-stroke" scroll />
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Proof</span>
          <h2 id="proof-title" className="sec-title">
            <Title text="Related work" />
          </h2>
        </div>
        {projects.length === 0 ? (
          <p className="proof-empty">
            No case study for this one yet. We only show real work, so this space stays empty until there is some.{" "}
            <Link className="ulink" href="/work">
              See all work <span className="arr">→</span>
            </Link>
          </p>
        ) : (
          <ul className="proj-row">
            {projects.map((w) => (
              <li key={w.id}>
                <Link href={`/work/${w.id}`} className="proj">
                  <span className="proj-poster">
                    <Image src={`/work/${w.id}.webp`} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" />
                  </span>
                  <span className="label">
                    {w.client ? w.client.name : "In-house"} · {w.aspect} · {w.runtime}
                  </span>
                  <span className="proj-title">{w.title}</span>
                  <span className="proj-made">{w.tools}</span>
                  <span className="proj-go">
                    Case study <span className="arr">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

/* ---------- 8. Pairs well with ---------- */
export function Pairs({ slugs }: { slugs: string[] }) {
  const list = slugs.map((s) => SERVICES.find((x) => x.slug === s)).filter((s) => s !== undefined);
  return (
    <section className="sec pairs-sec" aria-labelledby="pairs-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Pairs well with</span>
          <h2 id="pairs-title" className="sec-title">
            <Title text="Works well together" />
          </h2>
        </div>
        <ul className="pairs">
          {list.map((s) => (
            <li key={s.slug}>
              <Link href={serviceHref(s)}>
                <span className="label">{pad(SERVICES.indexOf(s) + 1)}</span>
                <span className="pair-t">
                  {s.title}
                  <PaintStroke shape="under" tone="red" className="hover-stroke" />
                </span>
                <span className="pair-o">{s.outcome}</span>
                <span className="pair-go" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 9. Closing call to action ---------- */
export function ClosingCta({ second = "pricing" }: { second?: "pricing" | "work" }) {
  return (
    <section className="closer" aria-labelledby="closer-title">
      <PaintStroke shape="sweep" className="closer-stroke" scroll />
      <div className="wrap closer-grid">
        <h2 id="closer-title" className="closer-line">
          <Title red="free" text="Start with 7 free samples of your real products." />
        </h2>
        <div className="closer-side">
          <p>Within 2 working days, free to keep. If you like them, we&apos;ll talk.</p>
          <div className="page-ctas">
            <Link className="btn btn-red btn-lg" href="/#start">
              Get 7 Free Samples <span className="arr">→</span>
            </Link>
            <Link className="btn btn-ghost btn-lg" href={`/${second}`}>
              {second === "pricing" ? "See Pricing" : "See the Work"} <span className="arr">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

