#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
subset=$(mktemp)
trap 'rm -f "$subset"' EXIT
cat public/*.js app/page.tsx >"$subset"
for wt in Regular Bold; do
 pyftsubset /usr/share/fonts/opentype/noto/NotoSansCJK-${wt}.ttc --font-number=0 --text-file="$subset" --unicodes='U+3000-30FF' --flavor=woff --output-file=public/assets/jp-${wt}.woff --layout-features='*'
done
ls -lh public/assets/jp-*.woff
