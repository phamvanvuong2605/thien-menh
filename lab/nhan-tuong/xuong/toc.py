"""Tóc: từng lọn kéo từ đường chân tóc về búi, cộng tóc buông mô phỏng theo sợi dẫn."""
import numpy as np
from luoi import ss


def ong(P, r, flat, nor, m=6):
    """Lọn tóc: ống dẹt thuôn hai đầu theo đường P."""
    n = len(P); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True) + 1e-9
    N = nor - (nor * T).sum(1, keepdims=True) * T; N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
    S = np.cross(T, N); a = np.linspace(0, 2 * np.pi, m, endpoint=False)
    V = P[:, None] + (S[:, None] * np.cos(a)[None, :, None] + N[:, None] * np.sin(a)[None, :, None] * np.asarray(flat).reshape(-1, 1, 1)) * np.asarray(r).reshape(-1, 1, 1)
    idx = np.arange(n * m).reshape(n, m); j = np.roll(idx, -1, 1)
    F = np.stack([idx[:-1], idx[1:], j[1:], j[:-1]], -1).reshape(-1, 4)
    uv = np.stack([np.repeat(np.linspace(0, 1, n), m), np.tile(np.arange(m) / m, n)], 1)
    return V.reshape(-1, 3), F[:, ::-1], uv


def _soc(B):
    """Dữ liệu sọ: tâm, bán trục, đường chân tóc."""
    hv = B.v[:13380][B.W[:13380, B.order.index('head')] > .5]
    top = hv[:, 1].max(); up = hv[hv[:, 1] > top - .13]
    c = np.array([0, top - .105, (up[:, 2].max() + up[:, 2].min()) / 2])
    return c, top, hv


def chan_toc(az):
    """Đường chân tóc: góc cao theo phương vị quanh đầu (0 = giữa trán)."""
    a = np.abs((np.asarray(az) + np.pi) % (2 * np.pi) - np.pi)
    return np.interp(a, [0, .12, .42, .70, .92, 1.10, 1.35, 1.75, 2.3, np.pi], [.60, .63, .60, .50, .30, .02, -.20, -.36, -.62, -.72])


