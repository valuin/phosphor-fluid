#!/bin/zsh
# look.sh <family> <prefix> <modes> : strips of every group, one after the other
export AG_BROWSERS=2; f=$1; g=0
while read -r l; do g=$((g+1)); for m in ${=3}; do node tools/strip.mjs batches/pass2/$f/$2-$m-$g.png $m src/scores/$f.txt ${=l} </dev/null; done; done < batches/pass2/$f/groups.txt
