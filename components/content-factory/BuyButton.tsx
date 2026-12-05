"use client";

import { useState } from "react";

/** Demo only: a Buy button that says checkout is coming. Nothing is collected or charged. */
export function BuyButton({ label, red = false, wide = false }: { label: string; red?: boolean; wide?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`cf-buy${wide ? " cf-buy-wide" : ""}`}>
      <button
        type="button"
        className={`btn btn-lg${red ? " btn-red" : ""}`}
        onClick={() => setOpen(true)}
        aria-expanded={open}
      >
        {label} <span className="arr">→</span>
      </button>
      <p className="cf-buy-note" role="status" hidden={!open}>
        Checkout opens soon. This is a demo, so nothing was charged.
      </p>
    </div>
  );
}
