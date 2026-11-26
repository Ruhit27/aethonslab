"use client";

import { useState, useSyncExternalStore } from "react";
import { CURRENCIES, PACKAGES, SYMBOL, WALKTHROUGH, guessCurrency, type Currency } from "./content";

const fmt = (c: Currency, n: number) => `${SYMBOL[c]}${n.toLocaleString("en-GB")}`;

const noSubscribe = () => () => {};

function browserCurrency(): Currency {
  try {
    return guessCurrency(Intl.DateTimeFormat().resolvedOptions().timeZone ?? "");
  } catch {
    return "USD";
  }
}

export function Packages() {
  // The server renders USD; the browser switches to the visitor's likely currency
  // until they pick one themselves.
  const guessed = useSyncExternalStore(noSubscribe, browserCurrency, () => "USD" as Currency);
  const [picked, setCur] = useState<Currency | null>(null);
  const cur = picked ?? guessed;

  return (
    <>
      <div className="cur" role="radiogroup" aria-label="Currency">
        {CURRENCIES.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={cur === c}
            className={cur === c ? "on" : undefined}
            onClick={() => setCur(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="rows pkgs">
        {[...PACKAGES, WALKTHROUGH].map((p) => (
          <li key={p.id} className={`pkg${p.featured ? " featured" : ""}`}>
            <div className="pkg-name">
              <h3>
                {p.name}
                {p.featured && <span className="badge">Most chosen</span>}
              </h3>
              <p className="spec">{p.runtime}</p>
            </div>
            <div className="pkg-what">
              <p>{p.summary}</p>
              {p.includes.length > 0 && <p className="spec">{p.includes.join(" · ")}</p>}
            </div>
            <p className="price">
              {fmt(cur, p.price[cur])}
              {p.monthly && <span>/mo</span>}
            </p>
            <a
              className="arrow-link"
              href="#brief"
              onClick={() => window.dispatchEvent(new CustomEvent("studio:pkg", { detail: p.name }))}
              aria-label={`Ask about ${p.name}`}
            >
              Ask <span aria-hidden="true">→</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
