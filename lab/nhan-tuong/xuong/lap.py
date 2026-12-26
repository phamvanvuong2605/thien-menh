"""Ráp một hình tượng hoàn chỉnh theo cảnh giới: thân, đầu, tay, áo, vạt, đai, tóc, giày, đồ mang."""
import numpy as np
import ao, toc, do_mang
from luoi import compact, smooth, normals, ss, edges, tris, Gan, vuot_bien

MAT = dict(da=0, mat=1, toc=2, ao=3, lot=4, quan=5, dai=6, giay=7, chi=8, go=9, thep=10, non=11, khoac=12, vai=13, day=14, dong=15, vo=16, mi=17)

# Bốn chặng. Con số là số đo may mặc (m), không phải chỉ số sức mạnh.
CHANG = {
    'pham': dict(ten='Phàm Nhân', phong=.026, dai_tay=.80, r_vai=.060, r_khuyu=.058, r_tay=.062, tri=.012, det=.15,
                 gau=.62, xoe=.075, nep=.004, nv=22, hot=.0, dai_ao=.0, quan=.030, toc='bui', chan_dat=True, dai_dai=.050, kiem='go', mang='lung', vo=False, nai=True, dai_buong=[(.03, .20, .014)], khi=1.0, uon=22.),
    'khi': dict(ten='Luyện Khí', phong=.024, dai_tay=.98, r_vai=.058, r_khuyu=.060, r_tay=.082, tri=.03, det=.5,
                gau=.33, xoe=.115, nep=.005, nv=30, hot=.03, quan=.024, toc='duoi', chan_dat=False, dai_dai=.066, kiem='thep', mang='hong', vo=True, nai=False, dai_buong=[(.055, .34, .017), (.075, .27, .017)], khi=2.0, uon=35.),
    'truc': dict(ten='Trúc Cơ', phong=.022, dai_tay=1.0, r_vai=.058, r_khuyu=.072, r_tay=.125, tri=.07, det=.95,
                 gau=.11, xoe=.15, nep=.006, nv=36, hot=.045, quan=.02, toc='xoa', chan_dat=False, dai_dai=.082, kiem='thep', mang='hong', vo=True, nai=False, dai_buong=[(.0, .58, .024), (.045, .50, .020)], khi=1.9, uon=50.),
    'dan': dict(ten='Kim Đan', phong=.030, dai_tay=1.03, r_vai=.062, r_khuyu=.084, r_tay=.155, tri=.10, det=1.25,
                gau=.055, xoe=.19, nep=.006, nv=38, hot=.05, quan=.02, toc='tha', chan_dat=True, dai_dai=.050, kiem='go', mang='hong', vo=False, nai=False, dai_buong=[(.045, .40, .013)], khi=1.7, uon=60.),
}


class Manh:
    """Một mảnh lưới của nhân vật."""
    def __init__(s, ten, V, F, W, mat, uv=None, mem=None, ghim=None, uv2=None):
        s.ten, s.V, s.F, s.W, s.mat = ten, np.asarray(V, float), np.asarray(F), W, MAT[mat]
        n = len(s.V); s.uv = np.zeros((n, 2)) if uv is None else uv
        s.lui = np.zeros(n); s.mem = mem; s.ghim = ghim   # mem: cách mô phỏng ('vai','soi',None); ghim: độ bám 0..1


def mot(B, n, xuong):
    W = np.zeros((n, len(B.order))); W[:, B.order.index(xuong)] = 1
    return W


