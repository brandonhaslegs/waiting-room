#!/bin/sh
# Renders the share cards in og/card.html to images/og-*.jpg (1200 × 630) with headless Chrome.
# Run it again whenever a card changes or an interview is added:  sh og/render.sh
set -e
cd "$(dirname "$0")/.."
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
TMP=$(mktemp -d)
for p in home interviews jonah jenni projekt hilfe; do
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --allow-file-access-from-files --force-prefers-reduced-motion \
    --window-size=1200,630 --virtual-time-budget=10000 \
    --screenshot="$TMP/$p.png" "file://$PWD/og/card.html?p=$p" 2>/dev/null
  sips -s format jpeg -s formatOptions 88 "$TMP/$p.png" --out "images/og-$p.jpg" >/dev/null
  echo "images/og-$p.jpg"
done
rm -r "$TMP"
