import { ImageResponse } from "next/og";
import { MARK_PATH } from "@/components/company/Brand";
import { hero } from "./copy";

export const OG_SIZE = { width: 1200, height: 630 };

/** The picture shown when the home page is shared: the title over the sky and the sun. */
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
          background: "#a9d4ff",
          color: "#0a1230",
        }}
      >
        <div style={{ position: "absolute", right: 90, bottom: -250, width: 560, height: 560, borderRadius: 560, background: "#ffce3a" }} />
        <div style={{ display: "flex", alignItems: "center", fontSize: 44, letterSpacing: -1 }}>
          <svg width="75" height="60" viewBox="0 0 40 32" fill="none" stroke="#0a1230" strokeWidth="4.5" strokeLinecap="square">
            <path d={MARK_PATH} />
          </svg>
          <div style={{ marginLeft: 26 }}>Aethon Lab</div>
        </div>
        <div style={{ display: "flex", fontSize: 92, lineHeight: 1.04, letterSpacing: -4, maxWidth: 1040 }}>{hero.title.join(" ")}</div>
      </div>
    ),
    OG_SIZE,
  );
}
