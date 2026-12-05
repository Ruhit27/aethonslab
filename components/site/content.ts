/**
 * Copy for the redesigned site (brief: aethon-redesign-handover/AETHON-REDESIGN.md, 2026-12-01).
 * Every `[...]` is a placeholder the team fills in; the site hides it until then.
 * Never put a made-up number here. Prices were set by the owner's request on 2026-12-05.
 */

export { FAQ, COUNTRIES } from "@/components/studio/content";

export type ServiceGroupId = "ads" | "search" | "web";

export type Service = {
  slug: string;
  title: string;
  /** The one red word in the page title. */
  red: string;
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
    red: "Studio",
    outcome: "Cinematic ads made from your real products, ready in days.",
    group: "ads",
  },
  {
    slug: "brand-story-ads",
    title: "Brand Story Ads",
    red: "Story",
    outcome: "Short films with characters that make people feel something about your brand.",
    group: "ads",
  },
  {
    slug: "3d-animated-ads",
    title: "3D Animated Story Ads",
    red: "3D",
    outcome: "Pixar-style characters and short stories that people stop scrolling for.",
    group: "ads",
  },
  {
    slug: "product-ads",
    title: "Cinematic Product Ads",
    red: "Product",
    outcome: "Your product lit and shot like a commercial, without a studio day.",
    group: "ads",
  },
  {
    slug: "social-ads",
    title: "Short-Form Social Ads (Reels & TikTok)",
    red: "Social",
    outcome: "Vertical clips built to stop the scroll on Reels and TikTok.",
    group: "ads",
  },
  {
    slug: "walkthrough-videos",
    title: "Property & Venue Walkthrough Videos",
    red: "Walkthrough",
    outcome: "A guided tour of a home, venue or park, built from plans and photos.",
    group: "ads",
  },
  {
    slug: "product-photos",
    title: "Product & Lifestyle Photo Sets",
    red: "Photo",
    outcome: "Product and lifestyle stills for your shop, menu and feed.",
    group: "ads",
  },
  {
    slug: "seo",
    title: "SEO: Rank on Google",
    red: "Google",
    outcome: "Show up when people search for what you sell.",
    group: "search",
  },
  {
    slug: "aeo",
    title: "AEO: Get Recommended by ChatGPT & AI Search",
    red: "ChatGPT",
    outcome: "Get named when people ask ChatGPT and AI search what to buy.",
    group: "search",
  },
  {
    slug: "website-design",
    title: "Website Design & Build",
    red: "Design",
    outcome: "A fast, good-looking site that turns visitors into enquiries.",
    group: "web",
  },
  {
    slug: "social-media-growth",
    title: "Social Media Growth Strategy",
    red: "Growth",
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

export const CURRENCIES = ["USD", "GBP", "AUD", "EUR"] as const;
export type Currency = (typeof CURRENCIES)[number];
export const SYMBOL: Record<Currency, string> = { USD: "$", GBP: "£", AUD: "A$", EUR: "€" };

export type Amounts = Record<Currency, string>;
export type PricePair = { personal: Amounts; business: Amounts };

// Starting prices, set 2026-12-05 from what small-business AI ad studios charge in the UK and US
// (the owner asked Claude to pick market prices). Written in USD; the other currencies are
// converted and rounded to end in 9. Personal = creators and sole traders, no paid-ads rights.
const RATE: Record<Currency, number> = { USD: 1, GBP: 0.79, AUD: 1.52, EUR: 0.92 };
const nice = (n: number) => (n < 100 ? Math.round(n / 5) * 5 - 1 : Math.round(n / 10) * 10 - 1);
const amounts = (usd: number): Amounts =>
  Object.fromEntries(
    CURRENCIES.map((c) => [c, (c === "USD" ? usd : nice(usd * RATE[c])).toLocaleString("en-US")]),
  ) as Amounts;
const price = (personal: number, business: number): PricePair => ({
  personal: amounts(personal),
  business: amounts(business),
});

export const PRICES: Record<string, PricePair> = {
  "ai-video-ads": price(349, 549),
  "brand-story-ads": price(449, 699),
  "3d-animated-ads": price(599, 899),
  "product-ads": price(249, 399),
  "social-ads": price(199, 299),
  "walkthrough-videos": price(349, 549),
  "product-photos": price(149, 249),
  seo: price(399, 599),
  aeo: price(399, 599),
  "website-design": price(899, 1499),
  "social-media-growth": price(249, 399),
};

// The only recurring option.
export const MONTHLY: { price: PricePair; includes: { n: string; what: string }[] } = {
  price: price(999, 1499),
  includes: [
    { n: "1", what: "new ad" },
    { n: "4", what: "vertical shorts" },
    { n: "20", what: "images" },
  ],
};

export const PRICE_TERMS = [
  { title: "Fixed prices", body: "No day rates. The price you see is the price you pay." },
  { title: "Half and half", body: "Half up front, half on delivery." },
  { title: "Paid ads", body: "Business prices include usage rights for paid ads." },
  { title: "Tax", body: "Prices exclude local sales tax." },
];

// About page. A reel with an id plays public/work/<id>.mp4; without one it's an empty frame
// waiting for its film. Add as many as you like. Ruhit fills in every [NUMBER].
export type ChannelReel = { id?: string; title: string; views: string };
export const CHANNEL_BLOCKS: {
  handle: string;
  red: string;
  avatar: string;
  followers: string;
  views: string;
  reels: ChannelReel[];
}[] = [
  {
    handle: "@10x.with.ai",
    red: "10x",
    avatar: "/pages/10x.with.ai.webp",
    followers: "[FOLLOWERS]",
    views: "[REEL VIEWS]",
    reels: [
      { id: "grad-day", title: "Graduated today. Zero offers.", views: "[VIEWS]" },
      { id: "hidden-jobs", title: "Forty jobs I've never seen", views: "[VIEWS]" },
      { id: "referrals", title: "Fifty applications. One reply.", views: "[VIEWS]" },
    ],
  },
  {
    handle: "@ai.with.raiyan",
    red: "raiyan",
    avatar: "/pages/ai.with.raiyan.webp",
    followers: "[FOLLOWERS]",
    views: "[REEL VIEWS]",
    reels: [1, 2, 3].map(() => ({ title: "[Reel title]", views: "[VIEWS]" })),
  },
  {
    handle: "@talk.to.claude",
    red: "claude",
    avatar: "/pages/talk.to.claude.webp",
    followers: "[FOLLOWERS]",
    views: "[REEL VIEWS]",
    reels: [1, 2, 3].map(() => ({ title: "[Reel title]", views: "[VIEWS]" })),
  },
];
