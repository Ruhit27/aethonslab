"use client";

import { useEffect, useRef } from "react";

/** Muted, looping hero showreel. Shows only the poster for visitors who prefer reduced motion. */
export function Showreel() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      return;
    }
    v.play().catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      className="reel-bg"
      src="/work/showreel.mp4"
      poster="/work/showreel.webp"
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );
}
