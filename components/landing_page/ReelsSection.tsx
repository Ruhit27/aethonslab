"use client";

import * as React from "react";
import { Volume2 } from "lucide-react";
import { REELS } from "./content";
import { ExternalLink, SectionHead } from "./kit";

function ReelVideo({
  reel,
  onPlay,
}: {
  reel: (typeof REELS.items)[number];
  onPlay: (event: React.SyntheticEvent<HTMLVideoElement>) => void;
}) {
  const box = React.useRef<HTMLDivElement>(null);
  const video = React.useRef<HTMLVideoElement>(null);
  // True while the browser is blocking this reel's sound. A visitor's own mute leaves it false.
  const [soundBlocked, setSoundBlocked] = React.useState(false);

  // Mouse only: on a phone, a tap still plays and pauses through the controls.
  function playOnHover(event: React.PointerEvent) {
    const element = video.current;
    if (event.pointerType !== "mouse" || !element) return;
    if (soundBlocked) element.muted = false;
    element
      .play()
      .then(() => setSoundBlocked(false))
      .catch((error: DOMException) => {
        // Browsers block sound until the visitor has clicked on the page, so start muted.
        if (error.name !== "NotAllowedError") return;
        element.muted = true;
        setSoundBlocked(true);
        if (box.current?.matches(":hover")) element.play().catch(() => {});
      });
  }

  function pauseOnLeave(event: React.PointerEvent) {
    if (event.pointerType === "mouse") video.current?.pause();
  }

  function turnSoundOn() {
    const element = video.current;
    if (!element) return;
    element.muted = false;
    element.play().catch(() => {});
    setSoundBlocked(false);
  }

  return (
    <div
      ref={box}
      className="group relative aspect-[9/16] w-full overflow-hidden rounded-[var(--r-lg)] border-[1.5px] border-ink bg-ink"
      onPointerEnter={playOnHover}
      onPointerLeave={pauseOnLeave}
    >
      <video
        ref={video}
        className="absolute inset-0 h-full w-full"
        src={`/reels/${reel.slug}.mp4`}
        poster={`/covers/${reel.slug}.webp`}
        controls
        playsInline
        preload="none"
        aria-label={`Reel: ${reel.title}`}
        onPlay={onPlay}
        onVolumeChange={(event) => {
          if (!event.currentTarget.muted) setSoundBlocked(false);
        }}
      />
      {soundBlocked && (
        <button
          type="button"
          className="absolute inset-0 hidden items-center justify-center group-hover:flex"
          onClick={turnSoundOn}
        >
          <span className="btn btn-primary">
            <Volume2 size={18} aria-hidden="true" />
            Click for sound
          </span>
        </button>
      )}
    </div>
  );
}

export function ReelsSection() {
  const row = React.useRef<HTMLDivElement>(null);

  // Only one reel plays at a time, so sound from two never overlaps.
  function pauseOthers(event: React.SyntheticEvent<HTMLVideoElement>) {
    row.current?.querySelectorAll("video").forEach((video) => {
      if (video !== event.currentTarget) video.pause();
    });
  }

  function scrollByCard(direction: 1 | -1) {
    const element = row.current;
    if (element) element.scrollBy({ left: direction * element.clientWidth, behavior: "smooth" });
  }

  return (
    <section id="reels" className="sec">
      <div className="shell">
        <SectionHead eyebrow={REELS.eyebrow} title={REELS.title} lead={REELS.lead} />

        <div
          ref={row}
          className="mt-[var(--s4)] flex snap-x snap-mandatory gap-4 overflow-x-auto pb-1.5 [scrollbar-width:none] md:grid md:snap-none md:grid-cols-2 md:gap-5 md:overflow-visible lg:grid-cols-4"
        >
          {REELS.items.map((reel) => (
            <figure key={reel.slug} className="reveal flex flex-none basis-full snap-center flex-col gap-2 md:basis-auto">
              <ReelVideo reel={reel} onPlay={pauseOthers} />
              <figcaption className="mono-note">
                {reel.title} · {reel.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-3.5 md:hidden">
          <button type="button" className="btn btn-secondary w-[46px] px-0" aria-label="Previous reel" onClick={() => scrollByCard(-1)}>
            ←
          </button>
          <button type="button" className="btn btn-secondary w-[46px] px-0" aria-label="Next reel" onClick={() => scrollByCard(1)}>
            →
          </button>
        </div>

        <ExternalLink href={REELS.all.href} className="link-bold mt-7 inline-block">
          {REELS.all.label} →
        </ExternalLink>
      </div>
    </section>
  );
}
