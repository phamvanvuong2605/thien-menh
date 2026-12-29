"""Câu hỏi: nhịp riêng của một người (họ thường nộp sát hạn cỡ nào) có cho biết lần sau họ nộp lúc nào không,
và cần mấy lần quan sát mới đáng tin hơn nhịp chung? Dữ liệu người thật: OULAD, chỉ các bài do giáo viên chấm (TMA).
Chạy: python3 -I oulad_nhip_rieng.py <thư mục pkl> <kết quả.json>
Không nhân quả. Chỉ đo khả năng báo trước."""
import sys, json, numpy as np, pandas as pd
D, OUT = sys.argv[1], sys.argv[2]
a = pd.read_pickle(D + '/assessment.pkl'); sa = pd.read_pickle(D + '/student_assessment.pkl'); r = pd.read_pickle(D + '/student_registration.pkl')
a = a[(a.assessment_type == 'TMA') & a.date.notna()].copy(); a['date'] = a.date.astype(float)
a = a.sort_values(['code_module', 'code_presentation', 'date']); a['k'] = a.groupby(['code_module', 'code_presentation']).cumcount()
sa = sa[(sa.is_banked.astype(str).isin(['False', '0']))]
m = a.merge(sa[['id_assessment', 'id_student', 'date_submitted', 'score']], on='id_assessment')
m['som'] = m.date - m.date_submitted.astype(float)          # >0: nộp sớm bấy nhiêu ngày; <0: trễ
m = m[m.som.between(-60, 60)].sort_values(['code_module', 'code_presentation', 'id_student', 'k'])
key = ['code_module', 'code_presentation', 'id_student']
kq = {'so_luot': int(len(m)), 'so_nguoi': int(m.groupby(key).ngroups), 'som_phan_vi': m.som.quantile([.1, .25, .5, .75, .9]).tolist(),
      'ty_le_nop_ngay_han_hoac_truoc_1_ngay': float(m.som.between(0, 1).mean()), 'ty_le_tre': float((m.som < 0).mean())}
# Trung vị theo từng bài (độ khó, lịch khóa) được trừ đi, để chỉ còn phần của người.
m['lech'] = m.som - m.groupby('id_assessment').som.transform('median')
m['lech'] = m.lech.clip(-15, 15)
rows = []
for n in range(1, 6):
    g = m.groupby(key)
    past = g.lech.transform(lambda s: s.shift(1).rolling(n, min_periods=n).mean())
    x = m.assign(p=past).dropna(subset=['p'])
    # chia theo người: một nửa để ước hệ số co, một nửa để chấm
    h = pd.util.hash_pandas_object(x.id_student.astype(str), index=False) % 2 == 0
    tr, te = x[h], x[~h]
    b = np.polyfit(tr.p, tr.lech, 1)
    e0 = (te.lech - tr.lech.mean()).abs().mean(); e1 = (te.lech - te.p).abs().mean(); e2 = (te.lech - np.polyval(b, te.p)).abs().mean()
    rows.append({'so_lan_truoc': n, 'n': int(len(te)), 'tuong_quan': float(np.corrcoef(te.p, te.lech)[0, 1]), 'he_so_co': float(b[0]),
                 'sai_so_nhip_chung': float(e0), 'sai_so_nhip_rieng_tho': float(e1), 'sai_so_nhip_rieng_co': float(e2)})
kq['du_bao'] = rows
# Nộp sát hạn có đi với nộp trễ lần sau không?
m['truoc'] = m.groupby(key).som.shift(1); m['tre'] = m.som < 0
z = m.dropna(subset=['truoc'])
kq['tre_lan_sau_theo_lan_truoc'] = [{'khoang': n, 'n': int(q.sum()), 'tre': float(z.tre[q].mean())} for n, q in
    [('trễ', z.truoc < 0), ('đúng ngày hạn hoặc trước 1 ngày', z.truoc.between(0, 1)), ('trước 2–4 ngày', z.truoc.between(2, 4)), ('trước 5 ngày trở lên', z.truoc >= 5)]]
json.dump(kq, open(OUT, 'w'), indent=1, ensure_ascii=False); print(json.dumps(kq, indent=1, ensure_ascii=False))
