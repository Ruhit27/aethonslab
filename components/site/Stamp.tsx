/** A rubber stamp in red ink, pressed by hand. Decorative: the same words are in the copy. */
export function Stamp({ className }: { className?: string }) {
  return (
    <div className={`stamp${className ? ` ${className}` : ""}`} aria-hidden="true">
      <span>Aethons Lab</span>
      <b>Fixed price</b>
      <span>No day rates</span>
    </div>
  );
}
