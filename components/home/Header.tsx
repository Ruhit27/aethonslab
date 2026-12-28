"use client";

import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/company/Brand";
import { LanguageSwitch } from "@/components/company/LanguageSwitch";
import { nav, ui } from "./copy";
import { WhatsAppLink } from "./WhatsAppLink";

export function Header() {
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
      <div className="pill">
        <Brand href="#main" label={ui.home} />
        <nav className={open ? "links open" : "links"} id="nav" aria-label={ui.main}>
          <a href="#services" onClick={close}>{nav.services}</a>
          <a href="#how" onClick={close}>{nav.how}</a>
          <a href="#about" onClick={close}>{nav.about}</a>
          {/* The button beside the menu is hidden on phones, so it moves in here. */}
          <WhatsAppLink className="only-menu" onClick={close}>{nav.cta}</WhatsAppLink>
        </nav>
        <LanguageSwitch label={ui.language} current="en" />
        <WhatsAppLink className="btn small" onClick={close}>{nav.cta}</WhatsAppLink>
        <button ref={button} className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? ui.close : ui.menu}
        </button>
      </div>
    </header>
  );
}
