"use client";

import { useState } from "react";
import { Arrow, Wa } from "./bits";
import { chat, hero } from "./copy";

/** The bar under the title: pick what you need, and the WhatsApp message already says it. */
export function HeroPick({ label = hero.pick, picks = hero.picks }: { label?: string; picks?: typeof hero.picks }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="bar">
      <div role="group" aria-label={label}>
        {picks.map((pick, i) => (
          <button key={pick.label} type="button" aria-pressed={picked === i} onClick={() => setPicked(picked === i ? null : i)}>{pick.label}</button>
        ))}
      </div>
      <Wa className="send" text={picked === null ? undefined : chat.about(picks[picked].text)}>{hero.cta}<Arrow way="right" /></Wa>
    </div>
  );
}
