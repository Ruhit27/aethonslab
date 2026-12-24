import { el } from "./copy.el";
import { en, type Copy } from "./copy.en";

export type { Copy };
export type Locale = "en" | "el";
export const COPY: Record<Locale, Copy> = { en, el };
export const HOME: Record<Locale, string> = { en: "/", el: "/el" };
