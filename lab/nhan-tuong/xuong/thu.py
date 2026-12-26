import sys, time
from nguoi import Nguoi
import lap, xuat
B = Nguoi()
for c in sys.argv[1:] or ['truc']:
    t = time.time(); J, n = xuat.viet(B, lap.rap(B, c), '../du-lieu/' + c, che=False); print(c, J['dinh'], n // 1024, 'KB', round(time.time() - t, 1))
