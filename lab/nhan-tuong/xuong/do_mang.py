"""Đồ mang: kiếm, vỏ kiếm, tay nải, nón lá, dải đai buông."""
import numpy as np
from luoi import ss
from toc import ong


def tien(prof, c, ax, e1, m=20, lum=0, rng=None):
    """Khối tròn xoay: prof [(r, h)] quanh trục ax."""
    ax = ax / np.linalg.norm(ax); e1 = e1 - (e1 @ ax) * ax; e1 = e1 / np.linalg.norm(e1); e2 = np.cross(ax, e1); a = np.linspace(0, 2 * np.pi, m, endpoint=False)
    V = np.stack([c + ax * h + (np.cos(a)[:, None] * e1 + np.sin(a)[:, None] * e2) * r for r, h in prof]); n = len(prof)
    if lum: V = V + (rng.normal(size=(n, m, 1)) * lum) * (V - c)
    idx = np.arange(n * m).reshape(n, m); j = np.roll(idx, -1, 1); F = np.stack([idx[:-1], idx[1:], j[1:], j[:-1]], -1).reshape(-1, 4)
    return V.reshape(-1, 3), F, np.stack([np.repeat(np.linspace(0, 1, n), m), np.tile(np.arange(m) / m, n)], 1)


def tron_go(*A):
    V, F, U, k = [], [], [], 0
    for v, f, u in A:
        V.append(v); F.append(f + k); U.append(u); k += len(v)
    return np.concatenate(V), np.concatenate(F), np.concatenate(U)


def dep(L, w, t, c, ax, e, mui=.09, n=12):
    """Lưỡi kiếm: tiết diện thoi, vuốt nhọn ở mũi. ax: dọc lưỡi, e: bề rộng lưỡi."""
    nn = np.cross(ax, e); s = np.concatenate([np.linspace(0, 1 - mui, n - 4), [1 - mui * .6, 1 - mui * .3, 1 - mui * .1, 1]])
    k = np.where(s < 1 - mui, 1 - .22 * s, (1 - .22 * (1 - mui)) * np.sqrt(np.clip((1 - s) / mui, 0, 1))); k[-1] = .02
    V = np.stack([np.stack([c + ax * L * q + e * w / 2 * r, c + ax * L * q + nn * t / 2 * min(1, r * 1.2), c + ax * L * q - e * w / 2 * r, c + ax * L * q - nn * t / 2 * min(1, r * 1.2)]) for q, r in zip(s, k)])
    m = 4; idx = np.arange(len(s) * m).reshape(-1, m); j = np.roll(idx, -1, 1); F = np.stack([idx[:-1], idx[1:], j[1:], j[:-1]], -1).reshape(-1, 4)
    return V.reshape(-1, 3), F, np.stack([np.repeat(s, 4), np.tile([0, .5, 1, .5], len(s))], 1)