def than_the(B, o):
    out = []; f, u = B.faces['body']; w = B.W; name = B.order
    grp = lambda ks: w[:, [i for i, k in enumerate(name) if k.startswith(ks)]].sum(1)
    C = C0 = B.v[f].mean(1); neck = B.J['neck_01']
    hd = (C[:, 1] > neck[1] - np.where((C[:, 2] > neck[2]) & (abs(C[:, 0]) < .085), .175, .075)) & (abs(C[:, 0]) < .115) & (grp(('head', 'neck', 'spine_03', 'clavicle'))[f].mean(1) > .9)
    def cut(m, uvf):
        # tách đỉnh theo cặp (đỉnh, uv) để giữ đường nối UV
        key = f[m] * 100000 + uvf[m]; k, inv = np.unique(key.ravel(), return_inverse=True)
        vi, ti = k // 100000, k % 100000
        return B.v[vi], inv.reshape(-1, 4), w[vi], B.vt[ti]
    V, F, W, uv = cut(hd, u); out.append(Manh('dau', V, F, W, 'da', uv))
    hands = grp(('hand', 'index', 'middle', 'ring', 'pinky', 'thumb'))
    fa = grp(('lowerarm',)) + hands
    m = fa[f].mean(1) > (.35 if o['dai_tay'] < .9 else .8)
    V, F, W, uv = cut(m, u); out.append(Manh('tay', V, F, W, 'da', uv))
    # lùi độ sâu phần nằm trong ống tay để da không lòi qua vải
    for s in 'lr':
        e, h = B.J['lowerarm_' + s], B.J['hand_' + s]; t = ((V - e) @ (h - e)) / ((h - e) @ (h - e)); k = np.sign(V[:, 0]) == np.sign(e[0]); out[-1].lui[k] = np.clip((o['dai_tay'] - .02 - t[k]) / .12, 0, 1) * .030
    for s in 'lr':
        ef, eu = B.faces[f'helper-{s}-eye']; V, F, vi = compact(B.v, ef)
        uvm = np.zeros((len(B.v), 2)); uvm[ef.ravel()] = B.vt[eu.ravel()]
        out.append(Manh('mat_' + s, V, F, mot(B, len(V), 'head'), 'mat', uvm[vi]))
        for q in (2,):
            V, F, vi = compact(B.v, B.faces[f'helper-{s}-eyelashes-{q}'][0]); out.append(Manh(f'mi_{s}{q}', V, F, mot(B, len(V), 'head'), 'mi'))
    # quần và giày từ lưới tất
    tf, _ = B.faces['helper-tights']; C = B.v[tf].mean(1)
    bt = .42 * B.J['calf_l'][1] / .47 if not o['chan_dat'] else .235
    V, F, vi = compact(B.v, tf[(C[:, 1] < B.waist + .02) & (C[:, 1] > bt - .05)])
    V = smooth(V, F, 4); N = normals(V, F)
    puff = o['quan'] * (.35 + .65 * np.exp(-((V[:, 1] - bt - .12) / .16) ** 2)) * ss(bt - .03, bt + .06, V[:, 1]) + .008
    # đáy quần: tránh hai ống chồng nhau
    N[:, 0] = np.where((V[:, 1] > .6 * B.J['thigh_l'][1]) & (N[:, 0] * V[:, 0] < 0), N[:, 0] * .25, N[:, 0])
    V = V + N * puff[:, None]; V = smooth(V, F, 3); V = vuot_bien(V, F)
    out.append(Manh('quan', V, F, B.skin(V), 'quan', np.stack([V[:, 1] / B.waist, np.arctan2(V[:, 0], V[:, 2]) / 6.283 % 1], 1))); out[-1].lui[:] = .030
    if o['chan_dat']:   # chân đất
        V, F, W, uv = cut((C0[:, 1] < bt + .06) & (grp(('foot', 'ball', 'calf'))[f].mean(1) > .5), u); out.append(Manh('chan', V, F, W, 'da', uv)); return out
    V, F, vi = compact(B.v, tf[C[:, 1] < bt])
    V = smooth(V, F, 3); N = normals(V, F); V = V + N * (.010 + .006 * ss(.10, bt, V[:, 1]))[:, None]
    V[:, 1] = np.maximum(V[:, 1], .002 + 0 * V[:, 1]); out.append(Manh('giay', V, F, B.skin(V), 'giay', np.stack([V[:, 1] / bt, V[:, 2] * 3 % 1], 1))); out[-1].lui[:] = .022 * ss(.12, bt, V[:, 1])
    return out


