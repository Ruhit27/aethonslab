"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CREATORS } from "./data";

/** The Content Factory's own header: its wordmark and a switcher between the three creators. */
export function CFHeader() {
  const path = usePathname();
  return (
    <header className="cf-header">
      <div className="wrap cf-header-row">
        <Link href="/content-factory" className="cf-brand" aria-label="Content Factory, all creators">
          <span className="cf-brand-mark" aria-hidden="true">
            CF
          </span>
          <span className="cf-brand-name">Content Factory</span>
        </Link>
        <nav aria-label="Creators">
          <ul className="cf-switch">
            {CREATORS.map((c) => {
              const href = `/content-factory/${c.slug}`;
              const here = path === href;
              return (
                <li key={c.slug}>
                  <Link href={href} className="cf-switch-link" aria-current={here ? "page" : undefined}>
                    <Image src={c.avatar} alt="" width={28} height={28} />
                    <span>{c.handle}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
