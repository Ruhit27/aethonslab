"use client";

import { useEffect } from "react";

/**
 * Scroll reveal for every `.rv` element, count-up for `[data-count]` and the
 * seat meter fill for `[data-w]`. Without JS (or with reduced motion) the
 * final values are already in the HTML.
 */
export function Motion() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function countUp(el: HTMLElement) {
      const end = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const format = (n: number) => prefix + n.toFixed(decimals) + suffix;
      if (reduce) {
        el.textContent = format(end);
        return;
      }
      let t0: number | null = null;
      const duration = 1400;
      const step = (t: number) => {
        if (t0 === null) t0 = t;
        const p = Math.min((t - t0) / duration, 1);
        el.textContent = format(end * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = format(0);
      requestAnimationFrame(step);
    }

    function reveal(el: Element) {
      el.classList.add("in");
      el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
      el.querySelectorAll<HTMLElement>("[data-w]").forEach((m) => {
        m.style.width = m.dataset.w || "0";
      });
    }

    const els = Array.from(document.querySelectorAll(".rv"));
    document.documentElement.classList.remove("no-js");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            reveal(en.target);
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    const fallback = window.setTimeout(() => {
      els.forEach((el) => {
        if (!el.classList.contains("in")) reveal(el);
      });
    }, 4000);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return null;
}
