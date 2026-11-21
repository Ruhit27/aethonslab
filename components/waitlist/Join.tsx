"use client";

import { createContext, useContext, useId, useState, type FormEvent, type ReactNode } from "react";
import { ArrowIcon, CheckCircleIcon } from "./icons";

type JoinState = { joined: boolean; setJoined: (v: boolean) => void };
const JoinContext = createContext<JoinState>({ joined: false, setJoined: () => {} });

/** Shares "this visitor has joined" between the top and bottom forms. */
export function JoinProvider({ children }: { children: ReactNode }) {
  const [joined, setJoined] = useState(false);
  return <JoinContext.Provider value={{ joined, setJoined }}>{children}</JoinContext.Provider>;
}

export function JoinForm({ form, arrow = false }: { form: "top" | "bottom"; arrow?: boolean }) {
  const { joined, setJoined } = useContext(JoinContext);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const id = useId();

  if (joined) return null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), website: data.get("website"), form }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) setJoined(true);
      else setError(json.error || "Something went wrong. Please try again.");
    } catch {
      setError("No connection. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <form className="form" onSubmit={onSubmit} noValidate={false}>
        <label className="sr" htmlFor={`${id}-email`}>
          Email address
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          required
          maxLength={200}
          placeholder="you@email.com"
          autoComplete="email"
        />
        <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn" type="submit" disabled={sending}>
          {sending ? "Saving…" : "Save my spot"}
          {arrow && !sending && <ArrowIcon />}
        </button>
      </form>
      {error && (
        <p className="form-err" role="alert">
          {error}
        </p>
      )}
    </>
  );
}

/** Rendered only before joining. */
export function BeforeJoin({ children }: { children: ReactNode }) {
  return useContext(JoinContext).joined ? null : <>{children}</>;
}

/** Rendered only after joining. */
export function AfterJoin({ children }: { children: ReactNode }) {
  return useContext(JoinContext).joined ? (
    <div role="status">{children}</div>
  ) : (
    <div role="status" />
  );
}

export function JoinedCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="done">
      <CheckCircleIcon />
      <div>
        <b>{title}</b>
        <span style={{ fontSize: 15 }}>{body}</span>
      </div>
    </div>
  );
}
