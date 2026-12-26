#!/bin/bash
# Chụp nhiều tình huống song song rồi ghép. Dùng khi soát hình: tools/sheet.sh <ảnh ra> "<query>|<js>" ...
cd "$(dirname "$0")/.."; out=$1; shift; d=$(mktemp -d); i=0
for a in "$@"; do node tools/shot.mjs "tools/stage-test.html?${a%%|*}" $d/$i.png 1280 720 ${MS:-1200} "${a#*|}" 2>&1 | grep -v "GL Driver" & i=$((i+1)); done; wait
python3 - "$d" "$out" $i <<'P'
import sys
from PIL import Image
d,out,n=sys.argv[1],sys.argv[2],int(sys.argv[3]);im=Image.new('RGB',(2560,720*-(-n//2)))
for i in range(n): im.paste(Image.open(f'{d}/{i}.png').convert('RGB'),((i%2)*1280,i//2*720))
im.resize((1920,540*-(-n//2))).crop((0,0,1920,540*-(-n//2))).save(out)
P
