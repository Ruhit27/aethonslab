import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Nav } from "@/components/site/Nav";
import { ServicesShowcase } from "@/components/site/ServicesShowcase";
import { ChannelProof, Credits, Faq, HowItWorks, PricingTeaser, Reels3DHome, StartProject } from "@/components/site/sections";

// Home: the identity of the brand. Minimal: no demos, no work grid. One strip of our 3D reels
// sits under the hero (owner, 2026-12-05); the hero itself never changes.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Reels3DHome />
        <Credits />
        <ChannelProof />
        <ServicesShowcase />
        <HowItWorks />
        <PricingTeaser />
        <Faq />
        <StartProject />
      </main>
      <Footer />
    </>
  );
}
