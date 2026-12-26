"""Đóng gói hình tượng thành tệp nhị phân cho trình duyệt."""
import json, os
import numpy as np
from luoi import tris, normals, edges, Gan


def gop(M):
    """Gộp các mảnh; mảnh mô phỏng xếp trước để cập nhật từng khung cho gọn."""
    M = sorted(M, key=lambda m: {'vai': 0, 'soi': 1}.get(m.mem, 2))
    V, F, W, UV, MA, off = [], [], [], [], [], 0; sim = 0
    for m in M:
        m.off = off; n = len(m.V); V.append(m.V); F.append(tris(m.F) + off); W.append(m.W); UV.append(m.uv); MA.append(np.full(n, m.mat)); off += n
        if m.mem == 'vai':
            sim = off
    return M, np.concatenate(V), np.concatenate(F), np.concatenate(W), np.concatenate(UV), np.concatenate(MA), sim


def che_khuat(V, F, N, n=28, dist=.30, seed=3):
    """Che khuất môi trường theo đỉnh, bắn tia trong bán cầu."""
    from mathutils import Vector
    g = Gan(V, F); rng = np.random.default_rng(seed); D = rng.normal(size=(n, 3)); D /= np.linalg.norm(D, axis=1, keepdims=True)
    A = np.zeros(len(V))
    for i in range(len(V)):
        o = Vector(V[i] + N[i] * .006); s = 0; k = 0
        for d in D:
            c = d @ N[i]
            if c < 0:
                d = -d; c = -c
            r = g.t.ray_cast(o, Vector(d), dist); k += c
            if r[0] is not None:
                s += c * (1 - r[3] / dist)
        A[i] = 1 - s / k
    e = edges(F)
    for _ in range(2):
        z = np.bincount(e[:, 0], A[e[:, 1]], len(A)) + np.bincount(e[:, 1], A[e[:, 0]], len(A)); q = np.bincount(e.ravel(), minlength=len(A)); A = .5 * A + .5 * z / np.maximum(q, 1)
    return np.clip(A, 0, 1)


def viet(B, M, out, clips=None, co=None, che=True, them=None):
    """clips: {tên: dict(R=(f,b,4) quat toàn cục so với tư thế nghỉ, T=(f,b,3) vị trí khớp, fps, lap, D=(f,sim,3) dư)}"""
    M0 = M; M, V, F, W, UV, MA, sim = gop(M); N = normals(V, F)
    idx = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, idx, 1); w = np.round(w / w.sum(1, keepdims=True) * 255).astype(int); w[:, 0] += 255 - w.sum(1)
    A = che_khuat(V, F, N) if che else np.ones(len(V))
    misc = np.stack([MA, np.round(A * 255).astype(int), np.round(np.concatenate([m.lui for m in M]) * 4000).astype(int), np.concatenate([np.full(len(m.V), 120 if m.ten.startswith('soi_dai') else 0) for m in M])], 1)
    blob, meta = [], {}
    def add(k, a):
        a = np.ascontiguousarray(a); pad = (-sum(len(x) for x in blob)) % 4; blob.append(b'\0' * pad)
        meta[k] = [sum(len(x) for x in blob), a.size, a.dtype.name]; blob.append(a.tobytes())
    lo, hi = V.min(0), V.max(0)
    add('P', np.round((V - lo) / (hi - lo) * 65535).astype(np.uint16)); add('UV', np.round((UV + 1) / 4 * 65535).astype(np.uint16))
    add('BI', idx.astype(np.uint8)); add('BW', w.astype(np.uint8)); add('MISC', misc.astype(np.uint8)); add('I', F.astype(np.uint16) if len(V) < 65536 else F.astype(np.uint32))
    J = dict(dinh=len(V), vai=sim, lo=lo.tolist(), hi=hi.tolist(), xuong=B.order, cha=B.parent, khop=np.round(B.head, 5).tolist(), clip={}, manh=[(m.ten, m.off, len(m.V)) for m in M],
             matTam=np.concatenate([B.v[np.unique(B.faces[f'helper-{s}-eye'][0])].mean(0) for s in 'lr']).round(5).tolist())
    e = B.v[np.unique(B.faces['helper-l-eye'][0])]; J['matR'] = float(np.linalg.norm(e - e.mean(0), axis=1).max())
    J['soi'] = [dict(o=m.off, n=len(m.P), m=m.m, x=B.order.index(m.xuong), P=np.round(m.P, 4).tolist(), w=np.round(m.w, 5).tolist(), d=m.det, k=m.mat, g=getattr(m, 'huong', [0, .2, -1.])) for m in M if m.mem == 'soi']; J['soiN'] = sum(len(m.V) for m in M if m.mem == 'soi')
    if getattr(M0, 'them', None): J.update(M0.them)
    if clips:
        D = np.concatenate([c['D'] for c in clips.values() if c.get('D') is not None]).reshape(-1, sim * 3) if co else None
        if co:
            # Không gian nếp vải: phân tích thành phần chính, mỗi khung chỉ còn co số
            mu = D.mean(0); X = D - mu; C = X @ X.T; ev, U = np.linalg.eigh(C); K = min(co, len(D)); U = U[:, ::-1][:, :K]; S = np.sqrt(np.maximum(ev[::-1][:K], 1e-12))
            Bas = (X.T @ U) / S; Cof = U * S; sc = np.abs(Bas).max(0); err = np.sqrt(((X - Cof @ Bas.T) ** 2).reshape(len(D), -1, 3).sum(-1)); J['saiSo'] = [float(err.mean()), float(np.percentile(err, 99))]
            ms = float(np.abs(mu).max()) or 1; add('MU', np.round(mu / ms * 32767).astype(np.int16)); add('BAS', np.round(Bas / sc * 127).T.astype(np.int8)); J['coSo'] = dict(K=K, ms=ms, sc=(sc / 127).tolist())
            i = 0
        for k, c in clips.items():
            f = len(c['R']); J['clip'][k] = dict(khung=f, fps=c['fps'], lap=bool(c.get('lap')), moc=c.get('moc', {}))
            add('R_' + k, np.round(c['R'] * 32767).astype(np.int16)); add('T_' + k, np.round(c['T'][:, :1] * 8000).astype(np.int16))
            if co:
                q = Cof[i:i + f]; i += f; add('C_' + k, q.astype(np.float32))
    if them:
        J.update(them)
    J['bo'] = meta; os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out + '.bin', 'wb').write(b''.join(blob)); json.dump(J, open(out + '.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    return J, sum(len(x) for x in blob)
