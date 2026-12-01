import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Nav } from "@/components/site/Nav";
import { ServicesShowcase } from "@/components/site/ServicesShowcase";
import { ChannelProof, Credits, Faq, HowItWorks, PricingTeaser, StartProject } from "@/components/site/sections";

// Home: the identity of the brand. Minimal: no demos, no clips, no work grid.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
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