def lam(B, o, Manh, mot):
    rng = np.random.default_rng(7); c, top, hv = _soc(B); G = B.than_gan
    kieu = o['toc']; out = []
    knot = c + np.array([0, .122, -.040]) if kieu != 'tha' else c + np.array([0, .085, -.088])
    from mathutils import Vector
    def onto(d, lift):
        d = d / np.linalg.norm(d); loc, n, j, _ = G.t.ray_cast(Vector(c + d * .4), Vector(-d), .5)
        p = np.array(loc) if loc is not None else c + d * .1
        return p + np.array(n if n is not None else d) * lift
    VV, FF, UU, NN = [], [], [], 0
    def add(P, r, fl, nor, m=6):
        nonlocal NN
        V, F, u = ong(P, r, fl, nor, m); VV.append(V); FF.append(F + NN); UU.append(u); NN += len(V)
    # đường chân tóc: góc phương vị quanh đầu -> độ cao
    n = 84
    for i in range(n):
        az = 2 * np.pi * i / n + rng.normal(0, .012)      # 0 = trước trán
        el = float(chan_toc(az)) + rng.uniform(-.03, .11) * (1 if i % 2 else .35)
        s = np.array([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)])
        kd = (knot - c) / np.linalg.norm(knot - c)
        P = []
        for t in np.linspace(0, 1, 11):
            d = s * (1 - t) + kd * t + np.cross(s, kd) * 0; lift = .0010 + .0125 * np.sin(np.pi * min(1, t * 1.15)) + rng.normal(0, .0006)
            P.append(onto(d, lift))
        P = np.array(P); P[1:-1] = (P[1:-1] * 2 + P[2:] + P[:-2]) / 4
        P[-1] = knot * .75 + P[-1] * .25
        cd = 2 * np.pi * .098 * np.cos(el) / n
        w = np.interp(np.linspace(0, 1, 11), [0, .10, .30, .55, .85, 1], [.05, .45, .95, .98, .55, .35]) * max(cd, .0052) * 1.25
        nor = P - c
        add(P, w, .55, nor)
    # búi tó: các lọn cuộn quanh nhau
    R = .034 if kieu != 'tha' else .026
    ax = np.array([0, .94, -.34]) if kieu != 'tha' else np.array([0, .3, -.95])
    e1 = np.array([1, 0, 0.]); e2 = np.cross(ax, e1)
    kc = knot + ax * (R * .62)
    for k in range(9):
        a = np.linspace(0, 1, 16) * 2 * np.pi * 1.15 + k * 2 * np.pi / 9
        z = np.linspace(-.9, .95, 16); rr = R * np.sqrt(np.clip(1.05 - z ** 2, .04, 1))
        P = kc + (np.cos(a) * rr)[:, None] * e1 + (np.sin(a) * rr)[:, None] * e2 + ax * (z * R * .92)[:, None]
        add(P, np.interp(z, [-.9, -.4, .5, .95], [.35, 1, 1, .4]) * R * .40, .62, P - kc)
    V, F, u = np.concatenate(VV), np.concatenate(FF), np.concatenate(UU)
    out.append(Manh('toc', V, F, mot(B, len(V), 'head'), 'toc', u))
    # chỉ đỏ buộc chân búi
    th = np.linspace(0, 2 * np.pi, 22); cb = knot + ax * .002
    for q in (0, .0065):
        P = cb + ax * q + (np.cos(th)[:, None] * e1 + np.sin(th)[:, None] * e2) * (R * .66 + .003)
        V, F, u = ong(P, .0045, 1, P - cb); out.append(Manh('chi_vong', V, F, mot(B, len(V), 'head'), 'chi', u))
    # tóc buông và hai dải chỉ đỏ: sợi dẫn, sẽ mô phỏng
    soi = []
    if kieu in ('duoi', 'xoa', 'tha'):
        nl = {'duoi': 11, 'xoa': 26, 'tha': 34}[kieu]; L = {'duoi': .40, 'xoa': .56, 'tha': .70}[kieu]
        for i in range(nl):
            if kieu == 'duoi':
                a = 2 * np.pi * i / nl; root = knot + (np.cos(a) * e1 + np.sin(a) * e2) * .012 - ax * .004; d0 = np.array([np.cos(a) * .12, .1, -1.0])
            else:
                x = (i / (nl - 1) * 2 - 1); az = np.pi + x * (1.15 if kieu == 'xoa' else 1.28); el = -.30 - .34 * (1 - abs(x)) - .10 * (i % 2)
                s = np.array([np.sin(az) * np.cos(el), np.sin(el), np.cos(az) * np.cos(el)]); root = onto(s, .010 + .004 * (i % 2)); d0 = np.array([s[0] * .35, -.7, s[2] * .6])
            soi.append((root, d0, L * rng.uniform(.86, 1.05) * (1 - .15 * abs(np.sin(i))), (.0175 if i % 2 else .0145) if kieu != 'duoi' else .0125, 'toc'))
    for s in (-1, 1):
        root = cb + np.array([s * R * .5, -.002, -R * .6]); soi.append((root, np.array([s * .35, .15, -1.0]), {'bui': .16, 'duoi': .34, 'xoa': .46, 'tha': .52}[kieu] * (1 if s > 0 else .86), .0115, 'chi'))
    for k, (root, d0, L, r, mat) in enumerate(soi):
        m = 14; P = np.zeros((m, 3)); P[0] = root; d = d0 / np.linalg.norm(d0)
        for i in range(1, m):
            d = d + np.array([0, -.38, 0]); d /= np.linalg.norm(d); P[i] = P[i - 1] + d * L / (m - 1)
        t = np.linspace(0, 1, m)
        w = (np.interp(t, [0, .15, .6, 1], [.6, 1, .8, .12]) if mat == 'toc' else np.interp(t, [0, .1, .9, 1], [.5, 1, 1.25, 1.1])) * r
        V, F, u = ong(P, w, .34 if mat == 'toc' else .16, np.tile([0, .2, -1.0], (m, 1)))
        M = Manh('soi_%d' % k, V, F, mot(B, len(V), 'head'), mat, u, 'soi', None); M.P = P; M.m = 6; M.w = w; M.det = .34 if mat == 'toc' else .16; M.xuong = 'head'; out.append(M)
    return out
