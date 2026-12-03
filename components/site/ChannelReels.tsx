import Image from "next/image";
import { CHANNEL_BLOCKS } from "./content";
import { PaintStroke } from "./PaintStroke";
import { Title } from "./Title";

const pad = (n: number) => String(n).padStart(2, "0");

const NUMBER_STROKES = ["double", "swipe", "wedge"] as const;
const WALL_STROKES = ["hook", "cross", "skim"] as const;

/* One block per channel: who it is, its two numbers, and its best reels as a strip of film. */
export function ChannelReels() {
  return (
    <section className="chans" aria-labelledby="chans-title">
      <div className="wrap">
        <div className="sec-head">
          <span className="kicker">Channel by channel</span>
          <h2 id="chans-title" className="sec-title">
            <Title text="Our best reels" />
          </h2>
        </div>
      </div>

      {CHANNEL_BLOCKS.map((c, ci) => (
        <article key={c.handle} className={`chan chan-${ci}`} aria-labelledby={`chan-${ci}`}>
          <PaintStroke shape={WALL_STROKES[ci % 3]} className="chan-wall" scroll />
          <div className="wrap chan-grid">
            <div className="chan-info">
              <Image className="chan-avatar" src={c.avatar} alt="" width={112} height={112} />
              <span className="kicker">Channel {pad(ci + 1)}</span>
              <h3 id={`chan-${ci}`} className="chan-name">
                <Title text={c.handle} red={c.red} />
              </h3>
              <dl className="chan-nums">
                <div>
                  <dt className="label">Followers</dt>
                  <dd>
                    <PaintStroke shape={NUMBER_STROKES[ci % 3]} tone="red" scroll />
                    {c.followers}
                  </dd>
                </div>
                <div>
                  <dt className="label">Reel views</dt>
                  <dd>{c.views}</dd>
                </div>
              </dl>
            </div>

            <ul className="chan-strip">
              {c.reels.map((r, i) => (
                <li key={r.id ?? i}>
                  <div className="chan-frame">
                    {r.id ? (
                      <video
                        src={`/work/${r.id}.mp4`}
                        poster={`/work/${r.id}.webp`}
                        controls
                        playsInline
                        preload="none"
                        aria-label={`${r.title}, reel`}
                      />
                    ) : (
                      <p className="demo-empty">[REEL]</p>
                    )}
                  </div>
                  <p className="chan-reel-t">{r.title}</p>
                  <p className="label">{r.views} views</p>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
