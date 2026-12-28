"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { services } from "./copy";
import { cx } from "./cx";
import { DemoBadge } from "./HeroDemo";

const { screen, sizes, handle } = services.web;
/** Window widths for Laptop, Tablet and Phone, as a share of the room there is. */
const PRESETS = [100, 66, 40];
const MIN = 40;
const clamp = (n: number) => Math.min(100, Math.max(MIN, n));

/** A small web app in a window you can resize. Its layout follows the window through container queries in home.css. */
export function ResizeDemo() {
  const [width, setWidth] = useState(100);
  const [dragging, setDragging] = useState(false);
  const room = useRef<HTMLDivElement>(null);

  function onMove(e: PointerEvent) {
    if (!dragging || !room.current) return;
    const box = room.current.getBoundingClientRect();
    setWidth(clamp(((e.clientX - box.left) / box.width) * 100));
  }

  function onKey(e: KeyboardEvent) {
    const next = { ArrowLeft: width - 5, ArrowRight: width + 5, Home: MIN, End: 100 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setWidth(clamp(next));
  }

  const nearest = PRESETS.reduce((best, p, i) => (Math.abs(p - width) < Math.abs(PRESETS[best] - width) ? i : best), 0);

  return (
    <div className="resize">
      <div className="pick" role="group" aria-label={handle}>
        {sizes.map((size, i) => (
          <button key={size} type="button" aria-pressed={nearest === i} onClick={() => setWidth(PRESETS[i])}>{size}</button>
        ))}
      </div>
      <div className="room" ref={room}>
        <div className={cx("frame", dragging && "drag")} style={{ width: `${width}%` }}>
          <div className="win mini">
            <div className="bar">
              <span className="dots" aria-hidden="true"><i /><i /><i /></span>
              <b>{screen.title}</b>
              <DemoBadge />
            </div>
            <div className="mini-body">
              <ul className="mini-nav" aria-hidden="true">
                {screen.menu.map((m, i) => (
                  <li key={m} className={i === 0 ? "on" : undefined}>
                    <MenuIcon index={i} />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
              <div className="mini-main">
                <dl className="mini-stats">
                  {screen.stats.map((s) => (
                    <div key={s.label}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
                <table>
                  <thead>
                    <tr>{screen.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
                  </thead>
                  <tbody>
                    {screen.rows.map((r) => (
                      <tr key={r.bike}>
                        <td>{r.bike}</td>
                        <td>{r.job}</td>
                        <td>{r.due}</td>
                        <td><span className={cx("tag", r.tone || "plain")}>{r.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          <div
            className="grip"
            role="slider"
            tabIndex={0}
            aria-label={handle}
            aria-valuemin={MIN}
            aria-valuemax={100}
            aria-valuenow={Math.round(width)}
            onKeyDown={onKey}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDragging(true);
            }}
            onPointerMove={onMove}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
          />
        </div>
      </div>
    </div>
  );
}

const ICONS = [
  "M4 5h12M4 10h12M4 15h8",
  "M4 5h12v11H4zM4 8.5h12M7.5 3v3M12.5 3v3",
  "M10 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM4 16.5c.8-3 3-4.200 6-4.200s5.200 1.200 6 4.200",
  "M4 7l6-3.500L16 7v6.500L10 17l-6-3.500zM4 7l6 3.500L16 7M10 10.500V17",
];

function MenuIcon({ index }: { index: number }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
      <path d={ICONS[index]} />
    </svg>
  );
}
