"""Mô phỏng vải XPBD: y phục phủ lên khung xương đang chuyển động, trả về độ lệch trong không gian tư thế nghỉ."""
import numpy as np
from numba import njit
from luoi import tris, edges, ss
from dang import mat, quat, fk_skin

SUB = 16


@njit(cache=True, fastmath=True)
def _phap(X, T, N):
    N[:] = 0
    for i in range(len(T)):
        a, b, c = T[i]
        x1, y1, z1 = X[b, 0] - X[a, 0], X[b, 1] - X[a, 1], X[b, 2] - X[a, 2]; x2, y2, z2 = X[c, 0] - X[a, 0], X[c, 1] - X[a, 1], X[c, 2] - X[a, 2]
        n = (y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2)
        for k in range(3):
            N[a, k] += n[k]; N[b, k] += n[k]; N[c, k] += n[k]
    for i in range(len(N)):
        l = (N[i, 0] ** 2 + N[i, 1] ** 2 + N[i, 2] ** 2) ** .5 + 1e-12
        for k in range(3): N[i, k] /= l


@njit(cache=True)
def _cap_gan(X, day, w, X0, luoi_o, bo_qua):
    """Các cặp đỉnh có thể chạm nhau trong khung này (băm không gian)."""
    n = len(X); H = 1 << 15; dau = -np.ones(H, np.int32); ke = -np.ones(n, np.int32); inv = 1.0 / luoi_o
    def h(i, j, k): return (i * 73856093 ^ j * 19349663 ^ k * 83492791) & (H - 1)
    for i in range(n):
        c = h(int(np.floor(X[i, 0] * inv)), int(np.floor(X[i, 1] * inv)), int(np.floor(X[i, 2] * inv))); ke[i] = dau[c]; dau[c] = i
    out = np.empty((n * 40, 2), np.int32); mind = np.empty(n * 40); m = 0
    for i in range(n):
        a, b, c = int(np.floor(X[i, 0] * inv)), int(np.floor(X[i, 1] * inv)), int(np.floor(X[i, 2] * inv))
        for x in range(a - 1, a + 2):
            for y in range(b - 1, b + 2):
                for z in range(c - 1, c + 2):
                    j = dau[h(x, y, z)]
                    while j >= 0:
                        if j > i and (w[i] + w[j]) > 0:
                            d = (X[i, 0] - X[j, 0]) ** 2 + (X[i, 1] - X[j, 1]) ** 2 + (X[i, 2] - X[j, 2]) ** 2
                            if d < luoi_o * luoi_o and m < len(out):
                                r = ((X0[i, 0] - X0[j, 0]) ** 2 + (X0[i, 1] - X0[j, 1]) ** 2 + (X0[i, 2] - X0[j, 2]) ** 2) ** .5
                                g = min(day, r * .9)
                                if r > bo_qua or r < day * 1.4:
                                    dup = False
                                    for q in range(max(0, m - 30), m):
                                        if out[q, 0] == i and out[q, 1] == j: dup = True; break
                                    if not dup:
                                        out[m, 0] = i; out[m, 1] = j; mind[m] = g; m += 1
                        j = ke[j]
    return out[:m], mind[:m]


