import type { Metadata } from "next";
import { Averia_Serif_Libre, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const displayFont = Averia_Serif_Libre({
  variable: "--font-averia",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

const uiFont = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aethon Lab | 3D reels for product brands",
  description:
    "We write, animate and deliver 3D reels for product brands every month, with no filming, actors or shoot days. From the makers of @10x.with.ai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${displayFont.variable} ${uiFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
