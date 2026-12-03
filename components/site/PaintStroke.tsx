import type { CSSProperties } from "react";

/**
 * Hand-made paint strokes. The shapes are painted once by scripts/build-strokes.mjs and used
 * here as a mask, so one stroke can be red, paper or ink. Purely decorative: always aria-hidden.
 *
 * Taste rules: about one red stroke per screen, never behind a red word, and no two alike
 * on a page (change the shape, the size or the angle in the CSS).
 * The parent needs `position: relative; isolation: isolate`.
 */

export type StrokeShape =
  // thick paint, for behind numbers
  | "swipe" | "double" | "dab" | "scrub" | "slash" | "wedge"
  // lines
  | "under" | "under2" | "ring" | "tick"
  // dry brush, big and faint on the walls
  | "sweep" | "arc" | "drag" | "fall" | "hook" | "cross" | "long" | "skim";

export function PaintStroke({
  shape,
  tone = "paper",
  scroll = false,
  className,
}: {
  shape: StrokeShape;
  tone?: "paper" | "red";
  /** Paints itself in as it scrolls into view. Not inside an `overflow: hidden` box. */
  scroll?: boolean;
  className?: string;
}) {
  return (
    <span
      className={["stroke", `stroke-${tone}`, scroll && "stroke-scroll", className].filter(Boolean).join(" ")}
      style={{ "--paint": `url(/strokes/${shape}.webp)` } as CSSProperties}
      aria-hidden="true"
    />
  );
}
