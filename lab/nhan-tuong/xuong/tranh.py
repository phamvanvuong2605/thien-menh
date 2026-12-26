"""Biến một bức tranh nhân vật thành tranh biết cử động.
python tranh.py <tên>   đọc cấu hình CH[tên], xuất ../tranh/<tên>.webp (các lớp đã cắt, đã vẽ bù) và ../tranh/<tên>.json (lưới, khớp, độ mềm).
Không vẽ lại nhân vật: ở tư thế gốc, các lớp chồng lên nhau cho đúng bức tranh ban đầu."""
import sys, json, numpy as np, cv2
from PIL import Image
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
PAD, K = 12, 2          # lề quanh tranh, độ phóng ảnh
# Khớp theo pixel tranh gốc. p = bên phải nhân vật (tay cầm kiếm), t = bên trái.
CH = {'thanh': [
    dict(anh='assets/cultivator/teal-idle.webp', yaw=50, goc=(98, 446),
         khop=dict(hong=(108, 196), lung=(112, 165), co=(112, 78), dau=(110, 66), vai_p=(62, 102), khuyu_p=(60, 180), cotay_p=(64, 229), tay_p=(75, 258), vai_t=(140, 100), khuyu_t=(155, 190), cotay_t=(157, 216), tay_t=(158, 250),
                   dui_p=(92, 205), goi_p=(76, 312), cochan_p=(66, 425), mui_p=(75, 452), dui_t=(122, 200), goi_t=(124, 306), cochan_t=(120, 415), mui_t=(152, 438)), cat=dict(t=413, p=414),
         lop=[('tay_t', [(144, 197), (150, 190), (159, 184), (168, 180), (170, 262), (158, 260), (151, 249), (150, 218)]),
              ('chan_t', [(101, 413), (108, 406), (118, 400), (127, 402), (134, 407), (140, 411), (165, 425), (165, 450), (92, 450), (96, 430)]),
              ('chan_p', [(51, 412), (61, 407), (64, 369), (76, 367), (76, 412), (80, 425), (90, 440), (92, 462), (40, 462), (44, 440), (52, 425)]),
              ('than', None),
              ('tay_p', [(43, 101), (48, 95), (56, 94), (65, 98), (72, 107), (78, 121), (81, 135), (81, 160), (79, 185), (75, 200), (74, 228), (80, 236), (84, 255), (78, 264), (64, 261), (56, 248), (54, 239), (45, 253), (30, 263), (11, 281), (4, 262), (7, 243), (16, 230), (22, 214), (19, 190), (19, 170), (28, 150), (36, 122)])],
         # độ mềm: (tâm x, y bắt đầu, y đạt cực đại, độ rộng x, mức)
         mem=[(75, 200, 400, 200, 1.0), (30, 60, 140, 26, .55), (62, 18, 62, 22, .9), (104, 196, 282, 9, .7)], ru=(8, 60, 182, 282)),
    dict(anh='assets/cultivator/teal-back.webp', yaw=130, goc=(97, 446),
         khop=dict(hong=(100, 196), lung=(95, 165), co=(100, 82), dau=(102, 70), vai_p=(138, 104), khuyu_p=(155, 185), cotay_p=(160, 227), tay_p=(165, 250), vai_t=(48, 102), khuyu_t=(35, 185), cotay_t=(38, 225), tay_t=(40, 250),
                   dui_p=(115, 204), goi_p=(122, 310), cochan_p=(126, 425), mui_p=(160, 447), dui_t=(85, 202), goi_t=(68, 306), cochan_t=(58, 415), mui_t=(78, 433)), cat=dict(t=413, p=415),
         lop=[('chan_t', [(41, 409), (55, 410), (68, 412), (70, 417), (84, 428), (90, 440), (90, 456), (34, 456), (38, 430)]),
              ('chan_p', [(105, 414), (120, 414), (134, 413), (136, 420), (170, 435), (174, 462), (98, 462), (102, 440), (105, 425)]),
              ('than', None),
              ('vo', [(102, 172), (108, 186), (100, 197), (62, 222), (46, 232), (12, 332), (-3, 332), (-3, 318), (28, 246), (36, 232), (64, 216), (90, 198), (96, 184)]),
              ('tay_p', [(133, 92), (141, 89), (147, 98), (153, 114), (156, 128), (160, 142), (167, 160), (173, 172), (170, 186), (170, 200), (176, 222), (178, 252), (166, 262), (154, 255), (150, 247), (151, 285), (121, 325), (116, 300), (114, 262), (112, 250), (113, 150), (118, 122), (124, 106)])],
         mem=[(90, 205, 400, 200, 1.0), (78, 70, 165, 34, .5), (60, 20, 66, 18, .9), (95, 196, 248, 8, .7), (34, 120, 240, 20, .4)], ru=(114, 152, 200, 322))]}

