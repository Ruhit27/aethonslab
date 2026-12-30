"use client";

import Image from "next/image";
import { createContext, use, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { Arrow, Wa } from "@/components/blue/bits";
import { chat } from "@/components/blue/copy";
import { ads, type Ad } from "./ads";
import { kindName, player as c } from "./copy";

type Studio = {
  /** Opens the full ad, with sound. */
  open: (id: string) => void;
  /** True while the silent previews may move: not paused by the visitor, and no ad open. */
  moving: boolean;
  paused: boolean;
  toggle: () => void;
};
const Context = createContext<Studio | null>(null);
export const useStudio = () => use(Context)!;

const CHANGED = "ad-studio:open";
const setAddress = (hash: string, push?: boolean) => {
  history[push ? "pushState" : "replaceState"](null, "", location.pathname + location.search + hash);
  dispatchEvent(new Event(CHANGED));
};
const onAddress = (tell: () => void) => {
  const names = [CHANGED, "hashchange", "popstate"];
  names.forEach((n) => addEventListener(n, tell));
  return () => names.forEach((n) => removeEventListener(n, tell));
};
const onMotion = (tell: () => void) => {
  const q = matchMedia("(prefers-reduced-motion: reduce)");
  q.addEventListener("change", tell);
  return () => q.removeEventListener("change", tell);
};

/**
 * Holds the open ad for the whole page. The open ad is kept in the address (/ad-studio#perfume-desert-film),
 * so one ad can be sent to a client as a link, any <a href="#ad-id"> opens it, and the phone's back button closes it.
 */
export function StudioProvider({ children }: { children: React.ReactNode }) {
  const hash = useSyncExternalStore(onAddress, () => location.hash.slice(1), () => "");
  const calm = useSyncExternalStore(onMotion, () => matchMedia("(prefers-reduced-motion: reduce)").matches, () => true);
  const [choice, setChoice] = useState<boolean | null>(null);
  const at = ads.findIndex((a) => a.id === hash);
  const paused = choice ?? calm;

  const open = useCallback((id: string) => setAddress(`#${id}`, true), []);
  const value = useMemo(() => ({ open, paused, moving: !paused && at < 0, toggle: () => setChoice(!paused) }), [open, paused, at]);

  return (
    <Context value={value}>
      {children}
      {at >= 0 && <Player ad={ads[at]} step={(by) => setAddress(`#${ads[(at + by + ads.length) % ads.length].id}`)} close={() => setAddress("")} />}
    </Context>
  );
}

function Player({ ad, step, close }: { ad: Ad; step: (by: number) => void; close: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || el.open) return;
    el.showModal();
    el.focus(); // not the video, which would take the arrow keys for itself
    // Sound needs a tap first. When the page opens straight on an ad, the browser may refuse, and the controls are there.
    film.current?.play().catch(() => {});
  }, []);

  return (
    <dialog
      ref={box}
      className="ad-player"
      tabIndex={-1}
      aria-label={ad.name}
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return;
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === " " && e.target === e.currentTarget && film.current) {
          e.preventDefault();
          if (film.current.paused) film.current.play().catch(() => {});
          else film.current.pause();
        }
      }}
    >
      <div className="ad-room">
        <span className="ad-haze" aria-hidden="true"><Image key={ad.id} src={`/ad-studio/${ad.id}.webp`} alt="" fill sizes="60px" /></span>
        <video ref={film} key={ad.id} src={`/ad-studio/${ad.id}.mp4`} poster={`/ad-studio/${ad.id}.webp`} width={1080} height={1920} controls autoPlay playsInline preload="auto" />
        <div className="ad-words" aria-live="polite">
          <span className="label">{kindName[ad.kind]}</span>
          <h2>{ad.name}</h2>
          <p>{ad.body}</p>
          <p className="ad-small">{ad.secs} {c.seconds}. {c.format}.<br />{c.note}</p>
          <Wa className="btn white" text={chat.about(c.text(ad.name))}>{c.ask}<Arrow /></Wa>
        </div>
        <div className="ad-steps">
          <button type="button" className="ad-round" aria-label={c.previous} onClick={() => step(-1)}><Arrow way="right" /></button>
          <span>{ads.indexOf(ad) + 1} / {ads.length}</span>
          <button type="button" className="ad-round" aria-label={c.next} onClick={() => step(1)}><Arrow way="right" /></button>
        </div>
        <button type="button" className="ad-round ad-close" aria-label={c.close} onClick={() => box.current?.close()}>
          <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15" /></svg>
        </button>
      </div>
    </dialog>
  );
}

export function PlayIcon() {
  return <svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M6 4.2v11.6c0 .8.9 1.2 1.5.8l8.7-5.8a1 1 0 0 0 0-1.6L7.5 3.4C6.9 3 6 3.4 6 4.2Z" /></svg>;
}

function PauseIcon() {
  return <svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M5.5 4h3v12h-3zM11.5 4h3v12h-3z" /></svg>;
}

/** Pauses or restarts every silent preview on the page. */
export function PauseButton({ className }: { className?: string }) {
  const { paused, toggle } = useStudio();
  return (
    <button type="button" className={className} aria-label={paused ? c.go : c.stop} title={paused ? c.go : c.stop} onClick={toggle}>
      {paused ? <PlayIcon /> : <PauseIcon />}
    </button>
  );
}
