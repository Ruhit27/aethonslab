/**
 * Every word on /ad-studio that isn't about one single ad (those are in ads.ts).
 * Rules, as on the home page: only true claims. These are concept ads, and the page says so.
 */
import type { Kind } from "./ads";

export const meta = {
  title: "Ad Studio | Product ads by Aethons Lab",
  description: "Short upright ads for products: films, talking ads and unboxings, made without a film shoot. Watch sixteen samples.",
};

export const nav = { ads: "The ads", kinds: "Three kinds", how: "How it works", faq: "Questions", home: "Apps and AI", cta: "Message us" };

export const hero = {
  team: "Ad Studio",
  teamNote: "by Aethons Lab",
  title: ["Ads for Your Product,", "Without the Film Shoot"],
  lead: ["Films, talking ads and unboxings", " made for the phone screen. Tap one to watch it with sound."],
  pick: "What kind of ad do you need?",
  picks: [
    { label: "A film", text: "a film for our product" },
    { label: "A talking ad", text: "a talking ad for our product" },
    { label: "An unboxing", text: "an unboxing ad for our product" },
  ],
};

export const player = {
  play: "Play",
  sound: "with sound",
  close: "Close the ad",
  previous: "Previous ad",
  next: "Next ad",
  stop: "Pause the previews",
  go: "Play the previews",
  seconds: "seconds",
  format: "Upright, for phones",
  ask: "Ask for one like this",
  text: (name: string) => `an ad like “${name}” for our product`,
  note: "Concept ad, made by us to show the style.",
};

export const kindName: Record<Kind, string> = { film: "Film", talking: "Talking ad", demo: "Unboxing or demo" };

export const facts = {
  title: "Before you watch",
  more: "See all sixteen",
  list: [
    { text: "Sixteen sample ads for six products, 5 to 16 seconds each.", by: "What’s here" },
    { text: "The people, the rooms and the cliffs are made with AI.", by: "How they’re made" },
    { text: "These are concept ads. The brands in them didn’t order them.", by: "To be clear" },
  ],
};

export const kinds = {
  tag: "Three kinds of ad",
  title: "One Product, Three Ways to Sell It.",
  lead: "The jewellery, perfume, fashion and skincare sets each have all three, so you can compare them.",
  list: [
    { kind: "film" as Kind, fan: ["perfume-desert-film", "necklace-luxury-film", "balm-night-film"], title: "The Film", body: "No talking. Light, close-ups, music and one line at the end. For a launch, or a product that should feel special.", tags: ["Music", "Close-ups", "One line"], more: "Watch a film" },
    { kind: "talking" as Kind, fan: ["perfume-talking-ad", "necklace-talking-ad", "balm-how-to-use-it"], title: "The Talking Ad", body: "Someone holds it up and tells you why it’s worth having. Captions are on screen for people watching on mute.", tags: ["Voice", "Captions", "Price"], more: "Watch a talking ad" },
    { kind: "demo" as Kind, fan: ["sweater-three-outfits", "necklace-unboxing", "balm-watch-it-melt"], title: "The Unboxing or Demo", body: "Hands open it, wear it or show how it works. For products people want to see in use.", tags: ["Hands", "In use", "Captions"], more: "Watch an unboxing" },
  ],
};

export const wall = { tag: "The ads", title: "Pick a Product. Press Play.", lead: "Previews are silent. Tap one for the full ad with sound.", ask: "Ask for a set like this" };

export const photo = {
  tag: "From photo to ad",
  title: ["One Photo In.", "Three Ads Out."],
  lead: "We started with a single picture of a candle. The candle is made up, and AI made the picture too, so this one is purely a test.",
  from: "The photo",
  cta: "Send us a photo",
  text: "turning a product photo into an ad",
};

export const market = {
  tag: "Made for your market",
  title: "An Ad in Your Customers’ Language.",
  lead: "This one is for Bangladesh: jasmine and marigolds, a painted rickshaw, and a last line in Bangla.",
  quote: ["লাল পাড়ের সাদা শাড়ি।", "এর চেয়ে বাঙালি আর কী?"],
  meaning: "“A white saree with a red border. What could be more Bengali?”",
  cta: "Tell us who you sell to",
  text: "an ad in our customers’ language",
};

export const how = {
  tag: "How it works",
  title: "From Your Photos to a Finished Ad.",
  lead: "Four steps, all over WhatsApp.",
  list: [
    { art: "s1", title: "Send Us the Product", body: "A few photos, or a link to your shop page. Tell us who buys it." },
    { art: "s2", title: "Point at an Ad", body: "Pick one on this page that feels right. That tells us more than a long brief." },
    { art: "s3", title: "Say Yes First", body: "You get the idea and a quote in writing before we make anything." },
    { art: "s4", title: "Post It", body: "You get an upright video with sound, ready for your page or your ads." },
  ],
};

export const faq = {
  tag: "Questions",
  title: "Plain Answers.",
  list: [
    { q: "Are these real campaigns?", a: "No. We made them to show what we can do. The brands in them didn’t order or approve them, and the candle is made up." },
    { q: "Are the people real?", a: "No. The people and the places are made with AI. The necklace, perfume, sweater and balm are real products; the candle isn’t." },
    { q: "What do you need from us?", a: "Clear photos of the product and a few facts: what it is, who buys it and what it costs. A link to your shop page works too." },
    { q: "What does it cost?", a: "It depends on the kind of ad and how many you need. You get a written quote before we start." },
    { q: "How long are the ads?", a: "The ones here run from 5 to 16 seconds. They’re upright, so they fill a phone screen." },
    { q: "Can it be in another language?", a: "The saree ad on this page ends in Bangla. Tell us which language your customers speak, and we’ll tell you what we can do." },
  ],
};

export const footer = {
  title: ["Show Us", "What You Sell"],
  lead: "Send one photo on WhatsApp. We’ll tell you which kind of ad we’d make for it.",
  cta: "Message on WhatsApp",
  text: "an ad for our product",
  columns: { ads: "The ads", page: "On this page", contact: "Contact", more: "Also from us" },
  more: "Web apps, mobile apps and AI",
  candle: "Candles",
  saree: "Saree",
};
