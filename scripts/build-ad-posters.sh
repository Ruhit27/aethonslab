#!/bin/bash
# Makes the still pictures for /ad-studio: one poster per ad, the candle photo, the saree stills and the share picture's frames.
# usage: scripts/build-ad-posters.sh <folder with the originals>
set -euo pipefail
src=$1
out="$(cd "$(dirname "$0")/.." && pwd)/public/ad-studio"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$out/og"

still() { # still <ad> <second> <name> [filter]
  ffmpeg -v error -y -threads 2 -ss "$2" -i "$src/$1.mp4" -frames:v 1 -vf "${4:-null}" "$tmp/$3.png" </dev/null
  cwebp -quiet -q 86 "$tmp/$3.png" -o "$out/$3.webp"
}
share() { ffmpeg -v error -y -i "$out/$1.webp" -vf scale=300:-2 -q:v 3 "$out/og/$1.jpg" </dev/null; }

still necklace-luxury-film 8.8 necklace-luxury-film
still necklace-talking-ad 10.4 necklace-talking-ad
still necklace-unboxing 1.9 necklace-unboxing
still perfume-desert-film 9.92 perfume-desert-film
still perfume-talking-ad 11.8 perfume-talking-ad
still perfume-unboxing 7.4 perfume-unboxing
still sweater-clifftop-film 8.8 sweater-clifftop-film
still sweater-fit-check 5.4 sweater-fit-check
still sweater-three-outfits 0.6 sweater-three-outfits
still balm-how-to-use-it 0.5 balm-how-to-use-it
still balm-night-film 9.8 balm-night-film
still balm-watch-it-melt 1.7 balm-watch-it-melt
still candle-bedside-film 0.6 candle-bedside-film
still candle-photo-to-ad 11.0 candle-photo-to-ad
still candle-sunlight-film 2.2 candle-sunlight-film
still saree-lal-par-film 6.6 saree-lal-par-film

still candle-photo-to-ad 2.0 candle-photo crop=iw*0.95:ih*0.95
still saree-lal-par-film 0.8 saree-border
still saree-lal-par-film 8.2 saree-rickshaw

for id in necklace-luxury-film perfume-desert-film sweater-clifftop-film balm-watch-it-melt saree-lal-par-film; do share "$id"; done
