"use client";

import { Children, useRef, useState } from "react";
import { ui } from "./copy";

/** Cards in a grid on wide screens. On phones they become one row to swipe, with dots and a count. */
export function Rail({ className, children }: { className?: string; children: React.ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const [now, setNow] = useState(0);
  const total = Children.count(children);

  const onScroll = () => {
    const el = list.current;
    if (!el) return;
    const end = el.scrollWidth - el.clientWidth;
    setNow(end > 0 ? Math.round((el.scrollLeft / end) * (total - 1)) : 0);
  };
  const show = (i: number) => {
    const el = list.current;
    el?.scrollTo({ left: ((el.scrollWidth - el.clientWidth) * i) / (total - 1), behavior: "smooth" });
  };

  return (
    <div className="rail">
      <ul ref={list} className={className} onScroll={onScroll}>{children}</ul>
      <div className="dots">
        <span>
          {Array.from({ length: total }, (_, i) => (
            <button key={i} type="button" aria-label={`${ui.slide} ${i + 1}`} aria-current={i === now ? "true" : undefined} onClick={() => show(i)} />
          ))}
        </span>
        <span aria-hidden="true">{now + 1} / {total}</span>
      </div>
    </div>
  );
}
