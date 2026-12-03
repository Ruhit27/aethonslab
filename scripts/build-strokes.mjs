/**
 * Paints the brush strokes in public/strokes/. Run: node scripts/build-strokes.mjs
 *
 * Each stroke is a broad brush path, roughened at the edges and dragged dry with bristle
 * streaks, saved as a transparent webp. The page uses it as a mask, so one file can be red,
 * paper or ink (components/site/PaintStroke.tsx). "wet" is thick paint, "dry" lets the wall show.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const OUT = new URL("../public/strokes/", import.meta.url).pathname;
const WIDE = [1200, 320];

// name: [box, seed, load, paths as [d, width], edge roughness]
const STROKES = {
  // --- The originals, from the Work page ---
  swipe: [WIDE, 14, "wet", [["M60 190 C 300 170, 760 196, 1140 150", 190]]],
  sweep: [WIDE, 3, "dry", [["M70 205 C 330 150, 640 215, 930 150 S 1110 118, 1150 112", 118], ["M140 268 C 420 238, 700 262, 1040 214", 26]]],
  arc: [WIDE, 21, "dry", [["M60 230 C 260 70, 720 40, 1140 170", 132], ["M520 120 C 760 98, 980 130, 1150 196", 34]]],
  drag: [WIDE, 9, "dry", [["M90 160 C 360 140, 760 176, 1110 140", 150]]],

  // --- Thick paint: behind numbers, under words ---
  // Two fast passes that don't quite line up.
  double: [WIDE, 31, "wet", [["M40 110 C 360 84, 720 118, 1100 78", 96], ["M130 228 C 430 206, 800 236, 1165 196", 84]]],
  // A fat dab: pressed, twisted, lifted.
  dab: [[700, 420], 47, "wet", [["M130 250 C 240 120, 420 130, 570 190", 190], ["M200 300 C 330 290, 450 270, 560 246", 110]]],
  // Scrubbed back and forth without lifting the brush.
  scrub: [WIDE, 58, "wet", [["M70 92 C 420 62, 820 84, 1130 66 C 1190 80, 1080 120, 960 132 C 640 156, 320 148, 96 176 C 40 196, 160 226, 320 226 C 620 222, 900 218, 1120 246", 66]]],
  // A thick line thrown uphill.
  slash: [WIDE, 66, "wet", [["M50 252 C 360 232, 760 148, 1150 74", 118]]],
  // Wedge: loaded start, running out to a thin tail.
  wedge: [WIDE, 73, "wet", [["M60 170 C 260 150, 420 160, 560 160", 170], ["M380 150 C 680 138, 960 150, 1150 126", 84], ["M420 214 C 620 208, 800 214, 960 196", 46]]],

  // --- Lines: under words ---
  under: [[1200, 120], 82, "wet", [["M40 70 C 320 44, 760 82, 1160 46", 30]], 14],
  under2: [[1200, 150], 91, "wet", [["M40 56 C 380 36, 800 60, 1160 34", 26], ["M180 108 C 460 92, 760 112, 1010 88", 18]], 14],
  // The editor's grease pencil: a loose ring around a frame, ends overshooting.
  ring: [[700, 900], 104, "wet", [["M300 62 C 120 70, 46 260, 52 470 C 60 720, 190 850, 370 842 C 570 830, 656 650, 646 430 C 636 190, 540 50, 330 48 C 270 50, 214 72, 176 108", 17]], 12],
  // A tick, for "yes, this one".
  tick: [[260, 200], 112, "wet", [["M36 104 C 70 124, 92 148, 106 168 C 136 112, 180 62, 232 30", 24]], 9],

  // --- Dry brush: big and faint on the walls ---
  fall: [[460, 1200], 121, "dry", [["M210 60 C 180 330, 260 700, 220 1130", 190], ["M340 160 C 330 420, 372 640, 350 900", 34]]],
  hook: [WIDE, 133, "dry", [["M80 96 C 460 60, 900 60, 1060 120 C 1150 170, 1020 250, 760 246", 112], ["M150 190 C 340 178, 520 182, 640 170", 28]]],
  cross: [[900, 600], 142, "dry", [["M60 420 C 300 330, 600 220, 840 120", 130], ["M120 170 C 330 240, 580 380, 820 470", 92]]],
  long: [[1800, 260], 155, "dry", [["M60 150 C 520 96, 1100 176, 1740 104", 120], ["M420 216 C 800 196, 1100 214, 1420 186", 22]]],
  skim: [WIDE, 163, "dry", [["M50 110 C 360 130, 760 84, 1150 112", 62], ["M110 190 C 420 206, 720 168, 1080 190", 74], ["M260 260 C 480 266, 700 246, 880 254", 28]]],
};

const LOAD = { wet: "4.4 0 0 0 -1", dry: "3.4 0 0 0 -1.05" };

await mkdir(OUT, { recursive: true });
for (const [name, [[w, h], seed, load, paths, rough = 34]] of Object.entries(STROKES)) {
  // Bristles run along the stroke: turn the noise for upright boxes.
  const upright = h > w * 1.6;
  const hair = upright ? "0.32 0.0035" : "0.0035 0.32";
  const warp = upright ? "0.05 0.018" : "0.018 0.05";
  const scale = 1600 / Math.max(w, h);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(w * scale)}" height="${Math.round(h * scale)}" viewBox="0 0 ${w} ${h}">
  <filter id="p" filterUnits="userSpaceOnUse" x="0" y="0" width="${w}" height="${h}" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="${warp}" numOctaves="3" seed="${seed}" result="warp"/>
    <feDisplacementMap in="SourceGraphic" in2="warp" scale="${rough}" xChannelSelector="R" yChannelSelector="G" result="rough"/>
    <feTurbulence type="fractalNoise" baseFrequency="${hair}" numOctaves="2" seed="${seed + 5}" result="hair"/>
    <feColorMatrix in="hair" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${LOAD[load]}" result="bristles"/>
    <feComposite in="rough" in2="bristles" operator="in"/>
  </filter>
  <g filter="url(#p)" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">
    ${paths.map(([d, sw]) => `<path d="${d}" stroke-width="${sw}"/>`).join("")}
  </g>
</svg>`;
  const { size } = await sharp(Buffer.from(svg)).webp({ quality: 60, alphaQuality: 70, effort: 6 }).toFile(`${OUT}${name}.webp`);
  console.log(name.padEnd(8), `${Math.round(size / 1024)} KB`);
}

// Worn rubber-stamp ink: solid, with dry patches and pinholes. Masks the Stamp component.
const ink = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
  <filter id="i" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="8" result="grit"/>
    <feColorMatrix in="grit" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -9 0 0 0 6.8" result="a"/>
    <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="23" result="patch"/>
    <feColorMatrix in="patch" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -4 0 0 0 3.5" result="b"/>
    <feComposite in="a" in2="b" operator="in"/>
  </filter>
  <rect width="600" height="600" filter="url(#i)"/>
</svg>`;
await sharp(Buffer.from(ink)).webp({ quality: 60, alphaQuality: 70, effort: 6 }).toFile(`${OUT}ink.webp`);
