#!/bin/zsh
# go.sh <family> <prefix> : select strips of the whole family, 26 at a time
cd "$(git rev-parse --show-toplevel)"; export AG_BROWSERS=2
N=($(grep -oE '^[a-z][a-z-]*:' src/scores/$1.txt | tr -d :)); for m in ${=3:-select}; do for i in 1 27 53; do [[ $i -le ${#N} ]] && node tools/strip.mjs batches/pass2/$1/$2-$m-$i.png $m src/scores/$1.txt $N[$i,$((i+25))]; done; done
