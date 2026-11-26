"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

export type Playable = { id: string; title: string; aspect: string; sound?: boolean; caption?: string };

const WatchContext = createContext<(item: Playable) => void>(() => {});

export const useWatch = () => useContext(WatchContext);

/** One lightbox for the whole page: any tile calls useWatch()(item) to play it full size. */
export function WatchProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<Playable | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const open = useCallback((next: Playable) => setItem(next), []);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (item && !d.open) d.showModal();
  }, [item]);

  return (
    <WatchContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        className="watch"
        aria-label={item ? `Playing ${item.title}` : "Video player"}
        onClose={() => setItem(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {item && (
          <div className={`watch-body a-${item.aspect.replace(":", "x")}`}>
            <video
              key={item.id}
              src={`/work/${item.id}.mp4`}
              poster={`/work/${item.id}.webp`}
              controls
              autoPlay
              playsInline
              muted={!item.sound}
            />
            <div className="watch-meta">
              <p className="watch-title">{item.title}</p>
              {item.caption && <p className="watch-cap">{item.caption}</p>}
            </div>
            <button type="button" className="watch-close" onClick={() => dialog.current?.close()} aria-label="Close video">
              ×
            </button>
          </div>
        )}
      </dialog>
    </WatchContext.Provider>
  );
}

/** A muted preview that plays on hover (mouse) and opens the lightbox on click or tap. */
export function VideoTile({ item, className, children }: { item: Playable; className?: string; children?: ReactNode }) {
  const watch = useWatch();
  const video = useRef<HTMLVideoElement>(null);

  const play = () => {
    const v = video.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.play().catch(() => {});
  };
  const stop = () => video.current?.pause();

  return (
    <button
      type="button"
      className={`tile a-${item.aspect.replace(":", "x")} ${className ?? ""}`}
      onMouseEnter={play}
      onMouseLeave={stop}
      onFocus={play}
      onBlur={stop}
      onClick={() => watch(item)}
      aria-label={`Play ${item.title}`}
    >
      <video
        ref={video}
        src={`/work/${item.id}.mp4`}
        poster={`/work/${item.id}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      <span className="play" aria-hidden="true">
        <svg width="9" height="10" viewBox="0 0 9 10">
          <path d="M0 0v10l9-5z" fill="currentColor" />
        </svg>
        Play{item.sound ? " with sound" : ""}
      </span>
      {children}
    </button>
  );
}