# Cùng dáng vẽ thì dùng chung khớp và lớp: thay trang phục chỉ là thay tranh.
CH['thanh-tu'] = CH['thanh']; CH['thanh'] = [dict(c, anh=c['anh'].replace('cultivator', 'cinematic')) for c in CH['thanh-tu']]


def va(im, lo, dac):
    """Vẽ bù bằng cách ghép mảng từ chính tranh (shift-map), chỉ lấy nguồn ở phần áo lành."""
    nho = cv2.resize(im[..., :3], None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); m = cv2.resize(lo, (nho.shape[1], nho.shape[0]), interpolation=cv2.INTER_NEAREST); d = cv2.resize(dac.astype(np.uint8), (nho.shape[1], nho.shape[0]), interpolation=cv2.INTER_NEAREST)
    H, W = m.shape; can_ = m & cv2.dilate(d, np.ones((3, 3), np.uint8)); lab = cv2.cvtColor(nho, cv2.COLOR_RGB2LAB).astype(np.float32); ys, xs = np.where(can_ > 0); y0, y1 = ys.min(), ys.max() + 1; x0, x1 = xs.min(), xs.max() + 1
    # nguồn: vải tối của tà áo, bỏ da, tóc, vàng thêu. Ghép từng ô chồng mép, chọn ô khớp viền nhất
    ok = (d > 0) & (m == 0) & (np.arange(H)[:, None] > PAD + 180) & (np.arange(H)[:, None] < PAD + 330) & (cv2.GaussianBlur(lab[..., 0], (0, 0), 3) < 95) & (cv2.GaussianBlur(lab[..., 1], (0, 0), 3) < 125.5); P = 18; B = 6; ra = nho.astype(np.float32).copy(); co = (m == 0) & (d > 0); rg = np.random.default_rng(2)
    I = cv2.erode(ok.astype(np.uint8), np.ones((9, 9), np.uint8)); N = [(j, i) for j in range(0, H - P, 2) for i in range(0, W - P, 2) if ok[j:j + P, i:i + P].mean() > .93]
    for j in range(y0 - B, y1, P - B):
        for i in range(x0 - B, x1, P - B):
            j_, i_ = min(max(j, 0), H - P), min(max(i, 0), W - P)
            if not can_[j_:j_ + P, i_:i_ + P].any(): continue
            c = co[j_:j_ + P, i_:i_ + P]; t = ra[j_:j_ + P, i_:i_ + P]; ds = [(((ra[a:a + P, b:b + P] - t) ** 2).sum(2) * c).sum() / max(1, c.sum()) + .8 * abs(b - i_) + .25 * abs(a - j_) for a, b in N]; a, b = N[int(np.argmin(ds))]; q = nho[a:a + P, b:b + P].astype(np.float32)
            g = np.minimum(np.minimum(np.arange(P) + 1, B), B) / B; al = np.minimum(g[:, None], g[None]); al = np.where(c, np.where(m[j_:j_ + P, i_:i_ + P] > 0, al, 0), 1)[..., None]; ra[j_:j_ + P, i_:i_ + P] = t * (1 - al) + q * al; co[j_:j_ + P, i_:i_ + P] |= True
    return cv2.resize(ra.clip(0, 255).astype(np.uint8), (im.shape[1], im.shape[0]), interpolation=cv2.INTER_CUBIC).astype(float)


