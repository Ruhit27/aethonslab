// The Aethons Lab mark: an Æ monogram (the classical spelling of Æthon), drawn in the current text colour.
// Master files: ~/Documents/aethon-lab/ad-studio/brand/aethon-mark.svg
export function LogoMark({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.8)}
      viewBox="0 0 40 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="4.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
    >
      <path d="M3 30 L17 2 H37 M17 2 V30 H37 M9.5 17 H33" />
    </svg>
  );
}
