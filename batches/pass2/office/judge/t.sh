#!/bin/zsh
# usage: t.sh <scores.txt> <out.png|-> icon...   : scan peaks at 24 px and (unless -) a strip image of those icons
cd "$(git rev-parse --show-toplevel)"; export AG_BROWSERS=2
J=batches/pass2/office/judge; F=$1; O=$2; shift 2
: > $J/sub.txt
for n in "$@"; do grep -E "^$n(@[a-z]+)?:" $F >> $J/sub.txt; done
node tools/scan.mjs $J/sub.json $J/sub.txt > /dev/null
node -e 'const r=JSON.parse(require("fs").readFileSync(process.argv[1]));const m={};for(const x of r){(m[x[0]]??={})[x[1]]=x;}console.log(Object.entries(m).map(([n,v])=>n+" "+Math.round(v.outline[2])+"/"+Math.round(v.filled[2])).join(" | "))' $J/sub.json
[[ $O == - ]] || node $J/view.mjs $J/$O $J/sub.txt "$@"
