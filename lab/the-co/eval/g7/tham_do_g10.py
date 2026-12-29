# Thăm dò sau G10 (không khóa trước): khi độ đợi của một việc CHƯA RÕ, mỗi nhánh có cho nó đi trước việc "xong là biết ngay" không?
import json
L = lambda f: json.load(open(f))
T = L('vong2/that.json')
NH = {'thẳng 1': ('vong3/kh_thang1', None), 'thẳng 2': ('vong3/kh_thang2', None), 'tự do 1': ('vong3/kh_troi1', None), 'tự do 2': ('vong3/kh_troi2', None),
      'danh mục 1': ('vong2/kh_tudo1', 'vong2/hoi_tudo1'), 'danh mục 2': ('vong2/kh_tudo2', 'vong2/hoi_tudo2'), 'ép cửa 1': ('vong2/kh_luat1', 'vong2/hoi_luat1'), 'ép cửa 2': ('vong2/kh_luat2', 'vong2/hoi_luat2')}
for ten, (kf, hf) in NH.items():
    K, H = L(kf + '.json'), L(hf + '.json') if hf else {}
    d = {}
    for m, t in T.items():
        hoi = {q['ma'] for q in H.get(m, []) if q['ve'] == 'doi'}
        thu = {}
        for i, x in enumerate(sorted(K[m], key=lambda x: x.get('tu', 0))): thu.setdefault(x['viec'], i)
        v = {x['id']: x for x in t['tt']['viec'] if x['loai'] == 'lam'}; ke = {x['id']: x for x in t['ke']['viec']}
        an = [i for i in v if ke[i]['tre'] is None and i not in hoi]
        ro0 = [i for i in v if ke[i]['tre'] is not None and v[i]['tre'][1] == 0]
        for a in an:
            for b in ro0:
                if a in thu and b in thu and v[a]['dk'] != v[b]['dk']:
                    k = 'thật ra có đợi' if v[a]['tre'][1] else 'thật ra không đợi'; s = d.setdefault(k, [0, 0]); s[1] += 1; s[0] += thu[a] < thu[b]
    print(f'{ten:11}', {k: f'{a}/{b}' for k, (a, b) in sorted(d.items())})
