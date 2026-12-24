import Link from "next/link";
import { Brand } from "@/components/company/Brand";
import { CompanyShell } from "@/components/company/CompanyShell";
import { COPY, HOME } from "@/components/company/copy";
import { Footer } from "@/components/company/Footer";
import { LanguageSwitch } from "@/components/company/LanguageSwitch";
import { companyMetadata, companyViewport } from "@/components/company/metadata";

const copy = COPY.en;
const { title, body, back } = copy.notFound;

// Unknown addresses have no canonical page and no translation.
export const metadata = { ...companyMetadata("en"), title: `${title} | Aethon Lab`, alternates: undefined };
export const viewport = companyViewport;

// The app has several root layouts, so unknown addresses need this file, with its own <html>.
export default function GlobalNotFound() {
  return (
    <CompanyShell locale="en">
      <header className="top">
        <div className="wrap">
          <Brand href={HOME.en} label={copy.ui.home} />
          <LanguageSwitch label={copy.ui.language} />
        </div>
      </header>
      <main className="wrap nf" id="main">
        <h1>{title}</h1>
        <p className="lead">{body}</p>
        <Link className="btn" href={HOME.en}>{back}</Link>
      </main>
      <Footer copy={copy} base={HOME.en} />
    </CompanyShell>
  );
}
