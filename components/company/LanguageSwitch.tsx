import Link from "next/link";
import type { Locale } from "./copy";

// Written out here, not read from ./copy, so the header doesn't ship both languages to the browser.
const LANGUAGES: Record<Locale, { href: string; short: string; name: string }> = {
  en: { href: "/", short: "EN", name: "English" },
  el: { href: "/el", short: "ΕΛ", name: "Ελληνικά" },
};

/** `current` is left out on the 404 page, which is neither home page. */
export function LanguageSwitch({ label, current }: { label: string; current?: Locale }) {
  const link = (code: Locale) => {
    const { href, short, name } = LANGUAGES[code];
    return (
      <Link href={href} lang={code} hrefLang={code} aria-label={name} aria-current={code === current ? "page" : undefined} prefetch={false}>
        <span>{short}</span>
      </Link>
    );
  };
  return (
    <nav className="lang" aria-label={label}>
      {link("en")}
      <span aria-hidden="true">/</span>
      {link("el")}
    </nav>
  );
}
