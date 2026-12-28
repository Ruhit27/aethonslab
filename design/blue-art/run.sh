#!/bin/bash
# usage: run.sh page
node server.mjs & N=$!
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir="$PWD/chrome-profile" --no-first-run --use-angle=metal --enable-unsafe-swiftshader --window-size=1200,900 "http://127.0.0.1:4599/$1" >/dev/null 2>&1 & C=$!
wait $N; kill $C 2>/dev/null; wait $C 2>/dev/null
