"use client";

import { useState } from "react";
import { services } from "./copy";
import { cx } from "./cx";
import { DemoBadge } from "./HeroDemo";

const { inputs, result, check, foot } = services.ai;

/** Three things that arrive in a morning, and what the AI picks out of each. */
export function ReadDemo() {
  const [picked, setPicked] = useState(0);
  const input = inputs[picked];

  return (
    <div className="read">
      <div className="pick" role="group" aria-label={services.ai.try}>
        {inputs.map((it, i) => (
          <button key={it.tab} type="button" aria-pressed={picked === i} onClick={() => setPicked(i)}>{it.tab}</button>
        ))}
      </div>
      {/* The key restarts the marking animation for each new document. */}
      <div className="win pair" key={picked}>
        <div className="doc">
          <p className="k">{input.from}</p>
          <p className="body">
            {input.text.map((piece, i) => (i % 2 ? <mark key={i} style={{ animationDelay: `${i * 120}ms` }}>{piece}</mark> : piece))}
          </p>
        </div>
        <div className="found" aria-live="polite">
          <div className="bar">
            <b>{result}</b>
            <DemoBadge />
          </div>
          <dl>
            {input.fields.map((f, i) => (
              <div key={f.value} className={cx("ask" in f && "ask")} style={{ animationDelay: `${200 + i * 180}ms` }}>
                <dt>{f.label}</dt>
                <dd>
                  {f.value}
                  {"ask" in f && <span className="tag ask">{check}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="foot">{foot}</p>
        </div>
      </div>
    </div>
  );
}
