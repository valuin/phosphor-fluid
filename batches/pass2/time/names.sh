# usage: names.sh <family>  -> icon names (no weight variants)
grep -v '^#' src/scores/$1.txt | cut -d: -f1 | grep -v '@' | sort -u | tr '\n' ' '
