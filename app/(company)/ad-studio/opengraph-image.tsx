import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { hero, meta } from "@/components/ad-studio/copy";
import { OG_SIZE } from "@/components/blue/og";
import { MARK_PATH } from "@/components/company/Brand";

export const alt = meta.title;
export const size = OG_SIZE;
export const contentType = "image/png";

const FRAMES = ["necklace-luxury-film", "perfume-desert-film", "sweater-clifftop-film"];

/** The picture shown when the page is shared: the title on the blue light, with three ads beside it. */
export default async function Image() {
  const frames = await Promise.all(FRAMES.map(async (id) => `data:image/jpeg;base64,${await readFile(join(process.cwd(), "public/ad-studio/og", `${id}.jpg`), "base64")}`));
  return new ImageResponse(
    (
      <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", overflow: "hidden", background: "linear-gradient(120deg, #0a2f9c 0%, #1a52e8 42%, #2487ff 74%, #8f9bff 100%)", color: "#fff" }}>
        <div style={{ position: "absolute", left: 420, top: -80, width: 130, height: 800, background: "rgba(255,255,255,.09)", transform: "skewX(-17deg)" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 0 68px 76px", width: 620 }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 38, letterSpacing: -1 }}>
            <svg width="65" height="52" viewBox="0 0 40 32" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="square">
              <path d={MARK_PATH} />
            </svg>
            <div style={{ marginLeft: 22 }}>{`Aethons Lab ${hero.team}`}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 74, lineHeight: 1.06, letterSpacing: -3.5 }}>{hero.title.join(" ")}</div>
        </div>
        {frames.map((src, i) => (
          <img key={FRAMES[i]} src={src} alt="" width={i === 1 ? 236 : 196} height={i === 1 ? 420 : 348} style={{ position: "absolute", left: [636, 784, 972][i], top: i === 1 ? 105 : 141, borderRadius: 24, border: "5px solid #0b0d12" }} />
        ))}
      </div>
    ),
    size,
  );
}