def co_ao(B, Va, Fa, o):
    """Cổ giao lĩnh: vạt trái người mặc đè lên vạt phải (hữu nhậm); cổ lót sáng lộ một viền bên trong."""
    from luoi import Gan
    from mathutils import Vector
    G = Gan(Va, Fa); NV = normals(Va, G.F); n0 = B.J['neck_01']; yn, zn = n0[1], n0[2]; out = []
    def duong(sd, hep, wdt, lift, mat, ten, tan_cung=1.0):
        k = 1 - hep
        co = np.array([[0, yn + .030, zn - .066 * k], [sd * .034 * k, yn + .028, zn - .060 * k], [sd * .058 * k, yn + .020, zn - .036 * k], [sd * .067 * k, yn + .010, zn - .002],
                       [sd * .063 * k, yn - .006, zn + .030], [sd * .050 * k, yn - .028, zn + .058]])
        end = np.array([-sd * .108, B.waist - .012, 0]); st = co[-1]; t = np.linspace(0, 1, 9)[1:]
        t = t[t <= tan_cung]
        L = np.stack([st[0] + (end[0] - st[0]) * t + sd * .012 * np.sin(np.pi * t), st[1] + (end[1] - st[1]) * t, 0 * t], 1)
        K = np.concatenate([co, L]); s = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(K[:, :2], axis=0), axis=1) + 1e-6)])
        from scipy.interpolate import PchipInterpolator as PI
        q = np.linspace(0, s[-1], 30); P = np.stack([PI(s, K[:, i])(q) for i in range(3)], 1); N = np.zeros_like(P)
        tu = np.searchsorted(q, s[5] - 1e-9)
        for i in range(len(P)):
            if i < tu:
                r = (P[i] - [0, yn, zn]) * [1, 0, 1]; N[i] = r / np.linalg.norm(r) + [0, .35, 0]
                d = G.t.find_nearest(Vector(P[i])); u = np.clip((i - tu + 5) / 5, 0, 1)
                P[i] = P[i] * (1 - u) + (np.array(d[0])) * u
            else:
                loc, nn, j, dist = G.t.ray_cast(Vector((P[i, 0], P[i, 1], .6)), Vector((0, 0, -1)), 1.0)
                if loc is not None:
                    P[i] = loc; N[i] = NV[G.F[j]].mean(0)
                else:
                    P[i, 2] = P[i - 1, 2]; N[i] = N[i - 1]
        for _ in range(6):
            P[1:-1] = .5 * P[1:-1] + .25 * (P[2:] + P[:-2]); N[1:-1] = .5 * N[1:-1] + .25 * (N[2:] + N[:-2])
        N /= np.linalg.norm(N, axis=1, keepdims=True); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
        up = np.cross(T, N) * sd; up /= np.linalg.norm(up, axis=1, keepdims=True)
        V, F = ao.dai(P + N * (lift + np.linspace(0, .007 if sd > 0 else 0, len(P)))[:, None], up, wdt, .005); W = B.skin(V)
        if sd > 0:
            F = F[:, ::-1]
        g = len(V) // 5
        out.append(Manh(ten, V, F, W, mat, np.stack([np.repeat(np.linspace(0, .6, g), 5), np.tile(np.linspace(0, 1, 5), g)], 1)))
    duong(-1, .22, .030, -.002, 'lot', 'lot_p', .34); duong(1, .22, .030, .001, 'lot', 'lot_t', .34)
    duong(-1, .0, .040, .003, 'vai', 'co_p', .38); duong(1, .0, .042, .010, 'vai', 'co_t')
    return out


def that_lung(B, o):
    rx, rz, cz = B.eo; h = o['dai_dai']; n = 48; th = np.linspace(0, 2 * np.pi, n)
    prof = [(-.5, -.004), (-.5, .010), (-.25, .016), (.05, .017), (.3, .015), (.5, .010), (.5, -.004)]
    V = np.stack([np.stack([-np.sin(th) * (rx + .026 + b), np.full(n, B.waist + a * h + .006 * np.cos(th)), np.cos(th) * (rz + .026 + b) + cz], 1) for a, b in prof], 1).reshape(-1, 3)
    m = len(prof); idx = np.arange(n * m).reshape(n, m); F = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4)
    W = mot(B, len(V), 'spine_01') * .6 + mot(B, len(V), 'pelvis') * .4
    out = [Manh('dai', V, F, W, 'dai', np.stack([np.repeat(np.linspace(0, 1, n), m), np.tile(np.linspace(0, 1, m), n)], 1))]
    return out


class Bo(list):
    """Danh sách mảnh kèm tấm vải đầy đủ dùng để mô phỏng."""


def theo_vai(manh, V, F, off):
    """Cho một mảnh (nẹp cổ) bám theo tấm vải: tọa độ trọng tâm trên tam giác gần nhất + khoảng nhô theo pháp tuyến."""
    G = Gan(V, F); d, f, q, s = G(manh.V); T, Bc = G.bary(f, q); N = normals(V, G.F); n = np.einsum('ij,ijk->ik', Bc, N[T]); manh.theo = (T + off, Bc, ((manh.V - q) * n).sum(1), manh.V - q - ((manh.V - q) * n).sum(1)[:, None] * n)


