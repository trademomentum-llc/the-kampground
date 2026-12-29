#!/bin/sh
# Rebuild ../components/bundle.js from icons.js. Run "npm install" here first.
set -eu
cd "$(dirname "$0")"
OUT=../components/bundle.js
TMP="$(mktemp)"
./node_modules/.bin/esbuild icons.js --bundle --minify --format=iife --target=es2020 --legal-comments=none "--define:process.env.NODE_ENV=\"production\"" > "$TMP"
{
  echo '/* @ds-bundle: {"format":4,"namespace":"Kampground","components":[{"name":"Icon3D"}]} */'
  echo '/* Includes three.js r170, MIT License, Copyright 2010-2024 three.js authors */'
  cat "$TMP"
} > "$OUT"
rm -f "$TMP"
