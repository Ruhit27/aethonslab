/**
 * The ads on /ad-studio. An ad's `id` is also its file name in public/ad-studio:
 * <id>.mp4 (full, with sound), <id>-loop.mp4 (small, silent) and <id>.webp (poster).
 * To add one: put the original through scripts/build-ads.sh, add a line to
 * scripts/build-ad-posters.sh, then list it here.
 */

export type Kind = "film" | "talking" | "demo";
export type Ad = { id: string; kind: Kind; name: string; body: string; secs: number };

const ad = (id: string, kind: Kind, secs: number, name: string, body: string): Ad => ({ id, kind, secs, name, body });

export type Group = { id: string; label: string; title: string; body: string; ask: string; ads: Ad[] };

/** Four products, each with a film, a talking ad and an unboxing or demo, in that order. */
export const groups: Group[] = [
  {
    id: "jewellery",
    label: "Jewellery",
    title: "Two-Stone Necklace",
    body: "The film starts inside the stone. The talking ad asks who your second stone is for. The unboxing opens the gift box.",
    ask: "ads for our jewellery",
    ads: [
      ad("necklace-luxury-film", "film", 13, "Two Stories", "Close-ups on black stone, then one line at the end."),
      ad("necklace-talking-ad", "talking", 15, "Pick Your Two", "She explains the idea, the gold plating and the price."),
      ad("necklace-unboxing", "demo", 16, "Pull the Ribbon", "From the cardboard box to the necklace in her hand."),
    ],
  },
  {
    id: "perfume",
    label: "Perfume",
    title: "Perfume With a Story",
    body: "This scent is about one tree, alone in the desert. The film shows the tree, and the talking ad tells its story.",
    ask: "ads for our perfume",
    ads: [
      ad("perfume-desert-film", "film", 14, "The Loneliest Tree", "A planet turns out to be the cap of the bottle."),
      ad("perfume-talking-ad", "talking", 14, "It’s a Perfume Cap", "The story, the notes and the price in fourteen seconds."),
      ad("perfume-unboxing", "demo", 14, "A Planet, Gift Boxed", "The cap looks up at you before the bottle comes out."),
    ],
  },
  {
    id: "fashion",
    label: "Fashion",
    title: "Hand-Knitted Sweater",
    body: "The same sweater on a cliff, in a messy bedroom and in a hallway with three outfits.",
    ask: "ads for our clothes",
    ads: [
      ad("sweater-clifftop-film", "film", 14, "The Maker’s Name", "Wind, sea and heavy wool, shot like a campaign."),
      ad("sweater-fit-check", "talking", 14, "Fit Check", "She turns, pulls at the stitches and says who knitted it."),
      ad("sweater-three-outfits", "demo", 15, "Three Ways", "Boots, a white shirt, then a denim skirt."),
    ],
  },
  {
    id: "skincare",
    label: "Skincare",
    title: "Blue Face Balm",
    body: "The balm turns to oil when you touch it, so all three ads are built around that moment.",
    ask: "ads for our skincare",
    ads: [
      ad("balm-night-film", "film", 14, "Solid, Then Sky", "Deep blue, slow drops and a lid full of stars."),
      ad("balm-how-to-use-it", "talking", 14, "Wet Face, One Pea", "Three steps at the bathroom sink, numbered on screen."),
      ad("balm-watch-it-melt", "demo", 13, "Until You Touch It", "One finger, and the balm melts in front of you."),
    ],
  },
];

/** The three that came out of one candle photo. */
export const candle: Ad[] = [
  ad("candle-sunlight-film", "film", 5, "In the Sun", "The photo itself, lit and moving."),
  ad("candle-bedside-film", "film", 8, "By the Bed", "The same candle, now in somebody’s room."),
  ad("candle-photo-to-ad", "film", 13, "The Whole Story", "Photo, film and finished ad in one video."),
];

export const saree: Ad = ad("saree-lal-par-film", "film", 13, "Lal Par", "A white saree with a red border, made for Bangladesh.");

/** Every ad, in the order they appear on the page. */
export const ads: Ad[] = [...groups.flatMap((g) => g.ads), ...candle, saree];

/** The first screen: one from each world, so the colours change as it turns. */
export const stage: Ad[] = [
  "perfume-desert-film", "necklace-talking-ad", "balm-night-film", "saree-lal-par-film", "necklace-luxury-film",
  "sweater-three-outfits", "candle-sunlight-film", "perfume-talking-ad", "sweater-clifftop-film", "balm-watch-it-melt",
].map((id) => ads.find((a) => a.id === id)!);
