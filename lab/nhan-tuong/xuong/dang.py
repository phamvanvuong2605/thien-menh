"""Dựng tư thế: đặt hông, ngực, đầu, rồi IK cho tay và chân. Mọi phép xoay là xoay toàn cục so với tư thế nghỉ."""
import numpy as np

D = np.pi / 180


def Rx(a): c, s = np.cos(a), np.sin(a); return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
def Ry(a): c, s = np.cos(a), np.sin(a); return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
def Rz(a): c, s = np.cos(a), np.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])


def E(yaw=0, pitch=0, roll=0):
    """độ. yaw dương: quay sang trái nhân vật; pitch dương: cúi tới; roll dương: nghiêng sang phải nhân vật."""
    return Ry(yaw * D) @ Rx(pitch * D) @ Rz(roll * D)


def nz(v): return np.asarray(v, float) / (np.linalg.norm(v) + 1e-12)


def frame(d, n):
    d = nz(d); n = np.asarray(n, float); n = nz(n - (n @ d) * d); return np.stack([d, n, np.cross(d, n)], 1)


def quat(R):
    K = np.array([[R[0, 0] - R[1, 1] - R[2, 2], 0, 0, 0], [R[0, 1] + R[1, 0], R[1, 1] - R[0, 0] - R[2, 2], 0, 0],
                  [R[0, 2] + R[2, 0], R[1, 2] + R[2, 1], R[2, 2] - R[0, 0] - R[1, 1], 0], [R[2, 1] - R[1, 2], R[0, 2] - R[2, 0], R[1, 0] - R[0, 1], R[0, 0] + R[1, 1] + R[2, 2]]]) / 3
    w, v = np.linalg.eigh(K); q = v[:, -1]; return q if q[3] >= 0 else -q


def mat(q):
    x, y, z, w = q; return np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)], [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)], [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]])


def tron(A, Bm, t):
    a, b = quat(A), quat(Bm); b = -b if a @ b < 0 else b; q = a * (1 - t) + b * t; return mat(q / np.linalg.norm(q))


NGON = {  # độ gập (đốt 1, 2, 3) cho từng kiểu bàn tay; ngón cái riêng
    'buong': dict(index=(12, 18, 12), middle=(16, 24, 14), ring=(20, 28, 16), pinky=(22, 30, 18), thumb=(8, 10, 8)),
    'nhe': dict(index=(26, 34, 20), middle=(32, 40, 22), ring=(38, 44, 24), pinky=(42, 46, 26), thumb=(16, 18, 16)),
    'mo': dict(index=(2, 6, 4), middle=(2, 6, 4), ring=(4, 8, 5), pinky=(4, 8, 5), thumb=(0, 4, 4)),
    'nam': dict(index=(62, 82, 45), middle=(66, 86, 48), ring=(70, 86, 48), pinky=(72, 84, 46), thumb=(30, 30, 34)),
    'quyet': dict(index=(-4, 2, 2), middle=(-4, 2, 2), ring=(68, 86, 50), pinky=(70, 86, 50), thumb=(38, 34, 36)),  # kiếm quyết
}


