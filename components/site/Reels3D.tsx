"use client";

import { useEffect, useRef, useState } from "react";
import { REELS_3D, type Reel3D } from "./reels-3d";

/**
 * A row of 3D reels. Each plays muted while it's on screen (nothing loads before that);
 * tap one to hear it, tap again to mute.
 */
export function Reels3DStrip({ reels = REELS_3D }: { reels?: Reel3D[] }) {
  return (
    <ul className="r3d-strip">
      {reels.map((r) => (
        <li key={r.id} className={`r3d r3d-${r.aspect === "1:1" ? "sq" : "tall"}`}>
          <ReelVideo reel={r} />
          <p className="r3d-title">{r.title}</p>
          <p className="label">{r.handle}</p>
        </li>
      ))}
    </ul>
  );
}

function ReelVideo({ reel }: { reel: Reel3D }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <button type="button" className="r3d-frame" onClick={toggle} aria-label={`${reel.title}: ${muted ? "turn sound on" : "mute"}`}>
      <video
        ref={ref}
        src={`/work/3d/${reel.id}.mp4`}
        poster={`/work/3d/${reel.id}.webp`}
        muted
        loop
        playsInline
        preload="none"
      />
      <span className="r3d-sound label" aria-hidden="true">
        {muted ? "Sound off" : "Sound on"}
      </span>
    </button>
  );
}
