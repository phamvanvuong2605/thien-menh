#!/usr/bin/env python3
"""
Công cụ xử lý hậu kỳ PNG Alpha thật — Vạn Tượng Các 01 (Thiên Mệnh)
- Không bao giờ ghi đè ảnh gốc (originals/).
- Tách nền đồng nhất bằng flood-fill từ 4 biên + làm mềm viền (feathering) nhẹ để tránh viền răng cưa/halo.
- Tự tính vùng hình hữu dụng (useful_bbox) và điểm neo chân (anchor_x, anchor_y).
"""
import argparse
import json
from collections import deque
from pathlib import Path
from PIL import Image


def color_dist(c1, c2):
    return ((c1[0] - c2[0]) ** 2 + (c1[1] - c2[1]) ** 2 + (c1[2] - c2[2]) ** 2) ** 0.5


def remove_uniform_bg(src_path: Path, dst_path: Path, tol: float = 34.0, feather: float = 16.0, remove_holes: bool = False):
    with Image.open(src_path) as im:
        rgba = im.convert('RGBA')
        w, h = rgba.size
        px = rgba.load()

        # Lấy mẫu màu nền trung bình từ 4 góc (vùng 8x8 mỗi góc)
        samples = []
        for ox, oy in [(0, 0), (w - 8, 0), (0, h - 8), (w - 8, h - 8)]:
            for dx in range(min(8, w)):
                for dy in range(min(8, h)):
                    r, g, b, a = px[max(0, ox + dx), max(0, oy + dy)]
                    if a > 200:
                        samples.append((r, g, b))
        if not samples:
            rgba.save(dst_path, 'PNG')
            return {'width': w, 'height': h, 'already_transparent': True}

        bg = (
            sum(c[0] for c in samples) / len(samples),
            sum(c[1] for c in samples) / len(samples),
            sum(c[2] for c in samples) / len(samples),
        )

        # Flood-fill từ toàn bộ 4 cạnh biên để chỉ xóa nền ngoài, không xóa chi tiết sáng bên trong chủ thể
        visited = bytearray(w * h)
        q = deque()

        def try_push(x, y):
            idx = y * w + x
            if visited[idx]:
                return
            r, g, b, a = px[x, y]
            d = color_dist((r, g, b), bg)
            if d <= tol + feather:
                visited[idx] = 1
                q.append((x, y, d))

        for x in range(w):
            try_push(x, 0)
            try_push(x, h - 1)
        for y in range(h):
            try_push(0, y)
            try_push(w - 1, y)

        while q:
            x, y, d = q.popleft()
            r, g, b, a = px[x, y]
            if d <= tol:
                px[x, y] = (r, g, b, 0)
                # Chỉ lan tiếp từ các pixel thực sự thuộc nền
                if x > 0: try_push(x - 1, y)
                if x + 1 < w: try_push(x + 1, y)
                if y > 0: try_push(x, y - 1)
                if y + 1 < h: try_push(x, y + 1)
            else:
                # Vùng chuyển tiếp mềm (feather) chống halo
                ratio = (d - tol) / max(1.0, feather)
                new_a = int(min(a, max(0, ratio * 255)))
                px[x, y] = (r, g, b, new_a)

        # Tùy chọn làm sạch lỗ nền kín (như khoảng trống trong quai xô gỗ, giữa cánh tay/vũ khí)
        # Chỉ áp dụng khi bật --remove-holes với ngưỡng chặt hơn để tránh ăn vào vùng áo trắng
        if remove_holes:
            hole_tol = min(tol * 0.52, 14.0)
            hole_feather = 8.0
            for y in range(1, h - 1):
                for x in range(1, w - 1):
                    idx = y * w + x
                    if visited[idx]:
                        continue
                    r, g, b, a = px[x, y]
                    if a < 10:
                        continue
                    d = color_dist((r, g, b), bg)
                    if d <= hole_tol:
                        # Đếm kích thước vùng liên thông phẳng giống hệt màu nền
                        comp = []
                        cq = deque([(x, y)])
                        visited[idx] = 1
                        while cq:
                            cx, cy = cq.popleft()
                            comp.append((cx, cy))
                            for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                                if 0 <= nx < w and 0 <= ny < h:
                                    nidx = ny * w + nx
                                    if not visited[nidx]:
                                        nr, ng, nb, na = px[nx, ny]
                                        if na >= 10 and color_dist((nr, ng, nb), bg) <= hole_tol:
                                            visited[nidx] = 1
                                            cq.append((nx, ny))
                        # Chỉ xóa các lỗ kín kích thước nhỏ-trung bình (< 2.5% diện tích ảnh)
                        if 8 <= len(comp) <= int(w * h * 0.025):
                            for cx, cy in comp:
                                cr, cg, cb, _ = px[cx, cy]
                                px[cx, cy] = (cr, cg, cb, 0)
                            # Làm mềm 1px quanh viền lỗ vừa xóa
                            for cx, cy in comp:
                                for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
                                    if 0 <= nx < w and 0 <= ny < h:
                                        nr, ng, nb, na = px[nx, ny]
                                        if na > 0:
                                            nd = color_dist((nr, ng, nb), bg)
                                            if nd <= hole_tol + hole_feather:
                                                ratio = max(0.0, (nd - hole_tol) / hole_feather)
                                                px[nx, ny] = (nr, ng, nb, int(min(na, ratio * 255)))

        # Khử nhẹ sắc nền còn bám ở pixel bán trong suốt (defringe)
        for y in range(h):
            for x in range(w):
                r, g, b, a = px[x, y]
                if 0 < a < 220:
                    alpha_f = a / 255.0
                    nr = int(max(0, min(255, (r - bg[0] * (1 - alpha_f)) / max(0.25, alpha_f))))
                    ng = int(max(0, min(255, (g - bg[1] * (1 - alpha_f)) / max(0.25, alpha_f))))
                    nb = int(max(0, min(255, (b - bg[2] * (1 - alpha_f)) / max(0.25, alpha_f))))
                    px[x, y] = (nr, ng, nb, a)

        dst_path.parent.mkdir(parents=True, exist_ok=True)
        rgba.save(dst_path, 'PNG', optimize=True)

        bbox = rgba.getchannel('A').getbbox()
        anchor_x = round(((bbox[0] + bbox[2]) / 2) / w, 4) if bbox else 0.5
        anchor_y = round(bbox[3] / h, 4) if bbox else 0.92
        return {
            'source': str(src_path),
            'output': str(dst_path),
            'width': w,
            'height': h,
            'bg_sampled_rgb': [round(c, 1) for c in bg],
            'useful_bbox': list(bbox) if bbox else None,
            'anchor_normalized': [anchor_x, anchor_y],
            'has_real_alpha': True,
            'holes_cleaned': remove_holes,
        }


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('src')
    ap.add_argument('dst')
    ap.add_argument('--tol', type=float, default=34.0)
    ap.add_argument('--feather', type=float, default=16.0)
    ap.add_argument('--remove-holes', action='store_true')
    args = ap.parse_args()
    res = remove_uniform_bg(Path(args.src), Path(args.dst), args.tol, args.feather, args.remove_holes)
    print(json.dumps(res, ensure_ascii=False, indent=2))
