#!/usr/bin/env bash
# Contact-sheet stills for the case studies: 6 frames from each film, evenly spaced.
# Output: public/work/frames/<id>-<n>.webp. Needs ffmpeg and cwebp. Re-run after a film changes.
set -euo pipefail
SITE="$(cd "$(dirname "$0")/.." && pwd)"
IN="$SITE/public/work"; OUT="$IN/frames"; TMP="$(mktemp -d)"
mkdir -p "$OUT"
for id in story walkthrough applied-400 earth shop-gig zero-offers influencer; do
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN/$id.mp4")
  for n in 1 2 3 4 5 6; do
    t=$(awk -v d="$dur" -v n="$n" 'BEGIN{printf "%.2f", d*(n-0.5)/6}')
    ffmpeg -loglevel error -y -ss "$t" -i "$IN/$id.mp4" -frames:v 1 -vf "scale='if(gt(iw,ih),640,360)':-2" "$TMP/$id-$n.png"
    cwebp -quiet -q 74 "$TMP/$id-$n.png" -o "$OUT/$id-$n.webp"
  done
done
rm -rf "$TMP"
