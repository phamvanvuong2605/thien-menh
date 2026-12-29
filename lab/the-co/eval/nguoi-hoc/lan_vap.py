"""Khảo sát (không phải nhân quả): sau lần bỏ bài đầu tiên, bài kế tiếp phân đôi số phận tới đâu?
So trong cùng dải nguy cơ đã ước lượng TRƯỚC hạn của bài kế tiếp."""
import sys, json, numpy as np, pandas as pd
src, dt, dp, out = sys.argv[1:]
K = ['khoa', 'dot']
a = pd.read_pickle(f'{src}/assessment.pkl'); sa = pd.read_pickle(f'{src}/student_assessment.pkl')
a = a[a.assessment_type.astype(str) == 'TMA']
a = pd.DataFrame({'khoa': a.code_module.astype(str), 'dot': a.code_presentation.astype(str), 'id': a.id_assessment.astype(int), 'due': a.date.astype(float)})
sa = pd.DataFrame({'id': sa.id_assessment.astype(int), 'sv': sa.id_student.astype(int), 'nop': sa.date_submitted.astype(float)})
d = pd.read_pickle(dt); d = d[~d.khoa.isin(['CCC'])]
sv = d[d.t == 14][K + ['sv', 'qua', 'ra']]
p = pd.read_pickle(dp)[K + ['sv', 't', 'p0']]
ra = []
for (m, q), g in sv.groupby(K):
    A = a[(a.khoa == m) & (a['dot'] == q)].sort_values('due')
    M = sa[sa.id.isin(A.id)].pivot_table(index='sv', columns='id', values='nop').reindex(index=g.sv, columns=A.id)
    ok = (M.values <= A.due.values + 14)
    for i in range(len(g)):
        bo = np.where(~ok[i])[0]
        if not len(bo) or bo[0] + 1 >= len(A): continue
        k = bo[0]; r = g.ra.values[i]; hk = A.due.values[k + 1]
        if r <= hk: continue                                   # đã rời lớp trước hạn kế tiếp
        ra.append((m, q, g.sv.values[i], k + 1, A.due.values[k], hk, bool(ok[i, k + 1]), int(g.qua.values[i]), int(ok[i, :k].sum())))
R = pd.DataFrame(ra, columns=['khoa', 'dot', 'sv', 'bai', 'han', 'han_ke', 'tro_lai', 'qua', 'da_nop'])
R['t'] = (R.han_ke // 14 * 14).clip(14, 210).astype(int); R.loc[R.t == R.han_ke, 't'] -= 14

R = R.merge(p, on=K + ['sv', 't'], how='inner')
R['dai'] = pd.cut(R.p0, [0, .1, .2, .3, .4, .6, 1])
o = R.groupby(['dai', 'tro_lai'], observed=False).qua.agg(['mean', 'size']).unstack().round(3)
print('n =', len(R), ' trở lại ngay bài kế:', round(R.tro_lai.mean(), 3)); print(R.groupby('tro_lai').qua.agg(['mean', 'size'])); print(o.to_string())
json.dump({'n': len(R), 'tro_lai': float(R.tro_lai.mean()), 'qua': R.groupby('tro_lai').qua.mean().to_dict().__repr__(),
           'dai': [[str(i), *map(float, x)] for i, x in zip(o.index, o.values)]}, open(out, 'w'), indent=1)
