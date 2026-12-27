#!/bin/bash
# Dựng lại đầu rồng, khoảng 10 phút trên máy 4 nhân. bash dung.sh <python có bpy, scikit-image, scipy, opencv, pillow> <thư mục làm việc>
set -e
P=$1; O=$2; G=$(cd "$(dirname "$0")" && pwd); A=$(cd "$G/../../../assets" && pwd); mkdir -p "$O"; cp "$G"/*.py "$O"/; cd "$O"
"$P" anh_nen.py 2 .028          # nặn khối, dò tia: vị trí và pháp tuyến từng điểm ảnh
"$P" chi_tiet.py                # vảy, nếp nhăn, màu
"$P" -W ignore ve.py ti=1 mau=40 toc=1 ten=dau
"$P" -W ignore ve.py ti=2 mau=40 toc=1 khung=585,351,1545,891 ten=can
V="ti=2 mau=64 toc=1 khung=945,531,1185,711 nhin=1"
"$P" -W ignore ve.py $V ten=nhin                                    # mắt mở, nhìn thẳng người chơi
"$P" mi.py .5 khoi_he.npz; "$P" -W ignore ve.py $V khoi=khoi_he.npz ten=he
"$P" mi.py 1 khoi_nham.npz; "$P" -W ignore ve.py $V khoi=khoi_nham.npz ten=nham
"$P" to.py dau "$A/rong-dau.webp"; "$P" to.py can "$A/rong-can.webp" 90; for k in nham he nhin; do "$P" to.py $k $k.webp 60; done; "$P" ghep.py "$A/rong-mat.webp" nham he nhin
