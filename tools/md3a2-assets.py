#!/usr/bin/env python3
"""MD3a.2 · Linh Cảnh Hóa Hình: dựng lớp runtime từ ảnh gốc ChatGPT trong assets/cot-dai/originals/.

Mỗi tranh gốc được giữ nguyên nét vẽ; script chỉ tách những phần game cần làm động:
  - nui-xa      : sơn thủy (01_06_03). Thêm bản đồ "khí" (trời + sương) để game thay trời theo giờ,
                  rắc sao chỉ ở vùng trời/sương và đổi sắc sương theo bình minh, hoàng hôn, đêm.
  - *-den       : bản đồ tự phát sáng (đèn lầu, đường kim tuyến) để ban đêm sáng lên thay vì tối đi.
  - vach-nui    : vách đá hai mép (07_38_24), giữ nguyên alpha.
  - tien-canh   : trúc, phong, sen tiền cảnh (01_06_06).
  - dai-ngoc    : Cốt Đài tam tầng (01_06_09), cắt sát.
  - thien-ban   : vành pháp khí (01_06_17); khoét lõi (mặt trời/trăng vẽ sẵn) để game vẽ nhật nguyệt theo giờ thật.
  - xa-ngoc     : giá treo ngọc kim (Giá treo.png); đo bảy móc treo để buộc bảy chuông Giáp Cốt.
Đầu ra: assets/cot-dai/linh-canh/*.webp và ui/cot-dai/linh-canh/art-manifest.js (neo, bán kính, móc).
Chạy: python3 tools/md3a2-assets.py (Pillow, NumPy). Kết quả xác định, chạy lại cho cùng tệp.
"""
from pathlib import Path
import json
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets/cot-dai/originals'
OUT = ROOT / 'assets/cot-dai/linh-canh'
MANIFEST = ROOT / 'ui/cot-dai/linh-canh/art-manifest.js'
OUT.mkdir(parents=True, exist_ok=True)

def src(stamp):
    hit = [p for p in SRC.glob('*.png') if stamp in p.name]
    assert len(hit) == 1, stamp
    return Image.open(hit[0])

def f32(im):
    return np.asarray(im).astype(np.float32) / 255

def u8(a):
    return Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))

def blur(a, r):
    return f32(u8(a).filter(ImageFilter.GaussianBlur(r)))

def save(im, name, q=84, lossless=False):
    path = OUT / name
    im.save(path, 'WEBP', quality=q, method=6, lossless=lossless)
    return path.stat().st_size

def tight(im, maxw=None):
    """Cắt theo alpha thật (bỏ viền mờ gần 0) rồi thu về bề rộng tối đa."""
    box = im.getchannel('A').point(lambda v: 255 if v > 10 else 0).getbbox()
    im = im.crop(box)
    if maxw and im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    return im, box

