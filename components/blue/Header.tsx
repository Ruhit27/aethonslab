"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/company/Brand";
import { Arrow, Art, Logo, Wa } from "./bits";
import { chat, connects, nav, services, ui } from "./copy";

const LINKS = [
  { href: "#examples", name: nav.examples },
  { href: "#how", name: nav.how },
  { href: "#tools", name: nav.tools },
  { href: "#faq", name: nav.faq },
  { href: "#about", name: nav.about },
];

export function Header() {
  const [mega, setMega] = useState(false);
  const [menu, setMenu] = useState(false);
  const megaButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mega && !menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      (mega ? megaButton : menuButton).current?.focus();
      setMega(false);
      setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mega, menu]);

  return (
    <>
      <header className="top">
        <Brand href="#main" label={ui.home} />
        <nav aria-label={ui.main}>
          <div className="drop" onPointerEnter={(e) => e.pointerType === "mouse" && setMega(true)} onPointerLeave={(e) => e.pointerType === "mouse" && setMega(false)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setMega(false)}>
            <button ref={megaButton} type="button" aria-expanded={mega} aria-controls="mega" onClick={(e) => setMega(e.detail === 0 ? !mega : true)}>{nav.services}<Arrow way="down" /></button>
            <div className="mega" id="mega" hidden={!mega}>
              <ul>
                {services.list.map((s) => (
                  <li key={s.art}>
                    <Wa text={chat.about(s.text)}>
                      <span className="pic"><Art name={s.art} size={900} ratio={900 / 640} sizes="240px" /></span>
                      <small>{s.hint}</small>
                      <b>{s.title}<Arrow /></b>
                    </Wa>
                    <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  </li>
                ))}
              </ul>
              <div className="mega-tools">
                <div><b>{services.tools}</b><small>{services.toolsNote}</small></div>
                <a href="#tools" onClick={() => setMega(false)}>{services.allTools}<Arrow way="right" /></a>
                <ul>{connects.map((t) => <li key={t.name}><Logo tool={t} /></li>)}</ul>
              </div>
            </div>
          </div>
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.name}</a>)}
        </nav>
        <Link className="lang" href="/el" lang="el" hrefLang="el" aria-label={ui.greek} prefetch={false}>ΕΛ</Link>
        <Wa className="ghost">{nav.cta}</Wa>
      </header>
      <button ref={menuButton} className="burger" type="button" aria-expanded={menu} aria-controls="menu" aria-label={menu ? ui.close : ui.menu} onClick={() => setMenu(!menu)}>
        <i /><i />
      </button>
      <nav className="sheet" id="menu" aria-label={ui.main} hidden={!menu}>
        <a href="#services" onClick={() => setMenu(false)}>{nav.services}</a>
        {LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.name}</a>)}
        <Wa className="btn" onClick={() => setMenu(false)}>{nav.cta}</Wa>
      </nav>
    </>
  );
}

/** The small bar at the bottom of wide screens. It comes in once the first screen is gone. `children` replaces the home page's links. */
export function Dock({ children }: { children?: React.ReactNode }) {
  const mark = useRef<HTMLSpanElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!mark.current) return;
    const seen = new IntersectionObserver(([entry]) => setOn(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    seen.observe(mark.current);
    return () => seen.disconnect();
  }, []);
  return (
    <>
      <span ref={mark} className="mark" aria-hidden="true" />
      <nav className="dock" aria-label={ui.quick} data-on={on} inert={!on}>
        {children ?? (
          <>
            <a href="#services">{nav.services}</a>
            <a href="#examples">{nav.examples}</a>
            <Wa className="btn">{nav.cta}</Wa>
            <a href="#how">{nav.how}</a>
            <a href="#faq">{nav.faq}</a>
          </>
        )}
      </nav>
    </>
  );
}
