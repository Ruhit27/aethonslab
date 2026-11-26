import Link from "next/link";
import { LogoMark } from "@/components/studio/LogoMark";

export default function NotFound() {
  return (
    <main className="nf">
      <LogoMark size={44} />
      <p className="tc">404 · scene missing</p>
      <h1>This page isn&apos;t here.</h1>
      <p className="sub">Everything about our ads and packages is on the homepage.</p>
      <Link href="/" className="btn">
        Back to home
      </Link>
    </main>
  );
}
