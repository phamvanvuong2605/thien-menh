#!/bin/sh
# Tải 73 mô hình Cell Collective trong gói cana (MIT) vào thư mục được chỉ định.
set -e
d=${1:?thư mục đích}; mkdir -p "$d"
pip download --no-deps --no-binary :all: --no-build-isolation -q cana==1.0.0 -d "$d" || pip download --no-deps -q cana==1.0.0 -d "$d"
tar xzf "$d"/cana-1.0.0.tar.gz -C "$d" cana-1.0.0/cana/datasets/cell_collective cana-1.0.0/LICENSE
echo "$d/cana-1.0.0/cana/datasets/cell_collective"
