#!/usr/bin/env bash
# The Pixar-style 3D reels shown on the site (home strip and the 3D ads service page).
# One-off: re-run only to rebuild. Needs ffmpeg and cwebp.
# Sources: the finished reels of @clutch.miles (pixar-3d) and @oneprompt.fix, made by us.
set -euo pipefail
cd "$(dirname "$0")/.."

AL="$(cd ../.. && pwd)"
OUT=public/work/3d
RAW=.work-raw/3d
mkdir -p "$OUT" "$RAW"

# reel <id> <source mp4>: 720 wide, 30 fps, with sound, and a poster a third of the way in.
reel() {
  ffmpeg -loglevel error -y -i "$2" -vf "scale=720:-2,fps=30,format=yuv420p" \
    -c:v libx264 -preset slow -crf 28 -c:a aac -b:a 96k -movflags +faststart "$OUT/$1.mp4"
  local at
  at=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT/$1.mp4" | awk '{printf "%.2f", $1/3}')
  ffmpeg -loglevel error -y -ss "$at" -i "$OUT/$1.mp4" -frames:v 1 "$RAW/$1.png"
  cwebp -quiet -q 78 "$RAW/$1.png" -o "$OUT/$1.webp"
  echo "$1 $(du -h "$OUT/$1.mp4" | cut -f1)"
}

P3="$AL/pixar-3d/reels"
reel pool   "$P3/001-pool/final/001-pool.mp4"
reel watch  "$P3/004-watch/final/004-watch.mp4"
reel valet  "$P3/008-valet/final/008-valet.mp4"
reel yacht  "$P3/012-yacht/final/012-yacht.mp4"
reel drinks "$P3/018-drinks/final/018-drinks.mp4"

OP="$AL/oneprompt.fix"
reel clipper         "$(ls -d "$OP"/posts/*the-clipper)/the-clipper.mp4"
reel names-changed   "$(ls -d "$OP"/posts/*names-changed)/names-changed.mp4"
reel oat-milk        "$(ls -d "$OP"/posts/*oat-milk)/oat-milk.mp4"
reel keep-the-change "$(ls -d "$OP"/posts/*keep-the-change)/keep-the-change.mp4"
reel every-photo     "$OP/reels/045-every-photo/final/045-every-photo.mp4"
# Its default poster lands on a Higgsfield app screen: use the wedding shot at 3 s instead.
ffmpeg -loglevel error -y -ss 3 -i "$OUT/every-photo.mp4" -frames:v 1 "$RAW/every-photo.png" && cwebp -quiet -q 78 "$RAW/every-photo.png" -o "$OUT/every-photo.webp"
reel game-over       "$OP/reels/046-game-over/final/046-game-over.mp4"
reel bodyguards      "$OP/reels/047-bodyguards/final/047-bodyguards.mp4"
