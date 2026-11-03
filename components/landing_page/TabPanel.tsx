"use client";

import * as React from "react";
import Image from "next/image";
import type { PanelTab } from "./content";
import { ExternalLink, SiteLink } from "./kit";

/** Pill tabs over a dark panel: used by Services and Brand deals. */
export function TabPanel({ tabs, label }: { tabs: PanelTab[]; label: string }) {
  const [active, setActive] = React.useState(0);
  const baseId = React.useId();
  const tab = tabs[active];
  const TabLink = tab.link.href.startsWith("http") ? ExternalLink : SiteLink;

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    event.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[next]?.focus();
  }

  return (
    <div className="reveal">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="my-[var(--s5)] flex flex-wrap justify-center gap-2"
      >
        {tabs.map((item, index) => (
          <button
            key={item.label}
            type="button"
            role="tab"
            id={`${baseId}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${baseId}-panel`}
            tabIndex={index === active ? 0 : -1}
            className="tab"
            onClick={() => setActive(index)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active}`}
        className="panel"
      >
        <div className="panel-grid">
          <div className="panel-slot">
            <Image
              key={tab.image}
              src={tab.image}
              alt={tab.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 380px"
              className="object-cover"
              style={{ objectPosition: tab.imagePosition }}
            />
          </div>

          <div>
            <p className="eyebrow text-coral">{tab.eyebrow}</p>
            <h3 className="mt-2 text-[length:var(--fs-h3)] leading-[1.05] tracking-[-0.02em] text-paper">
              {tab.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {tab.chips.map((chip) => (
                <span key={chip} className="panel-chip">
                  {chip}
                </span>
              ))}
            </div>
            <p className="mt-4 max-w-[56ch] text-[length:var(--fs-base)] leading-[1.6] text-[color:var(--paper-65)]">
              {tab.body}
            </p>
            <TabLink href={tab.link.href} className="link-mono mt-4 inline-block text-paper">
              {tab.link.label} →
            </TabLink>
          </div>
        </div>
      </div>
    </div>
  );
}
