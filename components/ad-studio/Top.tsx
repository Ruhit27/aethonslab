"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Wa } from "@/components/blue/bits";
import { chat, ui } from "@/components/blue/copy";
import { Brand } from "@/components/company/Brand";
import { footer, nav } from "./copy";

const LINKS = [
  { href: "#kinds", name: nav.kinds },
  { href: "#watch", name: nav.ads },
  { href: "#how", name: nav.how },
  { href: "#faq", name: nav.faq },
];

/** The home page's header, with this page's links. */
export function Top() {
  const [menu, setMenu] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      button.current?.focus();
      setMenu(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <>
      <header className="top st-top">
        <Brand href="/" label={ui.home} />
        <nav aria-label={ui.main}>
          {LINKS.map((l) => <a key={l.href} href={l.href}>{l.name}</a>)}
          <Link href="/">{nav.home}</Link>
        </nav>
        <Wa className="ghost" text={chat.about(footer.text)}>{nav.cta}</Wa>
      </header>
      <button ref={button} className="burger" type="button" aria-expanded={menu} aria-controls="menu" aria-label={menu ? ui.close : ui.menu} onClick={() => setMenu(!menu)}>
        <i /><i />
      </button>
      <nav className="sheet" id="menu" aria-label={ui.main} hidden={!menu}>
        {LINKS.map((l) => <a key={l.href} href={l.href} onClick={() => setMenu(false)}>{l.name}</a>)}
        <Link href="/">{nav.home}</Link>
        <Wa className="btn" text={chat.about(footer.text)} onClick={() => setMenu(false)}>{nav.cta}</Wa>
      </nav>
    </>
  );
}
