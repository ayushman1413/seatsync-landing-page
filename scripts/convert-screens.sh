#!/usr/bin/env bash
# Convert retina PNG screen captures -> high-quality webp, NO downscaling.
# Usage: ./scripts/convert-screens.sh <input-dir-of-pNN.png>
# Requires: cwebp  (brew install webp)
set -euo pipefail

IN="${1:?usage: convert-screens.sh <input-dir-of-pNN.png>}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/assets/screens"

command -v cwebp >/dev/null || { echo "cwebp missing -> brew install webp"; exit 1; }

shopt -s nullglob
count=0
for png in "$IN"/p*.png; do
  name="$(basename "${png%.png}")"          # p01, p02, ...
  out="$OUT/$name.webp"
  # -q 90 high quality, -m 6 best compression effort, -sharp_yuv crisp text/edges.
  # No -resize -> keep native retina resolution.
  cwebp -q 90 -m 6 -sharp_yuv "$png" -o "$out" >/dev/null 2>&1
  w=$(sips -g pixelWidth "$out" 2>/dev/null | awk '/pixelWidth/{print $2}')
  echo "  $name.webp  ${w}px  $(stat -f%z "$out")b"
  count=$((count+1))
done
echo "done: $count screens -> $OUT"
