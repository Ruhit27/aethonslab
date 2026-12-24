import Image from "next/image";
import { ContactForm } from "./ContactForm";
import { COPY, type Copy, type Locale } from "./copy";
import { Footer } from "./Footer";
import { MONEY } from "./format";
import { Header } from "./Header";
import { OrderDesk } from "./OrderDesk";

type Services = Copy["services"];

export function CompanyPage({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const { hero, services, who, control, how, projects, about, faq, contact, ui } = copy;
  return (
    <>
      <Header nav={copy.nav} ui={ui} locale={locale} />
      <main id="main">
        <section className="hero wrap">
          <div className="hero-head">
            <h1>{hero.title}</h1>
            <div>
              <p className="lead">{hero.lead}</p>
              <div className="acts">
                <a className="btn" href="#contact">{hero.cta}</a>
                <a className="btn quiet" href="#services">{hero.more}</a>
              </div>
            </div>
          </div>
          <OrderDesk copy={copy.desk} locale={locale} />
        </section>

        <section className="sec wrap" id="services">
          <div className="sv-head">
            <h2>{services.title}</h2>
          </div>
          <div className="sv">
            <Service copy={services.automation} demo={services.demo}>
              <InboxScreen screen={services.automation.screen} />
            </Service>
            <Service copy={services.web} demo={services.demo}>
              <ShopScreen screen={services.web.screen} price={MONEY[locale].format(36)} />
            </Service>
            <Service copy={services.systems} demo={services.demo}>
              <StockScreen screen={services.systems.screen} />
            </Service>
            <Service copy={services.agents} demo={services.demo}>
              <AskScreen screen={services.agents.screen} />
            </Service>
          </div>
        </section>

        <section className="sec wrap who">
          <div>
            <h2>{who.title}</h2>
            <p className="lead">{who.lead}</p>
          </div>
          <dl>
            {who.items.map((item) => (
              <div key={item.title}>
                <dt>{item.title}</dt>
                <dd>{item.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="sec navy">
          <div className="wrap">
            <div className="ctl">
              <div>
                <h2>{control.title}</h2>
                <p className="lead">{control.lead}</p>
              </div>
              <div className="lanes">
                <div className="cap">
                  {control.log.title} <span className="demo">{services.demo}</span>
                </div>
                <div className="cols" aria-hidden="true">
                  <span>{control.log.ai}</span>
                  <span>{control.log.team}</span>
                </div>
                <ol>
                  {LOG.map((step, i) => (
                    <li key={i} className={step.lane}>
                      <p>
                        <span className="who-tag">{step.lane === "hu" ? control.log.team : control.log.ai}</span> {control.log.steps[i]}
                      </p>
                      <time>{step.time}</time>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="pts">
              {control.points.map((point) => (
                <div key={point.title}>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sec wrap how" id="how">
          <h2>{how.title}</h2>
          <ol className="stairs">
            {how.steps.map((step, i) => (
              <li key={step.title}>
                <span className="no" aria-hidden="true">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <p className="get">
                  <span>{how.get}</span> {step.get}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="sec white" id="projects">
          <div className="wrap">
            <h2>{projects.title}</h2>
            <div className="pj">
              {PROJECTS.map((project) => (
                <article key={project.id}>
                  <div>
                    <h3>{project.name}</h3>
                    <p>{projects[project.id].body}</p>
                    <a className="lnk" href={project.url} target="_blank" rel="noopener">
                      {projects.visit}
                      <span className="vh">{` ${project.name}, ${ui.newTab}`}</span>
                    </a>
                  </div>
                  <Image
                    src={`/projects/${project.id}.png`}
                    width={1400}
                    height={project.height}
                    sizes="(max-width: 860px) calc(100vw - 40px), (max-width: 1440px) 46vw, 656px"
                    alt={projects[project.id].alt}
                  />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sec wrap abt" id="about">
          <h2>{about.title}</h2>
          <div>
            <p className="big">{about.big}</p>
            <p className="soft">{about.body}</p>
          </div>
        </section>

        <section className="sec wrap abt faq">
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

        <section className="sec wrap abt ct" id="contact">
          <div>
            <h2>{contact.title}</h2>
            <p className="lead">{contact.lead}</p>
          </div>
          <div className="win">
            <div className="bar">{contact.bar}</div>
            <ContactForm copy={contact} needsEn={COPY.en.contact.needs} locale={locale} />
          </div>
        </section>
      </main>
      <Footer copy={copy} />
    </>
  );
}

const PROJECTS = [
  { id: "modoutfit", name: "ModOutfit", url: "https://modoutfit.com/", height: 632 },
  { id: "mysolusy", name: "MySolusy", url: "https://www.mysolusy.com/", height: 555 },
] as const;

/** Who did each step of the demo log, and when. Same order as control.log.steps. */
const LOG = [
  { lane: "ai", time: "09:12" },
  { lane: "ai flag", time: "09:12" },
  { lane: "hu", time: "09:20" },
  { lane: "ai", time: "09:20" },
  { lane: "hu", time: "09:24" },
];

/* The four demo screens. Their numbers are invented, like the names in the copy. */

function Service({ copy, demo, children }: {
  copy: { title: string; body: string; examples: string[]; screen: { title: string } };
  demo: string;
  children: React.ReactNode;
}) {
  return (
    <article>
      <div className="txt">
        <h3>{copy.title}</h3>
        <p>{copy.body}</p>
      </div>
      <div className="win">
        <div className="bar">
          {copy.screen.title} <span className="demo">{demo}</span>
        </div>
        {children}
      </div>
      <ul className="eg">
        {copy.examples.map((example) => (
          <li key={example}>{example}</li>
        ))}
      </ul>
    </article>
  );
}

const FOLDER_COUNTS = [22, 6, 11, 4, 1];

function InboxScreen({ screen }: { screen: Services["automation"]["screen"] }) {
  return (
    <div className="sort">
      <ul className="folders">
        {screen.folders.map((folder, i) => (
          <li key={folder}>
            {folder} <span>{FOLDER_COUNTS[i]}</span>
          </li>
        ))}
      </ul>
      <ul className="msgs">
        {screen.messages.map((message, i) => (
          <li key={message.title}>
            <div>
              <b>{message.title}</b>
              <span className="s">{message.note}</span>
            </div>
            <span className={i === screen.messages.length - 1 ? "tag ask" : "tag ok"}>{message.tag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ShopScreen({ screen, price }: { screen: Services["web"]["screen"]; price: string }) {
  return (
    <>
      <div className="shop">
        <div className="pic">
          <svg width="104" height="96" viewBox="0 0 104 96" fill="none" aria-hidden="true">
            <path d="M44 84H100V66H52" fill="#fff" stroke="#0e1b33" strokeWidth="2" />
            <path d="M66 66v18M83 66v18" stroke="#0e1b33" strokeWidth="2" />
            <circle cx="44" cy="46" r="38" fill="#fff" stroke="#0e1b33" strokeWidth="2" />
            <circle cx="44" cy="46" r="31" stroke="#bcc5cf" />
            <circle cx="44" cy="46" r="25" stroke="#bcc5cf" />
            <circle cx="44" cy="46" r="15" fill="#c9b79a" stroke="#0e1b33" strokeWidth="2" />
            <circle cx="44" cy="46" r="10" fill="#edf0f3" stroke="#0e1b33" strokeWidth="2" />
          </svg>
        </div>
        <div>
          <h4>{screen.product}</h4>
          <p className="price">EUR {price}</p>
          <div className="opts">
            <span className="on">40 mm</span>
            <span>60 mm</span>
            <span>80 mm</span>
          </div>
          <span className="tag ok">{screen.stock}</span>
        </div>
      </div>
      <dl className="counts">
        <div>
          <dt>{screen.shelf}</dt>
          <dd>48</dd>
        </div>
        <div>
          <dt>{screen.site}</dt>
          <dd>48</dd>
        </div>
      </dl>
    </>
  );
}

/** Shelf and count for each row of the stock table. */
const STOCK = [["B2", 14], ["A4", 48], ["A1", 310], ["C3", 96]] as const;

function StockScreen({ screen }: { screen: Services["systems"]["screen"] }) {
  return (
    <>
      <div className="scan">
        <div>
          <span className="soft">{screen.scanned}</span>
          <b>{screen.scannedItem}</b>
          <span className="soft">{screen.scannedNote}</span>
        </div>
        <svg viewBox="0 0 127 46" role="img" aria-label={screen.barcode}>
          <path fill="#0e1b33" d="M0 0h1v34h-1zM4 0h1v34h-1zM6 0h3v34h-3zM10 0h3v34h-3zM14 0h1v34h-1zM16 0h1v34h-1zM18 0h1v34h-1zM20 0h3v34h-3zM26 0h1v34h-1zM28 0h3v34h-3zM32 0h3v34h-3zM36 0h1v34h-1zM38 0h3v34h-3zM44 0h1v34h-1zM46 0h1v34h-1zM48 0h3v34h-3zM52 0h3v34h-3zM56 0h1v34h-1zM58 0h1v34h-1zM62 0h1v34h-1zM64 0h3v34h-3zM68 0h1v34h-1zM70 0h3v34h-3zM74 0h1v34h-1zM78 0h1v34h-1zM80 0h1v34h-1zM82 0h1v34h-1zM86 0h3v34h-3zM90 0h1v34h-1zM92 0h3v34h-3zM96 0h1v34h-1zM98 0h3v34h-3zM104 0h1v34h-1zM106 0h1v34h-1zM108 0h3v34h-3zM112 0h1v34h-1zM116 0h1v34h-1zM118 0h3v34h-3zM122 0h3v34h-3zM126 0h1v34h-1z" />
          <text x="63.5" y="44" textAnchor="middle" fontSize="9" fill="#0e1b33">DEMO42</text>
        </svg>
      </div>
      <table className="stock">
        <thead>
          <tr>
            <th scope="col">{screen.item}</th>
            <th scope="col">{screen.shelf}</th>
            <th scope="col" className="n">{screen.count}</th>
          </tr>
        </thead>
        <tbody>
          {screen.rows.map((row, i) => (
            <tr key={row} className={i === 0 ? "on" : undefined}>
              <td>{row}</td>
              <td>{STOCK[i][0]}</td>
              <td className="n">{STOCK[i][1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

function AskScreen({ screen }: { screen: Services["agents"]["screen"] }) {
  return (
    <div className="chat">
      <div>
        <p className="q">{screen.q1}</p>
        <p className="a">{screen.a1}</p>
        <span className="tag ok">{screen.source}</span>
        <p className="q next">{screen.q2}</p>
        <p className="a">{screen.a2}</p>
        <span className="tag ask">{screen.person}</span>
      </div>
      <div className="src">
        <b>{screen.file}</b>
        <span className="pg">{screen.page}</span>
        <p>
          <b>{screen.heading}</b>
          <mark>{screen.marked}</mark> {screen.rest}
        </p>
      </div>
    </div>
  );
}
