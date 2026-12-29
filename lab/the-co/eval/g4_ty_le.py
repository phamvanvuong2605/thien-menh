"""G4 bổ sung sau phản biện: sai số đo tính theo TỶ LỆ với dao động của chính hệ (0,25; 0,5; 1 lần)."""
import sys, json, numpy as np
from concurrent.futures import ProcessPoolExecutor
import g4_dang_duong as g
def sd_he(sig):
    X, _ = g.chay('yen', 60, sig, 0, 2000, np.random.default_rng(1)); return float(X.std(0).mean())
def f(c):
    N, sig, k = c; s = sd_he(sig); r = g.mot((N, sig, k * s)); return {**r, 'ty_le': k, 'sd_he': s}
if __name__ == '__main__':
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(f, [(N, s, k) for N in (60, 200) for s in (0.05, 0.15) for k in (0, 0.25, 0.5, 1)][::-1]))[::-1]
    json.dump(R, open(sys.argv[1], 'w'), indent=1)
    for r in R: print(r['N'], r['nhieu_he'], 'sai số/dao động', r['ty_le'], 'tốt nhất', round(max(r['phuong_sai'][0], r['tu_tuong_quan'][0]), 2))
