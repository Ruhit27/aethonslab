import Image from "next/image";
import heroPhoto from "@/public/hero/hero-photo-v2.jpg";

// The hero is locked to the brief's reference (aethon-redesign-handover/references/hero-final-v2.png).
// The photo is the 1376 px preview; it gets swapped for a 2560 px+ regeneration later.
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-photo">
        <Image
          src={heroPhoto}
          alt="A cinema camera rig resting on deep red velvet against a dark plaster wall"
          fill
          preload
          sizes="100vw"
          quality={90}
          placeholder="blur"
        />
      </div>

      <div className="wrap hero-body">
        <h1 id="hero-title" className="hero-title">
          <span className="line"><span>Cinematic ads</span></span>
          <span className="line"><span>from your</span></span>
          <span className="line"><span><span className="real">Real</span> products</span></span>
        </h1>
        <p className="hero-sub">Scripted, shot with AI and finished by hand. Delivered in 3&nbsp;days.</p>
        <div className="hero-cta">
          <a className="btn btn-red btn-lg" href="#start">
            Get 7 Free Samples <span className="arr">→</span>
          </a>
        </div>

        <ul className="slate" aria-label="Why Aethons Lab">
          <li>
            <span className="take">T1</span>
            <strong>Free samples</strong>
            <span>7 images, yours to keep</span>
          </li>
          <li>
            <span className="take">T2</span>
            <strong>3-day delivery</strong>
            <span>Concept to final ad</span>
          </li>
          <li>
            <span className="take">T3</span>
            <strong>Real products</strong>
            <span>Never stock footage</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