class Xuong:
    def __init__(s, B):
        s.B = B; s.o = B.order; s.p = B.parent; s.h = B.head; s.i = {k: i for i, k in enumerate(B.order)}
        J = B.J; s.J = J; s.tay = {}
        for sd in 'lr':
            f0 = nz(J['middle_01_' + sd] - J['hand_' + sd]); a = nz(J['index_01_' + sd] - J['pinky_01_' + sd])
            n = np.cross(f0, a) * (1 if sd == 'l' else -1)  # pháp tuyến lòng bàn tay (hướng ra từ lòng)
            n = nz(n); a = nz(a - (a @ f0) * f0)
            s.tay[sd] = dict(f=f0, n=n, a=a)
            # khép ngón: góc xòe của từng ngón so với ngón giữa trong tư thế nghỉ
            mid = nz(J['middle_02_' + sd] - J['middle_01_' + sd]); s.tay[sd]['khep'] = {}
            for f in ('index', 'ring', 'pinky'):
                d = nz(J[f + '_02_' + sd] - J[f + '_01_' + sd]); p = lambda v: nz(v - (v @ n) * n); s.tay[sd]['khep'][f] = np.arctan2(np.cross(p(d), p(mid)) @ n, p(d) @ p(mid))
        s.got = {sd: np.array([J['foot_' + sd][0], 0.0, J['foot_' + sd][2] - .055]) for sd in 'lr'}
        s.uc = {sd: np.array([J['ball_' + sd][0], 0.012, J['ball_' + sd][2]]) for sd in 'lr'}

    def ban_chan(s, sd, x, z, yaw=0, pitch=0, cao=0):
        """Vị trí cổ chân và phép xoay bàn chân. pitch>0: nhấc gót, xoay quanh ức bàn chân; pitch<0: chạm gót."""
        R = Ry(yaw * D) @ Rx(pitch * D); a = s.J['foot_' + sd]; piv = s.uc[sd] if pitch >= 0 else s.got[sd]
        base = np.array([x, cao, z]); Y = Ry(yaw * D); goc = np.array([a[0], 0, a[2] + .03])
        return base + Y @ (piv - goc) + R @ (a - piv), R

    def the(s, hong=(0, 0, 0), xoay_hong=(0, 0, 0), nguc=(0, 0, 0), dau=(0, 0, 0), chan=None, tay=None, vai=(0, 0), ngon=('buong', 'buong')):
        n = len(s.o); R = np.repeat(np.eye(3)[None], n, 0); T = np.zeros((n, 3)); I, J = s.i, s.J
        Rp = E(*xoay_hong); Rc = E(*nguc); Rh = E(*dau)
        T[I['Root']] = J['Root']; T[I['pelvis']] = J['pelvis'] + np.asarray(hong, float); R[I['pelvis']] = Rp
        T[I['Root']] = T[I['pelvis']] + (J['Root'] - J['pelvis']); R[I['Root']] = np.eye(3)
        def fk(k, Rk):
            p = s.p[I[k]]; T[I[k]] = T[p] + R[p] @ (s.h[I[k]] - s.h[p]); R[I[k]] = Rk
        # gốc đặt theo hông để FK chạy từ Root
        T[I['Root']] = T[I['pelvis']] - (J['pelvis'] - J['Root'])
        for k, u in (('spine_01', .3), ('spine_02', .65), ('spine_03', 1)):
            fk(k, tron(Rp, Rc, u))
        fk('neck_01', tron(Rc, Rh, .5)); fk('head', Rh)
        for q, sd in enumerate('lr'):
            sg = 1 if sd == 'l' else -1
            fk('clavicle_' + sd, Rc @ Rz(sg * vai[q] * D))
            fk('upperarm_' + sd, R[I['clavicle_' + sd]])
            a, e, w = J['upperarm_' + sd], J['lowerarm_' + sd], J['hand_' + sd]
            t = dict(tay[sd]); A = T[I['upperarm_' + sd]]
            if 'goc' in t:       # góc khớp: vung tới, dang ngang, gập khuỷu, khép cẳng tay (độ)
                th, al, ep, kh = [v * D for v in t['goc']]; al += getattr(s.B, 'dang_tay', 5) * D; yw = Ry(np.arctan2(Rc[0, 2], Rc[2, 2]))
                l1, l2 = np.linalg.norm(e - a), np.linalg.norm(w - e)
                d1 = yw @ np.array([sg * np.sin(al), -np.cos(th) * np.cos(al), np.sin(th) * np.cos(al)])
                d2 = yw @ np.array([-sg * np.sin(kh), -np.cos(th + ep) * np.cos(kh), np.sin(th + ep) * np.cos(kh)])
                t['p'] = A + d1 * l1 + d2 * l2; t['cuc'] = d1 * l1 - (d1 * l1 + d2 * l2) * .5 + 1e-4 * np.array([0, 0, -1])
                t.setdefault('long', yw @ np.array([-sg * .85, -.1, -.45]))
            elif 'nguc' in t:    # gắn theo ngực
                t['p'] = T[I['spine_03']] + Rc @ np.asarray(t['nguc'], float)
            elif 'hong' in t:
                t['p'] = T[I['pelvis']] + Rp @ np.asarray(t['hong'], float)
            for k in ('cuc', 'ngon', 'long', 'luoi'):
                if t.get('theo') and k in t: t[k] = (Rc if t['theo'] == 'nguc' else Rp) @ np.asarray(t[k], float)
            W = np.asarray(t['p'], float)
            Ru, Rl, pe, pw = s.ik(A, W, a, e, w, t['cuc'], np.cross(e - a, w - e))
            R[I['upperarm_' + sd]] = Ru; T[I['lowerarm_' + sd]] = pe; T[I['hand_' + sd]] = pw
            H = s.tay[sd]
            if 'luoi' in t:      # tay cầm kiếm: hướng lưỡi và hướng lòng bàn tay
                N = frame(t['luoi'], t['long']); O = frame(H['a'], H['n'])
            else:
                N = frame(t.get('ngon', Rl @ H['f']), t.get('long', Rl @ H['n'])); O = frame(H['f'], H['n'])
            Rh_ = N @ O.T
            R[I['hand_' + sd]] = Rh_
            # chia đôi độ vặn cổ tay cho cẳng tay
            ax = nz(pw - pe); q0 = quat(Rh_ @ Rl.T); tw = 2 * np.arctan2(q0[:3] @ ax, q0[3]); tw = (tw + np.pi) % (2 * np.pi) - np.pi; c = np.cos(tw * .5); sn = np.sin(tw * .5)
            K = np.array([[0, -ax[2], ax[1]], [ax[2], 0, -ax[0]], [-ax[1], ax[0], 0]]); R[I['lowerarm_' + sd]] = (np.eye(3) + sn * K + (1 - c) * K @ K) @ Rl
            kieu = NGON[t.get('kieu', ngon[q])]
            ngang = np.cross(H['f'], H['n']) * 1.0
            for f in ('index', 'middle', 'ring', 'pinky', 'thumb'):
                acc = Rh_
                if f in H['khep']:
                    q1 = H['khep'][f] * (.35 if t.get('kieu') == 'mo' else .85); m = H['n']; Kn = np.array([[0, -m[2], m[1]], [m[2], 0, -m[0]], [-m[1], m[0], 0]]); acc = Rh_ @ (np.eye(3) + np.sin(q1) * Kn + (1 - np.cos(q1)) * Kn @ Kn)
                for j in range(3):
                    k = f'{f}_0{j + 1}_{sd}'; g = kieu[f][j] * D
                    if f == 'thumb':
                        axr = nz(np.cross(s.h[I[f'thumb_02_{sd}']] - s.h[I[f'thumb_01_{sd}']], -H['n']) * -1 + H['f'] * .55 * (1 if sd == 'l' else 1))
                    else:
                        axr = ngang
                    Kx = np.array([[0, -axr[2], axr[1]], [axr[2], 0, -axr[0]], [-axr[1], axr[0], 0]]); L = np.eye(3) + np.sin(g) * Kx + (1 - np.cos(g)) * Kx @ Kx
                    acc = acc @ L; fk(k, acc)
        for sd in 'lr':
            fk('thigh_' + sd, Rp); c = chan[sd]; F, Rf = s.ban_chan(sd, c['x'], c['z'], c.get('yaw', 0), c.get('pitch', 0), c.get('cao', 0))
            if 'p' in c: F, Rf = np.asarray(c['p'], float), c['R']
            a, e, w = J['thigh_' + sd], J['calf_' + sd], J['foot_' + sd]
            goi = np.asarray(c.get('goi', Ry((c.get('yaw', 0) * .6 + xoay_hong[0] * .4) * D) @ np.array([0, 0, 1.])), float)
            Ru, Rl, pe, pw = s.ik(T[I['thigh_' + sd]], F, a, e, w, goi, np.array([1., 0, 0]), chan=True)
            R[I['thigh_' + sd]] = Ru; T[I['calf_' + sd]] = pe; R[I['calf_' + sd]] = Rl; T[I['foot_' + sd]] = pw; R[I['foot_' + sd]] = Rf
            pt = c.get('pitch', 0); Rb = Ry(c.get('yaw', 0) * D) @ Rx(max(0, pt) * .12 * D) if (pt > 0 and c.get('cao', 0) < .02 and 'p' not in c) else Rf
            fk('ball_' + sd, Rb)
        if 'kiem' in I: R[I['kiem']] = R[I['hand_r']]; T[I['kiem']] = T[I['hand_r']]
        s.canh = max(getattr(s, 'canh', 0), s._du)
        return np.array([quat(r) for r in R]), T

    _du = 0

    def ik(s, A, W, a, e, w, cuc, n0, chan=False):
        l1, l2 = np.linalg.norm(e - a), np.linalg.norm(w - e); d = W - A; L = np.linalg.norm(d); Lm = (l1 + l2) * .9985
        if L > Lm:
            s._du = max(s._du, L - Lm); d = d * Lm / L; L = Lm
        L = max(L, abs(l1 - l2) * 1.05); u = nz(d); cuc = np.asarray(cuc, float); v = cuc - (cuc @ u) * u; v = nz(v) if np.linalg.norm(v) > 1e-6 else nz(np.cross(u, [1, 0, 0]))
        ca = np.clip((l1 * l1 + L * L - l2 * l2) / (2 * l1 * L), -1, 1); pe = A + u * l1 * ca + v * l1 * np.sqrt(1 - ca * ca); pw = A + u * L
        if chan:
            nb = nz(np.cross(v, u))
        else:
            nb = np.cross(pe - A, pw - pe); nb = nz(nb) if np.linalg.norm(nb) > 1e-5 else nz(np.cross(u, v))
        O1, N1 = frame(e - a, n0), frame(pe - A, nb); O2, N2 = frame(w - e, n0), frame(pw - pe, nb)
        return N1 @ O1.T, N2 @ O2.T, pe, pw


def fk_skin(V, W, h, Q, T):
    """Da theo xương (LBS) cho một khung."""
    R = np.stack([mat(q) for q in Q]); t = T - np.einsum('bij,bj->bi', R, h)
    A = np.einsum('vb,bij->vij', W, R); tt = W @ t; return np.einsum('vij,vj->vi', A, V) + tt, A, tt
