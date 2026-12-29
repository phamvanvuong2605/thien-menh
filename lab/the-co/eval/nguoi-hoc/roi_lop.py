"""Người không qua môn đã rời lớp từ lúc nào.   python roi_lop.py <thư mục pkl> <tệp ra>"""
import sys, json, pandas as pd
src, out = sys.argv[1:]
K = ['code_module', 'code_presentation', 'id_student']
s = pd.read_pickle(f'{src}/student.pkl').merge(pd.read_pickle(f'{src}/student_registration.pkl'), on=K)
r = {}
for ten, d in {'tất cả môn': s, 'bỏ CCC và GGG': s[~s.code_module.isin(['CCC', 'GGG'])]}.items():
    k = d[d.final_result.isin(['Fail', 'Withdrawn'])]; u = pd.to_numeric(k.date_unregistration, errors='coerce').astype(float)
    r[ten] = {'khong_qua': len(k), 'da_roi_truoc_ngay': {str(t): round(float((u <= t).mean()), 4) for t in (0, 14, 28, 56, 98, 140, 182)}}
json.dump(r, open(out, 'w'), indent=1, ensure_ascii=False); print(json.dumps(r, ensure_ascii=False))
