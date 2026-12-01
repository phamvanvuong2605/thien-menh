#!/usr/bin/env python3
"""MD2a.2 · Bạch Cốt Hóa Hình: dựng tài sản Cốt Thứ từ năm tranh nguồn của ChatGPT.

Nguồn: design/concepts/ma-dao/cot-thu/md2a2/{cot-cham,cot-lao,cot-menh,cot-an,cot-hoa}.webp (RGBA sẵn nền trong).
Mỗi tranh được tách thành:
  - lớp xương (ngà, không còn hồn hỏa vẽ sẵn; hốc xương thành hốc thật),
  - lớp hồn văn (chỉ phần ngọc nằm TRONG hình xương, để game làm sáng theo tụ lực),
và chuẩn hóa: mũi quay sang phải (+x), đuôi bên trái, cắt sát; ấn và hoa giữ khung theo tâm.
Đầu ra: assets/ma-dao/cot-thu/*.webp và manifest JS ui/ma-dao/cot-thu-art-manifest.js
Chạy: python3 tools/md2a2-assets.py (Pillow, NumPy).
"""
from pathlib import Path
import json
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'design/concepts/ma-dao/cot-thu/md2a2'
OUT = ROOT / 'assets/ma-dao/cot-thu'
MANIFEST = ROOT / 'ui/ma-dao/cot-thu-art-manifest.js'


def split(im, haze=True):
    """Trả về (xương RGBA, hồn văn RGBA) cùng khung."""
    a = np.asarray(im.convert('RGBA')).astype(np.float32)
    rgb, al = a[..., :3], a[..., 3] / 255
    hsv = np.asarray(im.convert('RGB').convert('HSV')).astype(np.float32) / 255
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    teal = np.clip(1 - np.abs(h - 0.43) / 0.12, 0, 1)
    k = np.clip((s - 0.12) / 0.18, 0, 1) * np.clip(teal * 1.6, 0, 1)
    bone = al * (1 - k)
    # khói mờ (xám nhạt, alpha thấp) không phải xương
    if haze:
        bone = bone * np.clip((al - 0.45) / 0.3, 0, 1)
    # bỏ hạt lẻ
    B = Image.fromarray((bone * 255).astype(np.uint8))
    dense = np.asarray(B.filter(ImageFilter.GaussianBlur(2.5))).astype(np.float32) / 255
    bone = bone * np.clip((dense - 0.12) / 0.2, 0, 1)
    # khử ám ngọc ở mép xương: kéo về ngà theo độ sáng
    lum = rgb @ np.array([0.3, 0.55, 0.15], np.float32)
    ivory = np.stack([lum * 1.04, lum * 0.99, lum * 0.9], -1)
    tint = np.clip(k * 1.5, 0, 1)[..., None]
    brgb = rgb * (1 - tint) + ivory * tint
    bone_img = np.dstack([np.clip(brgb, 0, 255), bone * 255]).astype(np.uint8)
    # hồn văn: phần ngọc nằm trong vùng xương nở 6 px (không lấy khói bay ngoài)
    near = np.asarray(Image.fromarray((bone > 0.3).astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(13))) > 0
    g = (al * k * near).astype(np.float32)
    glow_img = np.dstack([np.clip(rgb * 1.1, 0, 255), g * 255]).astype(np.uint8)
    return Image.fromarray(bone_img), Image.fromarray(glow_img)


def orient(bone, glow):
    """Xoay theo trục chính để mũi (đầu nhọn, phía trên phải trong tranh) nằm bên phải, cắt sát."""
    al = np.asarray(bone)[..., 3] > 100
    ys, xs = np.nonzero(al)
    cx, cy = xs.mean(), ys.mean()
    cov = np.cov(np.stack([xs - cx, ys - cy]))
    w, V = np.linalg.eigh(cov)
    d = V[:, np.argmax(w)]
    if d[0] < 0:
        d = -d
    if d[1] > 0 and abs(d[1]) > abs(d[0]):
        d = -d
    ang = np.degrees(np.arctan2(d[1], d[0]))  # mũi hướng lên phải → ang âm
    R = lambda im: im.rotate(ang, resample=Image.BICUBIC, expand=True)
    b, g = R(bone), R(glow)
    box = b.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
    return b.crop(box), g.crop(box)


