import { Footer } from "./Footer";
import { LandingHeader } from "./LandingHeader";
import { RevealOnScrollProvider } from "./RevealOnScrollProvider";

/** The header, footer and scroll reveal that every page shares. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LandingHeader />
      <main>
        <RevealOnScrollProvider>{children}</RevealOnScrollProvider>
      </main>
      <Footer />
    </>
  );
}
