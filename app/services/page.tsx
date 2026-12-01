import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { SERVICE_GROUPS, SERVICES, serviceHref } from "@/components/site/content";
import { Breadcrumb, ClosingCta } from "@/components/site/service-page";

export const metadata: Metadata = {
  title: "Services | Aethon Lab",
  description:
    "Ads to get noticed, search to get found, web and growth to turn attention into customers. Fixed prices, free samples first.",
  alternates: { canonical: "/services" },
};

const pad = (n: number) => String(n).padStart(2, "0");

const HOW_WE_WORK = [
  { title: "Free samples first", body: "7 images of your real products before you pay anything." },
  { title: "Your real products", body: "Built from your photos, packaging and logo. Never stock footage." },
  { title: "Fixed prices", body: "No day rates. Half up front, half on delivery." },
  { title: "Tested on our own channels", body: "We try every format on our own pages before we sell it." },
];

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="page-hero" aria-labelledby="services-title">
          <div className="wrap">
            <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "Services" }]} />
            <h1 id="services-title" className="page-title">
              Services
            </h1>
            <p className="page-lede">
              Ads to get noticed. Search to get found. Web and growth to turn that attention into customers.
            </p>
          </div>
        </section>

        {SERVICE_GROUPS.map((g, gi) => (
          <section key={g.id} className="sgroup" aria-labelledby={`g-${g.id}`}>
            <div className="wrap sgroup-grid">
              <div className="sgroup-head">
                <span className="label">Group {pad(gi + 1)}</span>
                <h2 id={`g-${g.id}`} className="sgroup-name">
                  {g.name}
                </h2>
                <p>{g.job}</p>
              </div>
              <ul className="slist">
                {SERVICES.filter((s) => s.group === g.id).map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s)}>
                      <span className="label">{pad(SERVICES.indexOf(s) + 1)}</span>
                      <span className="slist-main">
                        <span className="slist-t">{s.title}</span>
                        <span className="slist-o">{s.outcome}</span>
                      </span>
                      <span className="slist-price">
                        <span className="label">From</span> $X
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

        <section className="sec" aria-labelledby="how-we-work">
          <div className="wrap">
            <div className="sec-head">
              <span className="label">How we work</span>
              <h2 id="how-we-work" className="sec-title">
                The house rules
              </h2>
            </div>
            <ol className="rules">
              {HOW_WE_WORK.map((r, i) => (
                <li key={r.title}>
                  <span className="label">{pad(i + 1)}</span>
                  <h3>{r.title}</h3>
                  <p>{r.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
