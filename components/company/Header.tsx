"use client";

import { useEffect, useRef, useState } from "react";
import { Brand } from "./Brand";
import { LanguageSwitch } from "./LanguageSwitch";
import type { Copy, Locale } from "./copy";

export function Header({ nav, ui, locale }: { nav: Copy["nav"]; ui: Copy["ui"]; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="top">
      <div className="wrap">
        <Brand href="#main" label={ui.home} />
        <button ref={button} className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? ui.close : ui.menu}
        </button>
        <nav className={open ? "links open" : "links"} id="nav" aria-label={ui.main}>
          <a href="#services" onClick={close}>{nav.services}</a>
          <a href="#how" onClick={close}>{nav.how}</a>
          <a href="#projects" onClick={close}>{nav.projects}</a>
          <a href="#about" onClick={close}>{nav.about}</a>
          <a className="btn small" href="#contact" onClick={close}>{nav.cta}</a>
        </nav>
        <LanguageSwitch label={ui.language} current={locale} />
      </div>
    </header>
  );
}
