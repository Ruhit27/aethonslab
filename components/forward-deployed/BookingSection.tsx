"use client";

import * as React from "react";
import { Check, LoaderCircle, Send } from "lucide-react";
import { BOOKING, BOOK_HREF } from "./content";
import { btn, Container, Section } from "./kit";
import { cn } from "./utils";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const inputClass =
  "w-full border border-border-strong bg-background px-4 py-3 text-base text-foreground outline-none transition-colors placeholder:text-text-soft focus:border-primary-purple";
const labelClass = "grid gap-2 text-sm font-medium text-foreground";

/** Booking form. Saves to the same leads sheet as the studio brief form, under its own package name. */
export function BookingSection() {
  const [status, setStatus] = React.useState<Status>({ kind: "idle" });
  const sending = status.kind === "sending";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, pkg: "Forward deployed: automation audit" }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      setStatus(
        res.ok && json?.ok
          ? { kind: "sent" }
          : { kind: "error", message: json?.error ?? "Your request didn't send. Try again in a minute." },
      );
    } catch {
      setStatus({ kind: "error", message: "No connection. Check your internet and send it again." });
    }
  }

  return (
    <Section id={BOOK_HREF.slice(1)} className="scroll-mt-20 bg-background">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{BOOKING.title}</h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg">{BOOKING.body}</p>
          <ul className="mt-8 space-y-3">
            {BOOKING.checklist.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm font-medium">
                <Check className="h-4 w-4 text-primary-purple" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {status.kind === "sent" ? (
          <div role="status" className="self-start border border-border bg-card p-6 sm:p-8">
            <h3 className="text-xl font-semibold">Request received.</h3>
            <p className="mt-2 text-muted-foreground">We&apos;ll reply by email to set up your call.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-5 border border-border bg-card p-6 sm:grid-cols-2 sm:p-8">
            <label className={labelClass}>
              Your name
              <input name="name" required maxLength={120} autoComplete="name" className={inputClass} />
            </label>
            <label className={labelClass}>
              Email
              <input name="email" type="email" required maxLength={200} autoComplete="email" className={inputClass} />
            </label>
            <label className={cn(labelClass, "sm:col-span-2")}>
              Business name
              <input name="business" required maxLength={160} autoComplete="organization" className={inputClass} />
            </label>
            <label className={cn(labelClass, "sm:col-span-2")}>
              Which task eats most of your team&apos;s week?
              <textarea name="message" required maxLength={2000} rows={4} className={inputClass} />
            </label>
            {/* Honeypot for bots; hidden from people and screen readers. */}
            <input name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="sm:col-span-2">
              <button type="submit" disabled={sending} className={cn(btn.heroPrimary, "disabled:opacity-60")}>
                {sending ? "Sending" : "Send request"}
                {sending ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              {status.kind === "error" && (
                <p role="alert" className="mt-4 text-sm text-destructive">
                  {status.message}
                </p>
              )}
            </div>
          </form>
        )}
      </Container>
    </Section>
  );
}
