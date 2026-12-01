#!/usr/bin/env python3
"""MD1 · Tạo tài sản Ma đạo từ tranh khái niệm trong design/concepts/ma-dao/.

- u-cot-lam.webp: nền U Cốt Lâm, xóa nhân vật vẽ sẵn ở tâm trận bằng
  nội suy Laplace (màu nền) cộng vân tần số cao lấy từ mặt đất kế bên.
- bach-cot-dao-nhan.webp: Bạch Cốt Đạo Nhân tách nền bằng đa giác tay
  + phân loại màu cục bộ ở dải biên, loại vết đất nhìn qua áo bán trong.
  Kiếm xương không được cắt; trò chơi vẽ lại kiếm bằng bộ kết xuất xương.
Chạy: python3 tools/md1-assets.py (cần Pillow và NumPy).
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'design/concepts/ma-dao'
OUT = ROOT / 'assets/ma-dao'


def clean_arena():
    im = Image.open(SRC / 'u-cot-lam.webp').convert('RGB')
    W, H = im.size
    a = np.asarray(im).astype(np.float32)
    m = Image.new('L', (W, H), 0)
    d = ImageDraw.Draw(m)
    d.polygon([(712, 488), (718, 440), (728, 436), (740, 452), (752, 470), (760, 520), (752, 545), (760, 575),
               (746, 584), (720, 582), (705, 560), (684, 540), (690, 510), (700, 500)], fill=255)
    d.ellipse([678, 560, 748, 588], fill=255)
    d.ellipse([700, 432, 724, 462], fill=255)
    M = np.asarray(m.filter(ImageFilter.MaxFilter(7))).astype(bool)
    x0, y0, x1, y1 = 650, 420, 800, 610
    sub = a[y0:y1, x0:x1].copy()
    mk = M[y0:y1, x0:x1]
    lo = sub.copy()
    lo[mk] = sub[~mk].mean(0)
    for _ in range(3000):
        avg = (np.roll(lo, 1, 0) + np.roll(lo, -1, 0) + np.roll(lo, 1, 1) + np.roll(lo, -1, 1)) / 4
        lo[mk] = avg[mk]
    src = a[y0:y1, x0 + 110:x1 + 110]
    blur = np.asarray(Image.fromarray(src.astype(np.uint8)).filter(ImageFilter.GaussianBlur(5))).astype(np.float32)
    res = lo + (src - blur) * 0.9
    soft = np.asarray(Image.fromarray((mk * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3))).astype(np.float32)[..., None] / 255
    a[y0:y1, x0:x1] = sub * (1 - soft) + res * soft
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(OUT / 'u-cot-lam.webp', quality=90, method=6)


def cut_hero():
    im = Image.open(SRC / 'bach-cot-dao-nhan.webp').convert('RGB')
    O = (400, 100)
    poly = [(380, 52), (408, 52), (418, 78), (438, 100), (442, 122), (458, 122), (478, 148), (484, 185), (500, 228), (548, 268),
            (612, 292), (650, 330), (672, 410), (688, 474), (662, 494), (626, 488), (628, 540), (600, 548), (560, 560), (518, 578),
            (470, 582), (470, 612), (458, 628), (436, 628), (432, 586), (380, 582), (330, 584), (296, 580), (286, 566), (244, 560),
            (222, 548), (214, 500), (236, 440), (258, 396), (262, 372), (282, 330), (290, 290), (252, 276), (208, 272), (204, 262),
            (240, 252), (290, 236), (300, 210), (318, 170), (330, 140), (344, 92), (366, 62)]
    poly = [(x + O[0], y + O[1]) for x, y in poly]
    W, H = im.size
    m = Image.new('L', (W, H), 0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    F = np.asarray(m.filter(ImageFilter.MinFilter(41))) > 128
    B = np.asarray(m.filter(ImageFilter.MaxFilter(9))) < 128
    a = np.asarray(im).astype(np.float32)
    ys, xs = np.nonzero(~F & ~B)
    rng = np.random.default_rng(1)

    def nearest(mask):
        best = np.full(len(ys), 1e9)
        for _ in range(90):
            yy = np.clip(ys + rng.integers(-34, 35, len(ys)), 0, H - 1)
            xx = np.clip(xs + rng.integers(-34, 35, len(ys)), 0, W - 1)
            dist = ((a[yy, xx] - a[ys, xs]) ** 2).sum(1)
            dist[~mask[yy, xx]] = 1e9
            best = np.minimum(best, dist)
        return np.sqrt(best)

    db, df = nearest(B), nearest(F)
    al = np.zeros((H, W), np.float32)
    al[F] = 1
    al[ys, xs] = np.clip((db / (db + df + 1e-3) - 0.3) / 0.4, 0, 1)
    hsv = np.asarray(im.convert('HSV')).astype(np.float32) / 255
    brown = (hsv[..., 0] > 0.05) & (hsv[..., 0] < 0.19)
    dirt = np.clip((hsv[..., 1] - 0.20) / 0.14, 0, 1) * brown
    prot = Image.new('L', (W, H), 0)
    pd = ImageDraw.Draw(prot)
    for cx, cy, rx, ry in [(818, 215, 22, 30), (668, 420, 22, 22), (918, 425, 20, 24)]:
        pd.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], fill=255)
    P = np.asarray(prot.filter(ImageFilter.GaussianBlur(4))).astype(np.float32) / 255
    al = al * (1 - dirt * (1 - P))
    # bỏ hạt lẻ: chỉ giữ alpha nơi vùng lân cận đủ đặc
    A = Image.fromarray((al * 255).astype(np.uint8))
    dense = np.asarray(A.filter(ImageFilter.GaussianBlur(4))).astype(np.float32) / 255
    al = al * np.clip((dense - 0.18) / 0.2, 0, 1)
    A = Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))
    rgba = im.convert('RGBA')
    rgba.putalpha(A)
    box = (600, 140, 1100, 740)  # cố định để neo chân ổn định
    hero = rgba.crop(box)
    hero = hero.resize((hero.width // 2 * 2 * 3 // 4, hero.height * 3 // 4), Image.LANCZOS)
    hero.save(OUT / 'bach-cot-dao-nhan.webp', quality=92, method=6)
    print('hero', hero.size, 'neo chân', ((783 - box[0]) * 3 / 4, (700 - box[1]) * 3 / 4))


P1_SCALE = 0.56  # 1254 px -> 702 px; đủ nét ở thu phóng 1,9 với DPR 2


def p1_hero():
    """MD1a · P1 của ChatGPT. Giữ nguyên nét vẽ; chỉ gỡ lửa hồn vẽ sẵn (tĩnh, trùng
    với lửa động của game), dọn alpha mờ dưới 10 và thu nhỏ. Xuất thêm bản giữ lửa
    gốc để nghiệm thu đối chiếu."""
    src = Image.open(SRC / 'chatgpt/2026-12-01/P1.png').convert('RGBA')
    im = np.asarray(src).astype(np.float32)
    r, g, b, a = [im[..., i] for i in range(4)]
    hsv = np.asarray(src.convert('RGB').convert('HSV')).astype(np.float32) / 255
    teal = np.clip(1 - np.abs(hsv[..., 0] - 0.45) / 0.1, 0, 1)
    k = np.clip((hsv[..., 1] - 0.1) / 0.15, 0, 1) * np.clip(teal * 2, 0, 1)
    H, W = a.shape
    yy, xx = np.mgrid[0:H, 0:W]
    k[((xx - 675) ** 2 / 45 ** 2 + (yy - 760) ** 2 / 70 ** 2) < 1] = 0  # tua ngọc ở thắt lưng là đồ thật
    semi = np.clip((230 - a) / 120, 0, 1)
    a_clean = a * (1 - k * (0.35 + 0.65 * semi))
    lum = 0.3 * r + 0.55 * g + 0.15 * b
    m = k[..., None]
    rgb = np.stack([r, g, b], -1) * (1 - m) + np.stack([lum * 1.02, lum * 0.99, lum * 0.95], -1) * m
    size = (round(W * P1_SCALE), round(H * P1_SCALE))
    out = OUT / 'dao-nhan'
    out.mkdir(parents=True, exist_ok=True)
    for name, colour, alpha in [('P1.webp', rgb, a_clean), ('P1-lua-goc.webp', np.stack([r, g, b], -1), a)]:
        alpha = np.where(alpha < 10, 0, alpha)
        img = Image.fromarray(np.dstack([np.clip(colour, 0, 255), alpha]).astype(np.uint8))
        img.resize(size, Image.LANCZOS).save(out / name, quality=92, method=6)
    print('P1', size)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    clean_arena()
    cut_hero()
    p1_hero()