def lop(im, c):
    """Cắt lớp có mép mềm; phần thân bị tay che được vẽ bù rồi phủ bóng tiếp xúc."""
    H, W = im.shape[:2]; ra = []; than = im.copy(); che = np.zeros((H, W), np.uint8)
    for ten, dg in c['lop']:
        if dg is None: continue
        m = np.zeros((H, W), np.uint8); cv2.fillPoly(m, [np.round((np.array(dg, float) + PAD) * K).astype(np.int32)], 255); mm = cv2.GaussianBlur(m, (0, 0), 1.1)
        r = im.copy(); r[..., 3] = (r[..., 3].astype(float) * mm / 255).astype(np.uint8); ra.append([ten, r])
        if ten.startswith('chan') or ten == 'tay_t': than[..., 3] = (than[..., 3] * (1 - mm / 255.)).astype(np.uint8)
        else: che = np.maximum(che, m)
    if che.any():
        # chỉ giữ thân ở nơi tà áo thật sự chạy qua: nối mép tà phía trên và phía dưới vùng tay
        dac = im[..., 3] > 128; con = dac & (che == 0); giu = np.zeros((H, W), bool)
        for y in range(H):
            x = np.where(con[y])[0]
            if len(x): giu[y, x.min():x.max() + 1] = True
        tr = [np.where(giu[y])[0] for y in range(H)]; ys = [y for y in range(H) if len(tr[y])]
        trai, phai = np.array([tr[y].min() for y in ys], float), np.array([tr[y].max() for y in ys], float)
        vung = np.where(che.any(1))[0]; y0, y1 = vung.min(), vung.max(); L = lambda a: np.interp(np.arange(H), [y0 - 6, y1 + 6], [a[np.searchsorted(ys, y0 - 6)], a[np.searchsorted(ys, min(y1 + 6, ys[-1]))]])
        tl, tp = L(trai), L(phai); X = np.arange(W)[None]; Y = np.arange(H)[:, None]; bu = (che > 0) & dac & (X >= tl[:, None] - 2) & (X <= tp[:, None] + 2)
        lo = cv2.dilate(((che > 0) | ~dac).astype(np.uint8), np.ones((5, 5), np.uint8)); den = va(im, lo, dac)
        toi = cv2.GaussianBlur((che > 0).astype(np.float32), (0, 0), 5); den = den * (1 - .34 * toi[..., None])
        a = cv2.GaussianBlur((che > 0).astype(np.float32), (0, 0), .8)[..., None]; than[..., :3] = (than[..., :3] * (1 - a) + den * a).astype(np.uint8); than[..., 3] = np.where(che > 0, np.where(bu, than[..., 3], 0), than[..., 3]); ph = cv2.GaussianBlur(than[..., 3], (0, 0), 1.0); than[..., 3] = np.where(cv2.dilate(che, np.ones((5, 5), np.uint8)) > 0, np.minimum(ph, than[..., 3]), than[..., 3])
    # ống chân: kéo dài cổ ủng lên tới gối để khi tà bay vẫn thấy chân
    for l in ra:
        if not l[0].startswith('chan'): continue
        r = l[1]; s = l[0][-1]; g = c['khop']['goi_' + s]; yb = int((c['cat'][s] + PAD) * K); yt = int((g[1] + PAD) * K); rong = 11 * K; dai = r[yb:yb + 6 * K]; x = np.where((dai[..., 3] > 200).all(0))[0]
        x0, x1 = x.min() + 2, x.max() - 2; mau = cv2.GaussianBlur(dai[:, x0:x1, :3].astype(np.float32).mean(0)[None], (0, 0), 2)[0]; rg = np.random.default_rng(7); vet = cv2.GaussianBlur(rg.normal(size=(H, 64)), (0, 0), sigmaX=5, sigmaY=4); vet *= 9 / vet.std()
        for y in range(yt, yb + 3):
            u = min(1, (y - yt) / (yb - yt)); tam = (g[0] + PAD) * K * (1 - u) + (x0 + x1) / 2 * u; w = rong * (1.05 - .2 * u) * (1 - u) + (x1 - x0) / 2 * u; xs = np.arange(int(tam - w), int(tam + w)); q = (xs - tam + w) / (2 * w)
            if y >= yb: xs = xs[r[y, xs, 3] < 200]; q = (xs - tam + w) / (2 * w)
            r[y, xs, :3] = np.clip(mau[(q * (x1 - x0 - 1)).astype(int).clip(0, x1 - x0 - 1)] * .86 + vet[y, (q * 63).astype(int).clip(0, 63), None], 0, 255); r[y, xs, 3] = int(255 * ss(.12, .42, u)) if y < yb else 255
        ra[ra.index(l)][1] = r
    thu_tu = [t for t, _ in c['lop']]; ra.append(['than', than]); ra.sort(key=lambda l: thu_tu.index(l[0])); return ra


