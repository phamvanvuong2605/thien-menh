"""G4: dấu hiệu 'sắp chuyển' (phương sai, tự tương quan tăng) có dùng được ở cỡ dữ liệu đời người?

Ba thế giới:
  gay     hệ trôi dần tới điểm gãy (fold), dữ liệu dừng ngay TRƯỚC khi gãy
  yen     cùng hệ, không trôi
  troi    trôi đều nhưng tuyến tính, không có điểm gãy nào
Hỏi: chọn ngưỡng để báo nhầm 10% trên 'yen', bao nhiêu phần 'gay' được nhận ra? Và 'troi' bị báo nhầm bao nhiêu?
"""
import sys, json, numpy as np
from concurrent.futures import ProcessPoolExecutor
RC = 2 / (3 * np.sqrt(3)); DT = 0.1

def chay(loai, N, sig, do, n, rng):
    # một điểm đo ứng với 1 đơn vị thời gian của hệ (thời gian hồi phục lúc yên ~0,5–1)
    b = int(1 / DT); X = np.zeros((n, N)); x = np.full(n, -1.0); r0 = -0.25
    tip = np.full(n, N)
    for i in range(300): x += DT * (r0 + x - x**3 if loai != 'troi' else -2 * (x + 1)) + sig * np.sqrt(DT) * rng.standard_normal(n)
    for i in range(N):
        u = i / N
        for _ in range(b):
            if loai == 'troi': f = -2 * (x - (-1.1 + 0.5 * u))
            else: f = (r0 + (RC - r0) * u if loai == 'gay' else r0) + x - x**3
            x += DT * f + sig * np.sqrt(DT) * rng.standard_normal(n)
        X[:, i] = x; tip = np.where((x > 0.3) & (tip == N), i, tip)
    return X + do * rng.standard_normal(X.shape), tip

def tau(M):
    k = M.shape[1]; i, j = np.triu_indices(k, 1)
    return np.sign(M[:, j] - M[:, i]).mean(1)

def loc(Z, h):
    L = Z.shape[1]; i = np.arange(L); K = np.exp(-0.5 * ((i[:, None] - i[None]) / h)**2); K /= K.sum(1, keepdims=True)
    return Z @ K.T

def chi_so(X, tip, N, bt):
    n = len(X); out = np.full((n, 2), np.nan)
    for L in np.unique(tip):
        if L < 0.6 * N: continue                       # gãy quá sớm: loại
        Z = X[tip == L][:, :L]; w = max(8, L // 2); s = max(1, (L - w) // 25)
        D = Z - (loc(Z, max(1.0, bt * L)) if bt else Z.mean(1, keepdims=True))
        va, ar = [], []
        for a in range(0, L - w + 1, s):
            q = D[:, a:a + w]; q = q - q.mean(1, keepdims=True); v = (q**2).mean(1)
            va.append(v); ar.append((q[:, 1:] * q[:, :-1]).mean(1) / v)
        out[tip == L] = np.c_[tau(np.array(va).T), tau(np.array(ar).T)]
    return out[~np.isnan(out[:, 0])]

def mot(c):
    N, sig, do = c; n = 600; rng = np.random.default_rng(int(N * 1000 + sig * 100 + do * 10))
    du = {l: chay(l, N, sig, do, n, rng) for l in ('gay', 'yen', 'troi')}
    r = {'N': N, 'nhieu_he': sig, 'nhieu_do': do}
    # Thử mọi cách khử xu hướng và giữ kết quả TỐT NHẤT cho phương pháp này, tức là ước lượng thiên vị có lợi cho nó.
    for i, ten in enumerate(['phuong_sai', 'tu_tuong_quan']):
        tot = [-1, 0, 0]
        for bt in (0, 0.03, 0.06, 0.12, 0.25):
            k = {l: chi_so(*du[l], N, bt) for l in du}
            ng = np.quantile(k['yen'][:, i], 0.9); v = float((k['gay'][:, i] > ng).mean())
            if v > tot[0]: tot = [v, float((k['troi'][:, i] > ng).mean()), bt]
            r['n_gay'] = len(k['gay'])
        r[ten] = tot
    return r

if __name__ == '__main__':
    cs = [(N, s, d) for N in (30, 60, 200, 1000) for s in (0.05, 0.15) for d in (0, 0.1)]
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(mot, cs[::-1]))[::-1]
    json.dump(R, open(sys.argv[1], 'w'), indent=1)
    print('   N  nhiễu hệ  nhiễu đo | nhận đúng ở mức báo nhầm 10%: phương sai, tự tương quan')
    for r in R: print(f"{r['N']:5d} {r['nhieu_he']:6.2f} {r['nhieu_do']:8.1f}   | {r['phuong_sai'][0]:.2f}  {r['tu_tuong_quan'][0]:.2f}   n={r['n_gay']}  (trôi thường: {r['phuong_sai'][1]:.2f} {r['tu_tuong_quan'][1]:.2f})")
