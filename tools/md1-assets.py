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



CAST_SCALE = 0.98  # tờ M2 cao khoảng 709 px/nhân vật; khớp chiều cao P1 (1241 px x 0,56)


def _key_white(rgb):
    """Tách nền trắng đồng đều của tờ M2: loang từ biên, cộng các vùng nền kín lớn
    (giữa tóc và tay áo), mép mềm theo khoảng cách màu, khử ám trắng ở mép."""
    from collections import deque
    H, W, _ = rgb.shape
    bgval = np.median(rgb[:20].reshape(-1, 3), 0)
    diff = np.abs(rgb - bgval).max(-1)
    near = (diff < 16) & ((rgb.max(-1) - rgb.min(-1)) < 10)
    bg = np.zeros((H, W), bool)
    seen = np.zeros((H, W), bool)

    def flood(seeds):
        comp, q = [], deque(seeds)
        for y, x in seeds:
            seen[y, x] = True
        while q:
            y, x = q.popleft()
            comp.append((y, x))
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                yy, xx = y + dy, x + dx
                if 0 <= yy < H and 0 <= xx < W and not seen[yy, xx] and near[yy, xx]:
                    seen[yy, xx] = True
                    q.append((yy, xx))
        return comp

    border = [(y, x) for x in range(W) for y in (0, H - 1) if near[y, x]] + [(y, x) for y in range(H) for x in (0, W - 1) if near[y, x]]
    for comp in [flood(list(dict.fromkeys(border)))] + [flood([(y, x)]) for y, x in zip(*np.nonzero(near)) if not seen[y, x]]:
        if comp and (len(comp) > 80 or comp[0] in border):
            ys, xs = zip(*comp)
            bg[list(ys), list(xs)] = True
    A = np.where(bg, 0.0, 1.0)
    bgimg = Image.fromarray((bg * 255).astype(np.uint8))
    edge = np.asarray(bgimg.filter(ImageFilter.MaxFilter(5))).astype(bool) & ~bg
    A[edge] = np.clip(diff[edge] / 40, 0, 1)
    A = np.asarray(Image.fromarray((A * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))).astype(np.float32) / 255
    A[np.asarray(bgimg.filter(ImageFilter.MinFilter(5))) > 0] = 0
    a = np.clip(A, 1e-3, 1)[..., None]
    return np.clip((rgb - (1 - a) * bgval) / a, 0, 255), A


def _match_tone(rgb, A, ref_rgb, ref_A, amount=0.55):
    """Kéo trung bình và độ tương phản của tư thế về P1 (chỉ trên điểm ảnh đặc)."""
    m, r = A > 0.9, ref_A > 0.9
    out = rgb.copy()
    for c in range(3):
        mu, sd = rgb[..., c][m].mean(), rgb[..., c][m].std()
        rmu, rsd = ref_rgb[..., c][r].mean(), ref_rgb[..., c][r].std()
        matched = (rgb[..., c] - mu) * (rsd / sd) + rmu
        out[..., c] = rgb[..., c] * (1 - amount) + matched * amount
    return np.clip(out, 0, 255)


def _feet(alpha):
    """Điểm neo: giữa đáy hai cụm giày ở dải thấp nhất của hình."""
    ys, xs = np.nonzero(alpha > 0.5)
    bottom = ys.max()
    band = alpha[bottom - 40:bottom + 1] > 0.5
    cols = np.nonzero(band.any(0))[0]
    groups = np.split(cols, np.nonzero(np.diff(cols) > 6)[0] + 1)
    groups = sorted(groups, key=len)[-2:]
    pts = []
    for g in groups:
        sub = alpha[:, g] > 0.5
        low = max(np.nonzero(sub.any(1))[0])
        pts.append((float(g.mean()), float(low)))
    return pts


def cast_poses():
    """MD1b · P5 Tụ khí, P6 Dẫn Cốt, P7 Phát động từ cùng một tờ để giữ nhất quán."""
    sheet = np.asarray(Image.open(SRC / 'chatgpt/2026-12-01b/P5-P7-to.png').convert('RGB')).astype(np.float32)
    rgb, A = _key_white(sheet)
    ref = np.asarray(Image.open(SRC / 'chatgpt/2026-12-01/P1.png').convert('RGBA')).astype(np.float32)
    rgb = _match_tone(rgb, A, ref[..., :3], ref[..., 3] / 255)
    cells = {'P5': (60, 700), 'P6': (700, 1450), 'P7': (1450, 2172)}
    for name, (x0, x1) in cells.items():
        cell = np.dstack([rgb[:, x0:x1], A[:, x0:x1] * 255]).astype(np.uint8)
        img = Image.fromarray(cell)
        img = img.resize((round(img.width * CAST_SCALE), round(img.height * CAST_SCALE)), Image.LANCZOS)
        img.save(OUT / 'dao-nhan' / f'{name}.webp', quality=92, method=6)
        feet = _feet(np.asarray(img)[..., 3].astype(np.float32) / 255)
        ax = sum(x for x, _ in feet) / 2
        ay = sum(y for _, y in feet) / 2
        print(name, img.size, 'neo', (round(ax), round(ay)), 'chân', [(round(x), round(y)) for x, y in feet])



