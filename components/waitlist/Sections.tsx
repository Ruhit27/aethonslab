import Image from "next/image";
import {
  avatar,
  BRANDS,
  COMPARE,
  COUNTERS,
  FAQ,
  FOLLOWERS_CHECKED,
  HERO,
  igUrl,
  NAV,
  OFFER_CHECKS,
  PAGES,
  TOP_REEL_URL,
} from "./content";
import {
  BoltIcon,
  CardIcon,
  ChartIcon,
  ChatIcon,
  Check,
  Cross,
  Dash,
  EyeIcon,
  LogoMark,
  PersonIcon,
  Plus,
  VideoIcon,
} from "./icons";
import { AfterJoin, BeforeJoin, JoinForm, JoinedCard } from "./Join";

const fmt = (n: number) => n.toLocaleString("en-US");

export function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <div className="wrap">
        <a className="logo" href="#top">
          <LogoMark />
          Aethon Lab
        </a>
        <div className="nav-links">
          {NAV.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a className="btn sm" href="#join">
            Join waitlist
          </a>
        </div>
      </div>
    </nav>
  );
}

export function Hero({ count }: { count: number | null }) {
  const top = PAGES[0];
  return (
    <header className="hero" id="top">
      <div className="gridbg" aria-hidden="true" />
      <div className="glow a" aria-hidden="true" />
      <div className="glow b" aria-hidden="true" />
      <div className="wrap center">
        <span className="pill">
          <span className="dot" aria-hidden="true" />
          {count !== null ? (
            <span>
              <b>{fmt(count)} creators</b> already on the waitlist
            </span>
          ) : (
            HERO.pillFallback
          )}
        </span>
        <h1>
          {HERO.title} <span className="grad">{HERO.titleAccent}</span>
        </h1>
        <p className="lede">{HERO.lede}</p>

        <div id="join">
          <JoinForm form="top" arrow />
          <AfterJoin>
            <JoinedCard title={HERO.doneTitle} body={HERO.doneBody} />
          </AfterJoin>
          <BeforeJoin>
            <div className="micro">
              <span className="avatars" aria-hidden="true">
                {PAGES.map((p) => (
                  <Image key={p.handle} src={avatar(p.handle)} alt="" width={30} height={30} />
                ))}
              </span>
              <span>{HERO.micro}</span>
            </div>
          </BeforeJoin>
        </div>

        <div className="stage" aria-label="Real results from our pages">
          <div className="phone" aria-hidden="true">
            <div className="screen">
              <div className="row">
                <div className="ring">
                  <Image src={avatar(top.handle)} alt="" width={40} height={40} />
                </div>
                <div style={{ textAlign: "left" }}>
                  <div className="big">@{top.handle}</div>
                  <div className="mini">AI · Claude · Tools</div>
                </div>
              </div>
              <div className="stats3">
                <div>
                  <b>2.9M</b>
                  <span className="mini">top reel</span>
                </div>
                <div>
                  <b>26.6K</b>
                  <span className="mini">followers</span>
                </div>
                <div>
                  <b>99%</b>
                  <span className="mini">new reach</span>
                </div>
              </div>
              <div className="tiles">
                {Array.from({ length: 9 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            </div>
          </div>

          <a className="float f1" href={TOP_REEL_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }}>
            <div className="k">
              <EyeIcon />
              Views on one reel
            </div>
            <div className="v">2,936,864</div>
            <svg className="spark" width="150" height="34" viewBox="0 0 150 34" fill="none" aria-hidden="true">
              <path d="M2 30 L22 26 L40 28 L58 20 L76 22 L94 13 L112 15 L130 6 L148 3" stroke="#ff7a2f" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <div className="float f2">
            <div className="k">
              <CardIcon />
              Brand partner
            </div>
            <div className="v">
              <Image src={BRANDS[0].logo} alt="" width={26} height={26} />
              {BRANDS[0].name}
            </div>
            <div className="up">Linked in our bio</div>
          </div>
          <div className="float f3">
            <div className="k">
              <PersonIcon />
              New followers
            </div>
            <div className="v">+15,745</div>
            <div className="up">1,939 → 17,684 in 3 days</div>
          </div>
          <div className="float f4">
            <div className="k">
              <BoltIcon />
              Views in 4 days
            </div>
            <div className="v">3.4M</div>
            <div className="up">99% from non-followers</div>
          </div>
        </div>
      </div>
    </header>
  );
}

export function BrandStrip() {
  // Repeat the list so the track can loop seamlessly at -50%.
  const items = [...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS];
  return (
    <div className="marquee" aria-label="Brands we've made reels for">
      <div className="marquee-label">Brands we&apos;ve made reels for</div>
      <div className="track">
        {items.map((b, i) => (
          <span className="brand" key={i} aria-hidden={i >= BRANDS.length ? true : undefined}>
            <Image src={b.logo} alt="" width={34} height={34} />
            {b.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Proof() {
  return (
    <section>
      <div className="wrap center">
        <div className="rv">
          <span className="eyebrow">The proof</span>
          <h2 className="h2">
            We don&apos;t teach theory.
            <br />
            <span className="grad">We show our numbers.</span>
          </h2>
        </div>
        <div className="counters rv">
          {COUNTERS.map((c) => (
            <div className="counter" key={c.label}>
              <b
                data-count={c.value}
                data-decimals={c.decimals}
                data-suffix={c.suffix}
                data-prefix={c.prefix ?? ""}
              >
                {(c.prefix ?? "") + c.value.toFixed(c.decimals) + c.suffix}
              </b>
              <span>{c.label}</span>
            </div>
          ))}
        </div>
        <p className="counters-note rv">
          Followers counted on {FOLLOWERS_CHECKED}. Views and growth from @10x.with.ai&apos;s Instagram Insights.
        </p>
      </div>
    </section>
  );
}

export function Compare() {
  return (
    <section className="tight">
      <div className="wrap center">
        <div className="rv">
          <span className="eyebrow">Why this works</span>
          <h2 className="h2">Stop guessing what to post</h2>
        </div>
        <div className="compare rv left">
          <div className="col old">
            <h3>
              <Cross />
              On your own
            </h3>
            <ul>
              {COMPARE.old.map((t) => (
                <li key={t}>
                  <Dash />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="col new">
            <h3>
              <Check size={22} width={2.6} />
              Inside Aethon Lab
            </h3>
            <ul>
              {COMPARE.new.map((t) => (
                <li key={t}>
                  <Check />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Inside() {
  return (
    <section id="inside" className="tight">
      <div className="wrap center">
        <div className="rv">
          <span className="eyebrow">What&apos;s inside</span>
          <h2 className="h2">
            Everything you get <span className="grad">as a member</span>
          </h2>
          <p className="sub">Five modules, the tools we use every day, and a room full of people growing with you.</p>
        </div>
        <div className="bento left">
          <div className="cell c4 rv">
            <span className="num">01</span>
            <h3>The AI content system</h3>
            <p>How we script, make and edit reels with AI, so one person runs a page in under an hour a day.</p>
            <div className="mock">
              <div className="prompt">
                <em>hook:</em> &quot;Graduated today. Zero offers.&quot;
                <br />
                <em>format:</em> 3D skit + voiceover
                <br />
                <em>length:</em> 45s · <em>result:</em> 2.9M views, 130K saves
              </div>
            </div>
          </div>
          <div className="cell c2 rv">
            <span className="num">02</span>
            <h3>Page setup</h3>
            <p>Niche, name, bio and the first 9 posts. Faceless or on camera.</p>
            <div className="mock">
              {["AI tools", "Claude", "Careers", "Tech", "Study"].map((c) => (
                <span className="chip" key={c}>
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="cell c2 rv">
            <span className="num">03</span>
            <h3>Growth playbook</h3>
            <p>Hooks, formats, posting rhythm and reading Insights.</p>
            <div className="mock">
              <div className="bars" aria-hidden="true">
                {[22, 30, 26, 44, 58, 72, 100].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
          <div className="cell c4 rv">
            <span className="num">04</span>
            <h3>Brand deals</h3>
            <p>Finding brands, the pitch we send, what to charge, and delivering so they book you again.</p>
            <div className="mock mail">
              <div>
                <span>The first message we send a brand</span>
                <span className="st-good">Template</span>
              </div>
              <div>
                <span>What to charge at each follower count</span>
                <span className="st-good">Rate sheet</span>
              </div>
              <div>
                <span>Delivering so they book you again</span>
                <span className="st-warm">Checklist</span>
              </div>
            </div>
          </div>
          <div className="cell c3 rv">
            <span className="num">05</span>
            <h3>Our tools and templates</h3>
            <p>The prompts, automations and templates we use daily. Copy them into your own workflow.</p>
          </div>
          <div className="cell c3 rv hot">
            <span className="num">+</span>
            <h3>New every week</h3>
            <p>A fresh lesson each week, built around what members ask for.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Weekly() {
  const items = [
    { icon: <VideoIcon />, title: "Live call with the founders", body: "Bring your page and your questions. We break down what's working, live." },
    { icon: <ChatIcon />, title: "Feedback on your reels", body: "Post a draft in the feed. Get notes from people who've grown pages." },
    { icon: <ChartIcon />, title: "Wins board", body: "Members share follower jumps and first deals. Proof that keeps you going." },
  ];
  return (
    <section className="tight">
      <div className="wrap center">
        <div className="rv">
          <span className="eyebrow">Every week</span>
          <h2 className="h2">You won&apos;t be doing this alone</h2>
        </div>
        <div className="week left">
          {items.map((it) => (
            <div className="wk rv" key={it.title}>
              <div className="ic">{it.icon}</div>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Offer() {
  return (
    <section id="offer" className="tight">
      <div className="wrap center">
        <div className="rv">
          <span className="eyebrow">Founding offer</span>
          <h2 className="h2">
            Only <span className="grad">30 founding seats</span>
          </h2>
          <p className="sub">The first 30 members lock the lowest price we&apos;ll ever offer.</p>
        </div>
        <div className="offer rv left">
          <div className="offer-l">
            <h3>Founding member</h3>
            <ul className="checks">
              {OFFER_CHECKS.map((t) => (
                <li key={t}>
                  <Check size={20} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="offer-r">
            <div className="was">
              Regular price <s>$59/mo</s>
            </div>
            <div className="price">
              $35<small>/month</small>
            </div>
            <div className="seats">
              <div className="top">
                <span>Founding seats</span>
                <b>30 of 30 left</b>
              </div>
              <div className="meter">
                <i data-w="100%" />
              </div>
            </div>
            <a className="btn" href="#join">
              Get early access
            </a>
            <div className="fine">Nothing to pay today · Waitlist gets first pick</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="tight">
      <div className="wrap center">
        <div className="rv">
          <span className="eyebrow">Questions</span>
          <h2 className="h2">Before you join</h2>
        </div>
        <div className="faq rv left">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span className="pl" aria-hidden="true">
                  <Plus />
                </span>
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Final({ count }: { count: number | null }) {
  return (
    <section className="tight">
      <div className="wrap">
        <div className="final rv">
          <h2 className="h2">
            Grow your page with <span className="grad">the people who grew ours</span>
          </h2>
          <p className="sub">
            {count !== null ? `${fmt(count)} creators are already waiting. ` : ""}30 seats. Be first in line.
          </p>
          <JoinForm form="bottom" />
          <AfterJoin>
            <p className="done-line">You&apos;re on the list. See you inside.</p>
          </AfterJoin>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} Aethon Lab · aethonslab.com</span>
        <nav className="pages" aria-label="Our Instagram pages">
          {PAGES.map((p) => (
            <a key={p.handle} href={igUrl(p.handle)} target="_blank" rel="noopener noreferrer">
              <Image src={avatar(p.handle)} alt="" width={24} height={24} />@{p.handle}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
