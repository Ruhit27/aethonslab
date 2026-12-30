import Image from "next/image";
import Link from "next/link";
import { Arrow, Art, Go, Head, Lights, Wa, Words } from "@/components/blue/bits";
import { chat, whatsapp } from "@/components/blue/copy";
import { Dock } from "@/components/blue/Header";
import { HeroPick } from "@/components/blue/HeroPick";
import { Rail } from "@/components/blue/Rail";
import { AdCard } from "./AdFilm";
import { ads, candle, groups, saree } from "./ads";
import * as c from "./copy";
import { PauseButton, StudioProvider } from "./Player";
import { Stage } from "./Stage";
import "./studio.css";
import { Top } from "./Top";

const Still = ({ name, sizes }: { name: string; sizes: string }) => <Image src={`/ad-studio/${name}.webp`} alt="" fill sizes={sizes} />;

export function AdStudioPage() {
  return (
    <StudioProvider>
      <Top />
      <main id="main" className="ad-studio">
        <section className="hero">
          <Lights />
          <div className="hero-in">
            <p className="team"><b>{c.hero.team}</b><span>{c.hero.teamNote}</span></p>
            <h1><Words lines={c.hero.title} /></h1>
            <p className="lead"><b>{c.hero.lead[0]}</b>{c.hero.lead[1]}</p>
          </div>
          <Stage />
          <div className="hero-in"><HeroPick label={c.hero.pick} picks={c.hero.picks} /></div>
        </section>

        <section className="trust">
          <div className="wrap">
            <div className="vows">
              <div>
                <b>{c.facts.title}</b>
                <a href="#ads"><Go>{c.facts.more}</Go></a>
              </div>
              {c.facts.list.map((f) => <div key={f.by}><p>{f.text}</p><small>{f.by}</small></div>)}
            </div>
          </div>
        </section>

        <section className="sec wrap" id="kinds">
          <Head {...c.kinds} />
          <ul className="panel three">
            {c.kinds.list.map((k) => (
              <li key={k.kind} className="card glow">
                <a href={`#${ads.find((a) => a.kind === k.kind)!.id}`}>
                  <span className="ad-fan">{k.fan.map((id) => <span key={id}><Still name={id} sizes="150px" /></span>)}</span>
                  <h3>{k.title}</h3>
                  <p>{k.body}</p>
                  <span className="tags">{k.tags.map((t) => <span key={t}>{t}</span>)}</span>
                  <Go>{k.more}</Go>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec wrap" id="ads">
          <Head {...c.wall}><PauseButton className="ad-round ad-pause" /></Head>
          <div className="ad-sets">
            {groups.map((g) => (
              <article key={g.id} id={g.id} className="panel ad-set">
                <div className="card glow">
                  <span className="label">{g.label}</span>
                  <h3>{g.title}</h3>
                  <p>{g.body}</p>
                  <Wa text={chat.about(g.ask)}><Go>{c.wall.ask}</Go></Wa>
                </div>
                <Rail className="three">{g.ads.map((a) => <li key={a.id}><AdCard ad={a} /></li>)}</Rail>
              </article>
            ))}
          </div>
        </section>

        <section className="versus ad-photo" id="candles">
          <div className="wrap small">
            <Head {...c.photo}><Wa className="btn white" text={chat.about(c.photo.text)}>{c.photo.cta}<Arrow /></Wa></Head>
            <div className="ad-split">
              <figure>
                <span className="ad-screen"><Still name="candle-photo" sizes="(min-width: 900px) 20vw, 40vw" /></span>
                <figcaption>{c.photo.from}</figcaption>
                <i className="ad-round" aria-hidden="true"><Arrow way="right" /></i>
              </figure>
              <Rail className="three">{candle.map((a) => <li key={a.id}><AdCard ad={a} /></li>)}</Rail>
            </div>
          </div>
        </section>

        <section className="sec wrap small ad-market" id="saree">
          <div>
            <p className="tag">{c.market.tag}</p>
            <h2><Words lines={c.market.title} /></h2>
            <p className="lead">{c.market.lead}</p>
            <blockquote>
              <p lang="bn">{c.market.quote.map((line) => <span className="row" key={line}>{line}</span>)}</p>
              <p className="ad-small">{c.market.meaning}</p>
            </blockquote>
            <Wa className="btn" text={chat.about(c.market.text)}>{c.market.cta}</Wa>
          </div>
          <div className="ad-trio">
            <span className="ad-screen"><Still name="saree-border" sizes="20vw" /></span>
            <AdCard ad={saree} />
            <span className="ad-screen"><Still name="saree-rickshaw" sizes="20vw" /></span>
          </div>
        </section>

        <section className="how wrap" id="how">
          <Head {...c.how} />
          <ol>
            {c.how.list.map((s) => (
              <li key={s.art} className="glow">
                <Art name={s.art} size={200} sizes="64px" />
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="sec wrap faq" id="faq">
          <Head {...c.faq} />
          <div>
            {[c.faq.list.slice(0, 3), c.faq.list.slice(3)].map((half, i) => (
              <div key={i}>
                {half.map((f) => (
                  <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
                ))}
              </div>
            ))}
          </div>
        </section>
      </main>

      <Dock>
        {groups.slice(0, 2).map((g) => <a key={g.id} href={`#${g.id}`}>{g.label}</a>)}
        <Wa className="btn" text={chat.about(c.footer.text)}>{c.nav.cta}</Wa>
        {groups.slice(2).map((g) => <a key={g.id} href={`#${g.id}`}>{g.label}</a>)}
      </Dock>
      <footer id="contact">
        <div className="wrap">
          <p className="team"><b>{c.hero.team}</b><span>{c.hero.teamNote}</span></p>
          <h2><Words lines={c.footer.title} /></h2>
          <p className="lead">{c.footer.lead}</p>
          <Wa className="btn white" text={chat.about(c.footer.text)}>{c.footer.cta}</Wa>
          <div className="cols">
            <div>
              <b>{c.footer.columns.ads}</b>
              {groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.label}</a>)}
              <a href="#candles">{c.footer.candle}</a><a href="#saree">{c.footer.saree}</a>
            </div>
            <div>
              <b>{c.footer.columns.page}</b>
              <a href="#kinds">{c.nav.kinds}</a><a href="#ads">{c.nav.ads}</a><a href="#how">{c.nav.how}</a><a href="#faq">{c.nav.faq}</a>
            </div>
            <div>
              <b>{c.footer.columns.contact}</b>
              <Wa text={chat.about(c.footer.text)}>WhatsApp</Wa><Wa text={chat.about(c.footer.text)}>{whatsapp.display}</Wa>
            </div>
            <div>
              <b>{c.footer.columns.more}</b>
              <Link href="/">{c.footer.more}</Link>
            </div>
          </div>
          <p className="legal"><span>© {new Date().getFullYear()} Aethons Lab</span></p>
        </div>
        <p className="giant ad-giant" aria-hidden="true">ad studio</p>
      </footer>
    </StudioProvider>
  );
}
