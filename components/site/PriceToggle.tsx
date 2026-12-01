"use client";

import { useEffect, useState } from "react";

export type Tier = "personal" | "business";

const KEY = "aethon:tier";
const EVENT = "aethon:tier";

/** The visitor's Personal / Business choice, shared by every price on the site and remembered between visits. */
export function useTier(): [Tier, (t: Tier) => void] {
  const [tier, setTierState] = useState<Tier>("business");

  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    // Reading a saved choice after hydration; the server always renders "business".
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved === "personal" || saved === "business") setTierState(saved);
    const onChange = (e: Event) => setTierState((e as CustomEvent<Tier>).detail);
    window.addEventListener(EVENT, onChange);
    return () => window.removeEventListener(EVENT, onChange);
  }, []);

  const setTier = (t: Tier) => {
    window.localStorage.setItem(KEY, t);
    window.dispatchEvent(new CustomEvent(EVENT, { detail: t }));
  };

  return [tier, setTier];
}

export function TierSwitch() {
  const [tier, setTier] = useTier();
  return (
    <div className="tier" role="radiogroup" aria-label="Prices for">
      {(["personal", "business"] as const).map((t) => (
        <button
          key={t}
          type="button"
          role="radio"
          aria-checked={tier === t}
          className={tier === t ? "is-on" : undefined}
          onClick={() => setTier(t)}
        >
          {t === "personal" ? "Personal" : "Business"}
        </button>
      ))}
      <span className="tier-thumb" data-tier={tier} aria-hidden="true" />
    </div>
  );
}

/** One service's price. Every price is `$X` until the team sets them. */
export function ServicePrice({ personal, business, isAd }: { personal: string; business: string; isAd: boolean }) {
  const [tier] = useTier();
  return (
    <div className="price-block">
      <div className="price-row">
        <span className="label">From</span>
        <span className="price-num" key={tier}>
          {tier === "personal" ? personal : business}
        </span>
      </div>
      <p className="price-note">
        {!isAd
          ? "[What changes between the Personal and Business price for this service]"
          : tier === "business"
            ? "Business: includes usage rights for paid ads."
            : "Personal: for your own posts, without paid-ads usage rights."}
      </p>
    </div>
  );
}