@njit(cache=True, fastmath=True)
def _khung(X, V, w, T, E, L, cE, ts, T0, T1, bam, C0, C1, sub, dt, g, khi, gio0, gio1, pr, mind, ma_sat, can, san, xa):
    n = len(X); h = dt / sub; N = np.zeros_like(X); Xp = X.copy(); nc = len(C0); cap = np.zeros(8)
    for s in range(sub):
        a = (s + 1) / sub; gx = gio0[0] + (gio1[0] - gio0[0]) * a; gy = gio0[1] + (gio1[1] - gio0[1]) * a; gz = gio0[2] + (gio1[2] - gio0[2]) * a
        _phap(X, T, N)
        for i in range(n):
            Xp[i] = X[i]
            if w[i] == 0:
                for k in range(3): X[i, k] = T0[i, k] + (T1[i, k] - T0[i, k]) * a
                continue
            V[i, 1] -= g * h
            vn = (V[i, 0] - gx) * N[i, 0] + (V[i, 1] - gy) * N[i, 1] + (V[i, 2] - gz) * N[i, 2]
            f = khi * h * (1 + abs(vn)); f = f / (1 + f) * vn
            for k in range(3):
                V[i, k] = (V[i, k] - f * N[i, k]) * (1 - can * h); X[i, k] += V[i, k] * h
            if xa[i] < 9:
                dx, dy, dz = T0[i, 0] + (T1[i, 0] - T0[i, 0]) * a - X[i, 0], T0[i, 1] + (T1[i, 1] - T0[i, 1]) * a - X[i, 1], T0[i, 2] + (T1[i, 2] - T0[i, 2]) * a - X[i, 2]; l = (dx * dx + dy * dy + dz * dz) ** .5
                if l > xa[i]:
                    f = (l - xa[i]) / l * .25; X[i, 0] += dx * f; X[i, 1] += dy * f; X[i, 2] += dz * f
            if bam[i] > 0:
                for k in range(3): X[i, k] += (T0[i, k] + (T1[i, k] - T0[i, k]) * a - X[i, k]) * bam[i]
        for q in range(len(E)):
            i, j = E[q]; ws = w[i] + w[j]
            if ws == 0: continue
            dx, dy, dz = X[i, 0] - X[j, 0], X[i, 1] - X[j, 1], X[i, 2] - X[j, 2]; l = (dx * dx + dy * dy + dz * dz) ** .5 + 1e-12; c = l - L[q]
            if ts[q] == 1 and c > 0 and False: continue
            c = c / (ws + cE[q]) / l
            X[i, 0] -= w[i] * c * dx; X[i, 1] -= w[i] * c * dy; X[i, 2] -= w[i] * c * dz; X[j, 0] += w[j] * c * dx; X[j, 1] += w[j] * c * dy; X[j, 2] += w[j] * c * dz
        for q in range(len(pr)):
            i, j = pr[q]; dx, dy, dz = X[i, 0] - X[j, 0], X[i, 1] - X[j, 1], X[i, 2] - X[j, 2]; d2 = dx * dx + dy * dy + dz * dz; m = mind[q]
            if d2 < m * m and d2 > 1e-14:
                l = d2 ** .5; c = (l - m) / (w[i] + w[j]) / l
                X[i, 0] -= w[i] * c * dx; X[i, 1] -= w[i] * c * dy; X[i, 2] -= w[i] * c * dz; X[j, 0] += w[j] * c * dx; X[j, 1] += w[j] * c * dy; X[j, 2] += w[j] * c * dz
                # ma sát giữa hai lớp vải
                for k in range(3):
                    v1 = X[i, k] - Xp[i, k]; v2 = X[j, k] - Xp[j, k]; u = (v1 + v2) * .5; X[i, k] += (u - v1) * .06 * w[i]; X[j, k] += (u - v2) * .06 * w[j]
        for q in range(nc):
            for k in range(8): cap[k] = C0[q, k] + (C1[q, k] - C0[q, k]) * a
            bx, by, bz = cap[4] - cap[0], cap[5] - cap[1], cap[6] - cap[2]; bb = bx * bx + by * by + bz * bz + 1e-12; rm = max(cap[3], cap[7])
            lx, hx = min(cap[0], cap[4]) - rm, max(cap[0], cap[4]) + rm; ly, hy = min(cap[1], cap[5]) - rm, max(cap[1], cap[5]) + rm; lz, hz = min(cap[2], cap[6]) - rm, max(cap[2], cap[6]) + rm
            for i in range(n):
                if w[i] == 0: continue
                x, y, z = X[i, 0], X[i, 1], X[i, 2]
                if x < lx or x > hx or y < ly or y > hy or z < lz or z > hz: continue
                t = ((x - cap[0]) * bx + (y - cap[1]) * by + (z - cap[2]) * bz) / bb; t = min(1., max(0., t))
                px, py, pz = cap[0] + bx * t, cap[1] + by * t, cap[2] + bz * t; r = cap[3] + (cap[7] - cap[3]) * t; dx, dy, dz = x - px, y - py, z - pz; d2 = dx * dx + dy * dy + dz * dz
                if d2 < r * r and d2 > 1e-12:
                    l = d2 ** .5; u = r / l; X[i, 0], X[i, 1], X[i, 2] = px + dx * u, py + dy * u, pz + dz * u
                    nx, ny, nz = dx / l, dy / l, dz / l
                    # ma sát với thân: kéo theo chuyển động của khớp
                    vx = ((C1[q, 0] - C0[q, 0]) * (1 - t) + (C1[q, 4] - C0[q, 4]) * t) / sub; vy = ((C1[q, 1] - C0[q, 1]) * (1 - t) + (C1[q, 5] - C0[q, 5]) * t) / sub; vz = ((C1[q, 2] - C0[q, 2]) * (1 - t) + (C1[q, 6] - C0[q, 6]) * t) / sub
                    rx, ry, rz = X[i, 0] - Xp[i, 0] - vx, X[i, 1] - Xp[i, 1] - vy, X[i, 2] - Xp[i, 2] - vz; rn = rx * nx + ry * ny + rz * nz
                    X[i, 0] -= (rx - rn * nx) * ma_sat; X[i, 1] -= (ry - rn * ny) * ma_sat; X[i, 2] -= (rz - rn * nz) * ma_sat
        for i in range(n):
            if w[i] > 0 and X[i, 1] < san:
                X[i, 1] = san; X[i, 0] += (Xp[i, 0] - X[i, 0]) * .4; X[i, 2] += (Xp[i, 2] - X[i, 2]) * .4
        for i in range(n):
            for k in range(3): V[i, k] = (X[i, k] - Xp[i, k]) / h
            sp = (V[i, 0] ** 2 + V[i, 1] ** 2 + V[i, 2] ** 2) ** .5
            if sp > 14:
                for k in range(3): V[i, k] *= 14 / sp


