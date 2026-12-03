import Link from "next/link";
import { Brand } from "./Nav";
import { CONTACT, SERVICES, serviceHref } from "./content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer plaster">
      <div className="wrap footer-grid">
        <div className="footer-about">
          <Brand />
          <p>An AI film studio making cinematic ads from your real products, in days instead of weeks.</p>
        </div>

        <div className="footer-col">
          <h3 className="label">Ads</h3>
          <ul>
            {SERVICES.filter((s) => s.group === "ads").map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s)}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="label">Search, Web &amp; Growth</h3>
          <ul>
            {SERVICES.filter((s) => s.group !== "ads").map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s)}>{s.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/services">All services</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="label">Studio</h3>
          <ul>
            <li><Link href="/work">Work</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/#start">Start a project</Link></li>
            <li><span>{CONTACT.email}</span></li>
            {CONTACT.socials.map((s) => (
              <li key={s}><span>{s}</span></li>
            ))}
          </ul>
        </div>
      </div>

      <p className="wrap footer-word" aria-hidden="true">
        <span>
          <b>Aethon Lab</b>
        </span>
      </p>

      <div className="footer-legal">
        <div className="wrap">
          <span>© {year} Aethon Lab. UK · US · Australia · Europe.</span>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
