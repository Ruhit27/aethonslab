"use client";

import { useEffect, useRef, useState } from "react";
import type { Copy, Locale } from "./copy";
import { MONEY, QUESTION, QUOTES } from "./format";

type Phase = "idle" | "reading" | "ask" | "ready" | "approved";
type Answer = "yes" | "no" | null;

// Every name and number in this demo is invented.
const LINES = [
  { qty: 2, price: 140, stock: 14 },
  { qty: 5, price: 36, stock: 48 },
  { qty: 40, price: 1.5, stock: 310 },
];

const cx = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(" ");

export function OrderDesk({ copy: d, locale }: { copy: Copy["desk"]; locale: Locale }) {
  const [phase, setPhase] = useState<Phase>("idle");
  /** How many lines are read so far, and the one being read now. */
  const [found, setFound] = useState(0);
  const [now, setNow] = useState(-1);
  const [answer, setAnswer] = useState<Answer>(null);
  const timers = useRef<number[]>([]);
  const approveBtn = useRef<HTMLButtonElement>(null);

  const money = MONEY[locale];
  const raw = `${QUOTES[locale][0]}${d.raw}${QUOTES[locale][1]}`;

  function clearTimers() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }
  useEffect(() => clearTimers, []);

  // The question's buttons are gone once it's answered, so focus moves on to Approve.
  useEffect(() => {
    if (phase === "ready") approveBtn.current?.focus({ preventScroll: true });
  }, [phase]);

  function reset() {
    clearTimers();
    setPhase("idle");
    setFound(0);
    setNow(-1);
    setAnswer(null);
  }

  function foundLine(i: number) {
    setFound(i + 1);
    if (i === LINES.length - 1) setPhase("ask");
  }

  function read() {
    setPhase("reading");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      foundLine(LINES.length - 1);
      return;
    }
    LINES.forEach((_, i) => {
      timers.current.push(
        window.setTimeout(() => setNow(i), 200 + i * 1000),
        window.setTimeout(() => foundLine(i), 900 + i * 1000),
      );
    });
  }

  function onRun() {
    if (phase === "idle") read();
    else if (phase !== "reading") reset();
  }

  function onAnswer(value: "yes" | "no") {
    if (phase !== "ask") return;
    setAnswer(value);
    setPhase("ready");
  }

  function lineView(i: number) {
    const line = LINES[i];
    if (i >= found) {
      const reading = i === now;
      return { title: `${d.line} ${i + 1}`, info: reading ? d.reading : d.notRead, want: reading ? "now" : "", waiting: true };
    }
    const qty = `× ${line.qty}`;
    const inStock = `${line.stock} ${d.inStock}`;
    if (i < 2) return { title: d.items[i], qty, info: inStock, tag: d.matched, tone: "ok", want: "read" };
    if (answer === "yes") return { title: d.items[i], qty, info: inStock, tag: d.confirmed, tone: "ok", want: "read" };
    if (answer === "no") return { title: raw, qty, info: d.notInQuote, tag: d.onHold, tone: "ask", want: "doubt" };
    return { title: raw, qty, info: `${d.items[i]}${QUESTION[locale]}`, tag: d.check, tone: "ask", want: "doubt" };
  }

  const views = LINES.map((_, i) => lineView(i));
  const quoted = LINES.map((line, i) => ({ item: d.items[i], qty: line.qty, sum: line.qty * line.price })).filter(
    (_, i) => i < found && (i < 2 || answer === "yes"),
  );
  const total = quoted.reduce((sum, line) => sum + line.sum, 0);

  const mailTag = {
    idle: { text: d.tags.new, tone: "" },
    reading: { text: d.tags.reading, tone: "" },
    ask: { text: d.tags.person, tone: "ask" },
    ready: { text: d.tags.ready, tone: "ok" },
    approved: { text: d.approved, tone: "done" },
  }[phase];
  const note = phase === "reading" ? d.note.idle : d.note[phase];
  const approved = phase === "approved";

  return (
    <div className="win desk" role="group" aria-label={d.aria}>
      <div className="bar main">
        <div className="left">
          <span>{d.title}</span>
          <span className="demo">{d.badge}</span>
        </div>
        <span className="status" role="status">{d.status[phase]}</span>
        <button
          className={cx("btn small run", phase !== "idle" && phase !== "reading" && "quiet")}
          type="button"
          aria-disabled={phase === "reading"}
          onClick={onRun}
        >
          {phase === "idle" ? d.run : phase === "reading" ? d.reading : d.again}
        </button>
      </div>
      <div className="panes">
        <div className="pane">
          <p className="ph mail-ph">
            {d.inbox} <span>{d.mail.length}</span>
          </p>
          <ul className="mail">
            {d.mail.map((mail, i) => (
              <li key={mail.from} className={i === 0 ? "on" : undefined}>
                <b>{mail.from}</b>
                <p>{mail.subject}</p>
                {i === 0 ? <span className={cx("tag", mailTag.tone)}>{mailTag.text}</span> : <span className="tag">{mail.tag}</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="pane docpane">
          <p className="ph">
            {d.mail[0].subject} <span>{d.page}</span>
          </p>
          <div className="sheet">
            <div className="from">
              <b>{d.mail[0].from}</b>
              <span>
                {d.order}
                <br />
                {d.date}
              </span>
            </div>
            <p>{d.hello}</p>
            <ul className="want">
              {LINES.map((line, i) => (
                <li key={i} className={views[i].want || undefined}>
                  <span>{line.qty}</span>
                  <span>{i === 2 ? d.raw : d.items[i]}</span>
                </li>
              ))}
            </ul>
            <p>
              {d.bye}
              <br />
              {d.thanks}
            </p>
          </div>
        </div>

        <div className="pane">
          <p className="ph">
            {d.found} <span>{`${found} ${d.of} ${LINES.length}`}</span>
          </p>
          <ol className="rows">
            {views.map((view, i) => (
              <li key={i} className={view.waiting ? "wait" : undefined}>
                <div className="r1">
                  <span>{view.title}</span>
                  <span className="n">{view.qty}</span>
                </div>
                <div className="r2">
                  <span>{view.info}</span>
                  {view.tag && <span className={cx("tag", view.tone)}>{view.tag}</span>}
                </div>
              </li>
            ))}
          </ol>
          {phase === "ask" && (
            <div className="ask-box">
              <p id="askq">{d.question}</p>
              <div role="group" aria-labelledby="askq">
                <button type="button" onClick={() => onAnswer("yes")}>{d.yes}</button>
                <button type="button" onClick={() => onAnswer("no")}>{d.no}</button>
              </div>
            </div>
          )}
        </div>

        <div className="pane">
          <p className="ph">
            {d.quoteFor}{" "}
            <span className={cx("tag", approved && "done")}>{approved ? d.approved : found > 0 ? d.tags.draft : d.tags.empty}</span>
          </p>
          <div className="quote">
            {quoted.length === 0 ? (
              <p className="empty">{d.empty}</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th scope="col">{d.item}</th>
                    <th scope="col">{d.qty}</th>
                    <th scope="col">EUR</th>
                  </tr>
                </thead>
                <tbody>
                  {quoted.map((line) => (
                    <tr key={line.item}>
                      <td>{line.item}</td>
                      <td>{line.qty}</td>
                      <td>{money.format(line.sum)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={2}>{d.total}</td>
                    <td>{money.format(total)}</td>
                  </tr>
                </tfoot>
              </table>
            )}
            {answer === "no" && <p className="hold">{d.holdNote}</p>}
            <div className="end">
              <p>{note}</p>
              <button
                ref={approveBtn}
                className={cx("btn", approved && "is-ok")}
                type="button"
                aria-disabled={phase !== "ready"}
                onClick={() => phase === "ready" && setPhase("approved")}
              >
                {approved ? d.approved : d.approve}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