def f2_general():
    """MD1d · Bạch Cốt Tướng F2 tách từ hình chính của bảng khái niệm (1536 × 1024).
    Đa giác bao rộng + loang nền tối và khói ngọc từ ngoài vào, bỏ chữ và mảnh vụn.
    Đây là tài sản nguyên mẫu: bảng có nền khói, chữ đè và độ phân giải thấp."""
    from collections import deque
    im=Image.open(SRC / 'f2/bach-cot-tuong-f2-concept.webp').convert('RGB').crop((0,0,770,672))
    D=[(805,35),(830,60),(872,80),(890,140),(880,190),(940,150),(965,200),(1012,262),(1040,330),(1035,385),(1055,430),(1075,480),(1100,515),(1118,565),(1108,620),(1050,625),(1025,590),(1010,560),
    (1040,650),(1070,740),(1100,830),(1075,870),(1095,925),(1095,980),(985,990),(895,975),(880,900),(840,860),(800,880),(760,900),(700,900),(660,990),(500,985),(490,925),(545,885),
    (570,840),(585,760),(590,690),(560,640),(500,640),(420,700),(300,820),(170,920),(60,975),(35,965),(130,850),(250,730),(340,650),(380,580),(390,520),(450,500),(520,480),
    (520,460),(480,420),(470,370),(505,320),(515,290),(540,225),(575,160),(600,110),(655,85),(700,120),(760,150),(790,95)]
    poly=[(x/1.5,y/1.5) for x,y in D]
    W,H=im.size
    pm=Image.new('L',(W,H),0);ImageDraw.Draw(pm).polygon(poly,fill=255)
    inside=np.asarray(pm)>0
    core=np.asarray(pm.filter(ImageFilter.MinFilter(31)))>0
    band=inside&~core
    hsv=np.asarray(im.convert('HSV')).astype(np.float32)/255;h,s,v=hsv[...,0],hsv[...,1],hsv[...,2]
    purple=(h>0.62)&(h<0.9)&(s>0.12)&(v>0.16)
    teal=(h>0.36)&(h<0.56)&(s>0.18)
    bgish=((v<0.22)&~purple)|(teal&(v<0.6))
    bg=~inside.copy();q=deque(zip(*np.nonzero(~inside)))
    seen=bg.copy()
    while q:
      y,x=q.popleft()
      for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
        yy,xx=y+dy,x+dx
        if 0<=yy<H and 0<=xx<W and not seen[yy,xx] and band[yy,xx] and bgish[yy,xx]:seen[yy,xx]=True;bg[yy,xx]=True;q.append((yy,xx))
    smoke=teal&(v<0.5)&(s>0.22)|((v<0.2)&~purple&(h>0.3)&(h<0.6))
    q=deque(zip(*np.nonzero(bg)))
    while q:
      y,x=q.popleft()
      for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
        yy,xx=y+dy,x+dx
        if 0<=yy<H and 0<=xx<W and not bg[yy,xx] and smoke[yy,xx]:bg[yy,xx]=True;q.append((yy,xx))
    bg[651:]=True
    fg=~bg;lab=np.zeros((H,W),np.int32);best=(0,0);n=0
    for y0,x0 in zip(*np.nonzero(fg)):
      if lab[y0,x0]:continue
      n+=1;lab[y0,x0]=n;qq=deque([(y0,x0)]);c=0
      while qq:
        y,x=qq.popleft();c+=1
        for dy,dx in ((1,0),(-1,0),(0,1),(0,-1)):
          yy,xx=y+dy,x+dx
          if 0<=yy<H and 0<=xx<W and fg[yy,xx] and not lab[yy,xx]:lab[yy,xx]=n;qq.append((yy,xx))
      if c>best[0]:best=(c,n)
    sizes=np.bincount(lab.ravel())
    keep=np.isin(lab,[i for i in range(1,n+1) if sizes[i]>1500])
    bg=~keep
    A=np.where(bg,0,255).astype(np.uint8)
    A=np.asarray(Image.fromarray(A).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(0.6)))
    o=im.convert('RGBA');o.putalpha(Image.fromarray(A));(OUT / 'f2').mkdir(parents=True, exist_ok=True)
    o.save(OUT / 'f2' / 'bach-cot-tuong.webp', quality=92, method=6)
    print('F2', o.size)


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    clean_arena()
    cut_hero()
    p1_hero()
    cast_poses()
    f2_general()
