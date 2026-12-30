"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Ad } from "./ads";
import { kindName, player as c } from "./copy";
import { PlayIcon, useStudio } from "./Player";

/** The poster, with the silent preview fading in over it. Nothing downloads before the first `play` or `ready`. */
export function Preview({ ad, play, ready, sizes, eager }: { ad: Ad; play: boolean; ready?: boolean; sizes: string; eager?: boolean }) {
  const film = useRef<HTMLVideoElement>(null);
  const [wanted, setWanted] = useState(false);
  const [shown, setShown] = useState(false);
  if (!wanted && (play || ready)) setWanted(true);

  useEffect(() => {
    const el = film.current;
    if (!el) return;
    if (play) el.play().catch(() => {});
    else el.pause();
  }, [play, wanted]);

  return (
    <>
      <Image src={`/ad-studio/${ad.id}.webp`} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"} />
      {wanted && <video ref={film} data-shown={shown} src={`/ad-studio/${ad.id}-loop.mp4`} muted loop playsInline preload="auto" onPlaying={() => setShown(true)} />}
    </>
  );
}

/** True while more than half of the button is on screen. */
function useInView() {
  const box = useRef<HTMLButtonElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const seen = new IntersectionObserver(([entry]) => setInView(entry.intersectionRatio >= 0.55), { threshold: 0.55 });
    seen.observe(box.current);
    return () => seen.disconnect();
  }, []);
  return [box, inView] as const;
}

/** The ad playing silently in the top of a text card, cropped to fit. A tap opens it with sound. */
export function AdCover({ ad }: { ad: Ad }) {
  const { open, moving } = useStudio();
  const [box, inView] = useInView();
  return (
    <button ref={box} type="button" className="st-cover" aria-label={`${c.play} “${ad.name}”, ${c.sound}`} onClick={() => open(ad.id)}>
      <Preview ad={ad} play={moving && inView} sizes="(min-width: 1241px) 22vw, 92vw" />
      <span className="label">{kindName[ad.kind]}, {ad.secs} {c.seconds}</span>
      <span className="st-play"><PlayIcon /></span>
    </button>
  );
}

/** One ad on the page. It plays silently while it's in view; a tap opens it with sound. */
export function AdCard({ ad, sizes = "(min-width: 900px) 24vw, 70vw" }: { ad: Ad; sizes?: string }) {
  const { open, moving } = useStudio();
  const [card, inView] = useInView();

  return (
    <button ref={card} type="button" className="st-card" onClick={() => open(ad.id)}>
      <span className="st-screen">
        <Preview ad={ad} play={moving && inView} sizes={sizes} />
        <span className="st-time">{ad.secs}s</span>
        <span className="st-play"><PlayIcon /></span>
      </span>
      <span className="st-about">
        <small>{kindName[ad.kind]}</small>
        <b>{ad.name}</b>
        <span>{ad.body}</span>
        <span className="vh">{c.play} {c.sound}</span>
      </span>
    </button>
  );
}
