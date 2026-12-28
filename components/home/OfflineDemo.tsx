"use client";

import { useState } from "react";
import { services } from "./copy";
import { cx } from "./cx";
import { DemoBadge, PhoneStatus } from "./HeroDemo";

const { screen, signal, on, off } = services.mobile;

/** A driver's app that keeps working without signal: ticks stay on the phone, then reach the office. */
export function OfflineDemo() {
  const [online, setOnline] = useState(true);
  const [done, setDone] = useState([true, false, false, false]);
  /** What had reached the office when the signal went. While online, the office sees `done`. */
  const [seen, setSeen] = useState(done);

  const office = online ? done : seen;
  const count = (list: boolean[]) => list.filter(Boolean).length;
  const waiting = done.filter((d, i) => d !== office[i]).length;

  function toggle() {
    if (online) setSeen(done);
    setOnline(!online);
  }

  return (
    <div className="offline">
      <div className="phone">
        <div className="screen">
          <PhoneStatus off={online ? undefined : screen.noSignal} />
          <p className="app-name">{screen.title}</p>
          <ul className="stops">
            {screen.stops.map((stop, i) => (
              <li key={stop.name}>
                <label>
                  <input type="checkbox" checked={done[i]} onChange={() => setDone(done.map((d, j) => (j === i ? !d : d)))} />
                  <span>
                    <b>{stop.name}</b>
                    <span>{stop.note}</span>
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <p className={cx("sync", waiting > 0 && "wait")} role="status">{waiting > 0 ? `${waiting} ${screen.saved}` : screen.allSent}</p>
        </div>
      </div>

      <div className="side">
        <button className="switch" type="button" role="switch" aria-checked={online} onClick={toggle}>
          <span>{signal}</span>
          <i aria-hidden="true" />
          <b aria-hidden="true">{online ? on : off}</b>
        </button>
        <div className="win office">
          <div className="bar">
            <b>{screen.office}</b>
            <DemoBadge />
          </div>
          <p className="big-n">
            {count(office)} <span>{screen.of} {screen.stops.length} {screen.delivered}</span>
          </p>
          <ul className="pips" aria-hidden="true">
            {office.map((d, i) => <li key={i} className={d ? "on" : undefined} />)}
          </ul>
          <p className={cx("tag", !online && "ask")}>{online ? screen.live : screen.behind}</p>
        </div>
      </div>
    </div>
  );
}
