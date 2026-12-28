import type { Metadata } from "next";
import Image from "next/image";
import { ChannelReels } from "@/components/site/ChannelReels";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { CHANNEL_BLOCKS } from "@/components/site/content";
import { PaintStroke } from "@/components/site/PaintStroke";
import { ChannelProof, Credits, StartProject } from "@/components/site/sections";
import { Breadcrumb } from "@/components/site/service-page";
import { Title } from "@/components/site/Title";

export const metadata: Metadata = {
  title: "About | Aethons Lab",
  description: "An AI film studio run by three creators who test everything on their own channels first.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <section className="page-hero about-hero" aria-labelledby="about-title">
          <div className="wrap about-grid">
            <div>
              <Breadcrumb trail={[{ label: "Home", href: "/" }, { label: "About" }]} />
              <h1 id="about-title" className="page-title">
                <Title text="Three creators. One studio." />
              </h1>
              <p className="page-lede">
                We&apos;re an AI film studio run by three creators who test everything on their own channels first. What
                works there is what we make for you.
              </p>
            </div>
            <div className="about-prints">
              <PaintStroke shape="scrub" tone="red" />
              {CHANNEL_BLOCKS.map((c) => (
                <figure key={c.handle}>
                  <Image src={c.avatar} alt="" width={160} height={160} />
                  <figcaption>{c.handle}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <ChannelProof />
        <ChannelReels />
        <Credits />
        <StartProject />
      </main>
      <Footer />
    </>
  );
}
