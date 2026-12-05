import Image from "next/image";
import Link from "next/link";
import { BriefForm } from "./BriefForm";
import { CHANNEL_PROOF, CHANNELS, FAQ, PARTNERS, STEPS } from "./content";
import { PaintStroke } from "./PaintStroke";
import { Reels3DStrip } from "./Reels3D";
import { Stamp } from "./Stamp";
import { Title } from "./Title";

const pad = (n: number) => String(n).padStart(2, "0");

/* ---------- A torn paper edge, the same every render (seeded). ---------- */
function tornPath(seed: number) {
  let x = seed;
  const rand = () => ((x = (x * 16807) % 2147483647) / 2147483647);
  const pts: string[] = ["M0 26", "L0 14"];
  for (let px = 0; px <= 1000; px += 4 + rand() * 9) {
    pts.push(`L${px.toFixed(1)} ${(6 + rand() * 9 + (rand() > 0.93 ? 6 : 0)).toFixed(1)}`);
  }
  pts.push("L1000 12", "L1000 26", "Z");
  return pts.join(" ");
}

export function TornEdge({ position, seed }: { position: "top" | "bottom"; seed: number }) {
  return (
    <svg className={`torn torn-${position}`} viewBox="0 0 1000 26" preserveAspectRatio="none" aria-hidden="true">
      <path d={tornPath(seed)} fill="currentColor" />
    </svg>
  );
}

/* ---------- 1b. 3D stories: a strip of our Pixar-style reels, right under the hero ---------- */
export function Reels3DHome() {
  return (
    <section className="sec r3d-home" aria-labelledby="r3d-title">
      <PaintStroke shape="long" className="r3d-home-stroke" scroll />
      <div className="wrap r3d-home-head">
        <div className="sec-head">
          <span className="kicker">3D stories</span>
          <h2 id="r3d-title" className="sec-title">
            <Title text="Characters people stop for" red="stop" />
          </h2>
        </div>
        <Link className="ulink" href="/services/3d-animated-ads">
          3D Animated Story Ads <span className="arr">→</span>
        </Link>
      </div>
      <Reels3DStrip />
    </section>
  );
}

