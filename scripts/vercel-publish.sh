#!/bin/sh
# Build the site into dist/, which Vercel serves at the root of the domain.
# Page:   site/            Brand:  design-system/ (tokens, styles, icons, logos)
set -eu
ROOT="$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)"
SITE="$ROOT/site"
DS="$ROOT/design-system"
OUT="$ROOT/dist"
rm -rf "$OUT"
mkdir -p "$OUT/assets/components"
cp "$SITE/index.html" "$SITE/favicon.ico" "$SITE/apple-touch-icon.png" "$OUT/"
cp "$SITE/site.css" "$SITE/site.js" "$DS/tokens.css" "$OUT/assets/"
cp "$DS/components/bundle.css" "$DS/components/bundle.js" "$OUT/assets/components/"
cp -R "$DS/fonts" "$DS/assets/Logos" "$DS/assets/Icons" "$OUT/assets/"
cp -R "$SITE/images" "$OUT/images"

# Stop the deployment if the page points at a file that is not there.
grep -oE '(src|href)="/[^"]+"' "$OUT/index.html" | cut -d'"' -f2 | sort -u | while read -r f; do
  test -f "$OUT$f" || { echo "Missing file: $f" >&2; exit 1; }
done
