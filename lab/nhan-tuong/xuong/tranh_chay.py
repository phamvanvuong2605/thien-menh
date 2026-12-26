"""Dáng chạy ghép từ các mảnh của tranh chạy gốc: thân trên lao tới, hai chân và hai tay là mảnh riêng có khớp.
python tranh_chay.py <tên> [bộ tranh]   xuất ../tranh/<tên>.webp + .json. Khớp của mỗi mảnh ghi theo toạ độ ô tranh 280x364."""
import sys, json, numpy as np, cv2
from PIL import Image
from tranh import ss, luoi, K, PAD
OW, OH = 280, 364
# Mỗi mảnh: ô nguồn (cột, hàng), đa giác giữ, khớp a (gốc) b (giữa) c (ngọn), vùng đắp thêm bằng vải cùng loại.
CHAN_TRUOC = dict(
    dui=dict(o=(2, 0), giu=[(152, 196), (160, 182), (166, 174), (178, 172), (190, 196), (203, 226), (211, 250), (206, 262), (196, 268), (190, 284), (182, 299), (168, 300), (150, 293), (138, 287), (128, 277), (122, 258), (122, 240), (118, 232), (126, 224), (134, 222), (139, 222), (138, 208)], a=(170, 188), b=(160, 270)),
    cang=dict(o=(2, 0), giu=[(135, 286), (141, 288), (152, 293), (166, 298), (158, 312), (144, 330), (150, 344), (168, 352), (168, 362), (108, 362), (110, 350), (118, 332), (128, 310)], a=(160, 270), b=(130, 338), c=(158, 354), keo=(134, 168, 291, 252)))
CHAN_SAU = dict(
    cang=dict(o=(2, 1), giu=[(135, 290), (146, 288), (152, 293), (160, 301), (156, 312), (142, 330), (146, 342), (158, 352), (158, 362), (110, 362), (110, 350), (116, 334), (128, 310)], a=(156, 270), b=(130, 338), c=(150, 354), keo=(133, 163, 294, 252)))
CHAY = [
    dict(yaw=50, than=dict(o=(4, 0), hong=(172, 190), lung=(188, 165), co=(200, 104), dau=(208, 96),
        bo=[[(190, 176), (197, 173), (210, 174), (240, 177), (266, 190), (262, 236), (245, 250), (232, 262), (236, 292), (172, 292), (160, 268), (153, 262), (152, 246), (158, 236), (168, 224), (177, 210), (184, 195)],
            [(38, 278), (50, 274), (58, 278), (72, 286), (62, 302), (46, 320), (40, 345), (32, 364), (2, 364), (2, 310)]],
        va=[(128, 121), (140, 117), (152, 119), (161, 130), (162, 142), (168, 155), (176, 158), (185, 167), (181, 178), (168, 184), (154, 176), (146, 162), (138, 150), (128, 144)],
        nguon=[[(162, 141), (178, 118), (187, 128), (198, 118), (188, 146), (168, 153)], [(100, 195), (118, 186), (150, 172), (158, 184), (150, 200), (112, 212)]], mem=[('toc', (195, 60), (90, 62)), ('toc', (185, 92), (100, 95)), ('dai', (150, 178), (10, 200)), ('ta', (150, 195), (30, 262)), ('ta', (150, 205), (140, 275)), ('dai', (100, 130), (40, 150))]),
        tay_p=dict(o=(4, 0), giu=[(77, 150), (90, 143), (102, 137), (112, 128), (122, 119), (132, 115), (144, 116), (153, 120), (159, 130), (159, 139), (163, 148), (167, 156), (173, 158), (181, 167), (176, 175), (169, 181), (160, 177), (154, 169), (148, 161), (142, 152), (138, 147), (128, 151), (112, 161), (98, 166), (86, 160)], a=(170, 108), b=(143, 128), c=(168, 170), mem=('tay', (128, 130), (82, 155))),
        tay_t=dict(o=(4, 0), giu=[(219, 102), (227, 112), (229, 127), (236, 135), (241, 138), (246, 134), (245, 120), (256, 115), (268, 124), (268, 135), (261, 143), (252, 153), (246, 163), (238, 169), (228, 173), (215, 173), (204, 162), (209, 147), (216, 126)], a=(216, 112), b=(226, 160), c=(256, 128), mem=None), chan=CHAN_TRUOC),
    dict(yaw=130, than=dict(o=(4, 1), hong=(178, 186), lung=(182, 150), co=(212, 98), dau=(214, 88), vai=(152, 112),
        bo=[[(201, 164), (212, 165), (237, 174), (246, 195), (240, 222), (228, 231), (222, 246), (214, 256), (216, 284), (166, 280), (166, 262), (184, 246), (188, 230), (192, 219), (186, 214), (194, 196), (200, 180)],
            [(42, 274), (52, 270), (60, 276), (72, 282), (78, 290), (60, 302), (45, 320), (36, 342), (32, 364), (2, 364), (2, 308), (28, 290)]],
        va=[(212, 126), (221, 118), (231, 108), (241, 102), (241, 116), (230, 134), (221, 142), (214, 138)],
        nguon=[[(200, 136), (212, 127), (222, 119), (220, 134), (212, 146), (202, 148)], [(196, 105), (222, 96), (226, 108), (212, 122), (196, 128)]], mem=[('toc', (196, 58), (92, 58)), ('toc', (185, 90), (88, 92)), ('dai', (150, 178), (8, 200)), ('ta', (155, 180), (30, 235)), ('ta', (165, 200), (150, 278)), ('dai', (150, 142), (30, 165))]),
        tay_p=dict(o=(4, 1), giu=[(239, 103), (246, 111), (253, 121), (256, 125), (252, 114), (254, 107), (262, 104), (273, 112), (273, 124), (268, 138), (262, 150), (256, 161), (245, 168), (232, 172), (224, 163), (221, 150), (217, 138), (215, 129), (221, 119), (231, 109)], a=(228, 114), b=(240, 156), c=(262, 118), mem=None), tay_t=None, chan=dict(dui=CHAN_TRUOC['dui'], cang=CHAN_SAU['cang']))]


