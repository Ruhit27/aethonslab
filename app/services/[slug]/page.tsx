import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { SERVICES } from "@/components/site/content";
import { SERVICE_DETAILS } from "@/components/site/service-details";
import {
  ClosingCta,
  DemoSection,
  Pairs,
  Proof,
  ServiceHero,
  ServicePricing,
  StepsLine,
  WhatYouGet,
} from "@/components/site/service-page";
import { Faq } from "@/components/site/sections";

type Props = { params: Promise<{ slug: string }> };

// Only the 10 services exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  const title = `${service.title} | Aethon Lab`;
  return {
    title,
    description: service.outcome,
    alternates: { canonical: `/services/${slug}` },
    openGraph: { title, description: service.outcome, url: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  const detail = SERVICE_DETAILS[slug];
  if (!service || !detail) notFound();

  return (
    <>
      <Nav />
      <main>
        <ServiceHero service={service} specs={detail.specs} />
        <DemoSection demo={detail.demo} />
        <WhatYouGet specs={detail.specs} included={detail.included} />
        <StepsLine steps={detail.steps} n={SERVICES.indexOf(service)} />
        <ServicePricing service={service} />
        <Proof ids={detail.proof} />
        <Faq
          items={detail.faq}
          title={`About ${service.title.split(":")[0].split(" (")[0]}`}
          red={service.red}
          intro="Anything else, ask in your brief and we'll answer it in our reply."
        />
        <Pairs slugs={detail.pairs} />
        <ClosingCta />
      </main>
      <Footer />
    </>
  );
}
