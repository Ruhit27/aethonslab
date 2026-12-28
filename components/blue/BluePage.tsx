import Link from "next/link";
import { Arrow, Art, Belt, Device, Go, Head, Logo, Wa, Words } from "./bits";
import * as c from "./copy";
import { Dock, Header } from "./Header";
import { HeroPick } from "./HeroPick";
import { ProblemArt } from "./ProblemArt";
import { Rail } from "./Rail";

const ROW_A = [["shop"], ["stops", 1], ["sales"], ["home", 1], ["inbox"], ["book", 1]] as const;
const ROW_B = [["routes"], ["chat", 1], ["stock"], ["shift", 1], ["diary"], ["job", 1]] as const;
const devices = (row: typeof ROW_A | typeof ROW_B) => row.map(([screen, phone]) => <Device key={screen} screen={screen} phone={!!phone} />);

export function BluePage() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="lights" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div className="hero-in">
            <p className="team"><b>{c.hero.team}</b><span>{c.hero.teamNote}</span></p>
            <h1><Words lines={c.hero.title} /></h1>
            <p className="lead"><b>{c.hero.lead[0]}</b>{c.hero.lead[1]}</p>
            <HeroPick />
            <p className="under">
              <Wa><span className="logo wa" aria-hidden="true" /><span className="long">{c.hero.number}</span> {c.whatsapp.display}</Wa>
              <a href="#examples">{c.hero.more}<Arrow /></a>
            </p>
          </div>
          <div className="strip" aria-hidden="true"><Belt>{devices(ROW_A)}{devices(ROW_B)}</Belt></div>
        </section>

        <section className="trust">
          <div className="wrap">
            <div className="vows">
              <div>
                <b>{c.promises.title}</b>
                <a href="#how"><Go>{c.promises.more}</Go></a>
              </div>
              {c.promises.list.map((v) => <div key={v.by}><p>{v.text}</p><small>{v.by}</small></div>)}
            </div>
          </div>
          <p className="rule"><span>{c.promises.tools}</span></p>
          <div className="wrap logos"><Belt slow>{c.connects.map((t) => <Logo key={t.name} tool={t} />)}</Belt></div>
        </section>

        <section className="sec wrap" id="services">
          <Head {...c.services} />
          <ul className="panel three">
            {c.services.list.map((s) => (
              <li key={s.art} className="card glow">
                <Wa text={c.chat.about(s.text)}>
                  <span className="pic"><Art name={s.art} size={900} ratio={900 / 640} sizes="(min-width: 900px) 30vw, 90px" /></span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <span className="tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</span>
                  <Go>{s.more}</Go>
                </Wa>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec wrap">
          <Head {...c.problems} />
          <Rail className="panel five">
            {c.problems.list.map((p) => (
              <li key={p.kind} className="card">
                <ProblemArt kind={p.kind} />
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </Rail>
        </section>

        <section className="sec wrap" id="examples">
          <Head tag={c.examples.tag} title={c.examples.title} lead={c.examples.note}>
            <Wa className="btn">{c.examples.cta}</Wa>
          </Head>
          <Rail className="three cases">
            {c.examples.list.map((e, i) => (
              <li key={e.title}>
                <Wa text={c.chat.about(`something like “${e.title}”`)}>
                  <span className={`scene ${e.scene} at${i % 3}`}><Device screen={e.screen} phone={e.phone} /></span>
                  <small>{e.who}</small>
                  <h3>{e.title}</h3>
                  <p>{e.body}</p>
                  <Go>{c.examples.more}</Go>
                </Wa>
              </li>
            ))}
          </Rail>
        </section>

        <section className="blue" id="about">
          <div className="wrap small">
            <Head {...c.numbers}><Wa className="btn white">{c.numbers.cta}<Arrow /></Wa></Head>
            <ul className="nums">
              {c.numbers.list.map((n) => (
                <li key={n.art} className={n.art}>
                  <Art name={n.art} size={900} sizes="(min-width: 900px) 34vw, 50vw" />
                  <b>{n.big}</b>
                  <span>{n.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sec wrap small vow">
          <Head {...c.promise} />
          <ul className="two">
            {c.promise.list.map((p) => (
              <li key={p.art}>
                <span className="tile"><Art name={p.art} sizes="180px" /></span>
                <div><h3>{p.title}</h3><p>{p.body}</p></div>
              </li>
            ))}
          </ul>
        </section>

        <section className="versus">
          <div className="wrap">
            <Head {...c.versus} />
            <table>
              <thead>
                <tr><td /><th scope="col">{c.versus.them}</th><th scope="col">{c.versus.us}</th></tr>
              </thead>
              <tbody>
                {c.versus.rows.map((r) => (
                  <tr key={r.label}><th scope="row">{r.label}</th><td data-who={c.versus.them}>{r.them}</td><td data-who={c.versus.us}>{r.us}</td></tr>
                ))}
              </tbody>
            </table>
            <Wa className="btn white">{c.versus.cta}</Wa>
          </div>
        </section>

        <section className="show">
          <div className="tilt" aria-hidden="true">
            <Belt slow>{devices(ROW_A)}{devices(ROW_B)}</Belt>
            <Belt slow back>{devices(ROW_B)}{devices(ROW_A)}</Belt>
          </div>
          <div className="wrap head">
            <div>
              <h2><Words lines={c.screens.title} /></h2>
              <p className="lead">{c.screens.lead}</p>
            </div>
            <Wa className="btn">{c.screens.cta}</Wa>
          </div>
        </section>

        <section className="sec wrap small openers">
          <Head {...c.openers} />
          <div className="wall">
            {c.openers.columns.map((column, i) => (
              <div key={i} className={i === 1 ? "col back" : "col"}>
                {[0, 1].map((copy) => (
                  <ul key={copy} aria-hidden={copy === 1 || undefined}>
                    {column.map((text) => (
                      <li key={text}><Wa text={text} tabIndex={copy ? -1 : undefined}><span className="msg">{text}</span></Wa></li>
                    ))}
                  </ul>
                ))}
              </div>
            ))}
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

        <section className="sec wrap small">
          <Head {...c.start} />
          <ul className="two ways">
            {c.start.list.map((w) => (
              <li key={w.art}>
                <Wa text={c.chat.about(w.text)}>
                  <div className="txt">
                    <span className="label">{w.label}</span>
                    <h3>{w.title}</h3>
                    <p>{w.body}</p>
                    <Go>{w.more}</Go>
                  </div>
                  <span className="tile"><Art name={w.art} ratio={560 / 640} sizes="260px" /></span>
                </Wa>
              </li>
            ))}
          </ul>
        </section>

        <section className="blue">
          <div className="wrap small">
            <Head tag={c.firsts.tag} title={c.firsts.title} lead={c.firsts.lead} />
            <Rail className="three firsts">
              {c.firsts.list.map((f) => (
                <li key={f.title}>
                  <Wa text={c.chat.about(f.text)}>
                    <span className={`tint ${f.tint}`}><Device screen={f.screen} /></span>
                    <span className="label">{f.who}</span>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                    <Go>{f.more}</Go>
                  </Wa>
                </li>
              ))}
            </Rail>
            <p className="note">{c.firsts.note}</p>
          </div>
        </section>

        <section className="stack" id="tools">
          <div className="wrap small">
            <Head {...c.stack} />
            <ul className="three">
              {c.stack.list.map((g) => (
                <li key={g.title}>
                  <h3>{g.title}</h3>
                  <p>{g.body}</p>
                  <ul>{g.tools.map((t) => <li key={t.name}><Logo tool={t} /></li>)}</ul>
                </li>
              ))}
            </ul>
            <p className="note">{c.stack.note}</p>
          </div>
        </section>

        <section className="sec wrap faq" id="faq">
          <Head {...c.faq} />
          <div>
            {[c.faq.list.slice(0, 4), c.faq.list.slice(4)].map((half, i) => (
              <div key={i}>
                {half.map((f) => (
                  <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="gather">
          <div>
            <h2>{c.gather.title.map((line) => <span className="row" key={line}>{line} </span>)}</h2>
            <div className="bits" aria-hidden="true">
              <div className="g1"><b>{c.gather.cards.ai}</b><span className="mini"><i>{c.gather.ask}</i><i>{c.gather.answer}</i></span></div>
              <div className="g2"><b>{c.gather.cards.web}</b><span><Device screen="sales" /></span></div>
              <div className="g3"><b>{c.gather.cards.auto}</b><span><Art name="loop" ratio={560 / 640} sizes="160px" /></span></div>
              <div className="g4"><b>{c.gather.cards.connect}</b><span className="dotsy">{c.connects.slice(0, 6).map((t) => <Logo key={t.name} tool={t} />)}</span></div>
              <div className="g5"><b>{c.gather.cards.mobile}</b><span><Device screen="stops" phone /></span></div>
            </div>
          </div>
        </section>
      </main>

      <Dock />
      <footer id="contact">
        <div className="wrap">
          <p className="team"><b>{c.hero.team}</b><span>{c.hero.teamNote}</span></p>
          <h2><Words lines={c.footer.title} /></h2>
          <p className="lead">{c.footer.lead}</p>
          <Wa className="btn white">{c.footer.cta}</Wa>
          <div className="cols">
            <div>
              <b>{c.footer.columns.services}</b>
              {c.services.list.map((s) => <Wa key={s.art} text={c.chat.about(s.text)}>{s.title}</Wa>)}
            </div>
            <div>
              <b>{c.footer.columns.page}</b>
              <a href="#examples">{c.nav.examples}</a><a href="#how">{c.nav.how}</a><a href="#tools">{c.nav.tools}</a><a href="#faq">{c.nav.faq}</a>
            </div>
            <div>
              <b>{c.footer.columns.contact}</b>
              <Wa>WhatsApp</Wa><Wa>{c.whatsapp.display}</Wa>
            </div>
            <div>
              <b>{c.footer.columns.languages}</b>
              <Link href="/">{c.footer.english}</Link><Link href="/el" lang="el" hrefLang="el" prefetch={false}>{c.ui.greek}</Link>
            </div>
          </div>
          <p className="legal"><span>© {new Date().getFullYear()} Aethons Lab</span><span>{c.footer.place}</span></p>
        </div>
        <p className="giant" aria-hidden="true">aethonslab</p>
      </footer>
    </>
  );
}
