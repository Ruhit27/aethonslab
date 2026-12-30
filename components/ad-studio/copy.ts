/**
 * Every word on /ad-studio that isn't about one single ad (those are in ads.ts).
 * Rules, as on the home page: only true claims. These are concept ads, and the page says so.
 */
import type { Kind } from "./ads";

export const meta = {
  title: "Ad Studio | Product ads by Aethons Lab",
  description: "Short upright ads for products: films, talking ads and unboxings, made without a film shoot. Watch twelve samples.",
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
  more: "See all twelve",
  list: [
    { text: "Twelve sample ads for four products, 13 to 16 seconds each.", by: "What’s here" },
    { text: "The people, the rooms and the cliffs are made with AI.", by: "How they’re made" },
    { text: "These are concept ads. The brands in them didn’t order them.", by: "To be clear" },
  ],
};

export const kinds = {
  tag: "Three kinds of ad",
  title: "One Product, Three Ways to Sell It.",
  lead: "The jewellery, perfume, fashion and skincare sets each have all three, so you can compare them.",
  cta: "Help us choose",
  text: "which kind of ad would suit our product",
  list: [
    { kind: "film" as Kind, fan: ["perfume-desert-film", "necklace-luxury-film", "balm-night-film"], title: "The Film", body: "No talking. Light, close-ups, music and one line at the end. For a launch, or a product that should feel special.", tags: ["Music", "Close-ups", "One line"], more: "Watch a film" },
    { kind: "talking" as Kind, fan: ["perfume-talking-ad", "necklace-talking-ad", "balm-how-to-use-it"], title: "The Talking Ad", body: "Someone holds it up and tells you why it’s worth having. Captions are on screen for people watching on mute.", tags: ["Voice", "Captions", "Price"], more: "Watch a talking ad" },
    { kind: "demo" as Kind, fan: ["sweater-three-outfits", "necklace-unboxing", "balm-watch-it-melt"], title: "The Unboxing or Demo", body: "Hands open it, wear it or show how it works. For products people want to see in use.", tags: ["Hands", "In use", "Captions"], more: "Watch an unboxing" },
  ],
};

export const wall = { tag: "The ads", title: "Pick a Product. Press Play.", lead: "Previews are silent. Tap one for the full ad with sound.", ask: "Ask for a set like this", jump: "Jump to a product" };

/** Two ads taken apart. `at` is the second each picture was taken: its file is shot-<file>-<at>.webp, made by scripts/build-ad-posters.sh. */
export const inside = {
  tag: "Inside the ads",
  title: "Two Ads, Second by Second.",
  lead: "A film and a talking ad spend their seconds differently. Here is what each one does with them.",
  play: "Watch it with sound",
  list: [
    {
      id: "perfume-desert-film",
      file: "perfume",
      body: "It makes you wonder what you’re looking at, then shows you.",
      shots: [
        { at: 0, title: "A planet", body: "Dark, slow, no words." },
        { at: 2, title: "Closer", body: "Gold moves through the marble." },
        { at: 5, title: "One tree", body: "The story behind the scent." },
        { at: 7, title: "The wind", body: "Something round in the sand." },
        { at: 9, title: "The answer", body: "It’s the cap of a bottle." },
        { at: 12, title: "One line", body: "Then the name, and it ends." },
      ],
    },
    {
      id: "necklace-talking-ad",
      file: "necklace",
      body: "It gives you a reason to care first, and the price near the end.",
      shots: [
        { at: 0, title: "A question", body: "“You actually pick both stones?”" },
        { at: 3, title: "The idea", body: "One is yours, the other is theirs." },
        { at: 5, title: "Who it’s for", body: "Your mom, your best friend." },
        { at: 9, title: "The facts", body: "Gold plated and waterproof." },
        { at: 11, title: "The price", body: "Said while you see it worn." },
        { at: 14, title: "One line", body: "Then the name, and it ends." },
      ],
    },
  ],
};

export const how = {
  tag: "How it works",
  title: "From Your Photos to a Finished Ad.",
  lead: "Four steps, all over WhatsApp.",
  cta: "Start with a photo",
  text: "making an ad from our product photos",
  say: "This is our necklace.",
  pick: "Like this one",
  checks: ["The idea", "The quote"],
  yes: "Yes, make it.",
  list: [
    { title: "Send Us the Product", body: "A few photos, or a link to your shop page. Tell us who buys it." },
    { title: "Point at an Ad", body: "Pick one on this page that feels right. That tells us more than a long brief." },
    { title: "Say Yes First", body: "You get the idea and a quote in writing before we make anything." },
    { title: "Post It", body: "You get an upright video with sound, ready for your page or your ads." },
  ],
};

export const faq = {
  tag: "Questions",
  title: "Plain Answers.",
  list: [
    { q: "Are these real campaigns?", a: "No. We made them to show what we can do. The brands in them didn’t order or approve them." },
    { q: "Are the people real?", a: "No. The people and the places are made with AI. The necklace, perfume, sweater and balm are real products." },
    { q: "What do you need from us?", a: "Clear photos of the product and a few facts: what it is, who buys it and what it costs. A link to your shop page works too." },
    { q: "What does it cost?", a: "It depends on the kind of ad and how many you need. You get a written quote before we start." },
    { q: "How long are the ads?", a: "The ones here run from 13 to 16 seconds. They’re upright, so they fill a phone screen." },
    { q: "Can it be in another language?", a: "The ones here are in English. Tell us which language your customers speak, and we’ll tell you what we can do." },
  ],
};

export const footer = {
  title: ["Show Us", "What You Sell"],
  lead: "Send one photo on WhatsApp. We’ll tell you which kind of ad we’d make for it.",
  cta: "Message on WhatsApp",
  text: "an ad for our product",
  columns: { ads: "The ads", page: "On this page", contact: "Contact", more: "Also from us" },
  more: "Web apps, mobile apps and AI",
};
