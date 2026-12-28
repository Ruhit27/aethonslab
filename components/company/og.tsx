import { ImageResponse } from "next/og";
import { MARK_PATH } from "./Brand";
import { en } from "./copy.en";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * The share image, in English for both languages: the font built into next/og has no Greek letters,
 * and there is no local Commissioner file to load instead.
 */
export function ogImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#e9ecef",
          color: "#0e1b33",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 44, letterSpacing: -1 }}>
          <svg width="75" height="60" viewBox="0 0 40 32" fill="none" stroke="#0e1b33" strokeWidth="4.5" strokeLinecap="square">
            <path d={MARK_PATH} />
          </svg>
          <div style={{ marginLeft: 26 }}>Aethons Lab</div>
        </div>
        <div style={{ display: "flex", fontSize: 84, lineHeight: 1.06, letterSpacing: -3, maxWidth: 980 }}>{en.hero.title}</div>
      </div>
    ),
    OG_SIZE,
  );
}
