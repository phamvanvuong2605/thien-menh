"""Vẽ mặt theo lối công bút: nướng mày, viền mi, môi, má, chân tóc vào ảnh da bằng tọa độ 3D của từng điểm ảnh."""
import sys, numpy as np
from numba import njit
from nguoi import Nguoi
from luoi import ss
from toc import _soc, chan_toc


@njit(cache=True)
def _rai(UV, T, A, n, out, on):
    for t in range(len(T)):
        a, b, c = T[t]; x0, y0, x1, y1, x2, y2 = UV[a, 0] * n, UV[a, 1] * n, UV[b, 0] * n, UV[b, 1] * n, UV[c, 0] * n, UV[c, 1] * n
        d = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)
        if abs(d) < 1e-9: continue
        for y in range(max(0, int(min(y0, y1, y2)) - 1), min(n - 1, int(max(y0, y1, y2)) + 2)):
            for x in range(max(0, int(min(x0, x1, x2)) - 1), min(n - 1, int(max(x0, x1, x2)) + 2)):
                w1 = ((x + .5 - x0) * (y2 - y0) - (x2 - x0) * (y + .5 - y0)) / d; w2 = ((x1 - x0) * (y + .5 - y0) - (x + .5 - x0) * (y1 - y0)) / d; w0 = 1 - w1 - w2; e = -.03
                if w0 >= e and w1 >= e and w2 >= e:
                    for k in range(A.shape[1]): out[y, x, k] = w0 * A[a, k] + w1 * A[b, k] + w2 * A[c, k]
                    on[y, x] = 1


def noise(p, s, seed=0):
    rng = np.random.default_rng(seed); g = rng.random((32, 32, 32)); q = p * s; i = np.floor(q).astype(int); f = q - i; f = f * f * (3 - 2 * f); r = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                r = r + g[(i[..., 0] + dx) % 32, (i[..., 1] + dy) % 32, (i[..., 2] + dz) % 32] * (f[..., 0] if dx else 1 - f[..., 0]) * (f[..., 1] if dy else 1 - f[..., 1]) * (f[..., 2] if dz else 1 - f[..., 2])
    return r


def cong(x, y, K):
    """Khoảng cách tới đường gấp khúc mượt K (x, y, nửa bề dày). Trả về độ phủ 0..1 (mm mềm)."""
    from scipy.interpolate import PchipInterpolator as PI
    K = np.array(K); q = np.linspace(0, 1, 60); s = np.linspace(0, 1, len(K)); X, Y, W = (PI(s, K[:, i])(q) for i in range(3)); d = np.full(x.shape, 9.)
    for i in range(60): d = np.minimum(d, np.hypot(x - X[i], y - Y[i]) - W[i])
    return d


