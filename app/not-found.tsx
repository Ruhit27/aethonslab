import Link from "next/link";
import { LogoMark } from "@/components/waitlist/icons";

export default function NotFound() {
  return (
    <main className="nf">
      <LogoMark size={44} />
      <span className="eyebrow">404</span>
      <h1 className="h2" style={{ marginTop: 0 }}>
        This page <span className="grad">isn&apos;t here.</span>
      </h1>
      <p className="sub" style={{ marginTop: 0 }}>The site has changed. Everything now lives on the homepage.</p>
      <Link href="/" className="btn">
        Back to home
      </Link>
    </main>
  );
}
