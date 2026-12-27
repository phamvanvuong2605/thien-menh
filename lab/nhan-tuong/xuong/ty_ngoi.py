"""Dựng tranh tĩnh tọa của Thanh Y: dáng ngồi từ tranh sẵn có của game (assets/cinematic/teal-meditate.webp), nhuộm lại theo y phục Thanh Y,
đầu và tóc lấy từ tranh đứng của Thanh Y, khép mí mắt. Đây là tranh GHÉP, chờ tranh ngồi vẽ riêng thay thế.
python ty_ngoi.py   xuất ../nguon/thanh-y/sach/ngoi.webp   (2 điểm ảnh một đơn vị)"""
import json
import numpy as np, cv2
from PIL import Image
from tranh import PAD, luoi, ss
from ty_cat import tong
K, W, H, TL, DX, DY = 2, 300, 330, .66, 62, 52      # khung theo đơn vị; tỉ lệ tranh ngồi; vị trí đặt
SX, SY, XOAY = -87.5, 46.5, 7                         # dời đầu từ tranh đứng, cúi 7 độ
D = '../nguon/thanh-y/sach/'
docc = lambda p: np.array(Image.open(p).convert('RGBA'))


def na(dg, he, mo=1.2):
    m = np.zeros((H * K, W * K), np.uint8); cv2.fillPoly(m, [np.round(np.array([he(*p) for p in dg]) * K * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); return cv2.GaussianBlur(m, (0, 0), mo).astype(np.float32) / 255 if mo else m.astype(np.float32) / 255


ng = lambda x, y: (x * TL + DX, y * TL + DY)          # toạ độ tranh ngồi (điểm ảnh gốc) sang khung
c_, s_ = np.cos(np.radians(XOAY)), np.sin(np.radians(XOAY)); CX, CY = 256, 82
dau = lambda x, y: ((x - CX) * c_ - (y - CY) * s_ + CX + SX, (x - CX) * s_ + (y - CY) * c_ + CY + SY)


def lab(a): return cv2.cvtColor(a[..., :3].astype(np.float32) / 255, cv2.COLOR_RGB2LAB)


def rgb(l): return np.clip(cv2.cvtColor(l.astype(np.float32), cv2.COLOR_LAB2RGB) * 255, 0, 255)


def bang(l, m):
    """Sắc a, b trung bình theo độ sáng trong vùng mẫu của tranh Thanh Y."""
    L = l[..., 0][m]; t = np.arange(4, 100, 4.); a = np.array([[np.median(l[..., k][m][abs(L - v) < 5]) if (abs(L - v) < 5).sum() > 30 else np.nan for v in t] for k in (1, 2)])
    for r in a: k = ~np.isnan(r); r[:] = np.interp(t, t[k], r[k])
    return lambda x: np.stack([np.interp(x, t, a[0]), np.interp(x, t, a[1])], -1), np.percentile(L, [5, 25, 50, 75, 95])


def nham_mat(a):
    """Khép mí hai mắt trên tranh đứng (se), làm ở độ phân giải gấp bốn."""
    z = 4; x0, y0, x1, y1 = 246, 36, 282, 58; o = a.copy(); v = cv2.resize(a[y0 * K:y1 * K, x0 * K:x1 * K, :3], None, fx=z, fy=z, interpolation=cv2.INTER_CUBIC).astype(np.float32); g = v.copy(); q = lambda p: ((np.array(p, float) - (x0, y0)) * K * z)
    for tren, duoi, day in (([(255.4, 47.8), (257, 46.1), (259.4, 45.2), (261.6, 45.5), (263.4, 47.6)], [(263.4, 48.6), (261.6, 50.1), (259.2, 50.4), (257, 49.7), (255.2, 48.6)], .95), ([(269.6, 46.2), (270.8, 44.9), (272.4, 44.4), (273.9, 44.8), (274.6, 46.0)], [(274.6, 47.0), (273.4, 48.2), (271.7, 48.4), (270.2, 47.9), (269.4, 47.1)], .75)):
        m = np.zeros(v.shape[:2], np.uint8); cv2.fillPoly(m, [q(tren + duoi).astype(np.int32)], 255); m = cv2.dilate(m, np.ones((5, 5), np.uint8)); mi = cv2.inpaint(np.clip(v, 0, 255).astype(np.uint8), m, 14, cv2.INPAINT_TELEA).astype(np.float32); f = cv2.GaussianBlur(m, (0, 0), 3.2)[..., None] / 255.
        yy, xx = np.mgrid[0:v.shape[0], 0:v.shape[1]]; px = np.array([p[0] for p in duoi[::-1]]); py = np.array([p[1] for p in duoi[::-1]]); t = np.linspace(0, 1, 60); cx = np.interp(t, np.linspace(0, 1, len(px)), px); cy = np.polyval(np.polyfit(px, py, 2), cx) - .5
        P = q(np.stack([cx, cy], 1)); dy = np.interp(xx, P[:, 0], P[:, 1]); trong = (xx > P[0, 0]) & (xx < P[-1, 0]); d = (dy - yy) / (K * z)
        bong = np.where(trong, np.exp(-((d - .35) / 1.0) ** 2) * .16 - np.exp(-((d - 2.4) / 1.1) ** 2) * .05, 0); mi = mi * (1 - cv2.GaussianBlur(bong.astype(np.float32), (0, 0), 2.5)[..., None]); g = g * (1 - f) + mi * f
        mk = np.zeros(v.shape[:2], np.float32)
        for i in range(59): cv2.line(mk, tuple((P[i] * 16).astype(int)), tuple((P[i + 1] * 16).astype(int)), 1., max(1, int(round(K * z * (.22 + .55 * np.sin(np.pi * min(1, (i + 6) / 62)) ** .8)))), cv2.LINE_AA, 4)
        mk = cv2.GaussianBlur(mk, (0, 0), 1.3)[..., None] * day * .88; g = g * (1 - mk) + np.array([48, 33, 27], np.float32) * mk
    o[y0 * K:y1 * K, x0 * K:x1 * K, :3] = np.clip(cv2.resize(g, ((x1 - x0) * K, (y1 - y0) * K), interpolation=cv2.INTER_AREA), 0, 255); return o


def len_(nen, tren, a):
    a = a[..., None]; A = nen[..., 3:] / 255.; B = a; o = B + A * (1 - B); c = np.where(o > 1e-4, (tren[..., :3] * B + nen[..., :3] * A * (1 - B)) / np.maximum(o, 1e-4), nen[..., :3]); return np.concatenate([c, o * 255], -1)


def lam():
    n = docc('../../../assets/cinematic/teal-meditate.webp'); n[..., :3] = cv2.inpaint(n[..., :3], (n[..., 3] < 40).astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA); M = np.float32([[TL * K, 0, DX * K], [0, TL * K, DY * K]])
    a = cv2.warpAffine(n, M, (W * K, H * K), flags=cv2.INTER_CUBIC).astype(np.float32); a[..., :3] = np.clip(a[..., :3] + .55 * (a[..., :3] - cv2.GaussianBlur(a[..., :3], (0, 0), 1.5)), 0, 255)
    se = docc(D + 'se.webp'); sl = lab(se); def_ = lambda dg: (cv2.fillPoly(np.zeros(se.shape[:2], np.uint8), [np.array(dg, np.int32) * K], 1) > 0) & (se[..., 3] > 250)
    ao, pa = bang(sl, def_([(206, 100), (228, 105), (230, 140), (200, 140)]) | def_([(255, 200), (268, 215), (285, 255), (262, 270), (250, 250)])); lanh, pl = bang(sl, def_([(256, 105), (270, 125), (284, 105), (288, 165), (268, 170)]) | def_([(275, 285), (302, 250), (302, 310), (262, 360), (240, 370)])); dai, pd = bang(sl, def_([(236, 176), (306, 168), (308, 180), (240, 196)])); do, pr = bang(sl, def_([(272, 190), (278, 195), (276, 230), (262, 232)]))
    l = lab(a); L = l[..., 0]; md = lambda k: cv2.medianBlur(np.clip(L * 2.55, 0, 255).astype(np.uint8), k).astype(np.float32) / 2.55; m1 = md(21); m2 = md(41)
    toi = 1 - ss(46, 56, cv2.GaussianBlur(.5 * m1 + .5 * m2, (0, 0), 1.5)); xanh = ss(0, 5, -cv2.GaussianBlur(l[..., 1], (0, 0), 2)); toi = np.clip(np.maximum(toi, xanh * (1 - ss(54, 62, m1))), 0, 1)
    sach = lambda duong, am: m1 + np.where(L > m1, duong * (L - m1), am * (L - m1))
    La = sach(.26, .95); La = (La - 34) * .86 + 29.5; La = np.where(La > 30, 30 + .55 * (La - 30), La); chi = np.clip((L - m1 - 5) / 16, 0, 1)[..., None] * .55 + .30 * ss(40, 52, m1)[..., None]   
    Lb = sach(.55, .62); Lb = (Lb - 68) * .95 + 71
    xa = ao(np.minimum(La, 27)); moi = np.dstack([La, xa * (1 - chi) + np.array([2.2, 9.]) * chi])   # vải xanh đen, chỉ thêu mới ngả ấm
    moi = moi * toi[..., None] + np.dstack([Lb, lanh(Lb)]) * (1 - toi[..., None])
    dl = na([(156, 206), (202, 200), (201, 262), (180, 268), (160, 262), (150, 246)], ng, 1.5)[..., None]; Ld = sach(.45, .9) * .9 + 2; moi = moi * (1 - dl) + np.dstack([Ld, dai(Ld)]) * dl
    kn = na([(176, 219), (197, 217), (203, 232), (196, 243), (180, 242), (174, 232)], ng, 2.2)[..., None]; Lk = sach(.5, .8) * .85 + 8; moi = moi * (1 - kn) + np.dstack([Lk, do(Lk)]) * kn
    km = na([(209, 222), (243, 186), (252, 184), (260, 192), (258, 202), (232, 226), (222, 236), (214, 242), (206, 236)], ng, 1.0)[..., None]; Lm = sach(.7, 1.) * .92; moi = moi * (1 - km) + np.dstack([Lm, dai(Lm) * [1, 1.15]]) * km
    tay = na([(170, 284), (176, 274), (186, 268), (202, 267), (212, 262), (222, 257), (232, 258), (238, 264), (233, 273), (224, 284), (210, 290), (196, 291), (180, 288)], ng, 1.0); da = tay * ss(3, 8, cv2.GaussianBlur(l[..., 1], (0, 0), 1.2)); moi = moi * (1 - da[..., None]) + (l * [.97, .95, 1.02]) * da[..., None]
    ra = np.dstack([rgb(moi), a[..., 3]])
    # bỏ đầu, trâm, dải buộc cũ; giữ mái tóc dài sau lưng
    bo = na([(100, -4), (200, -4), (205, 101), (178, 101), (174, 104), (172, 126), (140, 94), (124, 122), (104, 124), (96, 116), (106, 60)], ng, .8); toc_v = na([(140, 92), (122, 122), (88, 142), (84, 160), (66, 210), (58, 236), (44, 236), (44, 176), (66, 150), (92, 120), (110, 102), (119, 84), (126, 60), (140, 60)], ng, 1.6); la = ss(1.5, 4.5, -l[..., 1]); toc = np.dstack([rgb(np.dstack([np.minimum(L, 40) * .86, np.full_like(L, 1.2), np.full_like(L, 3.2)])), a[..., 3]]); at = a[..., 3] / 255. * toc_v * (1 - cv2.GaussianBlur(la.astype(np.float32), (0, 0), 1.0) * ss(20, 26, L)); dx = na([(60, 150), (72, 128), (92, 98), (112, 60), (130, 28), (134, 34), (118, 66), (104, 96), (98, 112), (86, 126), (78, 142)], ng, 1.); at = at * (1 - dx * .95)
    ao_ = ra.copy(); ao_[..., 3] = a[..., 3] * (1 - bo) * (1 - toc_v) * (1 - na([(66, 142), (70, 126), (84, 100), (90, 70), (108, 62), (108, 96), (100, 112), (88, 126), (80, 138)], ng, .6))
    # đầu Thanh Y
    e = nham_mat(se); R = np.float32([[c_, -s_, (-CX * c_ + CY * s_ + CX + SX) * K], [s_, c_, (-CX * s_ - CY * c_ + CY + SY) * K]]); d = cv2.warpAffine(np.dstack([cv2.inpaint(e[..., :3], (e[..., 3] < 30).astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA), e[..., 3]]), R, (W * K, H * K), flags=cv2.INTER_CUBIC).astype(np.float32); d = np.clip(d, 0, 255)
    dm = na([(150, 100), (186, 112), (214, 92), (222, 88), (234, 88), (244, 80), (258, 92), (272, 110), (271, 78), (278, 82), (292, 90), (296, 60), (290, 20), (262, 8), (220, 8), (160, 60)], dau, 1.0) * d[..., 3] / 255 * (1 - na([(192, 90), (199, 88), (214, 92), (214, 104), (194, 104)], dau, .8))
    dl_ = lab(d); mai = na([(214, 78), (232, 60), (246, 64), (249, 80), (252, 98), (250, 118), (246, 132), (241, 146), (237, 146), (240, 128), (241, 110), (234, 93), (214, 97)], dau, 1.4) * ss(-1.6, .8, cv2.GaussianBlur(dl_[..., 2], (0, 0), 1.0)) * (1 - ss(20, 30, cv2.GaussianBlur(dl_[..., 0], (0, 0), .7))) * d[..., 3] / 255; mp = na([(268, 66), (276, 70), (290, 86), (288, 92), (278, 86), (270, 78)], dau, 1.0) * (1 - ss(28, 40, dl_[..., 0])) * d[..., 3] / 255
    nen = np.zeros((H * K, W * K, 4), np.float32); nen = len_(nen, toc, at); nen = len_(nen, d, dm); nen = len_(nen, ao_, ao_[..., 3] / 255); nen = len_(nen, d, np.maximum(mai * .96, mp)); nen = np.clip(nen, 0, 255).astype(np.uint8)
    n_, nh, tk, _ = cv2.connectedComponentsWithStats((nen[..., 3] > 16).astype(np.uint8))
    for i in range(1, n_):
        if tk[i, 4] < 900: nen[..., 3][nh == i] = 0
    Image.fromarray(nen).save(D + 'ngoi.webp', quality=95, method=5); return nen


def dong(a):
    """Lưới và trọng số: 0 nền ngồi, 1 thân, 2 đầu. mem: độ mềm của dải buộc và đuôi tóc."""
    h, w = a.shape[:2]; b = np.zeros((h + 2 * PAD * K, w + 2 * PAD * K, 4), np.uint8); r = a.copy(); r[..., :3] = cv2.inpaint(a[..., :3], (a[..., 3] < 30).astype(np.uint8) * 255, 3, cv2.INPAINT_TELEA); b[..., :3] = 60; b[PAD * K:PAD * K + h, PAD * K:PAD * K + w] = r
    V, F = luoi(b[..., 3]); x, y = V[:, 0], V[:, 1]; th = 1 - ss(150, 262, y); co = np.where(x < 150, 1 - ss(108, 134, y), 1 - ss(112, 126, y)); W = np.stack([1 - th, th * (1 - co), th * co], 1)
    dai = (1 - ss(118, 146, x + (y - 100) * .32)) * (y < 150); duoi = (1 - ss(112, 122, x)) * ss(128, 190, y) * (1 - ss(204, 214, y)) * (x < 122); mem = np.clip(np.maximum(dai * .85, duoi * .30), 0, 1)
    L = dict(ten='ngoi', V=np.round(V, 1).ravel().tolist(), F=F.ravel().tolist(), W=np.round(W, 3).ravel().tolist(), nb=3, mem=np.round(mem, 3).tolist(), o=0, at=[0, 0])
    J = dict(ten='thanh-y-ngoi', canh=[dict(yaw=50, goc=[170, 306], khop=dict(lung=[168, 262], co=[166, 118]), w=w / K, h=h / K, lop=[L])], o=[0, 0], cot=1, anh=[b.shape[1], b.shape[0]], pad=PAD, k=K)
    Image.fromarray(tong(b)).save('../tranh/thanh-y-ngoi.webp', quality=92, method=5, exact=True); json.dump(J, open('../tranh/thanh-y-ngoi.json', 'w'), separators=(',', ':')); print('thanh-y-ngoi', b.shape, len(V))


if __name__ == '__main__': dong(lam())
