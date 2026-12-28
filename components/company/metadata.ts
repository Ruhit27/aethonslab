import type { Metadata, Viewport } from "next";
import { COPY, HOME, type Locale } from "./copy";

const OG_LOCALE: Record<Locale, string> = { en: "en_US", el: "el_GR" };

export function companyMetadata(locale: Locale): Metadata {
  const { title, description } = COPY[locale].meta;
  const url = HOME[locale];
  return {
    metadataBase: new URL("https://www.aethonslab.com"),
    title,
    description,
    alternates: { canonical: url, languages: { en: HOME.en, el: HOME.el, "x-default": HOME.en } },
    openGraph: { title, description, url, siteName: "Aethons Lab", type: "website", locale: OG_LOCALE[locale] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const companyViewport: Viewport = { themeColor: "#e9ecef", colorScheme: "light" };
