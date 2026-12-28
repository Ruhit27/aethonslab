/** The five small pictures in the problems section. Decoration only: the words beside them say it all. */
export function ProblemArt({ kind }: { kind: string }) {
  return <div className={`pa pa-${kind}`} aria-hidden="true">{ART[kind]}</div>;
}

const ART: Record<string, React.ReactNode> = {
  sheet: (
    <div className="win">
      <p><b>orders_final_v7</b><small>saved by ?</small></p>
      <div className="cells">{Array.from({ length: 18 }, (_, i) => <i key={i} className={i === 8 ? "hit" : undefined} />)}</div>
      <p className="err">#REF!</p>
      <span className="cur">Lee is sorting</span>
    </div>
  ),
  bill: (
    <div className="seats">
      <p><b>Monthly seats</b><b>+ 1</b></p>
      <div>{[34, 42, 48, 60, 68, 82, 100].map((h) => <i key={h} style={{ height: `${h}%` }} />)}</div>
    </div>
  ),
  avoid: (
    <div className="notes">
      <p>Where do I enter a return?</p>
      <p>Nowhere. Write it down for now.</p>
      <p>It wants 14 fields for one box.</p>
    </div>
  ),
  half: (
    <div className="signin">
      <b>Welcome</b>
      <i /><i />
      <span>Log in</span>
      <small>Version 0.1</small>
    </div>
  ),
  bot: (
    <div className="talk">
      <p>Can you enter this order for me?</p>
      <p>I can tell you about our opening hours!</p>
      <span>Ask me anything<i /></span>
    </div>
  ),
};
