#!/bin/bash
# bash batches/pass2/finance/go.sh <family> sheet            part sheets and parts.txt, 30 icons each
# bash batches/pass2/finance/go.sh <family> <mode> <tag> [--fine] [icon ...]   strips, 30 icons each (all icons when none named)
# One tool at a time, two browsers.
export AG_BROWSERS=2
fam=$1; mode=$2; shift 2
F=batches/pass2/$fam; S=src/scores/$fam.txt
if [ "$mode" = sheet ]; then
  names=($(grep -v '^#' $S | cut -d: -f1 | grep -v @))
  : > $F/parts.txt; i=1
  while [ ${#names[@]} -gt 0 ]; do node tools/sheet.mjs $F/sheet-$i.png "${names[@]:0:30}" >> $F/parts.txt; names=("${names[@]:30}"); i=$((i+1)); done
  exit
fi
tag=$1; shift; fine=""; if [ "$1" = --fine ]; then fine=--fine; shift; fi
if [ $# -gt 0 ]; then names=("$@"); else names=($(grep -v '^#' $S | cut -d: -f1 | grep -v @)); fi
i=1
while [ ${#names[@]} -gt 0 ]; do node tools/strip.mjs $F/$tag-$i.png $mode $S $fine "${names[@]:0:30}"; names=("${names[@]:30}"); i=$((i+1)); done
