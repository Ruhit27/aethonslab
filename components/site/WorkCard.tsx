"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { isPlaceholder, projectHref, type Project } from "./work";

const aspectClass = (a: Project["aspect"]) => `a-${a.replace(":", "x")}`;

/** A project in the grid. The poster sits in a projector gate; with a mouse, the film plays muted on hover. */
export function WorkCard({ p, n }: { p: Project; n: number }) {
  const video = useRef<HTMLVideoElement>(null);

  const play = () => {
    const v = video.current;
    if (!v || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    v.play().catch(() => {});
  };
  const stop = () => {
    const v = video.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <Link href={projectHref(p)} className="wcard" onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop}>
      <span className="wcard-gate">
        <span className={`wcard-frame ${aspectClass(p.aspect)}`}>
          <Image src={`/work/${p.id}.webp`} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 30vw" />
          <video ref={video} src={`/work/${p.id}.mp4`} poster={`/work/${p.id}.webp`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        </span>
        <span className="wcard-n label" aria-hidden="true">
          {String(n).padStart(2, "0")}
        </span>
        <span className="wcard-tc label" aria-hidden="true">
          {p.aspect} · {p.runtime}
        </span>
      </span>
      <span className="wcard-who label">
        {p.client ? (
          <>
            <Image src={p.client.logo} alt="" width={18} height={18} /> {p.client.name}
          </>
        ) : (
          "In-house"
        )}
      </span>
      <span className="wcard-title">{p.title}</span>
      <span className="wcard-what">{p.summary}</span>
      <span className="wcard-how">
        <span className="label">How</span> {p.tools}
      </span>
      {!isPlaceholder(p.result) && (
        <span className="wcard-how">
          <span className="label">What happened</span> {p.result}
        </span>
      )}
      <span className="wcard-go">
        Case study <span className="arr">→</span>
      </span>
    </Link>
  );
}
