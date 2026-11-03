import { MessageCircle } from "lucide-react";
import { FOOTER, INSTAGRAM_HREF, MEDIA_KIT_HREF, REELS_MESSAGE, WHATSAPP_DISPLAY, whatsappHref } from "./content";
import { ExternalLink, SiteLink } from "./kit";
import { Logo } from "./Logo";

const heading = "font-display text-[length:var(--fs-sm)] font-bold text-paper";
const linkClass =
  "text-[length:var(--fs-xs)] text-[color:var(--paper-65)] transition-colors hover:text-paper";
const social =
  "flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[color:var(--paper-40)] text-paper";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink px-9 pb-6 pt-12 text-paper">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
        <div>
          <Logo onDark />
          <p className={`mt-3 max-w-[34ch] leading-[1.6] ${linkClass}`}>{FOOTER.tagline}</p>
          <div className="mt-5 flex gap-2.5">
            <ExternalLink href={INSTAGRAM_HREF} className={social}>
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.500" r="0.5" fill="currentColor" />
              </svg>
              <span className="sr-only">Instagram</span>
            </ExternalLink>
            <ExternalLink href={whatsappHref(REELS_MESSAGE)} className={social}>
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">WhatsApp</span>
            </ExternalLink>
          </div>
        </div>

        {FOOTER.columns.map((column) => (
          <div key={column.title}>
            <h3 className={heading}>{column.title}</h3>
            <ul className="mt-3 flex flex-col gap-2.5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <SiteLink href={link.href} className={linkClass}>
                    {link.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h3 className={heading}>Contact</h3>
          <ul className="mt-3 flex flex-col gap-2.5">
            <li>
              <ExternalLink href={whatsappHref(REELS_MESSAGE)} className={linkClass}>
                WhatsApp: {WHATSAPP_DISPLAY}
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={INSTAGRAM_HREF} className={linkClass}>
                Instagram: @10x.with.ai
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={MEDIA_KIT_HREF} className={linkClass}>
                Media kit
              </ExternalLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-[color:var(--paper-15)] pt-5 font-mono text-[length:var(--fs-2xs)] uppercase tracking-[0.08em] text-[color:var(--paper-65)]">
        <span>© {year} Aethon Lab</span>
        <span>{FOOTER.disclaimer}</span>
      </div>
    </footer>
  );
}