def rap(B, chang):
    o = CHANG[chang]; M = Bo(than_the(B, o)); M.ten = chang; M.quan = [m for m in M if m.ten in ('quan', 'giay', 'chan')]
    Va, Fa = ao.than_ao(B, o); W = B.skin(Va); V0, F0 = Va, Fa
    out = M
    J = B.J; g = np.zeros(len(Va))
    # độ bám: vai, ngực, eo bám thân; tay áo buông dần từ giữa bắp tay
    arm = np.zeros(len(Va))
    for s in 'lr':
        a, e, w = J['upperarm_' + s], J['lowerarm_' + s], J['hand_' + s]
        m = np.sign(Va[:, 0]) == np.sign(a[0])
        ax = (e - a) / np.linalg.norm(e - a); t = ((Va - a) @ ax) / np.linalg.norm(e - a)
        arm = np.where(m, np.maximum(arm, ss(.10, .75, t)), arm)
        bx = (w - e) / np.linalg.norm(w - e); t2 = ((Va - e) @ bx) / (np.linalg.norm(w - e) * o['dai_tay']); g = np.where(m & (t > .8), np.maximum(g, np.clip(t2, 0, 1)), g)
    # thân áo bám chặt ở vai và thắt lưng, nới ở lườn và bụng để có nếp thật
    y = Va[:, 1]; bung = ss(B.waist + .015, B.waist + .06, y) * (1 - ss(J['upperarm_l'][1] - .13, J['upperarm_l'][1] - .03, y))
    ghim = np.clip(1 - arm, 0, 1) * (1 - bung * .62)
    # áo không theo xoắn của bàn tay: dồn trọng số bàn tay, ngón tay về cẳng tay
    for s in 'lr':
        ks = [i for i, k in enumerate(B.order) if k.endswith('_' + s) and k.startswith(('hand', 'index', 'middle', 'ring', 'pinky', 'thumb'))]; W[:, B.order.index('lowerarm_' + s)] += W[:, ks].sum(1); W[:, ks] = 0
    M.than = Manh('than_ao', Va, Fa, W, 'ao', None, None, ghim); M.than.co = 1 - .09 * np.clip(ss(.0, .25, arm) * (1 - ss(.0, .35, g)), 0, 1); M.than.xa = np.where(arm > .02, .02 + arm * .05 + g ** 1.5 * (.05 + o['r_tay'] * .9 + o['tri']), .05)
    # cổ chữ V: khoét theo từng điểm ảnh; uv.x âm nghĩa là nằm trong lòng cổ
    n0 = J['neck_01']; yc = n0[1] - .150; h = (Va[:, 1] - yc) / (n0[1] + .005 - yc); co = (abs(Va[:, 0]) - .058 * np.clip(h, -.2, 1.4)) / .05
    g = np.where((Va[:, 2] > n0[2] + .012) & (Va[:, 1] > yc - .03) & (arm < .05), np.clip(co, -1, .2), g)
    out.append(Manh('ao', Va, Fa, W, 'ao', np.stack([g, np.arctan2(Va[:, 0], Va[:, 2]) / 6.283 % 1], 1), 'vai', ghim)); out[-1].goc = ('than_ao', np.arange(len(Va)))
    V, F, uv = ao.vat(B, o)
    Wv = mot(B, len(V), 'pelvis') * .5 + mot(B, len(V), 'spine_01') * .5
    k = ss(.0, .5, uv[:, 0])[:, None]; Wv = Wv * (1 - k) + mot(B, len(V), 'pelvis') * k
    out.append(Manh('vat', V, F, Wv, 'ao', uv, 'vai', 1 - ss(.0, .09, uv[:, 0])))
    out[-1].goc = ('vat', np.arange(len(V))); M.vat = out[-1]; M.vat.xa = np.full(len(V), 99.)
    co = co_ao(B, V0, F0, o)
    for m in co:
        m.mem = 'vai'; theo_vai(m, V0, F0, 0)
    out += co; M.them = {}; out += that_lung(B, o); out += toc.lam(B, o, Manh, mot) + do_mang.lam(B, o, Manh, mot); out.them = do_mang.lam.them
    return out
