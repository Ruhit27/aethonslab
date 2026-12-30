#!/bin/bash
# Makes the still pictures for /ad-studio: one poster per ad, the close-ups, the second-by-second pictures and the share picture's frames.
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


# The close-up at the top of each product card
still necklace-luxury-film 2.8 cover-jewellery
still perfume-desert-film 5.5 cover-perfume
still sweater-clifftop-film 6.4 cover-fashion
still balm-night-film 6.2 cover-skincare

# The product photo in step 1 of "How it works", cut above the caption
still necklace-talking-ad 0.3 step-photo crop=iw:ih*0.62:0:0

# "Second by second": the seconds match `inside` in components/ad-studio/copy.ts
for t in 0.3 2.2 5.4 7.3 9.3 12.6; do still perfume-desert-film $t "shot-perfume-${t%.*}" scale=540:-2; done
for t in 0.3 3.3 5.2 9.3 11.4 14.4; do still necklace-talking-ad $t "shot-necklace-${t%.*}" scale=540:-2; done

for id in necklace-luxury-film perfume-desert-film sweater-clifftop-film balm-watch-it-melt; do share "$id"; done
