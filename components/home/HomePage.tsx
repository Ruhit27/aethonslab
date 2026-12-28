import { about, contact, faq, hero, how, promise, services, tools, whatsapp } from "./copy";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HeroDemo } from "./HeroDemo";
import { OfflineDemo } from "./OfflineDemo";
import { ReadDemo } from "./ReadDemo";
import { ResizeDemo } from "./ResizeDemo";
import { WhatsAppLink } from "./WhatsAppLink";

export function HomePage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="wrap">
            <h1>
              {hero.title.map((line) => <span key={line}>{line} </span>)}
            </h1>
            <div className="intro">
              <p className="lead">{hero.lead}</p>
              <div className="acts">
                <WhatsAppLink className="btn">{hero.cta}</WhatsAppLink>
                <a className="btn quiet" href="#services">{hero.more}</a>
              </div>
            </div>
            <div className="sky">
              <span className="sun" aria-hidden="true" />
              <HeroDemo />
            </div>
          </div>
        </section>

        <section className="sec wrap" id="services">
          <h2>{services.title}</h2>
          <div className="stack">
            <Service tone="night" copy={services.web}><ResizeDemo /></Service>
            <Service tone="blaze" copy={services.mobile}><OfflineDemo /></Service>
            <Service tone="sunny" copy={services.ai}><ReadDemo /></Service>
          </div>
        </section>

        <section className="wrap tools">
          <div>
            <h2>{tools.title}</h2>
            <p className="lead">{tools.body}</p>
          </div>
          <ul>
            {tools.list.map((tool) => (
              <li key={tool.slug}>
                <span
                  className="logo"
                  aria-hidden="true"
                  style={{ backgroundColor: tool.hex, maskImage: `url(/forward-deployed/logos/${tool.slug}.svg)` }}
                />
                {tool.name}
              </li>
            ))}
          </ul>
        </section>

        <section className="how" id="how">
          <div className="wrap">
            <h2>{how.title}</h2>
            <div className="day">
              <svg className="arc" viewBox="0 0 1200 124" fill="none" aria-hidden="true">
                <path d="M0 120 Q600 -80 1200 120" stroke="#0a1230" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
                <circle className="arc-sun" r="44" fill="#ffce3a" />
              </svg>
              <ol>
                {how.steps.map((step, i) => (
                  <li key={step.title}>
                    <span className="no" aria-hidden="true">{i + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                    <p className="get"><span>{how.get}</span> {step.get}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="wrap promise">
          <div>
            <h2>{promise.title}</h2>
            <p className="lead">{promise.lead}</p>
          </div>
          <dl>
            {promise.points.map((point) => (
              <div key={point.title}>
                <dt>{point.title}</dt>
                <dd>{point.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="sec wrap split" id="about">
          <h2>{about.title}</h2>
          <div>
            <p className="big">{about.big}</p>
            <p className="soft">{about.body}</p>
            <p className="soft">{about.name}</p>
          </div>
        </section>

        <section className="wrap split faq">
          <h2>{faq.title}</h2>
          <div>
            {faq.items.map((item, i) => (
              <details key={item.q} open={i === 0}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <span className="sun" aria-hidden="true" />
          <div className="wrap split">
            <div>
              <h2>{contact.title}</h2>
              <p className="lead">{contact.lead}</p>
            </div>
            <div>
              <ul className="choices">
                {contact.choices.map((choice) => (
                  <li key={choice.label}>
                    <WhatsAppLink message={choice.message}>{choice.label}</WhatsAppLink>
                  </li>
                ))}
              </ul>
              <p className="number">{contact.number} <b>{whatsapp.display}</b></p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function Service({ tone, copy, children }: {
  tone: "night" | "blaze" | "sunny";
  copy: { title: string; body: string; examples: string[]; try: string };
  children: React.ReactNode;
}) {
  return (
    <article className={`panel ${tone}`}>
      <div className="txt">
        <h3>{copy.title}</h3>
        <p>{copy.body}</p>
        <ul>
          {copy.examples.map((example) => <li key={example}>{example}</li>)}
        </ul>
      </div>
      <div className="play">
        <p className="try">{copy.try}</p>
        {children}
      </div>
    </article>
  );
}
