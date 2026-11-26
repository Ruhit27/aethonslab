/**
 * All copy and prices for the studio homepage. Prices must match
 * ~/Documents/aethon-lab/ad-studio/playbook.md (the business's source of truth).
 *
 * Proof numbers: @10x.with.ai media kit (10x.with.ai/brand/media-kit), from
 * Instagram Insights on 25 Nov 2026: 27,275 followers, about 5.3M reel views,
 * top reel "Graduated today. Zero offers." 3,906,325 views.
 * Media files and where each came from: public/work/SOURCES.md.
 */

export type WorkCategory = "Story ads" | "Product & social" | "Walkthroughs" | "3D explainers" | "Client work";

export type Work = {
  id: string;
  title: string;
  category: WorkCategory;
  aspect: "16:9" | "9:16" | "1:1";
  runtime: string;
  made: string;
  blurb: string;
  client?: { name: string; logo: string };
  sound?: boolean;
};

export const WORK: Work[] = [
  {
    id: "story",
    title: "Second Chance",
    category: "Story ads",
    aspect: "9:16",
    runtime: "01:00",
    made: "Seedance 2.0 · 15 shots",
    blurb: "A short animated film with recurring characters across three time periods. The format we use for emotional brand stories.",
  },
  {
    id: "walkthrough",
    title: "Family home walkthrough",
    category: "Walkthroughs",
    aspect: "16:9",
    runtime: "00:30",
    made: "Kling 3.0 · from 7 listing photos",
    blurb: "Street to garden in one continuous move, built only from the property's own photos. Nothing added, nothing redesigned.",
  },
  {
    id: "applied-400",
    title: "Applied to 400",
    category: "Client work",
    aspect: "9:16",
    runtime: "00:44",
    made: "3D animation · voice · edit",
    blurb: "A character-led reel for FlickHire's job-search app, with an animated opener and their mascot.",
    client: { name: "FlickHire", logo: "/logos/flickhire.png" },
    sound: true,
  },
  {
    id: "earth",
    title: "Through the Earth",
    category: "3D explainers",
    aspect: "1:1",
    runtime: "00:40",
    made: "MAGI-2 · 10 shots",
    blurb: "A 3D explainer with one consistent character falling through the planet. Clear, cinematic, built for feeds.",
  },
  {
    id: "shop-gig",
    title: "Etsy photo to studio ad",
    category: "Product & social",
    aspect: "9:16",
    runtime: "00:28",
    made: "Product shot · 5-sec ad",
    blurb: "One phone photo of a handmade product turned into a studio shot and a short spinning ad.",
    sound: true,
  },
  {
    id: "zero-offers",
    title: "Zero Offers",
    category: "Client work",
    aspect: "9:16",
    runtime: "00:49",
    made: "3D animation · voice · edit",
    blurb: "A story reel for FlickHire, posted on their page and on @10x.with.ai.",
    client: { name: "FlickHire", logo: "/logos/flickhire.png" },
    sound: true,
  },
  {
    id: "influencer",
    title: "AI creator for product promos",
    category: "Product & social",
    aspect: "9:16",
    runtime: "00:10",
    made: "Seedance 2.0 · original character",
    blurb: "A fictional creator who steps out of a laptop screen. Useful when you want a face for your product without hiring one.",
  },
];

export const WORK_FILTERS: ("All" | WorkCategory)[] = [
  "All",
  "Story ads",
  "Product & social",
  "Walkthroughs",
  "3D explainers",
  "Client work",
];

export const PROOF_REELS = [
  { id: "grad-day", title: "Graduated today. Zero offers.", views: "3.9M", saves: "174K" },
  { id: "hidden-jobs", title: "Forty jobs I've never seen", views: "595K", saves: "31K" },
  { id: "referrals", title: "Fifty applications. One reply.", views: "129K", saves: "4.2K" },
];

export const IG_URL = "https://www.instagram.com/10x.with.ai/";

export const CURRENCIES = ["GBP", "USD", "AUD", "EUR"] as const;
export type Currency = (typeof CURRENCIES)[number];

export const SYMBOL: Record<Currency, string> = { GBP: "£", USD: "$", AUD: "A$", EUR: "€" };

export type Package = {
  id: string;
  name: string;
  runtime: string;
  summary: string;
  includes: string[];
  price: Record<Currency, number>;
  monthly?: boolean;
  featured?: boolean;
};

