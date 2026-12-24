import type { Locale } from "./copy";

// Fixed per language, never the visitor's own locale, so the server and the browser write the same thing.
export const MONEY: Record<Locale, Intl.NumberFormat> = {
  en: new Intl.NumberFormat("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
  el: new Intl.NumberFormat("el-GR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
};

export const QUOTES: Record<Locale, [string, string]> = { en: ["“", "”"], el: ["«", "»"] };

/** Greek asks with a semicolon. */
export const QUESTION: Record<Locale, string> = { en: "?", el: ";" };
