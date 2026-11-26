#!/usr/bin/env bash
# Cuts the muted 16:9 hero showreel (public/work/showreel.mp4) from the pieces build-work.sh made.
# Vertical and square clips sit on a blurred copy of themselves so every shot fills 16:9.
set -euo pipefail
W="$(cd "$(dirname "$0")/.." && pwd)/public/work"
TMP="$(mktemp -d)"
n=0
seg() { # seg <piece> <start> <seconds>
  n=$((n+1))
  ffmpeg -loglevel error -y -ss "$2" -t "$3" -i "$W/$1.mp4" -an -filter_complex \
    "[0:v]split[a][b];[a]scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,boxblur=24:2,eq=brightness=-0.12[bg];\
[b]scale=-2:720[fg];[bg][fg]overlay=(W-w)/2:0,fps=30,format=yuv420p" \
    -c:v libx264 -preset slow -crf 23 "$TMP/$(printf %02d $n).mp4"
}
seg walkthrough 0.5 3.2
seg earth       14  2.8
seg story       36.2 2.6
seg shop-gig    14.2 3.2
seg walkthrough 15  3.0
seg earth       25  2.6
seg influencer  1   2.6
seg story       52  2.6
seg walkthrough 26  3.0
ls "$TMP"/*.mp4 | sed "s/^/file '/; s/$/'/" > "$TMP/list.txt"
ffmpeg -loglevel error -y -f concat -safe 0 -i "$TMP/list.txt" -c:v libx264 -preset slow -crf 28 -movflags +faststart -an "$W/showreel.mp4"
ffmpeg -loglevel error -y -i "$W/showreel.mp4" -frames:v 1 "$TMP/poster.png"
cwebp -quiet -q 75 "$TMP/poster.png" -o "$W/showreel.webp"
rm -rf "$TMP"
ls -lh "$W/showreel.mp4" "$W/showreel.webp"
