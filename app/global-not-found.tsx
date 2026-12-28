import Link from "next/link";
import { Words } from "@/components/blue/bits";
import { notFound, ui } from "@/components/blue/copy";
import { homeMetadata, homeViewport, Shell } from "@/components/blue/Shell";
import { Brand } from "@/components/company/Brand";

// Unknown addresses have no canonical page and no translation.
export const metadata = { ...homeMetadata, title: `${notFound.title.join(" ")} | Aethons Lab`, alternates: undefined };
export const viewport = homeViewport;

// The app has several root layouts, so unknown addresses need this file, with its own <html>.
export default function GlobalNotFound() {
  return (
    <Shell>
      <header className="top"><Brand href="/" label={ui.home} /></header>
      <main className="hero lost" id="main">
        <div className="lights" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <div className="hero-in">
          <h1><Words lines={notFound.title} /></h1>
          <p className="lead">{notFound.body}</p>
          <Link className="btn white" href="/">{notFound.back}</Link>
        </div>
      </main>
    </Shell>
  );
}