/* ---------- 2. Clients & partners, set like end credits ---------- */
export function Credits() {
  return (
    <section className="credits" aria-labelledby="credits-title">
      <PaintStroke shape="cross" className="credits-stroke" scroll />
      <div className="wrap">
        <div className="credits-head">
          <h2 id="credits-title" className="kicker">Clients &amp; partners</h2>
          <p>The brands we make for and the tools we make with.</p>
        </div>
        <ul className="credits-list">
          {PARTNERS.map((p) => (
            <li key={p.name}>
              <span className="role label">{p.role}</span>
              <span className="who">
                <Image src={p.logo} alt="" width={48} height={48} />
                <span>{p.name}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 3. Our channels are the proof (the paper section) ---------- */
export function ChannelProof() {
  return (
    <section className="proof" aria-labelledby="proof-title">
      <TornEdge position="top" seed={42} />
      <div className="wrap">
        <div className="proof-head">
          <h2 id="proof-title" className="sec-title">
            Our channels
            <br />
            are the <span className="red-word">proof</span>
          </h2>
          <div>
            <p>
              We&apos;re three creators who test everything on our own channels first. We grew all three from zero.
            </p>
            <div className="handles">
              {CHANNELS.map((c) => (
                <span key={c} className="label">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
        {CHANNEL_PROOF.some((row) => !row.value.startsWith("[")) && (
        <ul className="ledger">
          {CHANNEL_PROOF.filter((row) => !row.value.startsWith("[")).map((row, i) => (
            <li key={row.label}>
              <span className="label">{pad(i + 1)}</span>
              <span className="num">
                {i === 0 && <PaintStroke shape="scrub" tone="red" scroll />}
                {row.value}
              </span>
              <span className="what">{row.label}</span>
            </li>
          ))}
        </ul>
        )}
      </div>
      <TornEdge position="bottom" seed={7} />
    </section>
  );
}

/* ---------- 5. How it works, as a call sheet ---------- */
export function HowItWorks() {
  return (
    <section className="sec how" aria-labelledby="how-title">
      <PaintStroke shape="long" className="how-stroke" scroll />
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Call sheet</span>
          <h2 id="how-title" className="sec-title">
            <Title text="How it works" />
          </h2>
        </div>
        <div className="callsheet" role="table" aria-label="How it works">
          <div className="callsheet-head label" role="row">
            <span role="columnheader">Scene</span>
            <span role="columnheader">When</span>
            <span role="columnheader">What happens</span>
            <span role="columnheader" className="c-get">You get</span>
          </div>
          {STEPS.map((s, i) => (
            <div className="callsheet-row" role="row" key={s.title}>
              <span className="sc" role="cell">
                {i === 2 && <PaintStroke shape="dab" tone="red" scroll />}
                {pad(i + 1)}
              </span>
              <span className="when" role="cell">{s.when}</span>
              <div role="cell">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
              <span className="get" role="cell">{s.get}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. Pricing teaser: no prices ---------- */
export function PricingTeaser() {
  return (
    <section className="terms" aria-labelledby="terms-title">
      <div className="wrap terms-grid">
        <div>
          <h2 id="terms-title" className="kicker">Pricing</h2>
          <p className="terms-line">
            <Title red="Fixed" text="Fixed prices, no day rates. Half up front, half on delivery. Excludes local sales tax." />
          </p>
          <div className="terms-foot">
            <Link className="ulink" href="/pricing">
              See pricing <span className="arr">→</span>
            </Link>
          </div>
        </div>
        <div className="stamp-spot">
          <PaintStroke shape="skim" scroll />
          <Stamp />
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. FAQ (also used on every service page) ---------- */
export function Faq({
  items = FAQ,
  title = "Questions, answered",
  red,
  intro = "Anything else, ask in your brief below and we'll answer it in our reply.",
}: {
  items?: { q: string; a: string }[];
  title?: string;
  red?: string;
  intro?: string;
}) {
  return (
    <section className="sec faq" aria-labelledby="faq-title">
      <PaintStroke shape="fall" className="faq-stroke" scroll />
      <div className="wrap faq-grid">
        <div className="faq-side">
          <span className="kicker">FAQ</span>
          <h2 id="faq-title" className="sec-title">
            <Title text={title} red={red} />
          </h2>
          <p>{intro}</p>
        </div>
        <div className="faq-list">
          {items.map((f, i) => (
            <details className="faq-item" key={f.q} name="faq">
              <summary>
                <span className="label">
                  <PaintStroke shape={(["swipe", "wedge", "dab"] as const)[i % 3]} tone="red" />
                  Q.{pad(i + 1)}
                </span>
                <span className="q">{f.q}</span>
                <span className="pm" aria-hidden="true" />
              </summary>
              <p className="a">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 8. Start a project: the free-samples form ---------- */
export function StartProject() {
  return (
    <section id="start" className="start" aria-labelledby="start-title">
      <div className="wrap start-grid">
        <div className="start-copy">
          <span className="kicker">Start a project</span>
          <h2 id="start-title" className="sec-title">
            <span className="start-seven">
              <PaintStroke shape="swipe" tone="red" scroll />7
            </span>{" "}
            <Title text="free samples" />
          </h2>
          <p className="lede">
            Tell us about your business. Within 2 working days we&apos;ll send 7 images of your real products, free to
            keep. If you like them, we&apos;ll talk about an ad.
          </p>
          <ul className="fine-list">
            <li>No payment details, no obligation</li>
            <li>Made from your own photos, packaging and logo</li>
            <li>For businesses in the UK, US, Australia and Europe</li>
          </ul>
        </div>
        <BriefForm />
      </div>
    </section>
  );
}
