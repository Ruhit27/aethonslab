/**
 * A title with exactly one word in tally red. `red` names the word (or the few characters)
 * that carries the meaning; without it, or if it isn't in the text, the last word is red.
 */
export function Title({ text, red }: { text: string; red?: string }) {
  let start = red ? text.indexOf(red) : -1;
  let end = start + (red?.length ?? 0);
  if (start < 0) {
    end = text.replace(/[.?!]+$/, "").length;
    start = text.lastIndexOf(" ", end - 1) + 1;
  }
  return (
    <>
      {text.slice(0, start)}
      <span className="red-word">{text.slice(start, end)}</span>
      {text.slice(end)}
    </>
  );
}
