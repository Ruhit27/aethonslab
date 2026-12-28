"use client";

import { useEffect, useRef, useState } from "react";
import { shop, ui } from "./copy";
import { cx, prefersStill } from "./cx";

/** 0 idle, 1 message in, 2 read, 3 slot found, 4 waiting for the shop's yes, 5 approved. */
type Step = 0 | 1 | 2 | 3 | 4 | 5;
type View = "phone" | "flow" | "web";

const VIEWS: View[] = ["phone", "flow", "web"];
const STEP_MS = 750;
const OPEN = 9;
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16];
const STANDS = [0, 1, 2];

const at = (start: number, end: number) => ({
  left: `${((start - OPEN) / HOURS.length) * 100}%`,
  width: `${((end - start) / HOURS.length) * 100}%`,
});

export function HeroDemo() {
  const [picked, setPicked] = useState(0);
  const [step, setStep] = useState<Step>(0);
  /** Small screens show one of the three at a time, and this follows the story. Wide ones show all three. */
  const [view, setView] = useState<View>("phone");
  const timers = useRef<number[]>([]);

  const job = shop.jobs[picked];
  const { phone, flow, web } = shop;

  const later = (ms: number, run: () => void) => timers.current.push(window.setTimeout(run, ms));
  function stopTimers() {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }
  useEffect(() => stopTimers, []);

  function book() {
    if (step !== 0) return;
    if (prefersStill()) {
      setStep(4);
      setView("web");
      return;
    }
    setStep(1);
    later(250, () => setView("flow"));
    ([2, 3, 4] as const).forEach((next, i) => later(STEP_MS * (i + 1), () => setStep(next)));
    later(STEP_MS * 3 + 900, () => setView("web"));
  }

  function approve() {
    if (step !== 4) return;
    stopTimers();
    setStep(5);
    later(prefersStill() ? 0 : 900, () => setView("phone"));
  }

  function reset() {
    stopTimers();
    setStep(0);
    setView("phone");
  }

  const results = [flow.arrived, job.read, job.slot, step === 5 ? flow.sent : flow.hold];
  const status = step === 0 ? flow.idle : `${flow.steps[Math.min(step, 4) - 1]}: ${results[Math.min(step, 4) - 1]}`;

  return (
    <div className="stage" data-view={view} data-step={step} role="group" aria-label={shop.aria}>
      <p className="vh" role="status">{status}</p>

      <div className="tabs">
        {VIEWS.map((v) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}>
            {shop.labels[v]}
          </button>
        ))}
      </div>

      <div className="col col-phone">
        <p className="lab">{shop.labels.phone}</p>
        <div className="phone">
          <div className="screen">
            <PhoneStatus />
            <p className="app-name">{shop.name}</p>
            <fieldset disabled={step !== 0}>
              <legend>{phone.ask}</legend>
              <div className="chips">
                {shop.jobs.map((j, i) => (
                  <label key={j.chip}>
                    <input type="radio" name="problem" checked={picked === i} onChange={() => setPicked(i)} />
                    <span>{j.chip}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <p className="typed">{job.message}</p>
            {step === 5 ? (
              <button className="tap quiet" type="button" onClick={reset}>{phone.again}</button>
            ) : (
              <button className={cx("tap", step === 0 && "hint")} type="button" aria-disabled={step !== 0} onClick={book}>
                {step === 0 ? phone.book : phone.sent}
              </button>
            )}
            {step === 5 ? (
              <div className="note done">
                <b>{phone.done}</b>
                <strong>{job.time}</strong>
                <p>{job.reply}</p>
              </div>
            ) : (
              <>
                {step > 0 && (
                  <div className="note" key={step === 4 ? "check" : "wait"}>
                    <b>{step === 4 ? phone.check.title : phone.wait.title}</b>
                    <p>{step === 4 ? phone.check.body : phone.wait.body}</p>
                  </div>
                )}
                <div className="past">
                  <p>{phone.history}</p>
                  <ul>
                    {phone.past.map((p) => (
                      <li key={p.job}>
                        <b>{p.job}</b> <span>{p.when}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="col col-flow">
        <p className="lab">{shop.labels.flow}</p>
        <ol className="flow">
          {flow.steps.map((title, i) => {
            const on = step > i;
            const unsure = i === 1 && !job.sure;
            const hold = i === 3 && step === 4;
            return (
              <li key={title} className={cx(on && "on", on && (unsure || hold) && "ask", step === i + 1 && step < 4 && "now")}>
                <b>{title}</b>
                {on && <span>{results[i]}</span>}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="col col-web">
        <p className="lab">
          {shop.labels.web} <span className="demo">{shop.badge}</span>
        </p>
        <div className="win">
          <div className="bar">
            <span className="dots" aria-hidden="true"><i /><i /><i /></span>
            <b>{web.title}</b>
            <span>{web.day}</span>
          </div>
          <div className="diary">
            <div className="hours" aria-hidden="true">
              {HOURS.map((h) => <span key={h}>{h}:00</span>)}
            </div>
            {STANDS.map((s) => (
              <div className="stand" key={s}>
                <span>{web.stand} {s + 1}</span>
                <div className="lane">
                  {shop.diary.filter((d) => d.stand === s).map((d) => (
                    <i key={d.start} style={at(d.start, d.end)}>{d.job}</i>
                  ))}
                  {step >= 3 && job.stand === s && (
                    <i className={cx("new", step === 5 && "set")} style={at(job.start, job.end)}>{job.block}</i>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="desk">
            {step < 4 ? (
              <p className="empty">{web.empty}</p>
            ) : (
              <>
                <div>
                  <p className="k">{web.from}</p>
                  <p>{job.message}</p>
                  <p className={job.sure ? "tag" : "tag ask"}>{job.sure ? job.read : web.unsure}</p>
                </div>
                <div>
                  <p className="k">{web.reply}</p>
                  <p>{job.reply}</p>
                  <button className="yes" type="button" aria-disabled={step === 5} onClick={approve}>
                    {step === 5 ? web.approved : web.approve}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** The top line of a phone screen. `off` shows the no-signal words in place of the bars. */
export function PhoneStatus({ off }: { off?: string }) {
  return (
    <div className="stat">
      <span aria-hidden="true">9:41</span>
      {off ? (
        <span className="nosig">{off}</span>
      ) : (
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true">
          <path d="M0 8h3v4H0zM5 5.5h3V12H5zM10 3h3v9h-3zM15 0h3v12h-3z" />
        </svg>
      )}
    </div>
  );
}

export function DemoBadge() {
  return <span className="demo">{ui.demo}</span>;
}
