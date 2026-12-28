import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { MONTHLY, PRICE_TERMS, PRICES, SERVICE_GROUPS, SERVICES, serviceHref } from "@/components/site/content";
import { PaintStroke } from "@/components/site/PaintStroke";
import { CurrencyPicker, Price, TierSwitch, UsageNote } from "@/components/site/PriceToggle";
import { TornEdge } from "@/components/site/sections";
import { Breadcrumb, ClosingCta } from "@/components/site/service-page";
import { Stamp } from "@/components/site/Stamp";
import { Title } from "@/components/site/Title";

export const metadata: Metadata = {
  title: "Pricing | Aethons Lab",
  description: "One fixed price per service, no day rates. Half up front, half on delivery. Excludes local sales tax.",
  alternates: { canonical: "/pricing" },
};

const pad = (n: number) => String(n).padStart(2, "0");

const GROUP_STROKES = ["sweep", "cross", "hook"] as const;

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="page-hero price-hero" aria-labelledby="pricing-title">
          <PaintStroke shape="skim" className="hero-stroke hero-stroke-2" />
          <div className="wrap">
            <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />
            <h1 id="pricing-title" className="page-title">
              <Title text="Fixed prices" />
            </h1>
            <p className="page-lede">
              One price per service, paid once. No{" "}
              <span className="struck">
                day rates
                <PaintStroke shape="under" tone="red" />
              </span>
              . You know the cost before we start.
            </p>
          </div>
        </section>

        <div className="price-bar">
          <div className="wrap">
            <div className="price-bar-set">
              <span className="label" aria-hidden="true">
                Prices for
              </span>
              <TierSwitch />
            </div>
            <div className="price-bar-set">
              <span className="label" aria-hidden="true">
                Currency
              </span>
              <CurrencyPicker />
            </div>
            <p className="price-bar-note" aria-live="polite">
              <UsageNote />
            </p>
          </div>
        </div>

        {SERVICE_GROUPS.map((g, gi) => (
          <section key={g.id} className="sgroup" aria-labelledby={`p-${g.id}`}>
            <div className="wrap sgroup-grid">
              <div className="sgroup-head">
                <PaintStroke shape={GROUP_STROKES[gi]} className={`sgroup-stroke sgroup-stroke-${(gi + 1) % 3}`} scroll />
                <span className="kicker">Group {pad(gi + 1)}</span>
                <h2 id={`p-${g.id}`} className="sgroup-name">
                  {g.name}
                </h2>
                <p>{g.job}</p>
              </div>
              <ul className="slist plist">
                {SERVICES.filter((s) => s.group === g.id).map((s, si) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s)}>
                      <span className="label">{pad(SERVICES.indexOf(s) + 1)}</span>
                      <span className="slist-main">
                        <span className="slist-t">
                          {s.title}
                          <PaintStroke shape={si % 2 ? "under" : "under2"} tone="red" className="hover-stroke" />
                        </span>
                        <span className="slist-o">{s.outcome}</span>
                      </span>
                      <span className="plist-price">
                        <span className="label">One-off</span>
                        <Price price={PRICES[s.slug]} />
                      </span>
                      <span className="slist-go" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section className="monthly" aria-labelledby="monthly-title">
          <TornEdge position="top" seed={77} />
          <div className="wrap">
            <div className="monthly-head">
              <div className="sec-head">
                <span className="kicker">The only repeat payment</span>
                <h2 id="monthly-title" className="sec-title">
                  <Title text="Monthly content" />
                </h2>
              </div>
              <div className="monthly-price">
                <PaintStroke shape="wedge" tone="red" scroll />
                <Price price={MONTHLY.price} suffix="/mo" />
              </div>
            </div>
            <ul className="ledger monthly-list">
              {MONTHLY.includes.map((x) => (
                <li key={x.what}>
                  <span className="label">Every month</span>
                  <span className="num">{x.n}</span>
                  <span className="what">{x.what}</span>
                </li>
              ))}
            </ul>
            <p className="monthly-cancel">
              <PaintStroke shape="tick" tone="red" scroll />
              Cancel any month.
            </p>
          </div>
          <TornEdge position="bottom" seed={15} />
        </section>

        <section className="sec price-terms" aria-labelledby="price-terms-title">
          <PaintStroke shape="fall" className="faq-stroke" scroll />
          <div className="wrap">
            <div className="price-terms-head">
              <div className="sec-head">
                <span className="kicker">On every job</span>
                <h2 id="price-terms-title" className="sec-title">
                  <Title text="The terms" />
                </h2>
              </div>
              <div className="stamp-spot">
                <PaintStroke shape="drag" scroll />
                <Stamp />
              </div>
            </div>
            <ol className="rules">
              {PRICE_TERMS.map((r, i) => (
                <li key={r.title}>
                  <span className="rules-n">{pad(i + 1)}</span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ClosingCta second="work" />
      </main>
      <Footer />
    </>
  );
}
