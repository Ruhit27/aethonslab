"use client";

import { VideoTile } from "./Watch";
import { PROOF_REELS } from "./content";

export function ProofReels() {
  return (
    <div className="proof-reels">
      {PROOF_REELS.map((r) => (
        <figure key={r.id} className="proof-reel">
          <VideoTile item={{ id: r.id, title: r.title, aspect: "9:16", sound: true, caption: `${r.views} views on @10x.with.ai` }}>
            <span className="views">
              <b>{r.views}</b> views
            </span>
          </VideoTile>
          <figcaption>
            <span>{r.title}</span>
            <span className="spec">{r.saves} saves</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