export const PACKAGES: Package[] = [
  {
    id: "image-pack",
    name: "Image Pack",
    runtime: "20 stills",
    summary: "Product and lifestyle photos for your shop, menu and feed.",
    includes: ["20 edited images", "Your real products and packaging", "Square, portrait and wide crops"],
    price: { GBP: 150, USD: 199, AUD: 299, EUR: 179 },
  },
  {
    id: "hero-ad",
    name: "Hero Ad",
    runtime: "00:00:30 – 00:00:45",
    summary: "One cinematic ad for your website, Instagram and paid ads.",
    includes: ["5 concepts to choose from", "Shot-by-shot script", "16:9 and 9:16 versions", "Music and captions", "1 round of changes"],
    price: { GBP: 350, USD: 450, AUD: 690, EUR: 400 },
    featured: true,
  },
  {
    id: "ad-shorts",
    name: "Ad + Shorts",
    runtime: "Hero Ad + 3 × 00:00:10",
    summary: "The Hero Ad plus three vertical cutdowns for Reels and TikTok.",
    includes: ["Everything in Hero Ad", "3 vertical 10-second shorts", "Hook text on each short"],
    price: { GBP: 495, USD: 650, AUD: 990, EUR: 575 },
  },
  {
    id: "monthly",
    name: "Monthly Content",
    runtime: "Every month",
    summary: "A steady stream of fresh content without booking a shoot.",
    includes: ["1 new ad", "4 vertical shorts", "20 images", "Cancel any month"],
    price: { GBP: 650, USD: 850, AUD: 1290, EUR: 750 },
    monthly: true,
  },
];

export const WALKTHROUGH: Package = {
  id: "walkthrough",
  name: "Property walkthrough",
  runtime: "00:00:45 – 00:01:30",
  summary: "A video tour built from your floor plan and room photos.",
  includes: [],
  price: { GBP: 300, USD: 400, AUD: 590, EUR: 350 },
};

/** Guess the visitor's currency from their time zone; USD otherwise. */
export function guessCurrency(timeZone: string): Currency {
  if (timeZone === "Europe/London" || timeZone === "Europe/Belfast") return "GBP";
  if (timeZone.startsWith("Australia/")) return "AUD";
  if (timeZone.startsWith("Europe/") || timeZone === "Atlantic/Canary") return "EUR";
  return "USD";
}

export const SHOTS = [
  { tc: "00:00–00:04", shot: "Wide", note: "Morning light through the shop window, trays going in" },
  { tc: "00:04–00:09", shot: "Macro", note: "Steam lifting off a cookie as it's split open" },
  { tc: "00:09–00:16", shot: "Tracking", note: "A grandad opens the box his granddaughter brought" },
  { tc: "00:16–00:24", shot: "Flashback", note: "Same table, 1978, film grain, the first bite" },
  { tc: "00:24–00:30", shot: "Product", note: "The box, the logo, the address. Fade out" },
];

export const STEPS = [
  {
    title: "Free samples of your products",
    body: "We study your website and Instagram, then make 7 images of what you actually sell. They're yours to keep, whether you hire us or not.",
  },
  {
    title: "You pick the idea",
    body: "We pitch 5 ad concepts, from an emotional story to a sleek product spot. You choose one and we write it shot by shot.",
  },
  {
    title: "Your ad in 3 days",
    body: "You get the finished ad in wide and vertical formats, with one round of changes included. Payment is 50% to start and 50% on delivery.",
  },
];

export const FORMATS = [
  { thumb: "story", name: "Story ad", spec: "16:9 · 30–60 sec", body: "A short film with characters and a feeling. Bakeries, cafés, family businesses." },
  { thumb: "shop-gig", name: "Product spot", spec: "16:9 · 30 sec", body: "Black set, hard light, slow camera moves. Equipment, bottles, candles, skincare." },
  { thumb: "walkthrough", name: "Walkthrough", spec: "16:9 · 45–90 sec", body: "A guided tour of a home, holiday park or venue, built from plans and photos." },
  { thumb: "influencer", name: "Social shorts", spec: "9:16 · 10 sec", body: "Scroll-stopping vertical clips for Reels and TikTok." },
  { thumb: "earth", name: "Image sets", spec: "1:1 · 4:5 · 16:9", body: "Product, lifestyle and seasonal stills for your shop and menus." },
];

// Capshoel is left out: it was a sample pitch, with no finished video yet.
export const BRANDS = [
  { name: "FlickHire", logo: "/logos/flickhire.png" },
  { name: "Higgsfield", logo: "/logos/higgsfield.png" },
  { name: "vicecuts", logo: "/logos/vicecuts.svg" },
];

export const FAQ = [
  {
    q: "Is it made with AI?",
    a: "Yes. We generate the footage with AI video models, working from your real product photos, so there's no crew, location or reshoot fee. Every ad is scripted, checked and edited before you see it.",
  },
  {
    q: "Will it look like my actual products?",
    a: "We start from your own photos, packaging and logo, so the product on screen is yours. If something looks off, it's fixed in the revision round.",
  },
  {
    q: "What do you need from me?",
    a: "Your website or Instagram, a few product photos and your logo file. For a walkthrough, the floor plan and a photo of each room.",
  },
  {
    q: "How long does it take?",
    a: "Free samples arrive within 2 working days. A Hero Ad takes 3 working days after you pick the concept.",
  },
  {
    q: "How do I pay?",
    a: "By card or PayPal. Half up front and half on delivery. Monthly Content is billed at the start of each month and you can cancel any time.",
  },
  {
    q: "Where are you based?",
    a: "We work remotely with small businesses in the UK, the US, Australia and Europe, in English.",
  },
];

export const COUNTRIES = ["United Kingdom", "United States", "Australia", "Ireland", "Europe (other)", "Somewhere else"];
