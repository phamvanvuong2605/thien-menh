"""Gộp thân, khớp, trọng số và các số đo cần cho việc may áo."""
import numpy as np
import than
from luoi import Gan, compact, normals, ss

NAM = [('macrodetails/asian-male-young', 1),
       ('macrodetails/height/male-young-averagemuscle-averageweight-maxheight', .55),
       ('macrodetails/proportions/male-young-averagemuscle-averageweight-idealproportions', .6),
       ('torso/torso-vshape-incr', .15), ('hands/*-hand-scale-incr', .7),
       # gương mặt: xương thanh, hàm gọn, mắt dài, sống mũi rõ
       ('head/head-oval', .5), ('head/head-scale-horiz-decr', .35), ('head/head-fat-decr', .45), ('chin/chin-width-decr', .55),
       ('chin/chin-triangle', .35), ('chin/chin-prominent-incr', .3), ('cheek/*-cheek-bones-incr', .35),
       ('cheek/*-cheek-volume-decr', .35), ('eyes/*-eye-scale-incr', .95), ('eyes/*-eye-corner2-up', .5),
       ('eyes/*-eye-corner1-down', .25), ('nose/nose-scale-horiz-decr', .5), ('nose/nose-hump-decr', .3),
       ('mouth/mouth-scale-horiz-decr', .25), ('neck/neck-scale-horiz-decr', .25), ('neck/measure-neck-height-incr', .25)]


# Mặc Vũ: cùng xưởng, khác công thức. Mặt thon, mắt dài, vai nhỏ.
NU = [('macrodetails/asian-female-young', 1),
      ('macrodetails/height/female-young-averagemuscle-averageweight-maxheight', .35),
      ('macrodetails/proportions/female-young-averagemuscle-averageweight-idealproportions', .6),
      ('hands/*-hand-scale-incr', .35), ('head/head-oval', .6), ('head/head-scale-horiz-decr', .25), ('head/head-fat-decr', .35), ('chin/chin-width-decr', .6), ('chin/chin-triangle', .45),
      ('cheek/*-cheek-bones-incr', .25), ('eyes/*-eye-scale-incr', 1.0), ('eyes/*-eye-corner2-up', .6), ('eyes/*-eye-corner1-down', .2), ('nose/nose-scale-horiz-decr', .55), ('nose/nose-hump-decr', .4),
      ('mouth/mouth-scale-horiz-decr', .3), ('neck/neck-scale-horiz-decr', .3), ('neck/measure-neck-height-incr', .3)]
CONG_THUC = {'thanh': dict(recipe=NAM), 'mac': dict(recipe=NU, cao=1.67, than_gon=.04, chan_dai=1.05, dang_tay=8)}


