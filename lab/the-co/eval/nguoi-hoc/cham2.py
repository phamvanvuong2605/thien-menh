"""G3 bản 2: cấu trúc dùng như luật, chấm trên môn chưa từng thấy. Kèm khảo sát lần vấp đầu.

    python cham2.py <dt.pkl> <kq.json>
"""
import sys, json
import numpy as np, pandas as pd
from concurrent.futures import ProcessPoolExecutor
from sklearn.ensemble import HistGradientBoostingClassifier as H
from sklearn.metrics import roc_auc_score as auc, brier_score_loss as brier

df = pd.read_pickle(sys.argv[1]); df = df[df.khoa != 'CCC']
V = [c for c in df if c.startswith('v_')]
L = ['c_can', 'c_mat', 'c_duoc', 'c_bo']
# Luật không học: điểm vẫn làm được (coi chưa có bài là 60) trừ mức cần có ở phần còn lại, trừ phần đã bỏ.
df['luat'] = df.v_tb.fillna(60) / 100 - df.c_can.clip(-1, 2) - df.c_mat

def mot(t):
    d = df[(df.t == t) & df.con]; o = []
    for kh in sorted(d.khoa.unique()):
        a, b = d[d.khoa != kh], d[d.khoa == kh]
        f = lambda cols, s: H(max_iter=200, learning_rate=0.05, max_leaf_nodes=15, min_samples_leaf=60, l2_regularization=1, random_state=s).fit(a[cols], a.qua).predict_proba(b[cols])[:, 1]
        o.append(pd.DataFrame({'khoa': kh, 'dot': b['dot'], 'sv': b.sv, 't': t, 'y': b.qua, 'p0': np.mean([f(V, s) for s in range(2)], 0),
                               'p1': np.mean([f(V + L, s) for s in range(2)], 0), 'luat': b.luat}))
    o = pd.concat(o); r = {'t': t}
    def tb(g, c): return np.average([auc(x.y, x[c]) for _, x in g.groupby('khoa')], weights=[len(x) for _, x in g.groupby('khoa')])
    for ten, g in (('all', o), ('nguy', o[o.p0 < 0.4])):
        r[ten] = {'n': len(g), 'qua': g.y.mean(), **{c: tb(g, c) for c in ('p0', 'p1', 'luat')}}
    r['brier'] = [brier(o.y, o.p0), brier(o.y, o.p1)]
    g = o[o.p0 < 0.4]
    r['theo_mon'] = {k: auc(x.y, x.p1) - auc(x.y, x.p0) for k, x in g.groupby('khoa')}
    rng = np.random.default_rng(t); kc = []
    ds = [x.reset_index(drop=True) for _, x in g.groupby('khoa')]; w = [len(x) for x in ds]
    for _ in range(200):
        h = []
        for x in ds:
            z = x.iloc[rng.integers(0, len(x), len(x))]
            h.append(auc(z.y, z.p1) - auc(z.y, z.p0) if 0 < z.y.sum() < len(z) else 0)
        kc.append(np.average(h, weights=w))
    r['kc'] = list(np.percentile(kc, [2.5, 97.5]))
    return r, o

if __name__ == '__main__':
    with ProcessPoolExecutor(4) as ex: k = list(ex.map(mot, sorted(df.t.unique())))
    pd.concat([x[1] for x in k]).to_pickle(sys.argv[1].replace('.pkl', '_p2.pkl'))
    r = [x[0] for x in k]; json.dump(r, open(sys.argv[2], 'w'), indent=1, default=float)
    for x in r:
        a, n = x['all'], x['nguy']
        print(f"{x['t']:4d} all vet {a['p0']:.3f} +luat {a['p1']:.3f} luat-khong-hoc {a['luat']:.3f} | nguy n={n['n']} qua={n['qua']:.2f} vet {n['p0']:.3f} +luat {n['p1']:.3f} khong-hoc {n['luat']:.3f} d={n['p1']-n['p0']:+.3f} [{x['kc'][0]:+.3f},{x['kc'][1]:+.3f}] brier {x['brier'][0]:.3f}->{x['brier'][1]:.3f} ", {a: round(b, 3) for a, b in x['theo_mon'].items()})
