/**
 * Copy for the redesigned site (brief: aethon-redesign-handover/AETHON-REDESIGN.md, 2026-12-01).
 * Every `[...]` and `$X` is a placeholder the team fills in. Never put a made-up number here.
 */

export { FAQ, COUNTRIES } from "@/components/studio/content";

export type ServiceGroupId = "ads" | "search" | "web";

export type Service = {
  slug: string;
  title: string;
  outcome: string;
  group: ServiceGroupId;
};

export const SERVICE_GROUPS: { id: ServiceGroupId; name: string; job: string }[] = [
  { id: "ads", name: "Ads", job: "Get noticed" },
  { id: "search", name: "Search", job: "Get found" },
  { id: "web", name: "Web & Growth", job: "Turn attention into customers" },
];

// Ads always come first: they're the main business. Order = most valuable first.
export const SERVICES: Service[] = [
  {
    slug: "ai-video-ads",
    title: "AI Video Ad Studio",
    outcome: "Cinematic ads made from your real products, ready in days.",
    group: "ads",
  },
  {
    slug: "brand-story-ads",
    title: "Brand Story Ads",
    outcome: "Short films with characters that make people feel something about your brand.",
    group: "ads",
  },
  {
    slug: "product-ads",
    title: "Cinematic Product Ads",
    outcome: "Your product lit and shot like a commercial, without a studio day.",
    group: "ads",
  },
  {
    slug: "social-ads",
    title: "Short-Form Social Ads (Reels & TikTok)",
    outcome: "Vertical clips built to stop the scroll on Reels and TikTok.",
    group: "ads",
  },
  {
    slug: "walkthrough-videos",
    title: "Property & Venue Walkthrough Videos",
    outcome: "A guided tour of a home, venue or park, built from plans and photos.",
    group: "ads",
  },
  {
    slug: "product-photos",
    title: "Product & Lifestyle Photo Sets",
    outcome: "Product and lifestyle stills for your shop, menu and feed.",
    group: "ads",
  },
  {
    slug: "seo",
    title: "SEO: Rank on Google",
    outcome: "Show up when people search for what you sell.",
    group: "search",
  },
  {
    slug: "aeo",
    title: "AEO: Get Recommended by ChatGPT & AI Search",
    outcome: "Get named when people ask ChatGPT and AI search what to buy.",
    group: "search",
  },
  {
    slug: "website-design",
    title: "Website Design & Build",
    outcome: "A fast, good-looking site that turns visitors into enquiries.",
    group: "web",
  },
  {
    slug: "social-media-growth",
    title: "Social Media Growth Strategy",
    outcome: "A plan for your page from people who grew three channels from zero.",
    group: "web",
  },
];

export const serviceHref = (s: Service) => `/services/${s.slug}`;

export const NAV = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

// Logos and where each file came from: public/logos/SOURCES.md
export const PARTNERS = [
  { name: "FlickHire", role: "Client", logo: "/logos/flickhire.png" },
  { name: "Higgsfield", role: "Partner", logo: "/logos/higgsfield.png" },
  { name: "vicecuts", role: "Client", logo: "/logos/vicecuts.svg" },
];

export const CHANNELS = ["@10x.with.ai", "@ai.with.raiyan", "@talk.to.claude"];

// Ruhit recalculates all three from the channels' current numbers.
export const CHANNEL_PROOF = [
  { value: "[TOP REEL]", label: "views on our top reel" },
  { value: "[TOTAL]", label: "reel views across all three channels" },
  { value: "[TOTAL]", label: "followers across all three channels" },
];

export const STEPS = [
  {
    when: "Within 2 working days",
    title: "Free samples",
    body: "We study your website and Instagram, then make 7 images of what you actually sell.",
    get: "7 images, yours to keep",
  },
  {
    when: "Your call",
    title: "You pick the concept",
    body: "We pitch 5 ad concepts, from an emotional story to a sleek product spot. You choose one and we script it shot by shot.",
    get: "5 concepts, a shot-by-shot script",
  },
  {
    when: "3 days later",
    title: "Your ad, delivered",
    body: "The finished ad arrives in 3 days, cut for wide screens and for phones.",
    get: "Wide and vertical, 1 round of changes",
  },
];

export const CONTACT = { email: "[EMAIL]", socials: ["[INSTAGRAM]", "[TIKTOK]", "[LINKEDIN]"] };
