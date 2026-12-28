import Link from "next/link";
import { Brand } from "@/components/company/Brand";
import { notFound, ui } from "@/components/home/copy";
import { Footer } from "@/components/home/Footer";
import { HomeShell, homeMetadata, homeViewport } from "@/components/home/HomeShell";

// Unknown addresses have no canonical page and no translation.
export const metadata = { ...homeMetadata, title: `${notFound.title} | Aethon Lab`, alternates: undefined };
export const viewport = homeViewport;

// The app has several root layouts, so unknown addresses need this file, with its own <html>.
export default function GlobalNotFound() {
  return (
    <HomeShell>
      <header className="top">
        <div className="pill">
          <Brand href="/" label={ui.home} />
        </div>
      </header>
      <main className="nf-page" id="main">
        <div className="wrap nf">
          <h1>{notFound.title}</h1>
          <p className="lead">{notFound.body}</p>
          <Link className="btn" href="/">{notFound.back}</Link>
        </div>
      </main>
      <Footer base="/" />
    </HomeShell>
  );
}
