import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="nf">
        <p className="label">404 · Scene missing</p>
        <h1 className="display">This page isn&apos;t here yet.</h1>
        <p className="sub">It may still be in the edit. Everything about the studio starts on the home page.</p>
        <Link href="/" className="btn">
          Back to home <span className="arr">→</span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
