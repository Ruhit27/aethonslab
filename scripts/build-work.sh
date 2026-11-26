#!/usr/bin/env bash
# Builds the portfolio media in public/work/ from Higgsfield results and local finished reels.
# One-off: re-run only to rebuild. Needs ffmpeg and cwebp. Sources are listed in public/work/SOURCES.md.
set -euo pipefail
SITE="$(cd "$(dirname "$0")/.." && pwd)"
AL="$(cd "$SITE/../.." && pwd)"          # ~/Documents/aethon-lab
OUT="$SITE/public/work"
RAW="${RAW_DIR:-$SITE/.work-raw}"        # git-ignored download cache
mkdir -p "$OUT" "$RAW"
CDN="https://d8j0ntlcm91z4.cloudfront.net/user_3BsJDXPEMRSOqgml4T6dfktvEKU"

fetch() { # fetch <file> -> $RAW/<file>
  [ -s "$RAW/$1" ] && return 0
  curl -sfL --retry 4 --retry-all-errors --retry-delay 2 -o "$RAW/$1.part" "$CDN/$1" && mv "$RAW/$1.part" "$RAW/$1"
}

# stitch <out-name> <scale-filter> <file...>: concat clips, re-encode muted
stitch() {
  local name="$1" vf="$2"; shift 2
  local list="$RAW/$name.txt"; : > "$list"
  for f in "$@"; do fetch "$f"; echo "file '$RAW/$f'" >> "$list"; done
  ffmpeg -loglevel error -y -f concat -safe 0 -i "$list" -an \
    -vf "$vf,fps=30,format=yuv420p" -c:v libx264 -preset slow -crf 25 -movflags +faststart "$OUT/$name.mp4"
}

# reel <out-name> <source.mp4>: compress a finished vertical reel, keep its sound
reel() {
  ffmpeg -loglevel error -y -i "$2" -vf "scale=720:-2,fps=30,format=yuv420p" \
    -c:v libx264 -preset slow -crf 27 -c:a aac -b:a 96k -movflags +faststart "$OUT/$1.mp4"
}

poster() { # poster <name> <seconds>
  ffmpeg -loglevel error -y -ss "$2" -i "$OUT/$1.mp4" -frames:v 1 "$RAW/$1.png"
  cwebp -quiet -q 78 "$RAW/$1.png" -o "$OUT/$1.webp"
}

# Property walkthrough: Kling 3.0, 23 Nov 2026, street -> garden
stitch walkthrough "scale=1280:720" \
  hf_20261123_154738_23f9747e-e7ec-4219-a91d-d4d813c01e15.mp4 \
  hf_20261123_155158_7e5da8ac-2aa3-4205-9a9c-adcc6e181e0a.mp4 \
  hf_20261123_155158_c5d8cfd9-bcf9-4759-822f-c8cf81d0ef05.mp4 \
  hf_20261123_155158_98cfff6d-c142-4557-a82b-4148e8456548.mp4 \
  hf_20261123_155156_84c794d8-d3c8-4cfa-8714-4a8e52c51116.mp4 \
  hf_20261123_155159_f7413c59-03a2-40c5-ad15-3d80cda3ef6f.mp4

# "Second chance" story film: Seedance 2.0, 26 Nov 2026
stitch story "scale=720:1280" \
  hf_20261126_093629_64c16df3-7368-4ed7-a78a-b600635c9827.mp4 \
  hf_20261126_093628_6f35b91c-87ab-4c5e-a394-9f39bb02c8de.mp4 \
  hf_20261126_093929_43b2c3d4-3c84-40bf-b41e-f0643445238a.mp4 \
  hf_20261126_092535_57ccbb87-62e0-4dde-8428-849afdcc0d7e.mp4 \
  hf_20261126_093632_3dc89795-ec18-4542-a101-2b998ddabcf0.mp4 \
  hf_20261126_093632_bfa94692-39e1-4c79-877a-1fdca7c6f831.mp4 \
  hf_20261126_093927_07fcbcb9-1375-4b76-94ee-6b2339492c0f.mp4 \
  hf_20261126_093631_36abe6ca-ef3c-4140-9e8b-0164d8a704b8.mp4 \
  hf_20261126_093629_e9ea7423-ccd1-46da-a702-84ac560174d9.mp4 \
  hf_20261126_094019_81157c41-93fe-465c-bd83-c880d2b3c0f3.mp4 \
  hf_20261126_094553_9d04a825-0240-45e4-9a2d-d614b57c0a45.mp4 \
  hf_20261126_094019_bc8ecd59-5b4f-49e4-a4c2-235efda9f9bc.mp4 \
  hf_20261126_094020_a9e2394c-c9b8-4584-82b6-73722efb9a96.mp4 \
  hf_20261126_094020_c94c2acc-9557-46b9-8cf6-57ec9dc2a2c5.mp4 \
  hf_20261126_094549_39ad57ec-cec5-4bdc-9a95-b55c2c4ac9d9.mp4

# "Through the Earth" 3D explainer: MAGI-2, 26 Nov 2026
stitch earth "scale=810:810" \
  hf_20261126_135636_2cccaafd-bde5-4f7b-93a3-1c4516f8157e.mp4 \
  hf_20261126_135639_cbdf4885-f4f0-4979-82cb-ac2106e5f538.mp4 \
  hf_20261126_135634_4d1465f7-ff09-4ee2-918b-a63c666bc0a3.mp4 \
  hf_20261126_135640_308de8ee-0d10-4ef9-8309-d1a772ffba90.mp4 \
  hf_20261126_135643_f2f63292-94ee-4045-8073-7d523f2ecab5.mp4 \
  hf_20261126_135638_bffc99e2-b4fc-460e-a6cf-d0a53d0bc9a3.mp4 \
  hf_20261126_135638_b25fa07e-fd63-4a98-902a-a3dabe0e1dad.mp4 \
  hf_20261126_135637_75e6247a-6771-42d9-9378-a10146c8b7b9.mp4 \
  hf_20261126_135637_8050d60e-2a32-4049-b815-49dfa6134fab.mp4 \
  hf_20261126_135635_61c4126c-fdf6-4138-92da-a85bcecbd148.mp4

# AI influencer (fictional "Mia"): Seedance 2.0, 24 Nov 2026
stitch influencer "scale=720:1280" \
  hf_20261124_164027_66e9ff48-cf49-4bdb-8cd9-48bd9966497e.mp4 \
  hf_20261124_164041_d5df25a4-a483-45a8-a66d-a802e6905a4b.mp4

# Finished reels (local)
P10="$AL/10x.with.ai/posts/posted"
reel grad-day     "$(ls -d "$P10"/*grad-day)/grad-day.mp4"
reel hidden-jobs  "$(ls -d "$P10"/*hidden-jobs)/hidden-jobs.mp4"
reel referrals    "$(ls -d "$P10"/*referrals)/referrals.mp4"
reel shop-gig     "$(ls -d "$P10"/*shop-gig)/shop-gig.mp4"
reel applied-400  "$AL/clients/flickhire/posts/2026-11-08 applied-400/applied-400.mp4"
reel zero-offers  "$AL/clients/flickhire/posts/2026-11-05 zero-offers/zero-offers.mp4"

for n in walkthrough story earth influencer grad-day hidden-jobs referrals applied-400 zero-offers; do
  poster "$n" 1.5
done
poster shop-gig 16.5   # the before/after product shot
ls -lh "$OUT"
