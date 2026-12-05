/**
 * The Pixar-style 3D reels we made for our own pages. Files: public/work/3d/<id>.mp4 + .webp,
 * built by scripts/build-3d.sh from the finished reels of @clutch.miles and @oneprompt.fix.
 * Shown on the home page strip and on the 3D Animated Ads service page.
 */

export type Reel3D = {
  id: string;
  title: string;
  handle: "@clutch.miles" | "@oneprompt.fix";
  aspect: "1:1" | "9:16";
};

// Best first: the strongest hooks lead the strip.
export const REELS_3D: Reel3D[] = [
  { id: "yacht", title: "My yacht. My rules.", handle: "@clutch.miles", aspect: "1:1" },
  { id: "game-over", title: "Game over", handle: "@oneprompt.fix", aspect: "9:16" },
  { id: "pool", title: "Guests only", handle: "@clutch.miles", aspect: "1:1" },
  { id: "keep-the-change", title: "Keep the change", handle: "@oneprompt.fix", aspect: "9:16" },
  { id: "valet", title: "Wrong guy to hand your keys", handle: "@clutch.miles", aspect: "1:1" },
  { id: "clipper", title: "The clipper", handle: "@oneprompt.fix", aspect: "9:16" },
  { id: "drinks", title: "Drinks on me. Except him.", handle: "@clutch.miles", aspect: "1:1" },
  { id: "oat-milk", title: "Oat milk", handle: "@oneprompt.fix", aspect: "9:16" },
  { id: "watch", title: "The watch test", handle: "@clutch.miles", aspect: "1:1" },
  { id: "names-changed", title: "Names changed", handle: "@oneprompt.fix", aspect: "9:16" },
  { id: "bodyguards", title: "Keep the broke ones away", handle: "@oneprompt.fix", aspect: "1:1" },
  { id: "every-photo", title: "Every photo", handle: "@oneprompt.fix", aspect: "9:16" },
];
