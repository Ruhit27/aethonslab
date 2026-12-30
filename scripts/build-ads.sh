#!/bin/bash
# Makes the web files for /ad-studio from the finished ads (1080x1920, from the "Ad Studio" Drive folder).
# usage: scripts/build-ads.sh <folder with the originals, named like components/ad-studio/ads.ts>
# For each ad: <id>.mp4 is the full ad with sound, <id>-loop.mp4 the small silent one for the cards.
# One video at a time and at low priority, on purpose. Posters come from build-ad-posters.sh.
set -euo pipefail
src=$1
out="$(cd "$(dirname "$0")/.." && pwd)/public/ad-studio"
mkdir -p "$out"
colour="-colorspace bt709 -color_primaries bt709 -color_trc bt709"
for f in "$src"/*.mp4; do
  id=$(basename "$f" .mp4)
  nice -n 15 ffmpeg -v error -y -i "$f" -vf format=yuv420p -c:v libx264 -preset slow -crf 27 -profile:v high $colour \
    -c:a aac -b:a 128k -ar 48000 -map_metadata -1 -movflags +faststart "$out/$id.mp4"
  nice -n 15 ffmpeg -v error -y -i "$f" -an -vf "scale=540:-2:flags=lanczos,format=yuv420p" -c:v libx264 -preset slow -crf 29 -profile:v high $colour \
    -map_metadata -1 -movflags +faststart "$out/$id-loop.mp4"
  echo "$id done"
done
