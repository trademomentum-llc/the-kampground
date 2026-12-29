#!/bin/sh
# Publish the static Kampground site as the Vercel output.
# The bundle requests /images/*.jpg (lowercase). The site folder already
# uses those names. The repo-root images/ copies do not (sunset-sky.JPG,
# camping-circle.PNG) and must not be the files Vercel serves.
set -eu
ROOT="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/The-Kampground/thekampground-website"
OUT="$ROOT/dist"
rm -rf "$OUT"
mkdir -p "$OUT"
cp -R "$SRC"/. "$OUT"/
rm -f "$OUT/vercel.json" "$OUT/.htaccess"
test -f "$OUT/index.html"
test -f "$OUT/assets/index-CZ_s2SwQ.js"
test -f "$OUT/images/sunset-sky.jpg"
test -f "$OUT/images/camping-circle.png"

# The design system is served at /design-system. Its previews use the site's /images.
cp -R "$ROOT/design-system" "$OUT/design-system"
rm -rf "$OUT/design-system/source"
test -f "$OUT/design-system/index.html"
test -f "$OUT/design-system/tokens.css"