def components(bone, min_px=1500):
    al = (np.asarray(bone)[..., 3] > 90).astype(np.uint8)
    H, W = al.shape
    lab = np.zeros((H, W), np.int32)
    n = 0
    sizes = []
    from collections import deque
    for y0, x0 in zip(*np.nonzero(al)):
        if lab[y0, x0]:
            continue
        n += 1
        lab[y0, x0] = n
        q = deque([(y0, x0)])
        c = 0
        while q:
            y, x = q.popleft()
            c += 1
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
                yy, xx = y + dy, x + dx
                if 0 <= yy < H and 0 <= xx < W and al[yy, xx] and not lab[yy, xx]:
                    lab[yy, xx] = n
                    q.append((yy, xx))
        sizes.append((c, n))
    sizes.sort(reverse=True)
    return lab, [k for c, k in sizes if c >= min_px]


def masked(img, lab, ids, grow=9):
    m = np.isin(lab, ids).astype(np.uint8) * 255
    m = np.asarray(Image.fromarray(m).filter(ImageFilter.MaxFilter(grow))).astype(np.float32) / 255
    a = np.asarray(img).astype(np.float32)
    a[..., 3] *= m
    return Image.fromarray(a.astype(np.uint8))


def save(img, name, scale=1.0):
    if scale != 1:
        img = img.resize((max(1, round(img.width * scale)), max(1, round(img.height * scale))), Image.LANCZOS)
    img.save(OUT / name, quality=90, method=6)
    return img.size


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    man = {}
    # ---- Cốt Châm, Cốt Lao: một mũi
    for key, src, sc in [('cham', 'cot-cham', 0.5), ('lao', 'cot-lao', 0.55)]:
        b, g = split(Image.open(SRC / f'{src}.webp'))
        lab, ids = components(b)
        b, g = masked(b, lab, ids[:1]), masked(g, lab, ids[:1], 25)
        b, g = orient(b, g)
        man[key] = {'img': f'{key}.webp', 'glow': f'{key}-van.webp', 'size': save(b, f'{key}.webp', sc)}
        save(g, f'{key}-van.webp', sc)
    # ---- Cốt Mệnh: đại cốt mâu + phụ thứ tách riêng
    b, g = split(Image.open(SRC / 'cot-menh.webp'))
    lab, ids = components(b)
    main_b, main_g = orient(masked(b, lab, ids[:1]), masked(g, lab, ids[:1], 25))
    man['menh'] = {'img': 'menh.webp', 'glow': 'menh-van.webp', 'size': save(main_b, 'menh.webp', 0.6)}
    save(main_g, 'menh-van.webp', 0.6)
    sats = []
    for i, k in enumerate(ids[1:4]):
        sb, sg = orient(masked(b, lab, [k]), masked(g, lab, [k], 25))
        sats.append({'img': f'menh-phu-{i}.webp', 'glow': f'menh-phu-{i}-van.webp', 'size': save(sb, f'menh-phu-{i}.webp', 0.6)})
        save(sg, f'menh-phu-{i}-van.webp', 0.6)
    man['menhPhu'] = sats
    # ---- Cốt Ấn: ba móc, mỗi móc một ảnh cùng khung vuông quanh tâm xoáy
    b, g = split(Image.open(SRC / 'cot-an.webp'))
    lab, ids = components(b)
    S = 0.36
    hooks = []
    for i, k in enumerate(ids[:3]):
        hb, hg = masked(b, lab, [k]), masked(g, lab, [k], 25)
        hooks.append({'img': f'an-moc-{i}.webp', 'glow': f'an-moc-{i}-van.webp', 'size': save(hb, f'an-moc-{i}.webp', S)})
        save(hg, f'an-moc-{i}-van.webp', S)
    man['an'] = {'hooks': hooks, 'center': [round(627 * S), round(627 * S)]}
    # ---- Cốt Hoa: từng đại gai cắt theo đa giác tay, gốc gai (điểm cắm đất) ghi trong manifest; lớp đá vụn riêng
    hoa = Image.open(SRC / 'cot-hoa.webp')
    b, g = split(hoa, haze=False)
    spikes = []
    for i, (poly, root) in enumerate(HOA_SPIKES):
        m = Image.new('L', hoa.size, 0)
        ImageDraw.Draw(m).polygon(poly, fill=255)
        m = m.filter(ImageFilter.GaussianBlur(1.2))
        sb = b.copy()
        sb.putalpha(Image.fromarray((np.asarray(b.getchannel('A')).astype(np.float32) * np.asarray(m) / 255).astype(np.uint8)))
        sg = g.copy()
        sg.putalpha(Image.fromarray((np.asarray(g.getchannel('A')).astype(np.float32) * np.asarray(m) / 255).astype(np.uint8)))
        box = sb.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
        sb, sg = sb.crop(box), sg.crop(box)
        sc = 0.5
        spikes.append({'img': f'hoa-gai-{i}.webp', 'glow': f'hoa-gai-{i}-van.webp', 'size': save(sb, f'hoa-gai-{i}.webp', sc),
                       'root': [round((root[0] - box[0]) * sc), round((root[1] - box[1]) * sc)],
                       'tip': [round((p - o) * sc) for p, o in zip(tip_of(poly), box[:2])]})
        save(sg, f'hoa-gai-{i}-van.webp', sc)
    # lớp đá vụn: vùng dưới của tranh, giữ cả màu gốc (đá xám) nhưng bỏ hồn hỏa
    rub = Image.new('L', hoa.size, 0)
    ImageDraw.Draw(rub).polygon(HOA_RUBBLE, fill=255)
    rub = rub.filter(ImageFilter.GaussianBlur(6))
    rb = b.copy()
    rb.putalpha(Image.fromarray((np.asarray(b.getchannel('A')).astype(np.float32) * np.asarray(rub) / 255).astype(np.uint8)))
    box = rb.getchannel('A').point(lambda v: 255 if v > 24 else 0).getbbox()
    rb = rb.crop(box)
    man['hoaDa'] = {'img': 'hoa-da.webp', 'size': save(rb, 'hoa-da.webp', 0.45), 'center': [round((562 - box[0]) * 0.45), round((700 - box[1]) * 0.45)]}
    man['hoa'] = spikes
    MANIFEST.write_text('// Sinh bởi tools/md2a2-assets.py — không sửa tay.\nexport const CT_ART=' + json.dumps(man, ensure_ascii=False) + ';\n')
    print(json.dumps(man, indent=1)[:1500])


