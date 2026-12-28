"use client";

import Link from "next/link";
import { useState } from "react";
import { PaintStroke } from "./PaintStroke";
import { Title } from "./Title";
import { SERVICE_GROUPS, SERVICES, serviceHref } from "./content";

const pad = (n: number) => String(n).padStart(2, "0");

// A fresh stroke for each title card.
const GATE_STROKES = ["double", "swipe", "wedge", "scrub", "slash", "dab"] as const;

/* The services as a reel of title cards. The one under the cursor (or focus)
   is projected into the film gate on the right. */
export function ServicesShowcase() {
  const [on, setOn] = useState(0);
  const current = SERVICES[on];
  const group = SERVICE_GROUPS.find((g) => g.id === current.group)!;

  return (
    <section className="showcase" aria-labelledby="showcase-title">
      <PaintStroke shape="arc" className="showcase-stroke" scroll />
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Services</span>
          <h2 id="showcase-title" className="sec-title">
            <Title text="What we make" />
          </h2>
        </div>

        <div className="showcase-grid">
          <div className="reel-list">
            {SERVICE_GROUPS.map((g) => (
              <div key={g.id}>
                <h3 className="reel-group">
                  <span className="kicker">{g.name}</span>
                  <span className="job">{g.job}</span>
                </h3>
                <ul>
                  {SERVICES.filter((s) => s.group === g.id).map((s) => {
                    const i = SERVICES.indexOf(s);
                    return (
                      <li key={s.slug} className={`reel-item${i === on ? " is-on" : ""}`}>
                        <Link href={serviceHref(s)} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)}>
                          <span className="n">{pad(i + 1)}</span>
                          <span className="t">{s.title}</span>
                          <span className="go" aria-hidden="true">
                            →
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="gate" aria-hidden="true">
            <div className="gate-frame">
              <div className="gate-corners">
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="gate-top">
                <span className="label">Aethons Lab</span>
                <span className="label">
                  Svc {pad(on + 1)} / {pad(SERVICES.length)}
                </span>
              </div>
              <div className="gate-shot" key={on}>
                <span className="big">
                  <PaintStroke shape={GATE_STROKES[on % GATE_STROKES.length]} tone="red" />
                  {pad(on + 1)}
                </span>
                <span className="label">
                  {group.name} · {group.job}
                </span>
                <span className="ttl">{current.title}</span>
                <p>{current.outcome}</p>
              </div>
              <div className="gate-bottom">
                <span className="label">Take 1</span>
                <span className="label">View service →</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
