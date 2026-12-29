#!/bin/bash
# Chạy trọn phép đo. bash chay.sh <thư mục cell_collective> <thư mục mô hình mới .cnet> <thư mục làm việc>
set -eu
cd "$(dirname "$0")"; D=$1; M=$2; W=$3; mkdir -p "$W"/{k1,k2,k1m}
g++ -O3 -march=native -o "$W/may-do" do.cpp; g++ -O3 -march=native -o "$W/may-hoc" hoc.cpp; export D M W
mot(){ case $1 in 1) "$W/may-do" "$D/$3" 7 $2 >"$W/k1/$2-$3.json";; 2) "$W/may-hoc" "$D/$3" 11 $2 >"$W/k2/$2-$3.json";; 3) "$W/may-do" "$M/$3" 11 $2 >"$W/k1m/$2-$3.json";; 4) "$W/may-hoc" "$M/$3" 11 $2 >"$W/k2/$2-M $3.json";; esac || echo "HỎNG $*"; }
export -f mot
{ for c in dong luot; do ls "$D" | sed "s/^/1|$c|/;p;s/^1/2/"; ls "$M" | sed "s/^/3|$c|/;p;s/^3/4/"; done; } | xargs -P4 -d'\n' -I{} bash -c 'IFS="|" read -r a b c <<<"$1"; mot "$a" "$b" "$c"' _ {}
python3 tong-hop.py "$W/k1" ket-qua.json; python3 tong-hop-2.py "$W/k2" ket-qua-2.json; python3 tong-hop.py "$W/k1m" ket-qua-moi.json