class Nguoi:
    def __init__(self, recipe=NAM, dau=1.11, cao=1.76, chan_dai=1.055, than_gon=.15, dang_tay=5):
        self.dang_tay = dang_tay
        from luoi import Gan
        v, vt, faces, fuv, groups = than.shaped(recipe)
        # chân dài hơn, thân gọn hơn: tỉ lệ dáng đứng thanh mà vẫn là người thật
        c0 = v[than.ranges('body')]; y0 = c0[:, 1].min(); H = c0[:, 1].max() - y0; u = (v[:, 1] - y0) / H
        v[:, 1] = y0 + H * np.interp(u, [-.2, 0, .47, .84, 1.2], [-.2, 0, .47 * chan_dai, .47 * chan_dai + .37 * .965, .47 * chan_dai + .37 * .965 + .36])
        g = .5 + .5 * np.tanh((u - .50) / .05); v[:, 0] = np.where(np.abs(v[:, 0]) < .30 * H, v[:, 0] * (1 - than_gon * g), v[:, 0] - np.sign(v[:, 0]) * .30 * H * than_gon * g)
        order, parent, head, tail = than.rig(v)
        # đầu to nhẹ để đọc được ở góc camera thật
        W = than.weights(order, len(v))
        c = head[order.index('head')]; hw = W[:, order.index('head')][:, None]
        v = v + (v - c) * (dau - 1) * hw
        order, parent, head, tail = than.rig(v)
        b = v[than.ranges('body')]; y0, y1 = b[:, 1].min(), b[:, 1].max(); k = cao / (y1 - y0)
        for a in (v, head, tail):
            a[:, 1] -= y0; a *= k
        # xương phụ cho kiếm: đi theo tay phải, trình duyệt đổi chỗ khi tra kiếm vào vỏ
        order = order + ['kiem']; r = order.index('hand_r'); parent = list(parent) + [r]; head = np.vstack([head, head[r]]); tail = np.vstack([tail, tail[r]]); W = np.hstack([W, np.zeros((len(W), 1))])
        self.cao = cao
        self.v, self.vt, self.W = v, vt, W
        self.order, self.parent, self.head, self.tail = order, parent, head, tail
        self.J = {k: head[i] for i, k in enumerate(order)}; self.T = {k: tail[i] for i, k in enumerate(order)}
        gm = [i for i, k in enumerate(groups) if k == 'joint-mouth']; self.mieng = v[np.unique(np.concatenate([faces[i] for i in gm]))].mean(0)
        self.faces = {}
        for name in set(groups):
            if name.startswith('joint'):
                continue
            q = [(f, u) for f, u, gg in zip(faces, fuv, groups) if gg == name]
            self.faces[name] = (np.array([f if len(f) == 4 else f + [f[2]] for f, _ in q]),
                                np.array([u if len(u) == 4 else u + [u[2]] for _, u in q]))
        bf = self.faces['body'][0]
        dom = W.argmax(1)
        tors = [order.index(k) for k in ('Root', 'pelvis', 'spine_01', 'spine_02', 'spine_03', 'clavicle_l', 'clavicle_r', 'neck_01', 'thigh_l', 'thigh_r')]
        m = np.isin(dom[bf], tors).all(1)
        self.torso_gan = Gan(v, bf[m]); self.than_gan = Gan(v, bf)
        # khe môi: chỗ lõm sâu nhất giữa hai môi trên đường giữa mặt
        from mathutils import Vector
        ys = np.arange(self.mieng[1] - .058, self.mieng[1] - .030, .0008); zz = [(lambda r: r[0][2] if r[0] is not None else 9)(self.than_gan.t.ray_cast(Vector((.0005, y, .5)), Vector((0, 0, -1)))) for y in ys]; q = int(np.argmin(zz)); self.mieng = np.array([0, ys[q], zz[q]])
        self.waist = self.J['spine_01'][1] + .035
        ring = v[than.ranges('body')]; ring = ring[(abs(ring[:, 1] - self.waist) < .02) & (abs(ring[:, 0]) < .25)]
        self.eo = (ring[:, 0].max(), (ring[:, 2].max() - ring[:, 2].min()) / 2, (ring[:, 2].max() + ring[:, 2].min()) / 2)

    def spine_z(self, y):
        k = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head']
        return np.interp(y, [self.J[a][1] for a in k], [self.J[a][2] for a in k])

    def skin(self, P, exclude=()):
        """Trọng số xương cho điểm trên áo, lấy từ da gần nhất."""
        d, f, q, s = self.than_gan(P); T, Bc = self.than_gan.bary(f, q)
        W = np.einsum('ij,ijk->ik', Bc, self.W[T]); return W / W.sum(1, keepdims=True)


if __name__ == '__main__':
    B = Nguoi(); print('cao', round(B.cao, 3), 'eo', np.round(B.waist, 3), np.round(B.eo, 3))
    head_h = B.cao - B.v[(B.W[:, B.order.index('head')] > .5) & (np.arange(len(B.v)) < 13380)][:, 1].min()
    print('số đầu', np.round(B.cao / head_h, 2));  print({k: B.J[k].round(3).tolist() for k in ('neck_01', 'upperarm_l', 'lowerarm_l', 'hand_l', 'thigh_l', 'calf_l', 'foot_l')})
