import sys, numpy as np
from nguoi import Nguoi
import lap, xuat, dong_tac as dt
from dang import Xuong
B = Nguoi(); X = Xuong(B); c = sys.argv[1]; ten = sys.argv[2].split(',')
clips = {}
for t in ten:
    F, m = dt.TAT[t](c); X._du = 0; r = [X.the(**f) for f in F]
    clips[t] = dict(R=np.array([a for a, _ in r]), T=np.array([b for _, b in r]), fps=dt.FPS, lap=m['lap'], moc=m.get('moc', {})); print(c, t, len(F), 'hụt tầm %.3f' % X._du)
xuat.viet(B, lap.rap(B, c), '../du-lieu/thu-' + c, clips, che=False)