def emissive(rgb, alpha, warm=True, lo=0.62, gain=1.0, amber=False):
    """Ánh sáng tự phát: điểm sáng, ngả vàng ấm, độ bão hòa vừa (đèn, kim tuyến, quầng)."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    lum = 0.3 * r + 0.59 * g + 0.11 * b
    warmth = np.clip((r - b) * 2.2, 0, 1) if warm else 1
    if amber:  # chỉ ánh đèn hổ phách: đỏ > lục rõ, lam thấp (loại mép lá nắng vàng lục)
        warmth = warmth * np.clip((r - b - 0.3) * 4, 0, 1) * np.clip((r - g) * 6, 0, 1)
    k = np.clip((lum - lo) / (1 - lo), 0, 1) ** 1.6 * warmth * alpha
    # chỉ giữ điểm sáng hơn hẳn vùng quanh (đèn/viền phát quang, không phải mặt sáng rộng)
    local = blur(lum, 14)
    k *= np.clip((lum - local) * 4 + 0.35, 0, 1)
    out = rgb * (k * gain)[..., None]
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8), 'RGB')

sizes = {}
meta = {}

# --- Sơn thủy xa + bản đồ khí ---
im = src('01_06_03').convert('RGB')
W, H = im.size
a = f32(im)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
lum = 0.3 * r + 0.59 * g + 0.11 * b
tex = blur(np.clip(np.abs(lum - blur(lum, 6)) * 8, 0, 1), 5)
yy = np.mgrid[:H, :W][0] / H
blue = np.clip((b - r) * 2.5, 0, 1)
bright = np.clip((lum - 0.55) * 3, 0, 1)
khi = np.clip(np.maximum(blue, bright * 0.9) * (1 - tex * 1.6), 0, 1)
khi *= np.clip((0.6 - yy) / 0.25, 0, 1)
# trời thật ở mép trên: bảo đảm phủ kín
khi = np.maximum(khi, np.clip((0.16 - yy) / 0.12, 0, 1) * np.clip(khi * 3, 0, 1))
khi = blur(khi, 2)
# mặt hồ: vùng nước phản chiếu trời (dùng cho sắc giờ trên nước)
water = np.clip((yy - 0.6) / 0.04, 0, 1) * np.clip(blue * 1.4 + bright * 0.5, 0, 1) * (1 - np.clip(tex * 1.2, 0, 1))
mask = np.zeros((H, W, 4), np.float32)
mask[..., 0] = khi; mask[..., 1] = blur(water, 3); mask[..., 3] = 1
sizes['nui-xa.webp'] = save(im, 'nui-xa.webp', 82)
sizes['nui-xa-khi.webp'] = save(u8(mask[..., :3]).convert('RGB') if False else Image.fromarray((mask[..., :3] * 255).astype(np.uint8), 'RGB').resize((W // 2, H // 2), Image.LANCZOS), 'nui-xa-khi.webp', 80)
den = emissive(a, np.clip((yy - 0.08) / 0.1, 0, 1) * (1 - np.clip((yy - 0.62) / 0.02, 0, 1)), lo=0.5, gain=2.2, amber=True)
sizes['nui-xa-den.webp'] = save(den, 'nui-xa-den.webp', 80)
meta['nuiXa'] = {'w': W, 'h': H, 'horizon': 0.62, 'peak': [0.6, 0.08]}

# --- Vách núi hai mép ---
im = src('07_38_24').convert('RGBA')
sizes['vach-nui.webp'] = save(im, 'vach-nui.webp', 84)
meta['vachNui'] = {'w': im.width, 'h': im.height}

# --- Tiền cảnh trúc, phong, sen ---
im = src('01_06_06').convert('RGBA')
# chỉ giữ phần thấp (sen, đá, trúc gốc, mặt nước): tán phong phía trên đã có trong sơn thủy,
# và mép trên tiền cảnh không được lộ thành đường cắt khi khung màn hình cao hơn tranh.
A = f32(im)
yy = np.mgrid[:im.height, :im.width][0] / im.height
A[..., 3] *= np.clip((yy - 0.4) / 0.2, 0, 1) ** 1.5
im = Image.fromarray((A * 255).astype(np.uint8), 'RGBA')
im = im.crop((0, int(0.4 * im.height), im.width, im.height))
sizes['tien-canh.webp'] = save(im, 'tien-canh.webp', 84)
meta['tienCanh'] = {'w': im.width, 'h': im.height, 'pool': [0.5, 0.93]}

# --- Cốt Đài tam tầng ---
im, _ = tight(src('01_06_09').convert('RGBA'), 1500)
A = f32(im)
den = emissive(A[..., :3], A[..., 3], lo=0.66, gain=2.0)
sizes['dai-ngoc.webp'] = save(im, 'dai-ngoc.webp', 86)
sizes['dai-ngoc-den.webp'] = save(den, 'dai-ngoc-den.webp', 80)
# tâm đài sen (nơi xương đứng): cột giữa, mép trên vùng lá sen
alpha = A[..., 3]
col = alpha[:, im.width // 2 - 4: im.width // 2 + 4].mean(1)
top = int(np.argmax(col > 0.5))
meta['dai'] = {'w': im.width, 'h': im.height, 'lotus': [0.5, round((top + 0.13 * im.height) / im.height, 4)],
               'top': round(top / im.height, 4), 'water': 0.96}

# --- Thiên Bàn: khoét lõi, giữ vành bát quái, sao tứ phương và dải ngọc ---
im = src('01_06_17').convert('RGBA')
S = 1024
im = im.resize((S, S), Image.LANCZOS)
A = f32(im)
k = S / 1254
cx = cy = 627 * k
yy, xx = np.mgrid[:S, :S]
rr = np.hypot(xx - cx, yy - cy)
inner = np.clip((rr - 300 * k) / (40 * k), 0, 1)
band = np.where(rr < 478 * k, 0.86, 1.0)
A[..., 3] *= inner * band
sizes['thien-ban.webp'] = save(Image.fromarray((A * 255).astype(np.uint8), 'RGBA'), 'thien-ban.webp', 86)
meta['thienBan'] = {'size': S, 'center': [round(cx / S, 4), round(cy / S, 4)], 'rim': round(505 * k / S, 4),
                    'band': [round(320 * k / S, 4), round(478 * k / S, 4)], 'core': round(300 * k / S, 4)}

# --- Giá treo ngọc kim: bảy móc ---
full = src('Giá treo').convert('RGBA')
im, box = tight(full)
al = f32(full)[..., 3]
hooks = []
for i in range(7):
    x = int(341 + 248.1 * i)
    win = al[300:520, x - 30: x + 30]
    ys, xs = np.where(win > 0.5)
    yb = ys.max() + 300
    xc = xs[ys >= ys.max() - 3].mean() + x - 30
    hooks.append([round((xc - box[0]) / im.width, 4), round((yb - 6 - box[1]) / im.height, 4)])
im = im.resize((1500, round(im.height * 1500 / im.width)), Image.LANCZOS)
sizes['xa-ngoc.webp'] = save(im, 'xa-ngoc.webp', 86)
meta['xa'] = {'w': im.width, 'h': im.height, 'hooks': hooks}

MANIFEST.write_text('// Sinh bởi tools/md3a2-assets.py — đừng sửa tay. Tọa độ chuẩn hóa theo kích thước ảnh.\n'
                    'export const ART=' + json.dumps({'files': sizes, **meta}, ensure_ascii=False) + ';\n')
for n, s in sizes.items():
    print(f'{n:22s} {s/1024:7.1f} KB')
print(json.dumps(meta, ensure_ascii=False))
