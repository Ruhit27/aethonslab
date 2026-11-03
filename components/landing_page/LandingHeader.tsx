"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ANNOUNCEMENT, MEDIA_KIT_HREF, NAV_LINKS, REELS_MESSAGE, whatsappHref } from "./content";
import { ExternalLink, SiteLink } from "./kit";
import { Logo } from "./Logo";

export function LandingHeader() {
  const [open, setOpen] = React.useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div className="ann-bar">
        {ANNOUNCEMENT}
        <span className="hidden md:inline">
          {" · "}
          <ExternalLink href={whatsappHref(REELS_MESSAGE)} className="underline underline-offset-2">
            Chat with us on WhatsApp
          </ExternalLink>
        </span>
      </div>

      <div className="pnav-wrap">
        <nav aria-label="Main" className="pnav">
          <Link href="/" aria-label="Aethon Lab home" onClick={close}>
            <Logo />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <SiteLink key={link.href} href={link.href} className="pnav-link">
                {link.label}
              </SiteLink>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <ExternalLink href={MEDIA_KIT_HREF} className="pnav-ghost hidden lg:inline-flex">
              Media kit
            </ExternalLink>
            <ExternalLink
              href={whatsappHref(REELS_MESSAGE)}
              className="btn btn-primary hidden sm:inline-flex"
            >
              Chat on WhatsApp
            </ExternalLink>
            <button
              type="button"
              className="pnav-burger lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>

          {open && (
            <div className="pnav-mobile lg:hidden">
              {NAV_LINKS.map((link) => (
                <SiteLink key={link.href} href={link.href} className="pnav-link" onClick={close}>
                  {link.label}
                </SiteLink>
              ))}
              <ExternalLink href={MEDIA_KIT_HREF} className="pnav-link">
                Media kit
              </ExternalLink>
              <ExternalLink href={whatsappHref(REELS_MESSAGE)} className="btn btn-primary mt-2">
                Chat on WhatsApp
              </ExternalLink>
            </div>
          )}
        </nav>
      </div>
    </>
  );
}
