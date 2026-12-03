"use client";

import { useEffect, useState } from "react";
import { CURRENCIES, SYMBOL, type Currency, type PricePair } from "./content";
import { PaintStroke, type StrokeShape } from "./PaintStroke";

const TIERS = ["personal", "business"] as const;
export type Tier = (typeof TIERS)[number];

/** A visitor's choice, shared by every price on the site and remembered between visits. */
function useChoice<T extends string>(key: string, options: readonly T[], initial: T): [T, (v: T) => void] {
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    const saved = window.localStorage.getItem(key) as T | null;
    // Reading a saved choice after hydration; the server always renders the initial one.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved && options.includes(saved)) setValue(saved);
    const onChange = (e: Event) => setValue((e as CustomEvent<T>).detail);
    window.addEventListener(key, onChange);
    return () => window.removeEventListener(key, onChange);
  }, [key, options]);

  const choose = (v: T) => {
    window.localStorage.setItem(key, v);
    window.dispatchEvent(new CustomEvent(key, { detail: v }));
  };

  return [value, choose];
}

export const useTier = () => useChoice<Tier>("aethon:tier", TIERS, "business");
export const useCurrency = () => useChoice<Currency>("aethon:currency", CURRENCIES, "USD");

export function TierSwitch() {
  const [tier, setTier] = useTier();
  return (
    <div className="tier" role="radiogroup" aria-label="Prices for">
      {TIERS.map((t) => (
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

export function CurrencyPicker() {
  const [currency, setCurrency] = useCurrency();
  return (
    <div className="currency" role="radiogroup" aria-label="Currency">
      {CURRENCIES.map((c) => (
        <button
          key={c}
          type="button"
          role="radio"
          aria-checked={currency === c}
          className={currency === c ? "is-on" : undefined}
          onClick={() => setCurrency(c)}
        >
          {c}
          <PaintStroke shape="under" tone="red" />
        </button>
      ))}
    </div>
  );
}

/** One price in the visitor's currency and tier. `tier` pins it to one of the two. */
export function Price({ price, tier, suffix }: { price: PricePair; tier?: Tier; suffix?: string }) {
  const [chosen] = useTier();
  const [currency] = useCurrency();
  const t = tier ?? chosen;
  return (
    <span className="price" key={`${t}-${currency}`}>
      {SYMBOL[currency]}
      {price[t][currency]}
      {suffix}
    </span>
  );
}

export function UsageNote() {
  const [tier] = useTier();
  return (
    <>
      {tier === "business"
        ? "Business: includes usage rights for paid ads."
        : "Personal: for your own posts, without paid-ads usage rights."}
    </>
  );
}

/** One service's price, big, on its own page. */
export function ServicePrice({ price, isAd, stroke }: { price: PricePair; isAd: boolean; stroke: StrokeShape }) {
  return (
    <div className="price-block">
      <div className="price-row">
        <span className="label">From</span>
        <span className="price-num">
          <PaintStroke shape={stroke} tone="red" scroll />
          <Price price={price} />
        </span>
      </div>
      <p className="price-note">
        {isAd ? <UsageNote /> : "[What changes between the Personal and Business price for this service]"}
      </p>
    </div>
  );
}
