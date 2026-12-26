"""Nặn trọn một cảnh giới: hình -> động tác -> vải -> gói dữ liệu. Dùng: nan.py khi [dung,di,...]"""
import sys, time, numpy as np
from nguoi import Nguoi
import lap, xuat, dong_tac as dt
from dang import Xuong
from vai import Vai
from luoi import normals


def lech(M, S, D):
    """Độ lệch của tấm vải mô phỏng -> độ lệch của từng mảnh hiển thị, theo thứ tự gộp."""
    ra = []; P = S.V + D
    for m in sorted([m for m in M if m.mem == 'vai'], key=lambda m: 0):
        if hasattr(m, 'goc'):
            ten, vi = m.goc; ra.append(D[:, S.phan[ten][0] + vi])
        else:
            T, Bc, h, tg = m.theo; r = np.zeros((len(D), len(m.V), 3))
            for f in range(len(D)):
                N = normals(P[f], S.F); r[f] = np.einsum('ij,ijk->ik', Bc, P[f][T]) + np.einsum('ij,ijk->ik', Bc, N[T]) * h[:, None] + tg - m.V
            ra.append(r)
    return np.concatenate(ra, 1)


def nan(B, c, ten, out, che=True, co=64):
    X = Xuong(B); M = lap.rap(B, c); o = dict(lap.CHANG[c]); o['_quan'] = M.quan; S = Vai(B, [M.than, M.vat], o); clips = {}
    for t in ten:
        t0 = time.time(); F, m = dt.TAT[t](c); X._du = 0; r = [X.the(**f) for f in F]; cl = dict(R=np.array([a for a, _ in r]), T=np.array([b for _, b in r]), fps=dt.FPS, lap=m['lap'], moc={**m.get('moc', {}), **({'v': m['v']} if m.get('v') else {})}, v=m.get('v', 0))
        D = S.chay(cl, dao={'dung': .35}.get(t, .5)); cl['D'] = lech(M, S, D); clips[t] = cl; print(c, t, len(F), 'hụt %.3f' % X._du, 'lệch max %.2f' % np.abs(D).max(), '%.1fs' % (time.time() - t0), flush=True)
    J, n = xuat.viet(B, M, out, clips, co=co, che=che); print(c, J['dinh'], J['vai'], n // 1024, 'KB', 'sai số', J.get('saiSo'))
    return J


if __name__ == '__main__':
    # nan.py <cảnh giới> [động tác,...|-] [tên tệp ra] [người: thanh|mac]
    from nguoi import CONG_THUC
    a = sys.argv[1:] + ['-'] * 4; c = a[0]; ng = 'thanh' if a[3] == '-' else a[3]; B = Nguoi(**CONG_THUC[ng]); ten = list(dt.TAT) if a[1] == '-' else a[1].split(',')
    nan(B, c, ten, '../du-lieu/' + ((c if ng == 'thanh' else ng + '-' + c) if a[2] == '-' else a[2]), che=a[2] == '-')
