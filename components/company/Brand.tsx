export const MARK_PATH = "M3 30 L17 2 H37 M17 2 V30 H37 M9.5 17 H33";

export function Brand({ href, label }: { href: string; label: string }) {
  return (
    <a className="brand" href={href} aria-label={label}>
      <svg width="30" height="24" viewBox="0 0 40 32" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="square" aria-hidden="true">
        <path d={MARK_PATH} />
      </svg>
      <span className="word">Aethons Lab</span>
    </a>
  );
}
