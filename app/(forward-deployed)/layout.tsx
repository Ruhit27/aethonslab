import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Lexend } from "next/font/google";
import "./forward-deployed.css";

// The October 2026 AI agency site, kept at /forward-deployed. It has its own root layout
// so its Tailwind styles and the studio site's global styles never touch each other.
const bodyFont = Lexend({ variable: "--font-body", subsets: ["latin"] });

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono-family",
  subsets: ["latin"],
  weight: ["400", "500"],
});

// Applies the saved theme before first paint, so dark mode never flashes light.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

const title = "Aethons Lab | Forward deployed AI engineers";
const description =
  "We embed an AI engineer in your business who learns how the work gets done, then builds the agents and automations that take the repetitive parts off your team.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aethonslab.com"),
  title,
  description,
  openGraph: { title, description, url: "/forward-deployed", siteName: "Aethons Lab", type: "website" },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#f8f5f6" };

export default function ForwardDeployedLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bodyFont.variable} ${monoFont.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
