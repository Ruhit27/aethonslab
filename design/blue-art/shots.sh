#!/bin/bash
python3 -m http.server 4598 --bind 127.0.0.1 >/dev/null 2>&1 & P=$!; sleep 1
for n in diary sales inbox routes shop stock stops book chat home shift job; do
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --user-data-dir="$PWD/chrome-profile" --no-first-run --hide-scrollbars --virtual-time-budget=1500 --window-size=1200,1000 --screenshot="$PWD/scr/$n.png" "http://127.0.0.1:4598/screens.html#$n" >/dev/null 2>&1; done
kill $P
