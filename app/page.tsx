import { countSignups, SHOW_COUNT_FROM } from "@/lib/waitlist";
import { JoinProvider } from "@/components/waitlist/Join";
import { Motion } from "@/components/waitlist/Motion";
import {
  BrandStrip,
  Compare,
  Faq,
  Final,
  Footer,
  Hero,
  Inside,
  Nav,
  Offer,
  Proof,
  Weekly,
} from "@/components/waitlist/Sections";

// Re-read the waitlist count from the sheet at most every 10 minutes.
export const revalidate = 600;

export default async function Home() {
  const signups = await countSignups();
  const count = signups !== null && signups >= SHOW_COUNT_FROM ? signups : null;

  return (
    <JoinProvider>
      <Nav />
      <main>
        <Hero count={count} />
        <BrandStrip />
        <Proof />
        <Compare />
        <Inside />
        <Weekly />
        <Offer />
        <Faq />
        <Final count={count} />
      </main>
      <Footer />
      <Motion />
    </JoinProvider>
  );
}
