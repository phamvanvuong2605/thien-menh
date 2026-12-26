"""Công cụ lưới: surface nets, làm mượt, pháp tuyến, khoảng cách tới lưới."""
import numpy as np


def surface_nets(D, org, h):
    """D: trường khoảng cách (nx,ny,nz), âm ở trong. Trả về đỉnh và mặt tứ giác."""
    s = D < 0
    nx, ny, nz = D.shape
    acc = np.zeros((nx - 1, ny - 1, nz - 1, 3)); cnt = np.zeros((nx - 1, ny - 1, nz - 1))
    I, J, K = np.meshgrid(np.arange(nx - 1), np.arange(ny - 1), np.arange(nz - 1), indexing='ij')
    corners = [(a, b, c) for a in (0, 1) for b in (0, 1) for c in (0, 1)]
    for a in corners:
        for ax in range(3):
            if a[ax]:
                continue
            b = list(a); b[ax] = 1; b = tuple(b)
            da = D[I + a[0], J + a[1], K + a[2]]; db = D[I + b[0], J + b[1], K + b[2]]
            m = (da < 0) != (db < 0)
            t = np.where(m, da / np.where(m, da - db, 1), 0)
            p = np.stack([np.full(da.shape, a[i], float) for i in range(3)], -1)
            p[..., ax] += t
            acc += np.where(m[..., None], p, 0); cnt += m
    act = cnt > 0
    idx = -np.ones(act.shape, int); idx[act] = np.arange(act.sum())
    V = (acc[act] / cnt[act][:, None] + np.stack([I[act], J[act], K[act]], -1)) * h + org
    F = []
    for ax in range(3):
        a1, a2 = [(1, 2), (2, 0), (0, 1)][ax]
        S0 = np.take(s, range(D.shape[ax] - 1), ax); S1 = np.take(s, range(1, D.shape[ax]), ax)
        e = np.argwhere(S0 != S1)
        ok = (e[:, a1] > 0) & (e[:, a2] > 0) & (e[:, a1] < D.shape[a1] - 1) & (e[:, a2] < D.shape[a2] - 1)
        e = e[ok]; flip = S0[tuple(e.T)]
        q = []
        for d1, d2 in ((-1, -1), (0, -1), (0, 0), (-1, 0)):
            c = e.copy(); c[:, a1] += d1; c[:, a2] += d2
            q.append(idx[tuple(c.T)])
        q = np.stack(q, 1); q[~flip] = q[~flip][:, ::-1]
        F.append(q)
    return V, np.concatenate(F)


def edges(F):
    F = np.asarray(F); k = F.shape[1]
    e = np.concatenate([F[:, [i, (i + 1) % k]] for i in range(k)])
    return np.unique(np.sort(e, 1), axis=0)


def smooth(V, F, n=10, lam=.5, mask=None, mu=None):
    e = edges(F); V = V.copy(); N = len(V)
    deg = np.bincount(e.ravel(), minlength=N).astype(float)
    for it in range(n):
        for L in ((lam,) if mu is None else (lam, mu)):
            s = np.zeros_like(V)
            for a in range(3):
                s[:, a] = np.bincount(e[:, 0], V[e[:, 1], a], N) + np.bincount(e[:, 1], V[e[:, 0], a], N)
            d = s / np.maximum(deg, 1)[:, None] - V
            V += d * L * (1 if mask is None else mask[:, None])
    return V


def tris(F):
    F = np.asarray(F)
    return F if F.shape[1] == 3 else np.concatenate([F[:, [0, 1, 2]], F[:, [0, 2, 3]]])


def normals(V, F):
    T = tris(F); n = np.cross(V[T[:, 1]] - V[T[:, 0]], V[T[:, 2]] - V[T[:, 0]])
    N = np.zeros_like(V)
    for i in range(3):
        np.add.at(N, T[:, i], n)
    return N / np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-12)


def compact(V, F, *attrs):
    u, inv = np.unique(np.asarray(F).ravel(), return_inverse=True)
    return (V[u], inv.reshape(np.asarray(F).shape), u, *[a[u] for a in attrs])


class Gan:
    """Tra cứu điểm gần nhất trên một lưới."""
    def __init__(self, V, F):
        import bpy  # nạp mathutils
        from mathutils.bvhtree import BVHTree
        self.V, self.F = V, tris(F)
        self.t = BVHTree.FromPolygons(V.tolist(), self.F.tolist())

    def __call__(self, P):
        from mathutils import Vector
        d = np.empty(len(P)); f = np.empty(len(P), int); q = np.empty((len(P), 3)); s = np.empty(len(P))
        for i, p in enumerate(P):
            v = Vector(p); c, n, j, dist = self.t.find_nearest(v)
            d[i] = dist; f[i] = j; q[i] = c; s[i] = (v - c).dot(n)
        return d, f, q, s

    def bary(self, f, q):
        T = self.F[f]; a, b, c = self.V[T[:, 0]], self.V[T[:, 1]], self.V[T[:, 2]]
        n = np.cross(b - a, c - a); A = np.einsum('ij,ij->i', n, n)
        u = np.einsum('ij,ij->i', np.cross(c - b, q - b), n) / A
        v = np.einsum('ij,ij->i', np.cross(a - c, q - c), n) / A
        B = np.clip(np.stack([u, v, 1 - u - v], 1), 0, 1)
        return T, B / B.sum(1, keepdims=True)

    def carry(self, P, attr):
        d, f, q, s = self(P); T, B = self.bary(f, q)
        return np.einsum('ij,ijk->ik', B, attr[T])


def smin(a, b, k):
    h = np.clip(.5 + .5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def ss(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def bien(F):
    """Các cạnh biên của lưới tứ giác/tam giác."""
    F = np.asarray(F); k = F.shape[1]
    e = np.concatenate([F[:, [i, (i + 1) % k]] for i in range(k)]); e = e[e[:, 0] != e[:, 1]]
    s = np.sort(e, 1); u, c = np.unique(s, axis=0, return_counts=True)
    return u[c == 1]


def vuot_bien(V, F, n=14, lui=2):
    """Vuốt mượt đường biên (cổ, tay áo, gấu) rồi dàn đều vùng sát biên."""
    e = bien(F); V = V.copy(); N = len(V); deg = np.bincount(e.ravel(), minlength=N); on = deg == 2
    for i in range(n):
        for L in (.55, -.50) if i < n - 3 else (.5,):
            s = np.stack([np.bincount(e[:, 0], V[e[:, 1], a], N) + np.bincount(e[:, 1], V[e[:, 0], a], N) for a in range(3)], 1)
            V[on] += L * (s[on] / 2 - V[on])
    m = np.zeros(N); m[on] = 1; E2 = edges(F); band = m.copy()
    for _ in range(4):
        band = np.maximum(band, .75 * np.maximum(np.bincount(E2[:, 0], band[E2[:, 1]], N) > 0, np.bincount(E2[:, 1], band[E2[:, 0]], N) > 0))
    return smooth(V, F, 6, mask=np.where(on, 0, band))
