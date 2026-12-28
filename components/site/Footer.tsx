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
            {[CONTACT.email, ...CONTACT.socials]
              .filter((c) => !c.startsWith("["))
              .map((c) => (
                <li key={c}><span>{c}</span></li>
              ))}
          </ul>
        </div>
      </div>

      <p className="wrap footer-word" aria-hidden="true">
        <span>
          <b>Aethons Lab</b>
        </span>
      </p>

      <div className="footer-legal">
        <div className="wrap">
          <span>© {year} Aethons Lab. UK · US · Australia · Europe.</span>
          {/* Privacy and Terms links come back once their pages exist. */}
        </div>
      </div>
    </footer>
  );
}