class Vai:
    """Tấm áo hoàn chỉnh (thân áo + vạt) dùng để mô phỏng."""
    def __init__(s, B, manh, o):
        off = 0; V, F, W, G = [], [], [], []; s.phan = {}
        for m in manh:
            s.phan[m.ten] = (off, len(m.V)); V.append(m.V); F.append(tris(m.F) + off); W.append(m.W); G.append(m.ghim); off += len(m.V)
        s.B = B; s.V = np.concatenate(V); s.F = np.concatenate(F).astype(np.int32); s.W = np.concatenate(W); g = np.concatenate(G); s.o = o
        s.w = np.where(g >= .985, 0., 1.); s.bam = np.where(g >= .985, 0, np.clip(g, 0, 1) ** 2 * .10)
        s.xa = np.concatenate([m.xa for m in manh])
        e = edges(s.F); E = [e]; L = [np.linalg.norm(s.V[e[:, 0]] - s.V[e[:, 1]], axis=1)]; C = [np.full(len(e), .03)]
        # cạnh chéo của ô vuông mềm hơn: vải chéo sợi rủ đẹp
        soc = set()
        for m in manh:
            if np.asarray(m.F).shape[1] == 4:
                f = np.asarray(m.F) + s.phan[m.ten][0]
                for a, b in np.sort(f[:, [0, 2]], 1): soc.add((a, b))
        C[0][:] = [1.2 if (a, b) in soc else .03 for a, b in np.sort(e, 1)]
        # uốn: hai đỉnh đối diện qua một cạnh chung
        d = {}
        for t in s.F:
            for i in range(3):
                k = (min(t[i], t[(i + 1) % 3]), max(t[i], t[(i + 1) % 3])); d.setdefault(k, []).append(t[(i + 2) % 3])
        b = np.array([v for v in d.values() if len(v) == 2], np.int32); E.append(b); L.append(np.linalg.norm(s.V[b[:, 0]] - s.V[b[:, 1]], axis=1) * o.get('no_uon', 1.0)); C.append(np.full(len(b), o.get('uon', 40.)))
        s.E = np.concatenate(E).astype(np.int32); s.L = np.concatenate(L); s.cE = np.concatenate(C)
        # bắp tay may ôm hơn thân hình khối, để vai không phồng khi buông tay
        k = np.concatenate([getattr(m, 'co', np.ones(len(m.V))) for m in manh]); s.L = s.L * np.minimum(k[s.E[:, 0]], k[s.E[:, 1]])
        rng = np.random.default_rng(5); p = rng.permutation(len(s.E)); s.E, s.L, s.cE = s.E[p], s.L[p], s.cE[p]
        s.cap = s._nang(manh)

    def _nang(s, manh):
        """Khối va chạm: nang thuôn gắn xương, bán kính đo từ quần và thân."""
        B = s.B; I = {k: i for i, k in enumerate(B.order)}; J = B.J; q = s.o['_quan']; out = []
        def do(P, a, b, t0, t1):
            ab = b - a; t = ((P - a) @ ab) / (ab @ ab); m = (t > t0) & (t < t1); d = np.linalg.norm(P[m] - a - t[m, None] * ab, axis=1); return np.percentile(d, 93)
        QV = np.concatenate([m.V for m in q])
        for sd in 'lr':
            S = QV[np.sign(QV[:, 0]) == (1 if sd == 'l' else -1)]; a, b, c = J['thigh_' + sd], J['calf_' + sd], J['foot_' + sd]
            r1, r2 = do(S, a, b, .35, .5), do(S, a, b, .85, 1.0); k = (r2 - r1) / .5; r0 = min(r1 - k * .42, .105)
            out.append((I['thigh_' + sd], a, b, r0, r2, .010)); r3, r4 = do(S, b, c, .10, .3), do(S, b, c, .75, .95); out.append((I['calf_' + sd], b, c, r3, r4, .009))
            t = J['ball_' + sd]; out.append((I['foot_' + sd], c + [0, -.03, -.03], t + [0, .02, .06], .050, .042, .004))
            m = B.v[:13380]
            for x, y, rr in (('upperarm_', 'lowerarm_', 1), ('lowerarm_', 'hand_', 1)):
                a, b = J[x + sd], J[y + sd]; mm = m[B.W[:13380, I[x + sd]] > .55]; out.append((I[x + sd], a, b, min(do(mm, a, b, .3, .5), .055), min(do(mm, a, b, .75, .95), .050), .004))
            out.append((I['hand_' + sd], J['hand_' + sd], J['middle_01_' + sd], .032, .038, .003))
        bd = B.v[:13380]
        for bone, y in (('pelvis', J['thigh_l'][1] + .015), ('pelvis', B.waist - .075), ('spine_01', B.waist + .01), ('spine_02', B.waist + .10), ('spine_03', B.waist + .20)):
            r = bd[(abs(bd[:, 1] - y) < .015) & (abs(bd[:, 0]) < .24) & (B.W[:13380][:, [i for i, k in enumerate(B.order) if 'arm' in k or 'hand' in k]].sum(1) < .3)]
            hx = np.percentile(abs(r[:, 0]), 97); z0, z1 = np.percentile(r[:, 2], [3, 97]); rz = (z1 - z0) / 2; cx = max(hx - rz * .92, .01); zc = (z0 + z1) / 2
            out.append((I[bone], np.array([cx, y, zc]), np.array([-cx, y, zc]), rz, rz, .003))
        return out

    def nang(s, Q, T, dz):
        C = np.zeros((len(s.cap), 8)); R = [mat(q) for q in Q]
        for i, (b, p, q, r0, r1, dy) in enumerate(s.cap):
            C[i, :3] = T[b] + R[b] @ (p - s.B.head[b]); C[i, 4:7] = T[b] + R[b] @ (q - s.B.head[b]); C[i, 3] = r0 + dy; C[i, 7] = r1 + dy; C[i, 2] += dz; C[i, 6] += dz
        return C

    def fk(s, Q, goc):
        B = s.B; T = np.zeros((len(Q), 3)); T[0] = goc; R = [mat(q) for q in Q]
        for i, p in enumerate(B.parent):
            if p >= 0: T[i] = T[p] + R[p] @ (B.head[i] - B.head[p])
        return T

    def chay(s, clip, gio=(0, 0, 0), dao=.5, seed=1):
        """clip: R (f,b,4), T (f,b,3), fps, lap, v. Trả về D (f, đỉnh, 3) trong không gian tư thế nghỉ."""
        B = s.B; f = len(clip['R']); fps = clip['fps']; dt = 1 / fps; o = s.o; v = clip.get('v', 0) or 0; lap = clip['lap']
        Q0 = np.tile([0, 0, 0, 1.], (len(B.order), 1)); g0 = B.head[0]
        ds = []; pre = 26
        for i in range(pre):
            u = ss(0, 1, i / pre); q = Q0 * (1 - u) + clip['R'][0] * np.sign((Q0 * clip['R'][0]).sum(1, keepdims=True) + 1e-9) * u; q /= np.linalg.norm(q, axis=1, keepdims=True); ds.append((q, g0 * (1 - u) + clip['T'][0, 0] * u, v * ss(.3, 1, i / pre), None))
        vong = max(2, int(np.ceil(55 / f)) + 1) if lap else 1
        if not lap:
            ds += [(clip['R'][0], clip['T'][0, 0], 0, None)] * 22
        for k in range(vong):
            for i in range(f): ds.append((clip['R'][i], clip['T'][i, 0], v, (k, i)))
        X = s.V.copy(); Vv = np.zeros_like(X); z = 0; out = np.zeros((vong, f, len(X), 3)); C0 = T0 = None; rng = np.random.default_rng(seed); ph = rng.uniform(0, 6.28, 6)
        gio0 = np.zeros(3)
        for n, (q, goc, vv, luu) in enumerate(ds):
            z += vv * dt; T = s.fk(q, goc); tg, A, tt = fk_skin(s.V, s.W, B.head, q, T); tg[:, 2] += z; C1 = s.nang(q, T, z)
            if n == 0: T0, C0 = tg, C1; X = tg.copy(); continue
            i = luu[1] if luu else 0; u = 2 * np.pi * i / f
            nh = dao * np.array([np.sin(u + ph[0]) + .5 * np.sin(2 * u + ph[1]), 0.1 * np.sin(u + ph[2]), np.sin(u + ph[3]) + .5 * np.sin(3 * u + ph[4])]) if lap else 0
            gio1 = (np.asarray(gio, float) + nh) * ss(8, pre, n)
            pr, md = _cap_gan(X, o.get('day', .0115), s.w, s.V, .024, .034)
            _khung(X, Vv, s.w, s.F, s.E, s.L, s.cE, np.zeros(1 + len(s.E), np.int8), T0, tg, s.bam, C0, C1, SUB, dt, 9.81, o.get('khi', 2.2), gio0, gio1, pr, md, o.get('ma_sat', .25), o.get('can', 1.2), .006, s.xa)
            T0, C0, gio0 = tg, C1, gio1
            if luu:
                P = X.copy(); P[:, 2] -= z; out[luu] = np.linalg.solve(A, (P - tt)[..., None])[..., 0] - s.V
        if lap:
            w = (np.arange(f) / f)[:, None, None]; return s.muot(out[-1] * (1 - w) + out[-2] * w)
        return s.muot(out[0])

    def muot(s, D, n=3):
        """Là phẳng gợn vụn sau mô phỏng: giữ nếp lớn, bỏ nhăn nhỏ hơn hai ô lưới."""
        from scipy.sparse import coo_matrix, diags
        e = edges(s.F); m = len(s.V); A = coo_matrix((np.ones(2 * len(e)), (np.r_[e[:, 0], e[:, 1]], np.r_[e[:, 1], e[:, 0]])), (m, m)).tocsr(); A = diags(1 / np.asarray(A.sum(1)).ravel()) @ A; k = (s.w * .5)[:, None]
        for i in range(len(D)):
            P = D[i]
            for _ in range(n): P = P + k * (A @ P - P)
            D[i] = P
        return D
