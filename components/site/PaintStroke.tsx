/**
 * Hand-made paint strokes, drawn in code: a broad brush path, roughened at the edges and
 * dragged dry with bristle streaks. Paper-white ink at low strength, or a small red swipe.
 * Purely decorative: always aria-hidden.
 */

type Shape = { d: string; w: number };

const SHAPES: Record<"sweep" | "arc" | "drag" | "swipe", Shape[]> = {
  // A long, slightly rising sweep with a thin tail.
  sweep: [
    { d: "M70 205 C 330 150, 640 215, 930 150 S 1110 118, 1150 112", w: 118 },
    { d: "M140 268 C 420 238, 700 262, 1040 214", w: 26 },
  ],
  // A heavy arc, loaded at the start, running out.
  arc: [
    { d: "M60 230 C 260 70, 720 40, 1140 170", w: 132 },
    { d: "M520 120 C 760 98, 980 130, 1150 196", w: 34 },
  ],
  // A short, fast drag, nearly flat.
  drag: [
    { d: "M90 160 C 360 140, 760 176, 1110 140", w: 150 },
  ],
  // The small red swipe under a number.
  swipe: [{ d: "M60 190 C 300 170, 760 196, 1140 150", w: 190 }],
};

export function PaintStroke({
  id,
  shape,
  tone = "paper",
  seed = 3,
  className,
}: {
  /** Unique on the page: it names the SVG filter. */
  id: string;
  shape: keyof typeof SHAPES;
  tone?: "paper" | "red";
  seed?: number;
  className?: string;
}) {
  const fill = tone === "red" ? "#D2301F" : "#EFEAE1";
  return (
    <svg
      className={`stroke stroke-${tone}${className ? ` ${className}` : ""}`}
      viewBox="0 0 1200 320"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id={id} filterUnits="userSpaceOnUse" x="0" y="0" width="1200" height="320" colorInterpolationFilters="sRGB">
          {/* Ragged edges */}
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.05" numOctaves="3" seed={seed} result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="34" xChannelSelector="R" yChannelSelector="G" result="rough" />
          {/* Dry-brush bristles: long along the stroke, fine across it */}
          <feTurbulence type="fractalNoise" baseFrequency="0.0035 0.32" numOctaves="2" seed={seed + 5} result="hair" />
          <feColorMatrix
            in="hair"
            type="matrix"
            values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${tone === "red" ? "2.6 0 0 0 -0.25" : "3.4 0 0 0 -1.05"}`}
            result="bristles"
          />
          <feComposite in="rough" in2="bristles" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id})`} fill="none" stroke={fill} strokeLinecap="round">
        {SHAPES[shape].map((s, i) => (
          <path key={i} d={s.d} strokeWidth={s.w} />
        ))}
      </g>
    </svg>
  );
}
