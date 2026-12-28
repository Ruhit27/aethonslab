export const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

export const prefersStill = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