def tip_of(poly):
    return poly[0]


# Đa giác tay cho từng đại gai trong cot-hoa.webp (1125 × 844) và điểm gốc (chỗ cắm đất).
HOA_SPIKES = [
    # gai trung tâm cao nhất (điểm đầu tiên là mũi) — phần gốc chôn dưới đất nên được phép cắt
    ([(745, 18), (705, 90), (690, 150), (680, 230), (690, 300), (670, 380), (650, 450), (640, 520), (620, 600), (560, 640), (500, 600), (480, 520), (470, 450), (460, 400), (470, 340), (485, 300), (470, 290), (500, 260), (540, 210), (600, 150), (660, 90)], (560, 630)),
    # gai cong lớn bên trái (game lật ngang cho bên phải)
    ([(237, 128), (190, 165), (150, 210), (135, 260), (140, 320), (160, 380), (190, 440), (230, 500), (290, 560), (360, 610), (430, 650), (480, 640), (470, 580), (430, 540), (380, 500), (320, 460), (270, 420), (230, 370), (205, 300), (200, 240), (210, 190)], (455, 640)),
]
HOA_RUBBLE = [(60, 760), (200, 700), (330, 660), (450, 630), (560, 615), (680, 625), (800, 660), (950, 700), (1080, 760), (980, 805), (700, 840), (560, 844), (400, 840), (150, 805)]

if __name__ == '__main__':
    main()