def luoi(a, buoc=6):
    """Lưới ô vuông phủ kín phần có màu của một lớp."""
    H, W = a.shape; b = buoc * K; nx, ny = W // b + 1, H // b + 1; dac = cv2.dilate((a > 4).astype(np.uint8), np.ones((3, 3), np.uint8)); chi = -np.ones((ny + 1, nx + 1), int); V, F = [], []
    def v(i, j):
        if chi[j, i] < 0: chi[j, i] = len(V); V.append((min(i * b, W), min(j * b, H)))
        return chi[j, i]
    for j in range(ny):
        for i in range(nx):
            if dac[j * b:(j + 1) * b, i * b:(i + 1) * b].any(): p, q, r, s = v(i, j), v(i + 1, j), v(i + 1, j + 1), v(i, j + 1); F += [(p, q, r), (p, r, s)]
    return np.array(V, float) / K - PAD, np.array(F)


XUONG = ['hong', 'nguc', 'dau', 'tren', 'duoi', 'ban', 'ru', 'cang', 'bchan']
def can(ten, V, c):
    """Trọng số xương 2D và độ mềm của từng đỉnh."""
    k = c['khop']; x, y = V.T; n = len(V); w = np.zeros((n, len(XUONG))); mem = np.zeros(n); chan = np.zeros((n, 4)); I = XUONG.index
    if ten in ('than', 'vo'):
        if ten == 'vo': w[:, 0] = 1; return w, mem, chan
        d = ss(k['co'][1] + 8, k['dau'][1] - 10, y); toc = ss(k['dau'][1] + 5, k['dau'][1] + 60, y); d = np.where(y > k['dau'][1] - 10, d * (1 - toc), d); g = 1 - ss(k['lung'][1] - 45, k['lung'][1] + 12, y)
        w[:, 2] = d; w[:, 1] = (1 - d) * g; w[:, 0] = (1 - d) * (1 - g)
        for cx, y0, y1, rx, m in c['mem']: mem = np.maximum(mem, m * ss(y0, y1, y) ** 1.25 * np.exp(-(np.maximum(0, abs(x - cx) - rx * .6) / (rx * .45)) ** 2) * (1 if y1 < 390 else 1) * ((y < y1 + 12) if m < 1 else 1))
        ta = ss(k['hong'][1] + 4, k['hong'][1] + 90, y)      # phần tà theo chân
        for s, o in (('p', 0), ('t', 2)):
            q = [k['dui_' + s], k['goi_' + s], k['cochan_' + s]]; tau = np.interp(y, [p[1] for p in q], [0, 1, 2]); lx = np.interp(y, [p[1] for p in q], [p[0] for p in q]); chan[:, o] = np.exp(-((x - lx) / 44) ** 2) * ta; chan[:, o + 1] = tau
        t = chan[:, 0] + chan[:, 2]; f = np.where(t > .95, .95 / np.maximum(t, 1e-6), 1); chan[:, 0] *= f; chan[:, 2] *= f
    elif ten.startswith('tay'):
        s = ten[-1]; e, cy = k['khuyu_' + s], k['cotay_' + s]; b = ss(e[1] - 16, e[1] + 14, y); h = ss(cy[1] - 5, cy[1] + 8, y); x0, x1, y0, y1 = c['ru']
        trong = (abs(x - np.interp(y, [e[1], cy[1], k['tay_' + s][1]], [e[0], cy[0], k['tay_' + s][0]])) < 17) & (y > e[1] - 4) if s == 'p' else np.ones(n, bool)
        ru = np.where(trong, 0, ss(y0 - 25, y0 + 25, y)) if s == 'p' else np.zeros(n)
        # giữ mép giữa cẳng tay và vạt rủ mềm, không rách
        w[:, 3] = (1 - b) * (1 - ru); w[:, 4] = b * (1 - h) * (1 - ru); w[:, 5] = b * h * (1 - ru); w[:, 6] = ru; mem = ru * (.15 + .75 * ss(y0, y1, y))
    else:
        s = ten[-1]; a = k['cochan_' + s]; b = ss(a[1] - 6, a[1] + 8, y); w[:, 7] = 1 - b; w[:, 8] = b
    return w, mem, chan