def lam(B, o, Manh, mot):
    from dang import Xuong
    X = Xuong(B); H = X.tay['r']; J = B.J; out = []; c = o['kiem']
    # chỗ nắm: giữa lòng bàn tay
    nam = J['hand_r'] * .45 + J['middle_01_r'] * .55 + H['n'] * .022; ax, e = H['a'], H['f']; mk = lambda v, f, u, m, ten: out.append(Manh(ten, v, f, mot(B, len(v), 'kiem'), m, u))
    go = c == 'go'
    L = .74 if go else .78
    mk(*dep(L, .046 if go else .042, .020 if go else .013, nam + ax * .058, ax, e, mui=.10), 'go' if go else 'thep', 'luoi')
    if go:   # kiếm gỗ: cán liền thân, quấn dây gai
        mk(*tien([(.001, -.105), (.017, -.103), (.016, -.05), (.015, .02), (.018, .052), (.013, .062)], nam, ax, e, 10), 'go', 'can')
        mk(*tien([(.0195, -.058), (.0205, -.045), (.0200, .025), (.0190, .034)], nam, ax, e, 10), 'day', 'quan')
    else:
        mk(*tien([(.001, -.118), (.017, -.115), (.020, -.103), (.015, -.092), (.0145, -.02), (.0165, .03), (.015, .045)], nam, ax, e, 10), 'day', 'can')
        v, f, u = tien([(.001, .042), (.030, .043), (.037, .050), (.034, .058), (.001, .061)], nam, ax, e, 14); r = v - nam; r -= np.outer(r @ np.cross(ax, e), np.cross(ax, e)) * .45; mk(nam + r, f, u, 'dong', 'chan')
        mk(*tien([(.001, -.128), (.012, -.126), (.0165, -.116), (.012, -.106)], nam, ax, e, 10), 'dong', 'nut')
    them = {}
    # vị trí tra kiếm: gốc cán, hướng lưỡi, hướng bề rộng lưỡi trong không gian nghỉ của xương mang
    W = B.waist; rx, rz, cz = B.eo
    if o['mang'] == 'lung':
        g = np.array([-.145, J['neck_01'][1] + .035, J['spine_03'][2] - .175]); d = np.array([.62, -.78, .02]); w = np.array([.78, .62, 0]); x = 'spine_03'
    else:
        g = np.array([rx + .055, W + .045, cz + .115]); d = np.array([.12, -.66, -.76]); w = np.array([0, .76, -.66]); x = 'pelvis'
    d = d / np.linalg.norm(d); w = w - (w @ d) * d; w /= np.linalg.norm(w)
    O = np.stack([ax, e, np.cross(ax, e)], 1); N = np.stack([d, w, np.cross(d, w)], 1); R = N @ O.T
    from dang import quat
    them['vo'] = dict(x=B.order.index(x), q=np.round(quat(R), 5).tolist(), p=np.round(g, 4).tolist(), nam=np.round(nam, 4).tolist())
    them['kiem'] = dict(goc=np.round(nam + ax * .16, 4).tolist(), mui=np.round(nam + ax * (.058 + L), 4).tolist())
    if o['vo']:   # vỏ kiếm
        mv = lambda v, f, u, m, ten: out.append(Manh(ten, v, f, mot(B, len(v), 'Root'), m, u)); n = np.cross(d, w)
        def bet(prof, m):
            v, f, u = tien(prof, g, d, w, 12); r = v - g; v = g + r - np.outer(r @ n, n) * .42; return v, f, u
        mv(*bet([(.001, .064), (.028, .064), (.029, .10), (.0275, .45), (.025, .84), (.020, .862), (.001, .866)], 12), 'vo', 'vo')
        for a, b in ((.062, .092), (.20, .222), (.36, .378), (.80, .868)): mv(*bet([(.0275, a), (.0315, a + .004), (.0310, b - .004), (.026, b)], 12), 'dong', 'khau')
    if o['nai']:
        rng = np.random.default_rng(4)
        # tay nải buộc chéo lưng: khối vải nâu mềm, quai vắt qua vai phải xuống sườn trái
        c0 = np.array([.075, W + .135, J['spine_02'][2] - .175]); V, F, u = tien([(.002, -.155), (.060, -.150), (.092, -.10), (.105, -.03), (.103, .04), (.088, .10), (.055, .145), (.002, .15)], c0, np.array([.80, -.50, .1]), np.array([0, 0, 1.]), 18, .03, rng)
        out.append(Manh('nai', V, F, B.skin(V) * 0 + mot(B, len(V), 'spine_02') * .5 + mot(B, len(V), 'spine_03') * .5, 'khoac', u))
        G = B.than_gan; from mathutils import Vector
        a = np.linspace(0, 1, 34) * 2 * np.pi; ct = np.array([0, W + .20, J['spine_03'][2]]); u1 = np.array([-.62, .78, 0]); u1 /= np.linalg.norm(u1); u2 = np.array([0, 0, 1.]); P = []
        for t in a:
            dr = u1 * np.cos(t) + u2 * np.sin(t); r = G.t.ray_cast(Vector(ct + dr * .6), Vector(-dr), .6); P.append(np.array(r[0]) + dr * .034 if r[0] is not None else ct + dr * .2)
        P = np.array(P)
        for _ in range(5): P = .5 * P + .25 * (np.roll(P[:-1], 1, 0)[np.r_[0:33, 0]] + np.roll(P[:-1], -1, 0)[np.r_[0:33, 0]])
        nr = P - ct; V, F, u = ong(P, np.full(len(P), .026), .30, nr, 6); out.append(Manh('quai', V, F, B.skin(V), 'khoac', u))
        # nón lá đeo sau lưng
        cn = np.array([-.02, J['spine_03'][1] + .035, J['spine_03'][2] - .185]); an = np.array([-.05, .16, -1.0])
        prof = [(.232, 0), (.234, .004), (.20, .032), (.15, .073), (.10, .112), (.05, .150), (.012, .176), (.001, .180)]; V, F, u = tien(prof, cn, an, np.array([1., 0, 0]), 30); V2, F2, u2 = tien([(.226, .004), (.10, .100), (.001, .168)], cn, an, np.array([1., 0, 0]), 30)
        V, F, u = tron_go((V, F, u), (V2, F2[:, ::-1], u2)); out.append(Manh('non', V, F, mot(B, len(V), 'spine_03'), 'non', u))
    # dải đai buông trước bụng: sợi dẫn như tóc
    for k, (px, L, r) in enumerate(o['dai_buong']):
        m = 14; P = np.zeros((m, 3)); s0 = np.array([px, W - .012, cz + rz + .046]); P[0] = s0; P[1:] = s0 + np.outer(np.linspace(0, 1, m)[1:], [px * .15, -L, .025]); w1 = np.interp(np.linspace(0, 1, m), [0, .08, .9, 1], [.6, 1, 1.12, 1.1]) * r
        V, F, u = ong(P, w1, .10, np.tile([0, .1, 1.], (m, 1))); M = Manh('soi_dai%d' % k, V, F, mot(B, len(V), 'pelvis'), o.get('mau_dai', 'dai'), u, 'soi'); M.P = P; M.m = 6; M.w = w1; M.det = .10; M.xuong = 'pelvis'; M.huong = [0, .1, 1.]; out.append(M)
    lam.them = them
    return out
