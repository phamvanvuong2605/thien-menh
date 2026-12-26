"""Thân nhân vật: lưới nền MPFB2 (CC0) + các target tạo hình.

Trục: x sang trái nhân vật, y lên cao, z ra trước mặt. Đơn vị mét.
"""
import gzip, json, os
import numpy as np

MPFB = os.environ.get('MPFB_DATA', '/home/user/makehumancommunity/mpfb2/src/mpfb/data')
SCALE = 0.1  # lưới gốc tính bằng decimet


def load_obj():
    v, vt, faces, fuv, groups, cur = [], [], [], [], [], ''
    for line in open(f'{MPFB}/3dobjs/base.obj'):
        p = line.split()
        if not p:
            continue
        if p[0] == 'v':
            v.append([float(x) for x in p[1:4]])
        elif p[0] == 'vt':
            vt.append([float(x) for x in p[1:3]])
        elif p[0] == 'g':
            cur = p[1]
        elif p[0] == 'f':
            q = [t.split('/') for t in p[1:]]
            faces.append([int(t[0]) - 1 for t in q])
            fuv.append([int(t[1]) - 1 for t in q])
            groups.append(cur)
    return np.array(v), np.array(vt), faces, fuv, groups


def target(name):
    out_i, out_d = [], []
    for line in gzip.open(f'{MPFB}/targets/{name}.target.gz', 'rt'):
        p = line.split()
        if len(p) == 4 and p[0].isdigit():
            out_i.append(int(p[0])); out_d.append([float(x) for x in p[1:]])
    return np.array(out_i, int), np.array(out_d, float).reshape(-1, 3)


def shaped(recipe):
    """recipe: danh sách (tên target, trọng số). Trả về đỉnh đã tạo hình (m)."""
    v, vt, faces, fuv, groups = load_obj()
    v = v.copy()
    for name, w in recipe:
        names = [name] if '*' not in name else [name.replace('*', s) for s in 'lr']
        for n in names:
            i, d = target(n)
            v[i] += d * w
    return v * SCALE, vt, faces, fuv, groups


def ranges(name):
    g = json.load(open(f'{MPFB}/mesh_metadata/basemesh_vertex_groups.json'))[name]
    return np.concatenate([np.arange(a, b + 1) for a, b in g])


def rig(verts, which='game_engine'):
    """Vị trí khớp lấy theo tâm các khối joint-*, nên luôn khớp với thân đã tạo hình."""
    r = json.load(open(f'{MPFB}/rigs/standard/rig.{which}.json'))
    r = r.get('bones', r)

    def pt(e):
        s = e.get('strategy')
        if s == 'CUBE':
            return verts[ranges(e['cube_name'])].mean(0)
        if s == 'VERTEX':
            return verts[e['vertex_index']]
        if s == 'MEAN':
            return verts[e['vertex_indices']].mean(0)
        x, y, z = e['default_position']
        return np.array([x, z, -y])
    order, done = [], set()
    while len(order) < len(r):
        for k, b in r.items():
            if k not in done and (not b['parent'] or b['parent'] in done):
                order.append(k); done.add(k)
    head = np.array([pt(r[k]['head']) for k in order])
    tail = np.array([pt(r[k]['tail']) for k in order])
    parent = [order.index(r[k]['parent']) if r[k]['parent'] else -1 for k in order]
    return order, parent, head, tail


def weights(order, n, which='game_engine'):
    w = json.load(open(f'{MPFB}/rigs/standard/weights.{which}.json'))['weights']
    W = np.zeros((n, len(order)))
    for b, lst in w.items():
        if b in order:
            for i, x in lst:
                W[i, order.index(b)] = x
    s = W.sum(1, keepdims=True)
    W[s[:, 0] == 0, 0] = 1
    return W / np.maximum(W.sum(1, keepdims=True), 1e-9)
