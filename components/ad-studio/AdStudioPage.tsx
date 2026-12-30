import Image from "next/image";
import Link from "next/link";
import { Arrow, Go, Head, Lights, Wa, Words } from "@/components/blue/bits";
import { chat, whatsapp } from "@/components/blue/copy";
import { Dock } from "@/components/blue/Header";
import { HeroPick } from "@/components/blue/HeroPick";
import { Rail } from "@/components/blue/Rail";
import { AdCard, AdCover } from "./AdFilm";
import { ads, groups } from "./ads";
import * as c from "./copy";
import { PauseButton, PlayIcon, StudioProvider } from "./Player";
import { Stage } from "./Stage";
import "./studio.css";
import { Top } from "./Top";

const Still = ({ name, sizes }: { name: string; sizes: string }) => <Image src={`/ad-studio/${name}.webp`} alt="" fill sizes={sizes} />;

const Check = () => <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 10.5 3.5 3.5L15 7" /></svg>;
const Fan = ({ names }: { names: string[] }) => <span className="st-fan">{names.map((n) => <span key={n}><Still name={n} sizes="150px" /></span>)}</span>;

/** The picture above each of the four steps. The necklace goes in as a photo and comes out as an ad. */
const steps = [
  <span key="1" className="st-note"><span className="st-thumb"><Still name="step-photo" sizes="160px" /></span><b>{c.how.say}</b></span>,
  <span key="2" className="st-pick"><Fan names={["perfume-desert-film", "balm-night-film", "sweater-clifftop-film"]} /><b><Check />{c.how.pick}</b></span>,
  <span key="3" className="st-note st-agree">{c.how.checks.map((t) => <span key={t}><i><Check /></i>{t}</span>)}<b>{c.how.yes}</b></span>,
  <span key="4" className="st-mini"><Still name="necklace-luxury-film" sizes="160px" /><i><PlayIcon /></i></span>,
];

export function AdStudioPage() {
  return (
    <StudioProvider>
      <Top />
      <main id="main" className="studio">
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
                <a href="#watch"><Go>{c.facts.more}</Go></a>
              </div>
              {c.facts.list.map((f) => <div key={f.by}><p>{f.text}</p><small>{f.by}</small></div>)}
            </div>
          </div>
        </section>

        <section className="sec wrap" id="kinds">
          <Head {...c.kinds}><Wa className="btn" text={chat.about(c.kinds.text)}>{c.kinds.cta}<Arrow /></Wa></Head>
          <ul className="panel three">
            {c.kinds.list.map((k) => (
              <li key={k.kind} className="card glow">
                <a href={`#${ads.find((a) => a.kind === k.kind)!.id}`}>
                  <Fan names={k.fan} />
                  <h3>{k.title}</h3>
                  <p>{k.body}</p>
                  <span className="tags">{k.tags.map((t) => <span key={t}>{t}</span>)}</span>
                  <Go>{k.more}</Go>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec wrap" id="watch">
          <Head {...c.wall}>
            <nav className="st-jump" aria-label={c.wall.jump}>
              {groups.map((g) => <a key={g.id} href={`#${g.id}`}><span><Still name={`cover-${g.id}`} sizes="72px" /></span>{g.label}</a>)}
            </nav>
            <PauseButton className="st-round st-pause" />
          </Head>
          <div className="st-sets">
            {groups.map((g) => (
              <article key={g.id} id={g.id} className="panel st-set">
                <div className="card glow">
                  <span className="st-cover"><Still name={`cover-${g.id}`} sizes="(min-width: 1241px) 22vw, 92vw" /><span className="label">{g.label}</span></span>
                  <h3>{g.title}</h3>
                  <p>{g.body}</p>
                  <Wa text={chat.about(g.ask)}><Go>{c.wall.ask}</Go></Wa>
                </div>
                <Rail className="three">{g.ads.map((a) => <li key={a.id}><AdCard ad={a} /></li>)}</Rail>
              </article>
            ))}
          </div>
        </section>

        <section className="sec wrap" id="inside">
          <Head {...c.inside} />
          <div className="st-sets">
            {c.inside.list.map((row) => {
              const ad = ads.find((a) => a.id === row.id)!;
              return (
                <article key={row.id} className="panel st-tale">
                  <div className="card glow">
                    <AdCover ad={ad} />
                    <h3>{ad.name}</h3>
                    <p>{row.body}</p>
                    <a href={`#${ad.id}`}><Go>{c.inside.play}</Go></a>
                  </div>
                  <Rail className="st-shots">
                    {row.shots.map((shot) => (
                      <li key={shot.at}>
                        <small>{shot.at}s</small>
                        <span className="st-screen"><Still name={`shot-${row.file}-${shot.at}`} sizes="(min-width: 900px) 13vw, 46vw" /></span>
                        <b>{shot.title}</b>
                        <p>{shot.body}</p>
                      </li>
                    ))}
                  </Rail>
                </article>
              );
            })}
          </div>
        </section>

        <section className="st-tint">
          <div className="sec wrap" id="how">
            <Head {...c.how}><Wa className="btn" text={chat.about(c.how.text)}>{c.how.cta}<Arrow /></Wa></Head>
            <ol className="st-way">
              {c.how.list.map((s, i) => (
                <li key={s.title} className="card">
                  <span className="st-pic" aria-hidden="true">{steps[i]}</span>
                  <h3><i>{i + 1}</i>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="sec wrap faq" id="faq">
          <Head {...c.faq} />
          <div>
            {[c.faq.list.slice(0, 3), c.faq.list.slice(3)].map((half, i) => (
              <div key={i}>
                {half.map((f, n) => (
                  <details key={f.q} open={n === 0}><summary>{f.q}</summary><p>{f.a}</p></details>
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
        {[["necklace-luxury-film", "sweater-clifftop-film"], ["balm-night-film", "perfume-desert-film"]].map((pair) => (
          <span key={pair[0]} className="st-wing" aria-hidden="true">{pair.map((n) => <span key={n}><Still name={n} sizes="190px" /></span>)}</span>
        ))}
        <div className="wrap">
          <p className="team"><b>{c.hero.team}</b><span>{c.hero.teamNote}</span></p>
          <h2><Words lines={c.footer.title} /></h2>
          <p className="lead">{c.footer.lead}</p>
          <Wa className="btn white" text={chat.about(c.footer.text)}>{c.footer.cta}</Wa>
          <div className="cols">
            <div>
              <b>{c.footer.columns.ads}</b>
              {groups.map((g) => <a key={g.id} href={`#${g.id}`}>{g.label}</a>)}
            </div>
            <div>
              <b>{c.footer.columns.page}</b>
              <a href="#kinds">{c.nav.kinds}</a><a href="#watch">{c.nav.ads}</a><a href="#inside">{c.inside.tag}</a><a href="#how">{c.nav.how}</a><a href="#faq">{c.nav.faq}</a>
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
        <p className="giant st-giant" aria-hidden="true">ad studio</p>
      </footer>
    </StudioProvider>
  );
}
