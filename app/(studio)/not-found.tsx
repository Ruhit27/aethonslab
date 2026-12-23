import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { PaintStroke } from "@/components/site/PaintStroke";
import { Title } from "@/components/site/Title";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main className="nf">
        <PaintStroke shape="cross" className="nf-stroke" />
        <p className="kicker">
          <span className="nf-code">
            <PaintStroke shape="swipe" tone="red" />
            404
          </span>{" "}
          · Scene missing
        </p>
        <h1 className="display"><Title text="This page isn't here yet." red="here" /></h1>
        <p className="sub">It may still be in the edit. Everything about the studio starts on the home page.</p>
        <Link href="/" className="btn">
          Back to home <span className="arr">→</span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
