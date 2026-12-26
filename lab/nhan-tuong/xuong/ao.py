"""Y phục: thân áo giao lĩnh dựng từ hình khối ẩn, vạt dưới dựng theo tham số, rồi mới mô phỏng vải."""
import numpy as np
from luoi import surface_nets, smooth, normals, Gan, smin, ss, compact, vuot_bien

TORSO = ('Root', 'pelvis', 'spine_01', 'spine_02', 'spine_03', 'clavicle_l', 'clavicle_r')


def _seg(P, a, b):
    ab = b - a; t = np.clip(((P - a) @ ab) / (ab @ ab), 0, 1)
    return t, a + t[:, None] * ab


def than_ao(B, o):
    """Thân áo và tay áo, một mặt liền. o: thông số của cảnh giới."""
    h = o.get('voxel', .017); J = B.J
    waist = B.waist
    lo = np.array([-.86, waist - .06, -.26]); hi = np.array([.86, J['neck_01'][1] + .10, .46])
    n = np.ceil((hi - lo) / h).astype(int) + 1
    G = np.stack(np.meshgrid(*[lo[i] + np.arange(n[i]) * h for i in range(3)], indexing='ij'), -1).reshape(-1, 3)
    # thân
    y = G[:, 1]
    d = np.full(len(G), .3)
    near = (np.abs(G[:, 0]) < .62) & (G[:, 2] < .36)
    dd, f, q, s = B.than_gan(G[near]); d[near] = np.where(s < 0, -dd, dd)
    blouse = o['phong'] * np.exp(-((y - (waist + .085)) / .055) ** 2)
    ease = .009 + .009 * ss(waist, waist + .12, y) + blouse - .006 * ss(J['upperarm_l'][1] - .02, J['neck_01'][1], y)
    d = d - ease
    # tay áo: ống ellipse nới dần, trĩu xuống theo trọng lực
    for sd in 'lr':
        a, e, w = J['upperarm_' + sd], J['lowerarm_' + sd], J['hand_' + sd]
        a = a + np.array([-np.sign(a[0]) * .060, -.026, 0])  # vai xuôi, không độn
        k = o['dai_tay']
        end = e + (w - e) * k
        t1, c1 = _seg(G, a, e); t2, c2 = _seg(G, e, end)
        r1 = o['r_vai'] + (o['r_khuyu'] - o['r_vai']) * t1
        r2 = o['r_khuyu'] + (o['r_tay'] - o['r_khuyu']) * t2 ** o.get('mu_tay', 1.3)
        droop1 = (o['tri'] * .25) * t1; droop2 = o['tri'] * (.25 + .75 * t2)
        def ell(c, r, dr, sq):
            v = G - c; v = v + np.array([0, 1, 0]) * dr[:, None] * 1.0
            vy = v[:, 1] / (1 + sq); return np.sqrt(v[:, 0] ** 2 + v[:, 2] ** 2 + vy ** 2) - r
        dA = ell(c1, r1, droop1, o['det'] * .3 * t1); dB = ell(c2, r2, droop2, o['det'] * t2)
        arm = smin(dA, dB, .03)
        d = smin(d, arm, .07)
    V, F = surface_nets(d.reshape(n), lo, h)
    V = smooth(V, F, 6)
    # cắt: cổ, thắt lưng, miệng tay áo
    C = V[F].mean(1)
    neck = J['neck_01']
    keep = (C[:, 1] > waist - .035) & (C[:, 1] < J['neck_01'][1] + .035)
    nk = C - neck; up = np.array([0, .93, -.36]); rad = nk - (nk @ up)[:, None] * up
    keep &= ~(((nk @ up) > .004 + .030 * ss(-.005, -.05, nk[:, 2])) & (np.linalg.norm(rad, axis=1) < .115))
    for sd in 'lr':
        e, w = J['lowerarm_' + sd], J['hand_' + sd]; ax = (w - e); L = np.linalg.norm(ax); ax /= L
        keep &= ((C - e) @ ax < L * (o['dai_tay'] - .02)) | (np.sign(C[:, 0]) != np.sign(w[0]))
    V, F, _ = compact(V, F[keep])
    V, F = lon(V, F)
    return vuot_bien(V, F), F


