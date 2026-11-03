import Link from "next/link";
import { Logo } from "@/components/landing_page/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
      <Link href="/" aria-label="Aethon Lab home">
        <Logo />
      </Link>
      <p className="eyebrow">404</p>
      <h1 className="h2 mt-0">
        This page <em className="accent">isn&apos;t here.</em>
      </h1>
      <p className="lead mt-0 max-w-lg">The link may be out of date, or the page may have moved.</p>
      <Link href="/" className="btn btn-primary">
        Back to home
      </Link>
    </main>
  );
}
