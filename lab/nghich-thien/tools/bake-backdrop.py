"""Ghép tranh nền đêm cho Kính Đầm từ hai tranh sẵn có của dự án: tay-linh.webp và vista.webp."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
root = Path(__file__).resolve().parents[3]
out = Path(__file__).resolve().parents[1] / 'art'
W, H = 2048, 700
rng = np.random.default_rng(3)
load = lambda p: Image.open(root / p).convert('RGB')
def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)
def night(a, deep, light, gamma=1.25):
    """Đưa tranh ngày về dải lam đêm, giữ tương phản nét vẽ."""
    l = (a @ np.array([.30, .59, .11])) / 255
    l = l ** gamma
    lo, hi = np.array(deep, float), np.array(light, float)
    graded = lo + (hi - lo) * l[..., None]
    return graded * .82 + a * np.array([.42, .60, .70]) * .18
yy, xx = np.mgrid[0:H, 0:W].astype(float)
u, v = xx / W, yy / H
# Trời: lam sẫm ở đỉnh, sáng dần về chân núi
sky = np.array([13, 25, 38]) * (1 - v[..., None]) + np.array([92, 124, 136]) * v[..., None]
# Mây và trăng của Tây Lĩnh, phóng đều hai chiều. Nửa trái dùng bản lật đã bỏ trăng.
def clouds(box, size, at, flip=False, fade=(260, 260, 200), power=1.):
    im = load('assets/art/tay-linh.webp').crop(box).resize(size, Image.LANCZOS)
    if flip: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    w, h = size
    X, Y = np.meshgrid(np.arange(w), np.arange(h))
    m = smooth(0, fade[0], X) * smooth(w, w - fade[1], X) * smooth(h, h - fade[2], Y) * power
    part = night(np.asarray(im, float), (11, 24, 36), (214, 228, 220), 1.12)
    x, y = at
    xs, xe = max(0, x), min(W, x + w)
    sub = slice(xs - x, xe - x)
    sky[y:y + h, xs:xe] = sky[y:y + h, xs:xe] * (1 - m[:, sub, None]) + part[:, sub] * m[:, sub, None]
clouds((820, 0, 1160, 190), (884, 494), (-120, 0), True, (1, 260, 240))
clouds((1040, 0, 1200, 190), (416, 494), (1700, 0), True, (200, 1, 240))
clouds((1040, 0, 1490, 190), (1170, 494), (760, 0), False, (260, 260, 240))
img = sky
def lay(src, box, size, at, deep, light, top_soft, side, alpha=1., gamma=1.25, keysky=None):
    a = np.asarray(load(src).crop(box).resize(size, Image.LANCZOS), float)
    g = night(a, deep, light, gamma)
    w, h = size
    X, Y = np.meshgrid(np.arange(w), np.arange(h))
    m = smooth(0, side, X) * smooth(w, w - side, X) * smooth(0, top_soft, Y) * alpha
    if keysky is not None:  # vùng sáng phía trên là trời của tranh gốc
        lum = Image.fromarray(np.uint8(a @ np.array([.3, .59, .11]))).filter(ImageFilter.GaussianBlur(3))
        lum = np.asarray(lum, float)
        edge = keysky[0] + (Y / h) * keysky[1]
        m = m * smooth(edge + 26, edge - 26, lum)
    x, y = at
    xs, ys = max(0, x), max(0, y)
    xe, ye = min(W, x + w), min(H, y + h)
    sub = (slice(ys - y, ye - y), slice(xs - x, xe - x))
    mm = m[sub][..., None]
    img[ys:ye, xs:xe] = img[ys:ye, xs:xe] * (1 - mm) + g[sub] * mm
# Dãy núi xa của vista, hai bên
lay('assets/cinematic/vista.webp', (560, 8, 1560, 215), (1500, 330), (-120, 372), (18, 38, 50), (150, 178, 182), 60, 220, 1, 1.3, (120, 150))
lay('assets/cinematic/vista.webp', (690, 8, 1330, 215), (1150, 372), (1010, 332), (15, 33, 45), (138, 168, 174), 60, 260, 1, 1.35, (118, 150))
# Ngọn chính và thác của Tây Lĩnh
lay('assets/art/tay-linh.webp', (780, 0, 1250, 430), (760, 695), (250, 0), (9, 22, 31), (196, 218, 214), 1, 150, 1, 1.0, None)
# Sương nằm ở chân núi: nhiều dải nhiễu mềm
noise = np.zeros((H, W))
for s, a in ((9, .5), (18, .3), (40, .2)):
    n = Image.fromarray(np.uint8(rng.random((max(2, H * s // W * 2), s)) * 255)).resize((W, H), Image.BICUBIC)
    noise += np.asarray(n, float) / 255 * a
fog = smooth(.50, 1.0, v + (noise - .5) * .30)
img = img * (1 - (fog * .93)[..., None]) + np.array([86, 114, 124]) * (fog * .93)[..., None]
img += rng.normal(0, 1.4, (H, W, 1))
Image.fromarray(np.uint8(np.clip(img, 0, 255))).save(out / 'nen-dem.webp', quality=90, method=6)
if (out / 'atlas.png').exists():
    Image.open(out / 'atlas.png').save(out / 'atlas.webp', quality=92, method=6, exact=True)
    (out / 'atlas.png').unlink()
# Thông, đá, bia: đưa về sắc đêm cùng tông với nền
for name, src, deep, light in (('pine', 'assets/world/pine.webp', (6, 16, 20), (150, 186, 186)), ('rock', 'assets/world/rock.webp', (8, 17, 22), (158, 186, 192)), ('stele', 'assets/cinematic/stele.webp', (10, 18, 23), (178, 200, 204))):
    im = Image.open(root / src).convert('RGBA')
    a = np.asarray(im, float)
    g = night(a[..., :3], deep, light, 1.05)
    Image.fromarray(np.uint8(np.clip(np.dstack([g, a[..., 3]]), 0, 255))).save(out / f'{name}-dem.webp', quality=88, method=6)