def doc(anh, o):
    im = np.array(Image.open('../../../' + anh).convert('RGBA').crop((o[0] * OW, o[1] * OH, o[0] * OW + OW, o[1] * OH + OH))); im[..., :3] = cv2.inpaint(im[..., :3], (im[..., 3] < 60).astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA)
    a = np.zeros(((OH + 2 * PAD) * K, (OW + 2 * PAD) * K, 4), np.uint8); a[PAD * K:-PAD * K, PAD * K:-PAD * K] = np.array(Image.fromarray(im).resize((OW * K, OH * K), Image.LANCZOS)); r = a[..., :3].astype(float); a[..., :3] = np.clip(r + .5 * (r - cv2.GaussianBlur(r, (0, 0), 1.6)), 0, 255); return a


def mat_na(dg, sh, mo=1.1):
    m = np.zeros(sh, np.uint8); cv2.fillPoly(m, [np.round((np.array(dg, float) + PAD) * K).astype(np.int32)], 255); return cv2.GaussianBlur(m, (0, 0), mo) / 255., m


def dap(im, vung, nguon, toi=.78, tu=None):
    """Đắp vải vào vùng trống: ghép ô từ chính mảng vải nguồn, chọn ô khớp mép (so khớp có mặt nạ, đủ nhanh cho cả bộ thế)."""
    H, W = vung.shape; can_ = vung > 0; co = (nguon > 0) & ~can_; ra = im[..., :3].astype(np.float32).copy(); P, B = 22, 8; tu = (im if tu is None else tu)[..., :3].astype(np.float32); ngu = cv2.erode((nguon > 0).astype(np.uint8), np.ones((3, 3), np.uint8)).astype(np.float32)
    if not can_.any(): return im
    ok = cv2.boxFilter(ngu, -1, (P, P), anchor=(0, 0), borderType=cv2.BORDER_CONSTANT)[:H - P + 1, :W - P + 1] > .93
    if not ok.any(): return im
    yy, xx = np.mgrid[:H - P + 1, :W - P + 1]; ys, xs = np.where(can_)
    for j in range(ys.min() - B, ys.max() + 1, P - B):
        for i in range(xs.min() - B, xs.max() + 1, P - B):
            j_, i_ = min(max(j, 0), H - P), min(max(i, 0), W - P)
            if not can_[j_:j_ + P, i_:i_ + P].any(): continue
            c = co[j_:j_ + P, i_:i_ + P]; t = ra[j_:j_ + P, i_:i_ + P]; y0, y1, x0, x1 = max(0, j_ - 150), min(H, j_ + P + 150), max(0, i_ - 150), min(W, i_ + P + 150)
            if not ok[y0:y1 - P + 1, x0:x1 - P + 1].any(): y0, y1, x0, x1 = 0, H, 0, W
            m = np.repeat(c[..., None].astype(np.float32), 3, 2); d = cv2.matchTemplate(tu[y0:y1, x0:x1], t.copy(), cv2.TM_SQDIFF, mask=m) / c.sum() if c.sum() > 4 else np.zeros((y1 - y0 - P + 1, x1 - x0 - P + 1), np.float32)
            d = d + .5 * (np.abs(xx[y0:y1 - P + 1, x0:x1 - P + 1] - i_) + np.abs(yy[y0:y1 - P + 1, x0:x1 - P + 1] - j_)); d[~ok[y0:y1 - P + 1, x0:x1 - P + 1]] = 1e9; a, b = np.unravel_index(int(np.argmin(d)), d.shape); a += y0; b += x0; q = tu[a:a + P, b:b + P]
            g = np.minimum(np.minimum(np.arange(P) + 1, B), B) / B; al = np.where(c, np.where(can_[j_:j_ + P, i_:i_ + P], np.minimum(g[:, None], g[None]), 0), 1)[..., None]; ra[j_:j_ + P, i_:i_ + P] = t * (1 - al) + q * al; co[j_:j_ + P, i_:i_ + P] = True
    o = im.copy(); a = cv2.GaussianBlur(vung.astype(np.float32) / 255, (0, 0), 1.2)[..., None]; o[..., :3] = (o[..., :3] * (1 - a) + (ra * toi).clip(0, 255) * a); o[..., 3] = np.maximum(o[..., 3], cv2.GaussianBlur(vung, (0, 0), 1.0)); return o


