"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "@/components/studio/LogoMark";
import { NAV, SERVICE_GROUPS, SERVICES, serviceHref } from "./content";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Aethons Lab, home">
      <span className="brand-mark">
        <LogoMark size={16} />
      </span>
      <span className="brand-name">Aethons Lab</span>
    </Link>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

function ServicesMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const lastPointer = useRef("");

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        root.current?.querySelector<HTMLButtonElement>(".svc-toggle")?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <li
      ref={root}
      className={`svc${open ? " is-open" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      {/* "Services" goes to /services; on touch the first tap opens the panel instead. */}
      <Link
        href="/services"
        className="svc-trigger svc-link"
        onPointerDown={(e) => (lastPointer.current = e.pointerType)}
        onClick={(e) => {
          if (lastPointer.current !== "mouse" && lastPointer.current !== "" && !open) {
            e.preventDefault();
            setOpen(true);
          }
          lastPointer.current = "";
        }}
      >
        Services
      </Link>
      <button
        type="button"
        className="svc-trigger svc-toggle"
        aria-expanded={open}
        aria-controls="svc-panel"
        aria-label={open ? "Hide services" : "Show services"}
        onPointerDown={(e) => (lastPointer.current = e.pointerType)}
        onClick={() => {
          // A mouse has already opened it on hover, so a click keeps it open; keyboard and touch toggle.
          const viaMouse = lastPointer.current === "mouse";
          lastPointer.current = "";
          setOpen((v) => (viaMouse ? true : !v));
        }}
      >
        <span className="svc-caret" aria-hidden="true" />
      </button>
      <div id="svc-panel" className="svc-panel" role="region" aria-label="Services">
        <div className="svc-cols">
          {SERVICE_GROUPS.map((g) => (
            <div className="svc-col" key={g.id}>
              <h3>
                <span className="label">{g.name}</span>
                <span className="job">{g.job}</span>
              </h3>
              <ul>
                {SERVICES.filter((s) => s.group === g.id).map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s)} onClick={() => setOpen(false)}>
                      <span className="n">{pad(SERVICES.indexOf(s) + 1)}</span>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="svc-foot">
          <span>Ads first. Search and web when you&apos;re ready to grow.</span>
          <Link className="ulink" href="/services" onClick={() => setOpen(false)}>
            All services <span className="arr">→</span>
          </Link>
        </div>
      </div>
    </li>
  );
}

export function Nav() {
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
    // Move focus into the sheet when it opens, and back to "Menu" when it closes.
    if (menu) closeBtn.current?.focus();
    else if (wasOpen.current) openBtn.current?.focus();
    wasOpen.current = menu;
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  const close = () => setMenu(false);

  return (
    <>
      <header className={`nav${solid ? " is-solid" : ""}`}>
        <div className="wrap nav-row">
          <Brand />
          <nav aria-label="Main">
            <ul className="nav-links">
              {NAV.map((item) =>
                item.label === "Services" ? (
                  <ServicesMenu key="services" />
                ) : (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <Link className="btn btn-sm nav-cta" href="/#start">
            Start a Project <span className="arr">→</span>
          </Link>
          <div className="nav-menu-btn">
            <button ref={openBtn} type="button" className="menu-btn" aria-expanded={menu} aria-controls="mnav" onClick={() => setMenu(true)}>
              Menu
              <span className="bars" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div id="mnav" className={`mnav${menu ? " is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <div className="mnav-top">
          <Brand />
          <button ref={closeBtn} type="button" className="menu-btn" onClick={close}>
            Close
          </button>
        </div>
        <nav className="mnav-main" aria-label="Main">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} onClick={close}>
              {item.label}
            </Link>
          ))}
        </nav>
        {SERVICE_GROUPS.map((g) => (
          <div className="mnav-group" key={g.id}>
            <span className="label">
              {g.name} · {g.job}
            </span>
            {SERVICES.filter((s) => s.group === g.id).map((s) => (
              <Link key={s.slug} href={serviceHref(s)} onClick={close}>
                {s.title}
              </Link>
            ))}
          </div>
        ))}
        <Link className="btn btn-red" href="/#start" onClick={close}>
          Start a Project <span className="arr">→</span>
        </Link>
      </div>
    </>
  );
}
