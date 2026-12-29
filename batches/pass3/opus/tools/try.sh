# sh tools/try.sh 's/a/b/' : size with one change, without keeping it
cp src/become.js.txt out/keep.txt; perl -0pi -e "$1" src/become.js.txt; python3 tools/build-player.py; node tools/size.mjs | tail -1 | grep -o "= .*"; cp out/keep.txt src/become.js.txt; python3 tools/build-player.py
