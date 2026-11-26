"use client";

import { useEffect, useState, type FormEvent } from "react";
import { COUNTRIES, PACKAGES, WALKTHROUGH } from "./content";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const PKG_OPTIONS = ["Free samples first", ...PACKAGES.map((p) => p.name), WALKTHROUGH.name, "Not sure yet"];

export function BriefForm() {
  const [state, setState] = useState<State>({ kind: "idle" });
  const [pkg, setPkg] = useState(PKG_OPTIONS[0]);

  // A package card's button pre-selects that package here.
  useEffect(() => {
    const onPick = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      if (PKG_OPTIONS.includes(name)) setPkg(name);
    };
    window.addEventListener("studio:pkg", onPick);
    return () => window.removeEventListener("studio:pkg", onPick);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && json?.ok) {
        setState({ kind: "sent" });
        form.reset();
      } else {
        setState({ kind: "error", message: json?.error ?? "Your brief didn't send. Try again in a minute." });
      }
    } catch {
      setState({ kind: "error", message: "No connection. Check your internet and send it again." });
    }
  }

  if (state.kind === "sent") {
    return (
      <div className="sent" role="status">
        <h3>Brief received.</h3>
        <p>We&apos;ll look at your business and reply within 2 working days, usually with your free samples attached.</p>
      </div>
    );
  }

  return (
    <form className="brief" onSubmit={onSubmit} noValidate>
      <div className="row">
        <label htmlFor="b-name">
          Your name
          <input id="b-name" name="name" autoComplete="name" required />
        </label>
        <label htmlFor="b-email">
          Email
          <input id="b-email" name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="row">
        <label htmlFor="b-business">
          Business name
          <input id="b-business" name="business" autoComplete="organization" required />
        </label>
        <label htmlFor="b-website">
          Website or Instagram
          <input id="b-website" name="website" placeholder="yourshop.com or @yourshop" />
        </label>
      </div>
      <div className="row">
        <label htmlFor="b-country">
          Country
          <select id="b-country" name="country" defaultValue={COUNTRIES[0]}>
            {COUNTRIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label htmlFor="b-pkg">
          What you&apos;re after
          <select id="b-pkg" name="pkg" value={pkg} onChange={(e) => setPkg(e.target.value)}>
            {PKG_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
      </div>
      <label htmlFor="b-message">
        Tell us about it <span className="opt">(optional)</span>
        <textarea
          id="b-message"
          name="message"
          rows={4}
          placeholder="What you sell, what's coming up (a launch, a season, a new menu), and anything you love or hate in ads."
        />
      </label>
      <label htmlFor="b-company-site" className="hp" aria-hidden="true">
        Leave this empty
        <input id="b-company-site" name="company_site" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="send">
        <button className="btn" type="submit" disabled={state.kind === "sending"}>
          {state.kind === "sending" ? "Sending…" : "Send brief"}
        </button>
        <p className="fine">Free, no obligation. We only use your details to reply to you.</p>
      </div>
      {state.kind === "error" && (
        <p className="err" role="alert">
          {state.message}
        </p>
      )}
    </form>
  );
}
