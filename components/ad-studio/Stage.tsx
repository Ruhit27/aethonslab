"use client";

import { useEffect, useRef, useState } from "react";
import { Arrow } from "@/components/blue/bits";
import { Preview } from "./AdFilm";
import { stage } from "./ads";
import { kindName, player as c } from "./copy";
import { PauseButton, PlayIcon, useStudio } from "./Player";

const HOLD = 5200; // how long each ad stays in the middle, in ms
const N = stage.length;

/** The first screen's ring of phones. The one in the middle plays; every few seconds the ring turns by one. */
export function Stage() {
  const { open, moving } = useStudio();
  const box = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);
  const [inView, setInView] = useState(true);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    if (!box.current) return;
    const seen = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!moving || !inView || held) return;
    const turn = setTimeout(() => setNow((n) => (n + 1) % N), HOLD);
    return () => clearTimeout(turn);
  }, [now, moving, inView, held]);

  const step = (by: number) => setNow((now + by + N) % N);

  return (
    <div className="st-stage" ref={box}>
      <div className="st-ring" onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)} onPointerLeave={() => setHeld(false)}>
        {stage.map((ad, i) => {
          // Steps from the middle, the short way round: -5 … 4
          const d = ((i - now + N + N / 2) % N) - N / 2;
          const middle = d === 0;
          return (
            <button
              key={ad.id}
              type="button"
              className="st-phone"
              data-far={Math.abs(d)}
              style={{ "--d": d, "--a": Math.abs(d) } as React.CSSProperties}
              tabIndex={middle ? 0 : -1}
              aria-hidden={!middle}
              aria-label={`${c.play} “${ad.name}”, ${c.sound}`}
              onClick={() => (middle ? open(ad.id) : setNow(i))}
            >
              <span className="st-screen">
                <Preview ad={ad} play={middle && moving && inView} ready={d === 1 && moving} sizes="(min-width: 900px) 260px, 54vw" eager={Math.abs(d) < 4} />
                <span className="st-play"><PlayIcon /></span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="st-steps">
        <button type="button" className="st-round" aria-label={c.previous} onClick={() => step(-1)}><Arrow way="right" /></button>
        <p><b>{stage[now].name}</b><span>{kindName[stage[now].kind]}</span></p>
        <button type="button" className="st-round" aria-label={c.next} onClick={() => step(1)}><Arrow way="right" /></button>
        <PauseButton className="st-round" />
      </div>
    </div>
  );
}
