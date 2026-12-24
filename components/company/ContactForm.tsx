"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Copy, Locale } from "./copy";

type Field = "name" | "email" | "company";
type FieldErrors = Partial<Record<Field, string>>;
type State = "idle" | "sending" | "sent" | "limit" | "failed" | "offline";

const FIELDS: Field[] = ["name", "email", "company"];
// Same check as /api/lead.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** `needsEn`: the English needs, so the team's sheet reads the same whatever the page's language. */
export function ContactForm({ copy: c, needsEn, locale }: { copy: Copy["contact"]; needsEn: string[]; locale: Locale }) {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const sent = useRef<HTMLDivElement>(null);

  // The form is gone after sending, so focus moves to the message that replaces it.
  useEffect(() => {
    if (state === "sent") sent.current?.focus();
  }, [state]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? "").trim();

    const found: FieldErrors = {};
    if (!text("name")) found.name = c.errors.name;
    if (!EMAIL_RE.test(text("email"))) found.email = c.errors.email;
    if (!text("company")) found.company = c.errors.company;
    setErrors(found);
    const first = FIELDS.find((f) => found[f]);
    if (first) {
      setState("idle");
      form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setState("sending");
    let res: Response;
    try {
      res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: text("name"),
          email: text("email"),
          business: text("company"),
          website: "",
          country: "",
          pkg: `Company site: ${needsEn[Number(text("need"))]}${locale === "el" ? " (Greek)" : ""}`,
          message: text("message"),
          company_site: text("company_site"),
        }),
      });
    } catch {
      setState("offline");
      return;
    }
    const json = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    setState(res.ok && json?.ok ? "sent" : res.status === 429 ? "limit" : "failed");
  }

  if (state === "sent") {
    return (
      <div className="sent" role="status" tabIndex={-1} ref={sent}>
        <h3>{c.sentTitle}</h3>
        <p>{c.sentBody}</p>
      </div>
    );
  }

  const field = (name: Field) => ({
    id: `f-${name}`,
    name,
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `f-${name}-err` : undefined,
    onChange: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
  });
  const error = (name: Field) =>
    errors[name] && (
      <p className="err" id={`f-${name}-err`}>
        {errors[name]}
      </p>
    );
  const sending = state === "sending";

  return (
    <form onSubmit={onSubmit} noValidate>
      <div>
        <label htmlFor="f-name">{c.name}</label>
        <input {...field("name")} autoComplete="name" maxLength={120} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="f-email">{c.email}</label>
        <input {...field("email")} type="email" autoComplete="email" maxLength={200} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="f-company">{c.company}</label>
        <input {...field("company")} autoComplete="organization" maxLength={160} />
        {error("company")}
      </div>
      <div>
        <label htmlFor="f-need">{c.need}</label>
        <select id="f-need" name="need" defaultValue={c.needs.length - 1}>
          {c.needs.map((need, i) => (
            <option key={need} value={i}>
              {need}
            </option>
          ))}
        </select>
      </div>
      <div className="full">
        <label htmlFor="f-how">{c.how}</label>
        <textarea id="f-how" name="message" rows={5} maxLength={2000} />
      </div>
      {/* Honeypot: people never see it, and /api/lead drops anything that fills it. */}
      <div className="hp" aria-hidden="true">
        <input name="company_site" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="full send">
        <button className="btn" type="submit" aria-disabled={sending}>
          {sending ? c.sending : c.send}
        </button>
        <p className="fine">{c.fine}</p>
        {(state === "limit" || state === "failed" || state === "offline") && (
          <p className="err" role="alert">
            {c.errors[state]}
          </p>
        )}
      </div>
    </form>
  );
}
