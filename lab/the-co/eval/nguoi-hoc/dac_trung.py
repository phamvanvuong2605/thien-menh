"""Dựng đặc trưng theo ngày từ OULAD (Kuzilek, Hlosta & Zdrahal 2017, CC BY 4.0).

    python dac_trung.py <thư mục .pkl> <tệp ra>

Dữ liệu gốc không nằm trong kho này. Xem README để tải lại.
DẤU VẾT: chỉ những gì người học đã để lại (điểm, bài đã nộp, lượt bấm, độ trễ).
CẤU TRÚC: luật của khóa học đặt lên dấu vết ấy (trọng số, hạn, phần còn lại).
"""
import sys
import warnings
import numpy as np, pandas as pd
warnings.filterwarnings("ignore")

src, out = sys.argv[1:]
K = ['code_module', 'code_presentation']
rd = lambda n: pd.read_pickle(f'{src}/{n}.pkl')
num = lambda s: pd.to_numeric(s, errors='coerce').astype(float)

a = rd('assessment'); a['date'] = num(a.date); a['weight'] = num(a.weight)
st = rd('student'); reg = rd('student_registration')
sa = rd('student_assessment'); co = rd('course')
for d in (a, st, reg, co):
    for c in K: d[c] = d[c].astype(str)
reg['ra'] = num(reg.date_unregistration)
st = st.merge(reg[K + ['id_student', 'ra']], on=K + ['id_student'])
st['id_student'] = st.id_student.astype(int)
st['qua'] = st.final_result.astype(str).isin(['Pass', 'Distinction']).astype(int)
st = st[st.code_module != 'GGG'].reset_index(drop=True)   # GGG: trọng số bài bằng 0
sa['score'] = num(sa.score); sa['nop'] = num(sa.date_submitted)
sa['id_student'] = sa.id_student.astype(int); sa['id_assessment'] = sa.id_assessment.astype(int)
a['id_assessment'] = a.id_assessment.astype(int)
qt = a[a.assessment_type.astype(str) != 'Exam'].copy()

v = rd('student_vle')
v = pd.DataFrame({'m': v.code_module.astype(str).astype('category'), 'p': v.code_presentation.astype(str).astype('category'),
                  's': v.id_student.astype(int), 'd': num(v.date).astype('int16'), 'c': num(v.sum_click).astype('int32')})
v = v.groupby(['m', 'p', 's', 'd'], observed=True).c.sum().reset_index()

rows = []
for (mo, pr), g in st.groupby(K):
    A = qt[(qt.code_module == mo) & (qt.code_presentation == pr)].sort_values('date')
    ids = g.id_student.values; pos = {s: i for i, s in enumerate(ids)}; n = len(ids)
    L = int(num(co[(co.code_module == mo) & (co.code_presentation == pr)].module_presentation_length).iloc[0])
    S = np.full((n, len(A)), np.nan); D = np.full((n, len(A)), np.nan)
    ix = {x: i for i, x in enumerate(A.id_assessment)}
    z = sa[sa.id_assessment.isin(ix)]
    z = z[z.id_student.isin(pos)]
    r = z.id_student.map(pos).values; c = z.id_assessment.map(ix).values
    S[r, c] = z.score.values; D[r, c] = z.nop.values
    W = A.weight.values; W = W / W.sum(); due = A.date.values
    C = np.zeros((n, L + 60), dtype='int32')
    vv = v[(v.m == mo) & (v.p == pr)]; vv = vv[vv.s.isin(pos) & (vv.d < L)]
    C[vv.s.map(pos).values, vv.d.values + 30] = vv.c.values
    cuoi = np.nansum(S * W, axis=1)
    for t in range(14, 211, 14):
        con = ~(g.ra.values <= t)
        nop = (D <= t)                                   # đã nộp tới ngày t
        sc = np.where(nop, S, np.nan)
        k = nop.sum(1)
        with np.errstate(all='ignore'):
            tb = np.nanmean(sc, axis=1); last = np.nanmax(np.where(nop, D, np.nan), axis=1)
            tre = np.nanmean(np.where(nop, D - due, np.nan), axis=1)
        U = C[:, :t + 31]
        hd = np.where(U.any(1), t - (U.shape[1] - 1 - np.argmax(U[:, ::-1] > 0, axis=1) - 30), 999)
        diem_cuoi = np.array([sc[i, np.where(nop[i])[0][-1]] if k[i] else np.nan for i in range(n)])
        qua_han = due <= t
        duoc = np.nansum(sc * W, axis=1)
        # chưa nộp mà đã quá hạn hơn 14 ngày: coi như mất. Trong 14 ngày: còn có thể nộp muộn.
        mat = ((~nop) & (due <= t - 14)[None, :]) @ W
        conlai = ((~nop) & (due > t - 14)[None, :]) @ W
        can = np.where(conlai > 1e-9, (40 - duoc) / np.maximum(conlai, 1e-9), np.where(duoc >= 40, 0, 999)) / 100
        sau = np.where(due > t)[0]
        bo = ((~nop) & qua_han[None, :]).sum(1)
        rows.append(pd.DataFrame({
            'khoa': f'{mo}', 'dot': pr, 'sv': ids, 't': t, 'con': con, 'qua': g.qua.values, 'ra': g.ra.values, 'cuoi': cuoi,
            'v_so_nop': k, 'v_tb': tb, 'v_diem_cuoi': diem_cuoi, 'v_tre': tre, 'v_tu_nop': np.where(k > 0, t - last, 999),
            'v_bam7': U[:, -7:].sum(1), 'v_bam28': U[:, -28:].sum(1), 'v_bam': U.sum(1),
            'v_ngay28': (U[:, -28:] > 0).sum(1), 'v_ngay': (U > 0).sum(1), 'v_im': hd, 'v_lan_truoc': num(g.num_of_prev_attempts).values,
            'c_mat': mat, 'c_con': conlai, 'c_duoc': duoc, 'c_can': np.clip(can, -1, 5), 'c_bo': bo,
            'c_ti_le_nop': k / max(1, qua_han.sum()), 'c_ke_ngay': due[sau[0]] - t if len(sau) else 999,
            'c_ke_nang': W[sau[0]] if len(sau) else 0, 'c_so_con': len(sau), 'c_tien_trinh': t / L}))
df = pd.concat(rows, ignore_index=True)
df.to_pickle(out)
g = df[df.t == 14]
print('Kiểm quy tắc 40 điểm: tỷ lệ qua theo điểm quá trình cuối cùng (người không rút)')
h = g[g.ra.isna()]
print(h.groupby(pd.cut(h.cuoi, [-1, 10, 20, 30, 40, 50, 60, 80, 100])).qua.agg(['mean', 'size']).round(3).to_string())
