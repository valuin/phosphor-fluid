#!/bin/zsh
# r.sh tag file icons... : outline + filled strips, side by side
cd "$(git rev-parse --show-toplevel)"; t=$1; f=$2; shift 2
for m in outline filled; do node tools/strip.mjs batches/09/review/$t-$m.png $m $f "$@" & done; wait