def lam(ten, goc='../../../'):
    J = dict(ten=ten, xuong=XUONG, canh=[]); O = []
    for c in CH[ten]:
        im = Image.open(goc + c['anh']).convert('RGBA'); w, h = im.size; a = np.array(im); a[..., :3] = cv2.inpaint(a[..., :3], (a[..., 3] < 40).astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA)   # màu lan ra ngoài mép, tránh viền tối
        to = Image.fromarray(a).resize((w * K, h * K), Image.LANCZOS); a = np.zeros(((h + 2 * PAD) * K, (w + 2 * PAD) * K, 4), np.uint8); a[..., :3] = 60; a[PAD * K:PAD * K + h * K, PAD * K:PAD * K + w * K] = np.array(to)
        rgb = a[..., :3].astype(float); a[..., :3] = np.clip(rgb + .55 * (rgb - cv2.GaussianBlur(rgb, (0, 0), 1.6)), 0, 255); L = []
        for t, r in lop(a, c):
            V, F = luoi(r[..., 3]); W, m, ch = can(t, V, c); L.append(dict(ten=t, V=np.round(V, 1).ravel().tolist(), F=F.ravel().tolist(), W=np.round(W, 3).ravel().tolist(), mem=np.round(m, 3).tolist(), chan=np.round(ch, 3).ravel().tolist() if t == 'than' else None, o=len(O))); O.append(r)
        J['canh'].append(dict(yaw=c['yaw'], goc=c['goc'], khop=c['khop'], w=w, h=h, lop=L))
    cw = max(o.shape[1] for o in O); chh = max(o.shape[0] for o in O); cot = 5; hang = -(-len(O) // cot); A = np.zeros((chh * hang, cw * cot, 4), np.uint8)
    for i, o in enumerate(O): y, x = (i // cot) * chh, (i % cot) * cw; A[y:y + o.shape[0], x:x + o.shape[1]] = o
    J.update(o=[cw, chh], cot=cot, anh=[A.shape[1], A.shape[0]], pad=PAD, k=K); Image.fromarray(A).save(f'../tranh/{ten}.webp', quality=92, method=5, exact=True); json.dump(J, open(f'../tranh/{ten}.json', 'w'), separators=(',', ':'))
    print(ten, A.shape, [(l['ten'], len(l['mem'])) for c in J['canh'] for l in c['lop']])


if __name__ == '__main__': lam(sys.argv[1] if len(sys.argv) > 1 else 'thanh')