def lon(V, F):
    """Giữ thành phần liên thông lớn nhất."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    from luoi import edges
    e = edges(F); n = len(V)
    _, lab = connected_components(coo_matrix((np.ones(len(e)), (e[:, 0], e[:, 1])), (n, n)), directed=False)
    b = np.bincount(lab[F[:, 0]]).argmax()
    V, F, _ = compact(V, F[lab[F[:, 0]] == b])
    return V, F


def vat(B, o):
    """Vạt dưới: tấm quấn quanh eo, hai mép chồng lên nhau ở phía trước, trái đè phải (hữu nhậm)."""
    nth, nv = o.get('nth', 84), o.get('nv', 34)
    ov = o.get('chong', .55)
    th = np.linspace(-ov / 2, 2 * np.pi + ov / 2, nth)   # 0 = chính diện
    top = B.waist + .012; hem = o['gau']
    v = np.linspace(0, 1, nv) ** 1.05
    rx, rz, cz = B.eo
    V = np.zeros((nv, nth, 3))
    for i, t in enumerate(v):
        y = top + (hem - top) * t
        hip = .055 * ss(0, .22, t * (top - hem) / .8)
        fl = o['xoe'] * t ** 1.15
        sp = .006 + .010 * t
        layer = (th / (2 * np.pi)) * sp * 1.6
        fold = o.get('nep', 0) * t * np.cos(th * o.get('so_nep', 9))
        r = 1.0
        ax = rx + .012 + hip * .7 + fl + layer + fold; az = rz + .012 + hip + fl * .92 + layer + fold
        V[i, :, 0] = -np.sin(th) * ax * r + o.get('lech', .035) * 0
        V[i, :, 2] = np.cos(th) * az * r + cz * (1 - .6 * t)
        V[i, :, 1] = y
        # gấu trước cao hơn sau một chút để thấy bước chân
        V[i, :, 1] += o.get('hot', .03) * t * (np.cos(th) * .5 + .5)
    # xoay để mép chồng lệch về hông phải người mặc
    a = o.get('xoay_mep', .34); R = np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]])
    V = (V.reshape(-1, 3) - [0, 0, cz]) @ R.T + [0, 0, cz]
    idx = np.arange(nv * nth).reshape(nv, nth)
    F = np.stack([idx[:-1, :-1], idx[1:, :-1], idx[1:, 1:], idx[:-1, 1:]], -1).reshape(-1, 4)
    uv = np.stack([np.repeat(v[:, None], nth, 1).ravel(), np.repeat(th[None] / (2 * np.pi), nv, 0).ravel()], 1)
    return V, F, uv


def dai(path, up, width, thick, seg_w=2):
    """Dải vải theo đường cong: path (n,3), up (n,3) hướng bề rộng."""
    n = len(path); up = up / np.linalg.norm(up, axis=1, keepdims=True)
    tan = np.gradient(path, axis=0); nor = np.cross(tan, up); nor /= np.linalg.norm(nor, axis=1, keepdims=True)
    w = np.broadcast_to(np.asarray(width, float), n)
    prof = [(-.5, 0), (-.5, 1), (0, 1.25), (.5, 1), (.5, 0)]
    V = np.stack([path + up * (a * w)[:, None] + nor * (b * thick) for a, b in prof], 1)
    m = len(prof); idx = np.arange(n * m).reshape(n, m)
    F = np.stack([idx[:-1, :-1], idx[:-1, 1:], idx[1:, 1:], idx[1:, :-1]], -1).reshape(-1, 4)
    return V.reshape(-1, 3), F
