import Image from "next/image";
import { BriefForm } from "@/components/studio/BriefForm";
import { LogoMark } from "@/components/studio/LogoMark";
import { Packages } from "@/components/studio/Packages";
import { ProofReels } from "@/components/studio/ProofReels";
import { Showreel } from "@/components/studio/Showreel";
import { WatchProvider } from "@/components/studio/Watch";
import { WorkGrid } from "@/components/studio/WorkGrid";
import { BRANDS, FAQ, FORMATS, IG_URL, STEPS } from "@/components/studio/content";

export default function Home() {
  return (
    <WatchProvider>
      <header className="nav">
        <div className="wrap nav-row">
          <a className="logo" href="#top" aria-label="Aethon Lab, back to top">
            <LogoMark size={26} />
            <span>Aethon Lab</span>
          </a>
          <nav className="nav-links" aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
            <a className="nav-cta" href="#brief">
              Start a project <span aria-hidden="true">→</span>
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="intro">
          <div className="wrap">
            <p className="statement">
              Aethon Lab is an AI film studio. We make cinematic ads for independent brands from their real products,
              in days instead of weeks.
            </p>
            <div className="intro-meta">
              <span>Free samples before you pay</span>
              <span>UK · US · Australia · Europe</span>
              <a className="arrow-link" href="#brief">
                Get 7 free samples <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="reel" aria-label="Showreel">
          <div className="reel-frame">
            <Showreel />
          </div>
          <div className="wrap reel-caption">
            <span>
              <span className="rec" aria-hidden="true" /> Showreel 2026
            </span>
            <span>Walkthroughs · Story films · 3D · Product</span>
            <span>00:25</span>
          </div>
        </section>

        <section id="work">
          <div className="wrap">
            <div className="sec-head">
              <h2>Selected work</h2>
              <p className="sec-note">Made in-house with AI video models, then scripted, cut and finished by us.</p>
            </div>
            <WorkGrid />
          </div>
        </section>

        <section className="clients" aria-label="Clients and partners">
          <div className="wrap clients-row">
            <h2 className="label">Clients &amp; partners</h2>
            <ul>
              {BRANDS.map((b) => (
                <li key={b.name}>
                  <Image src={b.logo} alt="" width={24} height={24} />
                  {b.name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <div className="sec-head">
              <h2>Our own channel is the proof.</h2>
              <p className="sec-note">
                We run @10x.with.ai, an animated series about AI at work. In four weeks it went from 1.9K to 27.3K
                followers. The same instinct for hooks and pacing goes into your ads.
              </p>
            </div>
            <dl className="numbers">
              <div>
                <dd>3.9M</dd>
                <dt>views on our top reel</dt>
              </div>
              <div>
                <dd>5.3M</dd>
                <dt>total reel views</dt>
              </div>
              <div>
                <dd>27.3K</dd>
                <dt>followers on @10x.with.ai</dt>
              </div>
            </dl>
            <ProofReels />
            <div className="proof-foot">
              <a className="arrow-link" href={IG_URL} target="_blank" rel="noopener noreferrer">
                Follow @10x.with.ai on Instagram <span aria-hidden="true">↗</span>
              </a>
              <span className="spec">Instagram Insights, 25 Nov 2026</span>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="wrap">
            <div className="sec-head">
              <h2>Services</h2>
              <p className="sec-note">Every format is delivered in the sizes your channels need.</p>
            </div>
            <ul className="rows services">
              {FORMATS.map((f) => (
                <li key={f.name}>
                  <h3>{f.name}</h3>
                  <p>{f.body}</p>
                  <p className="spec">{f.spec}</p>
                  <Image src={`/work/${f.thumb}.webp`} alt="" width={240} height={160} className="svc-img" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="process-sec">
          <div className="wrap">
            <div className="sec-head">
              <h2>How it works</h2>
            </div>
            <ol className="steps">
              {STEPS.map((s, i) => (
                <li key={s.title}>
                  <span className="spec">Step {i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="pricing">
          <div className="wrap">
            <div className="sec-head">
              <h2>Pricing</h2>
              <p className="sec-note">Fixed prices, no day rates. Half up front, half on delivery. Excludes local sales tax.</p>
            </div>
            <Packages />
          </div>
        </section>

        <section id="faq">
          <div className="wrap split">
            <h2>Questions</h2>
            <div className="faq">
              {FAQ.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="brief" className="contact">
          <div className="wrap split">
            <div className="contact-copy">
              <h2>Start with free samples.</h2>
              <p>
                Tell us about your business. Within 2 working days we&apos;ll send 7 images of your real products, free
                to keep. If you like them, we&apos;ll talk about an ad.
              </p>
            </div>
            <BriefForm />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <div className="foot-row">
            <span>AI film studio for independent brands</span>
            <a href={IG_URL} target="_blank" rel="noopener noreferrer">
              Instagram ↗
            </a>
            <a href="#brief">Start a project →</a>
            <span>© 2026 Aethon Lab</span>
          </div>
          <p className="foot-mark" aria-hidden="true">
            <LogoMark size={120} />
            Aethon Lab
          </p>
        </div>
      </footer>
    </WatchProvider>
  );
}
