import type { Metadata, Viewport } from "next";
import { Archivo, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// Display face: Archivo at its widest, heaviest cut, for the all-caps titles.
const display = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const sans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const mono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const title = "Aethons Lab | Cinematic ads from your real products";
const description =
  "An AI film studio making cinematic ads for independent brands from their real products, in days instead of weeks. 7 free samples first. UK, US, Australia and Europe.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aethonslab.com"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Aethons Lab", type: "website" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#121110", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