def dgtron(p, a, b):
    d = np.array(b, float) - a; L = np.hypot(*d); t = ((p - a) @ d) / L ** 2; tc = np.clip(t, 0, 1); return np.hypot(*(p - a - tc[:, None] * d).T), t, L


def mem_theo(V, ds):
    """Độ mềm tăng dần từ gốc a tới ngọn b của từng dải tóc, đai, tà."""
    m = np.zeros(len(V)); MUC = dict(toc=(.95, 26), dai=(1.0, 20), ta=(.95, 60), tay=(.8, 26))
    for k, a, b in ds or []:
        d, t, L = dgtron(V, np.array(a, float), b); mu, r = MUC[k]; m = np.maximum(m, mu * np.clip(t, 0, 1) ** 1.2 * np.exp(-(np.maximum(0, d - r * .7) / (r * .6)) ** 2))
    return m


def lam(ten, bo='motion'):
    anh = f'assets/{bo}/teal-run.webp'; J = dict(ten=ten, kieu='chay', canh=[]); O = []
    def them(L, t, r, W, m, kh, **k):
        V, F = luoi(r[..., 3], 6); w = W(V); L.append(dict(ten=t, V=np.round(V, 1).ravel().tolist(), F=F.ravel().tolist(), W=np.round(w, 3).ravel().tolist(), nb=w.shape[1], mem=np.round(m(V), 3).tolist(), khop=kh, o=len(O), **k)); O.append(r)
    for c in CHAY:
        L = []; ch = c['chan']; sh = ((OH + 2 * PAD) * K, (OW + 2 * PAD) * K); khong = lambda V: np.zeros(len(V))
        def tay(t):
            q = c[t]; im = doc(anh, q['o']); im[..., 3] = (im[..., 3] * mat_na(q['giu'], sh)[0]).astype(np.uint8); a, b, e = q['a'], q['b'], q['c']
            def W(V): d1, d2 = dgtron(V, np.array(a, float), b)[0], dgtron(V, np.array(b, float), e)[0]; w = ss(-7, 7, d1 - d2); return np.stack([1 - w, w], 1)
            them(L, t, im, W, lambda V: mem_theo(V, [q['mem']] if q['mem'] else None), dict(a=a, b=b, c=e))
        def chan(s):
            q = ch['cang']; im = doc(anh, q['o']); im[..., 3] = (im[..., 3] * mat_na(q['giu'], sh)[0]).astype(np.uint8); x0, x1, y0, y1 = [int((v + PAD) * K) for v in q['keo']]; dai = im[y0 + 14:y0 + 14 + 24, x0:x1]; ok = (dai[..., 3] > 200).all(0); X = np.where(ok)[0]; a0, a1 = x0 + X.min(), x0 + X.max()
            g = [int((v + PAD) * K) for v in q['a']]; rg = np.random.default_rng(5); ve = cv2.GaussianBlur(rg.normal(size=(sh[0], 64)), (0, 0), sigmaX=4, sigmaY=5); ve *= 8 / ve.std(); mau = cv2.GaussianBlur(dai[:, X.min():X.max(), :3].astype(np.float32).mean(0)[None], (0, 0), 2)[0]
            for y in range(y1, y0 + 14):   # ống ủng kéo lên khuất trong quần
                u = (y - y1) / (y0 + 14 - y1); tm = g[0] * (1 - u) + (a0 + a1) / 2 * u; w = (a1 - a0) / 2; xs = np.arange(int(tm - w), int(tm + w)); xs = xs[im[y, xs, 3] < 210]; p = ((xs - tm + w) / (2 * w)).clip(0, .999); im[y, xs, :3] = np.clip(mau[(p * (len(mau) - 1)).astype(int)] * .85 + ve[y, (p * 63).astype(int), None], 0, 255); im[y, xs, 3] = 255
            kb = q['b']; them(L, 'cang_' + s, im, lambda V: (lambda b: np.stack([1 - b, b], 1))(ss(kb[1] - 7, kb[1] + 7, V[:, 1])), khong, dict(a=q['a'], b=q['b'], c=q['c']), toi=.70 if s == 't' else 1)
            q = ch['dui']; im = doc(anh, q['o']); g, m = mat_na(q['giu'], sh); lanh = ((m > 0) & (im[..., 3] > 230)).astype(np.uint8) * 255; im[..., 3] = (im[..., 3] * g).astype(np.uint8)
            if q.get('dap'): d = mat_na(q['dap'], sh)[1]; im = dap(im, np.where(im[..., 3] < 200, d, 0).astype(np.uint8), lanh, .9)
            goi = np.array(q['b'], float); them(L, 'dui_' + s, im, lambda V: (lambda b: np.stack([1 - b, b], 1))(.55 * ss(goi[1] - 26, goi[1] + 26, V[:, 1])), lambda V: .18 * ss(goi[1] - 40, goi[1] + 25, V[:, 1]), dict(a=q['a'], b=q['b'], c=ch['cang']['b']), toi=.72 if s == 't' else 1)
        if c['tay_t']: tay('tay_t')
        chan('t'); chan('p')
        q = c['than']; im = doc(anh, q['o']); goc = im.copy(); va = mat_na(q['va'], sh)[1]; bo_ = np.zeros(sh)
        for k in ('tay_p', 'tay_t'):
            if c[k]: bo_ = np.maximum(bo_, cv2.GaussianBlur(cv2.dilate(mat_na(c[k]['giu'], sh)[1], np.ones((5, 5), np.uint8)), (0, 0), .8) / 255.)
        for d in q['bo']: bo_ = np.maximum(bo_, mat_na(d, sh)[0])
        im[..., 3] = (im[..., 3] * (1 - bo_)).astype(np.uint8); g = np.max([mat_na(d, sh)[1] for d in q['nguon']], 0); g[goc[..., 3] < 240] = 0
        im = dap(im, np.where(im[..., 3] < 200, va, 0).astype(np.uint8), g, .66, goc)
        n_, nh, tk, _ = cv2.connectedComponentsWithStats((im[..., 3] > 24).astype(np.uint8))   # bỏ vụn cắt
        for i in range(1, n_):
            if tk[i, 4] < 900: im[..., 3][nh == i] = 0
        def W(V):
            k = q; h = ss(0, 1, np.clip(((V[:, 0] - k['co'][0]) * 0 + (k['co'][1] - V[:, 1]) + 4) / 14, 0, 1)) * ss(-30, -8, V[:, 0] - k['co'][0]); g = ss(-14, 26, k['hong'][1] - V[:, 1]); w = np.stack([(1 - g) * (1 - h), g * (1 - h), h], 1)
            if 'vai' not in k: return w
            m = ss(16, -2, V[:, 0] - (k['vai'][0] - 6)) * ss(172, 162, V[:, 1]) * ss(88, 98, V[:, 1]) * (dgtron(V, np.array(k['vai'], float), (108, 156))[0] < 34); return np.concatenate([w * (1 - m[:, None]), m[:, None]], 1)
        them(L, 'than', im, W, lambda V: mem_theo(V, q['mem']), dict(a=q['hong'], b=q['lung'], c=q['co'], d=q['dau'], **(dict(e=q['vai']) if 'vai' in q else {})))
        tay('tay_p'); J['canh'].append(dict(yaw=c['yaw'], goc=(q['hong'][0], 360), w=OW, h=OH, lop=L))
    cw, chh, cot = O[0].shape[1], O[0].shape[0], 4; hang = -(-len(O) // cot); A = np.zeros((chh * hang, cw * cot, 4), np.uint8)
    for i, o in enumerate(O): A[i // cot * chh:i // cot * chh + chh, i % cot * cw:i % cot * cw + cw] = o
    J.update(o=[cw, chh], cot=cot, anh=[A.shape[1], A.shape[0]], pad=PAD, k=K); Image.fromarray(A).save(f'../tranh/{ten}.webp', quality=90, method=5, exact=True); json.dump(J, open(f'../tranh/{ten}.json', 'w'), separators=(',', ':')); print(ten, A.shape, [(l['ten'], len(l['mem'])) for c in J['canh'] for l in c['lop']]); return A


if __name__ == '__main__':
    lam(*(sys.argv[1:] or ['thanh-chay']))
