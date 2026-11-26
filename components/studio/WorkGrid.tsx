"use client";

import { useState } from "react";
import { VideoTile } from "./Watch";
import { WORK, WORK_FILTERS } from "./content";

export function WorkGrid() {
  const [filter, setFilter] = useState<(typeof WORK_FILTERS)[number]>("All");
  const shown = filter === "All" ? WORK : WORK.filter((w) => w.category === filter);
  const count = (f: (typeof WORK_FILTERS)[number]) =>
    f === "All" ? WORK.length : WORK.filter((w) => w.category === f).length;

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter work by type">
        {WORK_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            role="tab"
            aria-selected={filter === f}
            className={filter === f ? "on" : undefined}
            onClick={() => setFilter(f)}
          >
            {f}
            <sup>{String(count(f)).padStart(2, "0")}</sup>
          </button>
        ))}
      </div>

      <div className="work">
        {shown.map((w) => (
          <article key={w.id} className={`work-item a-${w.aspect.replace(":", "x")}`}>
            <VideoTile item={{ ...w, caption: w.blurb }} />
            <div className="work-meta">
              <div className="work-line">
                <h3>{w.title}</h3>
                <span>{w.client ? `for ${w.client.name}` : w.category}</span>
              </div>
              <p className="spec">
                {w.aspect} · {w.runtime} · {w.made}
              </p>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