def ve(B, out, n=1024, nu=False):
    f, u = B.faces['body']; f = np.concatenate([f[:, [0, 1, 2]], f[:, [0, 2, 3]]]); u = np.concatenate([u[:, [0, 1, 2]], u[:, [0, 2, 3]]]); from luoi import normals
    N = normals(B.v, B.faces['body'][0]); idx = f.ravel(); A = np.hstack([B.v[idx], N[idx], B.W[idx][:, [B.order.index('head')]]]); UV = B.vt[u.ravel()].copy(); UV[:, 1] = 1 - UV[:, 1]
    P = np.zeros((n, n, 7)); on = np.zeros((n, n), np.uint8); _rai(UV, np.arange(len(idx)).reshape(-1, 3), A, n, P, on)
    x, y, z = P[..., 0], P[..., 1], P[..., 2]; nz = P[..., 5]; ny = P[..., 4]; hd = P[..., 6] > .3; ax = abs(x); fr = hd & (nz > .05) & (z > 0)
    da = np.array([233, 194, 160.]) / 255; C = np.tile(da, (n, n, 1)); lin = lambda c: np.array([int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)])
    def to(k, c, m=None):
        nonlocal C
        k = np.clip(k, 0, 1); k = k if m is None else np.where(m, k, 0); C = C * (1 - k[..., None]) + C * 0 + k[..., None] * lin(c)
    def nhan(k, c, m=None):   # nhân màu: lớp nhuộm loãng
        nonlocal C
        k = np.clip(k, 0, 1); k = k if m is None else np.where(m, k, 0); C = C * (1 - k[..., None] * (1 - lin(c)))
    E = B.v[np.unique(B.faces['helper-l-eye'][0])].mean(0); L1 = B.v[np.unique(B.faces['helper-l-eyelashes-2'][0])]; L0 = B.v[np.unique(B.faces['helper-l-eyelashes-1'][0])]
    mo = B.mieng; ex, ey = E[0], E[1]; xi, xo = L1[:, 0].min(), L1[:, 0].max()
    g = lambda cx, cy, rx, ry: np.exp(-(((ax - cx) / rx) ** 2 + ((y - cy) / ry) ** 2))
    # nhuộm: hốc mắt, cạnh mũi, gò má, dưới môi, vành tai
    nhan(.36 * g(ex + .002, ey + .010, .017, .0075), '#b8705a', fr); nhan(.30 * g(xi - .004, ey + .003, .007, .014), '#b87a62', fr); nhan(.22 * g(ex + .016, ey - .030, .017, .013), '#d8755c', fr)
    nhan(.20 * g(0, mo[1] - .0145, .013, .0045), '#a86a54', fr); nhan(.26 * g(.0105, mo[1] + .0235, .0055, .0055), '#a85f4c', fr); nhan(.30 * ss(.062, .078, ax) * (z < .10) * hd, '#d98a74')
    nhan(.32 * ss(.0, -.75, ny) * hd * (y < mo[1]), '#b98468')
    # môi
    mx = np.clip(ax / .0225, 0, 1.2); tren = .0078 * (1 - mx ** 2.2) * (1 - .22 * np.exp(-(ax / .0035) ** 2)); duoi = .0094 * (1 - mx ** 2.4); d = y - mo[1] + .0012 * mx ** 2
    m = fr & (mx < 1) & (z > mo[2] - .025); to(.80 * ss(-.001, .0009, tren - d) * ss(-.0004, .0004, d), '#b0584b' if not nu else '#b93f3a', m); to(.62 * ss(-.0012, .0012, duoi + d) * ss(-.0004, .0004, -d), '#c06f5e' if not nu else '#c44a43', m)
    to(.85 * ss(.0012, .0002, abs(d)) * ss(1.06, .9, mx), '#54261f', fr & (z > mo[2] - .025))
    # viền mi trên dày dần về đuôi, mi dưới mảnh, nếp mí
    top = L1[np.argsort(L1[:, 0])]; bx = np.linspace(xi, xo, 7); by = np.array([np.min(L1[abs(L1[:, 0] - q) < .004][:, 1]) for q in bx]); by2 = np.array([np.max(L0[abs(L0[:, 0] - np.clip(q, L0[:, 0].min(), L0[:, 0].max())) < .004][:, 1]) for q in bx])
    k = cong(ax, y, [(q, r + .0004, w) for q, r, w in zip(bx, by, (.0002, .0004, .0006, .0008, .0010, .0010, .0008))] + [(xo + .0045, by[-1] + .0016, .0002)]); to(.96 * ss(.0007, -.0002, k), '#241a1c', fr)
    k = cong(ax, y, [(q, r - .0004, .0002) for q, r in zip(bx[1:], by2[1:])]); to(.45 * ss(.0009, 0, k), '#5a3a33', fr)
    k = cong(ax, y, [(q, r + .0040 + .0006 * np.sin(i), .0002) for i, (q, r) in enumerate(zip(bx[1:], by[1:]))]); to(.42 * ss(.0009, 0, k), '#8a5445', fr)
    # mày kiếm: gốc nhạt, thân đậm, đuôi vút
    K = [(xi - .002, ey + .0165, .0014), (ex - .002, ey + .0200, .0030), (ex + .013, ey + .0248, .0026), (xo + .0095, ey + .0238, .0004)] if not nu else [(xi - .001, ey + .0185, .0006), (ex, ey + .0215, .0013), (ex + .012, ey + .0232, .0012), (xo + .008, ey + .0195, .0002)]
    k = cong(ax, y, K); soi = .75 + .5 * noise(np.stack([ax * 1.0 + y * 1.4, y * .15, x * 0], -1), 900.); to(.92 * ss(.0014, -.0007, k) * np.clip(soi, 0, 1.1) * (.55 + .45 * ss(xi - .002, ex, ax)), '#2a2022', fr)
    # chân tóc: đậm dần vào trong, mép là những sợi tơ
    c, topy, _ = _soc(B); v = P[..., :3] - c; r = np.linalg.norm(v, axis=-1) + 1e-9; el = np.arcsin(np.clip(v[..., 1] / r, -1, 1)); az = np.arctan2(v[..., 0], v[..., 2]); h = chan_toc(az)
    tw = noise(np.stack([az * 1.0, el * .10, az * 0], -1), 46.) * .13 + noise(np.stack([az, el * .2, az * 0], -1), 14.) * .06; to(.97 * ss(-.06, .10, el - h + tw - .11), '#2a242e', hd)
    # tóc mai trước tai
    sm = ss(.022, .0, abs(z - (c[2] + .030 + (y - c[1]) * .10))) * ss(c[1] - .075, c[1] - .02, y) * ss(c[1] + .05, c[1] + .0, y) * (ax > .05); to(.85 * sm * np.clip(.4 + .9 * noise(np.stack([z, y * .1, z * 0], -1), 520.), 0, 1), '#2a242e', hd & (z > c[2] + .004))
    # móng và khớp tay hồng nhẹ
    from scipy.ndimage import distance_transform_edt
    i = distance_transform_edt(on == 0, return_distances=False, return_indices=True); C = C[i[0], i[1]]
    from PIL import Image
    Image.fromarray((np.clip(C, 0, 1) * 255).astype(np.uint8)).save(out, quality=90, method=6)


if __name__ == '__main__':
    from nguoi import CONG_THUC
    k = sys.argv[1] if len(sys.argv) > 1 else 'thanh'; ve(Nguoi(**CONG_THUC[k]), '../du-lieu/mat%s.webp' % ('' if k == 'thanh' else '-' + k), nu=k == 'mac')
