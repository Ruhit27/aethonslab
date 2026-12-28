import { ImageResponse } from "next/og";
import { MARK_PATH } from "@/components/company/Brand";
import { hero } from "./copy";

export const OG_SIZE = { width: 1200, height: 630 };

/** The picture shown when the home page is shared: the first screen's title on its blue light. */
export function ogImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 76px",
          overflow: "hidden",
          background: "linear-gradient(120deg, #0a2f9c 0%, #1a52e8 42%, #2487ff 74%, #8f9bff 100%)",
          color: "#fff",
        }}
      >
        <div style={{ position: "absolute", left: 640, top: -80, width: 130, height: 800, background: "rgba(255,255,255,.09)", transform: "skewX(-17deg)" }} />
        <div style={{ position: "absolute", left: 960, top: -80, width: 210, height: 800, background: "rgba(255,255,255,.11)", transform: "skewX(-17deg)" }} />
        <div style={{ display: "flex", alignItems: "center", fontSize: 44, letterSpacing: -1 }}>
          <svg width="75" height="60" viewBox="0 0 40 32" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="square">
            <path d={MARK_PATH} />
          </svg>
          <div style={{ marginLeft: 26 }}>Aethons Lab</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 82, lineHeight: 1.08, letterSpacing: -4 }}>
          {hero.title.map((line) => <div key={line}>{line}</div>)}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
