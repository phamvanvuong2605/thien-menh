"""G2 và G3 trên người học thật. Dựng bằng khóa 2013, chấm trên khóa 2014.

    python cham.py <dt.pkl> <kq.json>
"""
import sys, json
import numpy as np, pandas as pd
from concurrent.futures import ProcessPoolExecutor
from sklearn.ensemble import HistGradientBoostingClassifier as H
from sklearn.metrics import roc_auc_score as auc, brier_score_loss as brier

df = pd.read_pickle(sys.argv[1])
df = df[df.khoa != 'CCC']             # CCC không theo luật 40 điểm (xem 02_KET_QUA), và không có khóa 2013
V = [c for c in df if c.startswith('v_')]; Cc = [c for c in df if c.startswith('c_')]
NGUONG = 0.40                       # nhóm nguy cơ: xác suất qua < 40% theo mô hình chỉ có dấu vết

def mot(t):
    d = df[(df.t == t) & df.con]
    a, b = d[d['dot'].str.startswith('2013')], d[d['dot'].str.startswith('2014')]
    f = lambda cols, s: H(max_iter=200, learning_rate=0.05, max_leaf_nodes=15, min_samples_leaf=60, l2_regularization=1, random_state=s).fit(a[cols], a.qua)
    p0 = np.mean([f(V, s).predict_proba(b[V])[:, 1] for s in range(3)], 0)
    p1 = np.mean([f(V + Cc, s).predict_proba(b[V + Cc])[:, 1] for s in range(3)], 0)
    y = b.qua.values; ng = p0 < NGUONG
    rng = np.random.default_rng(t); kc = []
    yi, a0, a1 = y[ng], p0[ng], p1[ng]
    for _ in range(400):
        i = rng.integers(0, len(yi), len(yi))
        if 0 < yi[i].sum() < len(i): kc.append(auc(yi[i], a1[i]) - auc(yi[i], a0[i]))
    toan = df[(df.t == t) & df['dot'].str.startswith('2014')]
    hong = toan[toan.qua == 0]
    return {'t': t, 'n': int(len(b)), 'auc_vet': auc(y, p0), 'auc_cau_truc': auc(y, p1), 'brier_vet': brier(y, p0), 'brier_cau_truc': brier(y, p1),
            'n_nguy': int(ng.sum()), 'qua_nguy': float(yi.mean()), 'auc_nguy_vet': auc(yi, a0), 'auc_nguy_ct': auc(yi, a1),
            'hieu': float(np.mean(kc)), 'kc': [float(x) for x in np.percentile(kc, [2.5, 97.5])],
            # phần trọng số quá trình chưa định, và khi tính cả bài thi cuối kỳ (bằng nửa điểm chung cuộc)
            'con_qt': float(b.c_con.mean()), 'con_ca_thi': float((b.c_con.mean() + 1) / 2),
            # trong những người rốt cuộc không qua: còn bao nhiêu người vẫn đang ở lớp và chưa hết đường
            'con_voi_toi': float((hong.con & (hong.c_can <= 1)).mean()), 'con_o_lop': float(hong.con.mean()),
            '_p': pd.DataFrame({'t': t, 'khoa': b.khoa.values, 'dot': b['dot'].values, 'sv': b.sv.values, 'p0': p0, 'p1': p1, 'qua': y})}

if __name__ == '__main__':
    with ProcessPoolExecutor(4) as ex: r = list(ex.map(mot, sorted(df.t.unique())))
    pd.concat([x.pop('_p') for x in r]).to_pickle(sys.argv[1].replace('.pkl', '_p.pkl'))
    json.dump(r, open(sys.argv[2], 'w'), indent=1, default=float)
    k = pd.DataFrame(r); k['kc'] = k.kc.map(lambda x: f'[{x[0]:.3f},{x[1]:.3f}]')
    print(k.round(3).to_string())
