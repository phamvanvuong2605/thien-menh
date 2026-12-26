"""Biên đạo. Mỗi cảnh giới có cách thở, bước, chạy và ra kiếm riêng; dữ liệu là thông số vận động, không phải trang phục."""
import numpy as np
from luoi import ss

PI = np.pi; S = np.sin; C = np.cos
FPS = 30

# Khí chất vận động. bob/lac tính bằng mét, góc bằng độ.
KHI = {
    'pham': dict(T=.98, v=1.20, bob=.030, lac=.034, ha=.045, cui=9, nguc_yaw=9, hong_yaw=7, hong_roll=4, dau=6, dau_nhin=14, got=20, nhac=46, cao=.075, rong=.095, chan_yaw=11, tho=(3.0, 1.9, .007), vai=.5),
    'khi': dict(T=1.00, v=1.50, bob=.024, lac=.022, ha=.040, cui=3.5, nguc_yaw=8, hong_yaw=8, hong_roll=3.5, dau=1, dau_nhin=5, got=20, nhac=50, cao=.070, rong=.070, chan_yaw=5, tho=(3.6, 1.5, .005), vai=-4),
    'truc': dict(T=1.06, v=1.62, bob=.013, lac=.016, ha=.050, cui=1.0, nguc_yaw=4, hong_yaw=8, hong_roll=2.2, dau=0, dau_nhin=0, got=16, nhac=48, cao=.055, rong=.055, chan_yaw=3, tho=(4.8, 1.2, .004), vai=-6),
    'dan': dict(T=1.12, v=1.78, bob=.0035, lac=.010, ha=.066, cui=0.0, nguc_yaw=2, hong_yaw=8, hong_roll=1.2, dau=-1, dau_nhin=0, got=8, nhac=44, cao=.040, rong=.045, chan_yaw=2, tho=(6.4, 1.6, .005), vai=-7),
}


def buoc(k, ph, S0, s, sd, cao=None, nhac=None):
    """Quỹ đạo một bàn chân: chạm gót, đặt phẳng, nhấc gót, đưa chân."""
    sg = 1 if sd == 'l' else -1; x = sg * k['rong']; nh = nhac or k['nhac']; h = cao or k['cao']
    if ph < s:
        z = S0 / 2 - S0 * ph / s; a = -k['got'] * (1 - ss(0, .11, ph)); b = nh * ss(s * .55, s, ph) ** 1.35
        return dict(x=x, z=z, yaw=sg * k['chan_yaw'], pitch=a + b, cao=0)
    u = (ph - s) / (1 - s); e = u * u * (3 - 2 * u); z = -S0 / 2 + S0 * (e * .82 + u * .18)
    p = np.interp(u, [0, .30, .62, .88, 1], [nh, nh * .92, 8, -k['got'], -k['got']])
    return dict(x=x * (1 - .25 * S(PI * u)), z=z, yaw=sg * k['chan_yaw'], pitch=p, cao=h * S(PI * u ** .85) ** 1.2 * (1 if p > 0 else 1))


def tay_di(c, ph, chay=False):
    """Kiểu tay khi đi: người mới vung nhiều; người đã vững giữ tay gọn."""
    q = C(2 * PI * ph)
    if c == 'pham':   # tay trái giữ quai tay nải, tay phải vung rộng
        return dict(l=dict(nguc=(.075, -.045 + .006 * S(4 * PI * ph), .165), cuc=(.8, -.7, -.1), ngon=(-.55, .55, .35), long=(-.3, -.35, -.9), kieu='nam', theo='nguc'),
                    r=dict(goc=(-4 - 26 * q * -1 * -1, 12, 24 + 10 * -q, 6), kieu='nhe'))
    if c == 'khi':
        return dict(l=dict(goc=(2 + 24 * q, 10, 26 + 9 * q, 8), kieu='nhe'), r=dict(goc=(2 - 24 * q, 10, 26 - 9 * q, 8), kieu='nhe'))
    if c == 'truc':   # một tay chắp sau lưng
        return dict(l=dict(goc=(1 + 13 * q, 9, 20 + 5 * q, 8), kieu='nhe'),
                    r=dict(hong=(.015, .125, -.185), cuc=(-1, .1, -.55), ngon=(.92, .10, .05), long=(.05, .25, -.95), kieu='nhe', theo='hong'))
    return dict(l=dict(goc=(0 + 6 * q, 8, 16 + 2 * q, 9), kieu='nhe'), r=dict(goc=(0 - 6 * q, 8, 16 - 2 * q, 9), kieu='nhe'))


def di(c):
    k = KHI[c]; n = int(round(k['T'] * FPS)); s = .62; S0 = k['v'] * k['T'] * s; out = []
    for i in range(n):
        ph = i / n; q = C(2 * PI * ph); st = C(2 * PI * (ph - .31))
        y = -k['ha'] - k['bob'] * C(4 * PI * (ph - .055))
        nhin = k['dau_nhin'] * S(2 * PI * ph) * .5
        out.append(dict(hong=(-k['lac'] * st, y, 0), xoay_hong=(k['hong_yaw'] * q, k['cui'] * .35, -k['hong_roll'] * st),
                        nguc=(-k['nguc_yaw'] * q, k['cui'] + .8 * C(4 * PI * ph), k['hong_roll'] * .5 * st), dau=(nhin, k['dau'] + (.9 * C(4 * PI * ph) if c == 'pham' else 0), 0),
                        chan=dict(r=buoc(k, ph, S0, s, 'r'), l=buoc(k, (ph + .5) % 1, S0, s, 'l')), tay=tay_di(c, ph), vai=(k['vai'],) * 2))
    return out, dict(lap=True, v=k['v'], moc=dict(cham=[0, .5]))


CHAY = {'pham': dict(T=.64, v=3.3, cui=16, bob=.045, cao=.20, s=.36, ha=.085), 'khi': dict(T=.66, v=4.1, cui=13, bob=.040, cao=.22, s=.33, ha=.09),
        'truc': dict(T=.74, v=4.8, cui=10, bob=.030, cao=.19, s=.30, ha=.10), 'dan': dict(T=.84, v=5.2, cui=6, bob=.020, cao=.13, s=.27, ha=.09)}


def chay(c):
    k = dict(KHI[c]); g = CHAY[c]; n = int(round(g['T'] * FPS)); TT = n / FPS; s = min(g['s'], .86 / (g['v'] * TT)); S0 = g['v'] * TT * s; out = []   # chân chỉ với được 0,86 m: chạy nhanh hơn thì chạm đất ngắn hơn, phần dư là pha bay
    k.update(got=2, rong=k['rong'] * .7)
    for i in range(n):
        ph = i / n; q = C(2 * PI * ph)
        def f(p, sd):
            sg = 1 if sd == 'l' else -1; x = sg * k['rong']
            if p < s:
                return dict(x=x, z=S0 * .42 - S0 * p / s, yaw=sg * 3, pitch=58 * ss(s * .45, s, p), cao=0)
            u = (p - s) / (1 - s); z = np.interp(u, [0, .18, .45, .72, .90, 1], [-S0 * .58, -S0 * .60 - .10, -.10, .30, S0 * .42 + .10, S0 * .42]); h = np.interp(u, [0, .18, .42, .70, .90, 1], [0, .55, 1.0, .62, .16, 0]) * g['cao'] * 1.7
            pt = np.interp(u, [0, .2, .45, .75, 1], [58, 74, 52, 2, 0]); return dict(x=x, z=z, yaw=sg * 3, pitch=pt, cao=h)
        y = -g['ha'] + g['bob'] * -C(4 * PI * (ph - s * .5)) ; cu = g['cui']
        if c == 'pham':
            tay = dict(l=dict(goc=(14 + 34 * q, 20, 78 + 8 * q, 14), kieu='nam'), r=dict(goc=(14 - 34 * q, 20, 78 - 8 * q, 14), kieu='nam'))
        elif c == 'khi':
            tay = dict(l=dict(goc=(4 + 38 * q, 11, 82 + 6 * q, 14), kieu='nam'), r=dict(goc=(4 - 38 * q, 11, 82 - 6 * q, 14), kieu='nam'))
        elif c == 'truc':
            tay = dict(l=dict(goc=(-22 + 15 * q, 16, 26 + 6 * q, 4), kieu='nhe'), r=dict(goc=(-26 - 13 * q, 16, 24 - 6 * q, 4), kieu='nhe'))
        else:
            tay = dict(l=dict(goc=(-20 + 5 * q, 15, 14, 2), kieu='nhe'), r=dict(goc=(-22 - 5 * q, 15, 14, 2), kieu='nhe'))
        out.append(dict(hong=(0, y, 0), xoay_hong=(9 * q, cu * .6, 0), nguc=((-13 if c in ('pham', 'khi') else -5) * q, cu, 0), dau=(0, cu * .25, 0),
                        chan=dict(r=f(ph, 'r'), l=f((ph + .5) % 1, 'l')), tay=tay, vai=(k['vai'],) * 2))
    return out, dict(lap=True, v=g['v'], moc=dict(cham=[0, .5]))


def dung(c):
    """Đứng yên. Phàm nhân đổi chân, ngó nghiêng; người đã vững chỉ còn hơi thở."""
    k = KHI[c]; tT, tp, ty = k['tho']; n = int(round({'pham': 6.0, 'khi': 3.6, 'truc': 4.8, 'dan': 6.4}[c] * FPS)); out = []; L = n / FPS
    for i in range(n):
        t = i / FPS; b = S(2 * PI * t / (L / round(L / tT)));  w = S(2 * PI * t / L); w2 = S(4 * PI * t / L + .7)
        if c == 'pham':
            wt = np.tanh(2.2 * w) * .030; look = 24 * np.tanh(2.5 * S(2 * PI * t / L + .9)) ; 
            p = dict(hong=(wt, -.022 + ty * b * .4, 0), xoay_hong=(4 * w, 3, -2.6 * np.tanh(2.2 * w)), nguc=(-3 * w + look * .16, 8 + tp * b, 2.0 * w), dau=(look, 3 + 3 * w2, -2 * w),
                     chan=dict(r=dict(x=-.105, z=.05, yaw=-14), l=dict(x=.10, z=-.03, yaw=16)),
                     tay=dict(l=dict(nguc=(.075, -.045, .168), cuc=(.8, -.7, -.1), ngon=(-.55, .55, .35), long=(-.3, -.35, -.9), kieu='nam', theo='nguc'), r=dict(goc=(2 + 3 * w, 11, 14, 8), kieu='nhe')), vai=(.5 + b, .5 + b))
        elif c == 'khi':
            p = dict(hong=(.010 * w, -.012 + ty * b * .4, 0), xoay_hong=(6, 1, -1.0 * w), nguc=(3, 0 + tp * b * -1, .6 * w), dau=(-2 + 3 * w, 0, 0),
                     chan=dict(r=dict(x=-.095, z=.07, yaw=-8), l=dict(x=.10, z=-.05, yaw=18)),
                     tay=dict(l=dict(hong=(.150, .085, .075), cuc=(1, .1, -.7), ngon=(-.25, -.45, .85), long=(-.80, -.35, -.35), kieu='nam', theo='hong'), r=dict(goc=(3 + b, 10, 18, 8), kieu='nhe')), vai=(-4 + b * .8,) * 2)
        elif c == 'truc':
            p = dict(hong=(.004 * w, -.008 + ty * b * .5, 0), xoay_hong=(3, 0, 0), nguc=(0, -1.5 - tp * b, 0), dau=(0, 1 + .3 * b, 0),
                     chan=dict(r=dict(x=-.080, z=.035, yaw=-9), l=dict(x=.080, z=-.03, yaw=14)),
                     tay=dict(l=dict(hong=(.095, .190 + .004 * b, .195), cuc=(1, -.75, -.35), ngon=(-.95, -.10, .12), long=(.10, .10, -.98), kieu='buong', theo='hong'),
                              r=dict(hong=(.015, .125, -.185), cuc=(-1, .1, -.55), ngon=(.92, .10, .05), long=(.05, .25, -.95), kieu='nhe', theo='hong')), vai=(-6 + .7 * b,) * 2)
        else:
            p = dict(hong=(0, -.006 + ty * b * .5, 0), xoay_hong=(0, 0, 0), nguc=(0, -1.0 - tp * b * .8, 0), dau=(0, 2 + .3 * b, 0),
                     chan=dict(r=dict(x=-.070, z=.015, yaw=-7), l=dict(x=.070, z=-.01, yaw=8)),
                     tay=dict(l=dict(goc=(1 + .6 * b, 7, 11, 7), kieu='nhe'), r=dict(goc=(1 + .6 * b, 7, 11, 7), kieu='nhe')), vai=(-7 + .8 * b,) * 2)
        out.append(p)
    return out, dict(lap=True)


# ---------- Động tác theo khóa ----------
def noi(K, n, T):
    """Nội suy các khóa: mỗi khóa (t, tư thế). Đường cong PCHIP giữ điểm dừng, đổi nhanh giữa hai khóa sát nhau."""
    from scipy.interpolate import PchipInterpolator
    ts = np.array([k[0] for k in K]); q = np.linspace(0, T, n)
    def di_sau(xs):
        if isinstance(xs[0], dict):
            r = {k: di_sau([x[k] for x in xs]) for k in xs[0]}; return [{k: r[k][i] for k in r} for i in range(n)]
        if isinstance(xs[0], str):
            j = np.clip(np.searchsorted(ts, q + 1e-9, 'right') - 1, 0, len(ts) - 1); return [xs[a] for a in j]
        A = np.array(xs, float); A = A if A.ndim > 1 else A[:, None]; Y = PchipInterpolator(ts, A)(q); return [tuple(y) if len(y) > 1 else float(y[0]) for y in Y]
    return di_sau([k[1] for k in K])


def P(h, xh, ng, da, rf, lf, rp, rl, rlg, lp, lng, llg, lk='quyet', rk='nam', rc=(-.8, -.6, -.2), lc=(.9, -.4, -.4), vai=(0, 0)):
    ch = lambda f: dict(x=f[0], z=f[1], yaw=f[2], pitch=f[3] if len(f) > 3 else 0, cao=f[4] if len(f) > 4 else 0)
    return dict(hong=h, xoay_hong=xh, nguc=ng, dau=da, chan=dict(r=ch(rf), l=ch(lf)), tay=dict(r=dict(p=rp, luoi=rl, long=rlg, cuc=rc, kieu=rk), l=dict(p=lp, ngon=lng, long=llg, cuc=lc, kieu=lk)), vai=vai)


THU = dict(h=(.02, -.115, -.05), xh=(38, 3, 0), ng=(30, 4, 0), da=(4, 2, 0), rf=(-.06, .20, 2), lf=(.12, -.31, 58),
           rp=(-.15, 1.13, .40), rl=(.10, .42, .90), rlg=(.95, -.1, 0), lp=(.30, 1.30, .10), lng=(-.35, .72, .60), llg=(-.75, -.45, -.25))


def bien_the(b, **k):
    d = dict(b); d.update(k); return P(**d)


def thu(c):
    n = int(2.4 * FPS); out = []
    for i in range(n):
        b = S(2 * PI * i / n)
        if c == 'pham':
            o = bien_the(TP, h=(TP['h'][0] + .008 * b, TP['h'][1] - .010 * S(4 * PI * i / n), TP['h'][2]), rp=(TP['rp'][0], TP['rp'][1] + .012 * b, TP['rp'][2]), lp=(TP['lp'][0], TP['lp'][1] + .012 * b, TP['lp'][2]))
        elif c == 'dan':
            o = bien_the(TD, ng=(TD['ng'][0], TD['ng'][1] - 1.0 * b, 0))
        else:
            a = 1 if c == 'khi' else .45
            o = bien_the(THU, h=(.02, -.115 - .008 * a * b, -.05), ng=(30, 4 - 1.2 * a * b, 0), rp=(-.15, 1.13 + .010 * a * b, .40), rl=(.10, .42 + .03 * b * a, .90), lp=(.30, 1.30 + .006 * b, .10))
        out.append(o)
    return out, dict(lap=True)


# Phàm nhân: hai tay ôm cán kiếm gỗ, vai gồng, đứng quá thấp và quá vuông
TP = dict(h=(0, -.10, -.02), xh=(14, 9, 0), ng=(8, 15, 0), da=(0, 6, 0), rf=(-.16, .19, -14), lf=(.17, -.20, 28),
          rp=(-.045, 1.10, .37), rl=(.05, .62, .78), rlg=(.90, .2, -.35), lp=(-.01, 1.03, .315), lng=(-.70, .1, .70), llg=(-.65, -.1, -.75), lk='nam', vai=(5, 5), lc=(.9, -.5, -.1), rc=(-.9, -.5, -.1))
# Kim Đan: đứng thẳng, kiếm chúc xuống bên hông, tay kia buông
TD = dict(h=(0, -.010, 0), xh=(12, 0, 0), ng=(8, -1, 0), da=(0, 2, 0), rf=(-.075, .06, -4), lf=(.075, -.06, 16),
          rp=(-.30, .90, .07), rl=(-.16, -.86, .48), rlg=(.88, -.1, .42), lp=(.27, .88, .02), lng=(.05, -1, .12), llg=(-.9, 0, -.3), lk='buong', vai=(-3, -3), rc=(-.7, -.3, -.8), lc=(.7, -.3, -.8))


def kiem(c):
    if c == 'pham':
        T = 2.3; b = TP
        K = [(0, P(**b)), (.24, bien_the(b, h=(0, -.05, -.10), xh=(-6, 4, 0), ng=(-22, -6, -4), da=(0, 2, 0), rf=(-.16, .19, -14, -10), rp=(-.16, 1.62, -.02), rl=(-.18, .75, -.65), lp=(-.115, 1.555, .02), lng=(-.75, .3, .3), llg=(-.6, -.2, -.7))),
             (.42, bien_the(b, h=(0, -.17, .20), xh=(16, 20, 0), ng=(14, 34, 0), da=(4, 14, 0), rf=(-.14, .42, -10), lf=(.17, -.20, 28, 26), rp=(-.02, .98, .74), rl=(.05, -.30, .95), rlg=(.9, .3, .1), lp=(.02, 1.02, .67), llg=(-.7, .1, -.6))),
             (.56, bien_the(b, h=(.03, -.19, .25), xh=(22, 24, 3), ng=(24, 40, 4), da=(6, 20, 0), rf=(-.14, .42, -10), lf=(.18, -.12, 30, 40), rp=(.05, .74, .76), rl=(.18, -.62, .76), rlg=(.9, .3, .1), lp=(.085, .80, .71), llg=(-.7, .1, -.6))),
             (.88, bien_the(b, h=(.05, -.10, .22), xh=(30, 12, 0), ng=(44, 14, 6), da=(8, 6, 0), rf=(-.14, .42, -10), lf=(.20, .06, 34), rp=(.30, 1.05, .52), rl=(.86, .30, -.35), rlg=(-.1, .5, .85), lp=(.265, 1.05, .46), lng=(.2, .1, .9), llg=(-.75, -.4, -.4))),
             (1.06, bien_the(b, h=(.02, -.13, .30), xh=(2, 14, 0), ng=(-14, 18, -4), da=(0, 6, 0), rf=(-.15, .46, -10), lf=(.18, .06, 34), rp=(-.14, 1.12, .92), rl=(-.10, .04, .99), rlg=(.4, -.9, 0), lp=(-.10, 1.12, .84), llg=(-.6, -.3, -.7))),
             (1.24, bien_the(b, h=(-.05, -.15, .33), xh=(-18, 14, -4), ng=(-48, 20, -8), da=(-14, 10, 0), rf=(-.15, .46, -10), lf=(.16, .10, 34, 22), rp=(-.52, 1.02, .50), rl=(-.92, -.10, -.36), rlg=(.1, -.95, -.2), lp=(-.44, 1.03, .50), llg=(-.2, -.3, -.9))),
             (1.62, bien_the(b, h=(-.02, -.12, .16), xh=(4, 14, 0), ng=(-6, 20, 0), da=(0, 12, 0), rf=(-.16, .30, -14), lf=(.17, .02, 30), rp=(-.10, 1.02, .52), rl=(.0, .30, .95), lp=(-.06, .98, .45))), (2.3, P(**b))]
        moc = dict(trung=[.42, 1.06], doan=[[0, .80], [.70, 2.3]])
    elif c == 'dan':
        T = 2.6; b = TD
        K = [(0, P(**b)), (.30, bien_the(b, h=(0, -.016, .0), ng=(12, -1, 0), rp=(-.26, .94, .16), rl=(-.10, -.62, .78))),
             (.52, bien_the(b, h=(0, -.055, .16), xh=(26, 1, 0), ng=(22, 2, 0), rf=(-.07, .30, -2, -6), lf=(.075, -.06, 16, 12), rp=(.06, 1.10, .46), rl=(.55, -.42, .72), rlg=(.70, .5, -.5), lp=(.30, .92, -.10))),
             (.64, bien_the(b, h=(0, -.075, .27), xh=(8, 2, 0), ng=(-8, 2, 0), rf=(-.07, .34, -2), lf=(.075, -.06, 16, 30), rp=(-.20, 1.38, .72), rl=(-.08, .36, .93), rlg=(.55, -.80, .1), lp=(.36, .98, -.16), lng=(.3, -.9, -.2))),
             (.80, bien_the(b, h=(-.005, -.072, .29), xh=(0, 1, 0), ng=(-22, 0, 0), da=(-2, 1, 0), rf=(-.07, .34, -2), lf=(.075, -.06, 16, 34), rp=(-.50, 1.58, .38), rl=(-.68, .70, .22), rlg=(.3, -.55, .75), lp=(.36, .98, -.16), lng=(.3, -.9, -.2))),
             (1.35, bien_the(b, h=(-.005, -.066, .29), xh=(0, 1, 0), ng=(-23, 0, 0), da=(-2, 1, 0), rf=(-.07, .34, -2), lf=(.075, -.04, 16, 30), rp=(-.51, 1.56, .36), rl=(-.70, .69, .18), rlg=(.3, -.55, .75), lp=(.35, .96, -.14), lng=(.25, -.92, -.15))),
             (2.6, P(**b))]
        moc = dict(trung=[.64], doan=[[0, 2.6]])
    else:
        T = 2.5; b = THU; m = 1.0 if c == 'khi' else .78; g = lambda a, z: a + (z - a) * m
        K = [(0, P(**b)), (.17, bien_the(b, h=(.03, -.15, -.12), xh=(50, 0, 0), ng=(g(30, 52), -2, 0), rf=(-.06, .20, 2, -8), rp=(-.24, 1.10, g(.40, .02)), rl=(.06, .06, 1), lp=(.16, 1.24, .38), lng=(-.1, .25, .96), llg=(-.4, -.9, 0))),
             (.28, bien_the(b, h=(.0, -.21, .20), xh=(48, 10, 0), ng=(58, 12, 0), da=(4, 2, 0), rf=(-.06, .60, 2), lf=(.12, -.31, 58, 6), rp=(-.05, 1.29, .90), rl=(.02, .03, 1), lp=(.42, 1.30, -.42), lng=(.55, .15, -.80), llg=(.2, -.95, 0))),
             (.46, bien_the(b, h=(.0, -.205, .205), xh=(48, 10, 0), ng=(57, 11, 0), da=(4, 2, 0), rf=(-.06, .60, 2), lf=(.12, -.31, 58, 8), rp=(-.05, 1.29, .885), rl=(.02, .05, 1), lp=(.42, 1.30, -.42), lng=(.55, .15, -.80), llg=(.2, -.95, 0))),
             (.68, bien_the(b, h=(.03, -.09, .30), xh=(46, 2, 2), ng=(g(30, 64), 0, 4), da=(6, 0, 0), rf=(-.05, .60, 8), lf=(.16, .22, 30, 24, .05), rp=(.26, 1.56, .36), rl=(.55, .62, -.55), rlg=(-.45, .1, .9), lp=(-.02, 1.32, .52), lng=(-.9, .3, .3), llg=(0, -.8, -.5))),
             (.80, bien_the(b, h=(.03, -.13, .46), xh=(16, 5, 0), ng=(18, 7, 0), da=(2, 2, 0), rf=(-.05, .60, 4, 20), lf=(.13, .72, 14), rp=(-.02, 1.28, 1.03), rl=(.12, -.02, .99), rlg=(.15, -.98, 0), lp=(.34, 1.25, .30), lng=(.7, .3, .5), llg=(0, -.8, -.5))),
             (.92, bien_the(b, h=(.03, -.135, .48), xh=(-10, 5, 0), ng=(-28, 6, 0), da=(-4, 2, 0), rf=(-.06, .60, 0, 28), lf=(.13, .72, 14), rp=(-.58, 1.12, .66), rl=(-.93, -.16, -.10), rlg=(.05, -.98, .1), lp=(.42, 1.22, .28), lng=(.85, .3, .3), llg=(0, -.9, -.3))),
             (1.20, bien_the(b, h=(.03, -.045, .48), xh=(-4, -3, 0), ng=(-12, -8, 0), da=(0, 0, 0), rf=(-.08, .52, -4, 30, .03), lf=(.12, .72, 14), rp=(-.14, 1.80, .42), rl=(-.10, .66, -.74), rlg=(.95, -.1, -.1), lp=(.12, 1.70, .52), lng=(-.6, .75, .1), llg=(-.6, -.4, -.6))),
             (1.34, bien_the(b, h=(.03, -.040, .50), xh=(-4, -4, 0), ng=(-13, -10, 0), da=(0, 0, 0), rf=(-.08, .56, -4, 30, .06), lf=(.12, .72, 14, 6), rp=(-.14, 1.83, .40), rl=(-.10, .58, -.80), rlg=(.95, -.1, -.1), lp=(.12, 1.72, .52), lng=(-.6, .75, .1), llg=(-.6, -.4, -.6))),
             (1.46, bien_the(b, h=(.0, -.25, .82), xh=(24, 14, 0), ng=(22, 24, 0), da=(2, 8, 0), rf=(-.07, 1.16, -2), lf=(.13, .55, 44, 24), rp=(-.05, 1.04, 1.42), rl=(.02, -.16, .98), rlg=(.95, .1, 0), lp=(.40, 1.14, .52), lng=(.5, .2, -.8), llg=(.2, -.95, 0))),
             (1.76, bien_the(b, h=(.0, -.245, .82), xh=(24, 13, 0), ng=(22, 22, 0), da=(2, 7, 0), rf=(-.07, 1.16, -2), lf=(.13, .55, 44, 24), rp=(-.05, 1.03, 1.40), rl=(.02, -.18, .98), rlg=(.95, .1, 0), lp=(.41, 1.12, .50), lng=(.5, .2, -.8), llg=(.2, -.95, 0))),
             (2.5, P(**{**b, 'h': (b['h'][0], b['h'][1], b['h'][2] + .96), 'rf': (b['rf'][0], b['rf'][1] + .96, b['rf'][2]), 'lf': (b['lf'][0], b['lf'][1] + .96, b['lf'][2]), 'rp': (b['rp'][0], b['rp'][1], b['rp'][2] + .96), 'lp': (b['lp'][0], b['lp'][1], b['lp'][2] + .96)}))]
        moc = dict(trung=[.28, .80, 1.46], doan=[[0, .60], [.50, 1.10], [1.0, 2.5]])
    n = int(T * FPS) + 1; F = noi(K, n, T)
    return F, dict(lap=False, moc=moc)


def ne(c):
    T = .56; k = KHI[c]; q = {'pham': 1.25, 'khi': 1.0, 'truc': .75, 'dan': .45}[c]; b = dict(h=(0, -.03, 0), xh=(4, 2, 0), ng=(4, 3, 0), da=(0, 0, 0), rf=(-.09, .06, -6), lf=(.09, -.06, 14), rp=(-.24, .90, .10), rl=(-.1, -.3, .95), rlg=(.95, 0, 0), lp=(.26, .90, .06), lng=(.1, -.9, .3), llg=(-.9, 0, -.3), lk='buong')
    if c in ('khi', 'truc'): b = THU
    if c == 'pham': b = TP
    if c == 'dan': b = TD
    m = lambda **o: bien_the(b, **o)
    K = [(0, P(**b)), (.10, m(h=(0, -.10 - .13 * q, .04), xh=(10, 14 * q, 0), ng=(10, 30 * q, 0), da=(0, 8 * q, 0), rf=(-.08, .34, 0, 0, .06), lf=(.09, -.36, 10, 44), rp=(-.34, 1.02, -.20), rl=(-.3, -.1, -.95), rlg=(.9, -.2, -.3), lp=(.36, 1.05, -.22), lng=(.4, -.2, -.9), llg=(0, -1, 0))),
         (.30, m(h=(0, -.08 - .12 * q, .06), xh=(6, 14 * q, 0), ng=(6, 28 * q, 0), da=(0, 6 * q, 0), rf=(-.08, .26, 0, 10, .05), lf=(.09, -.40, 10, 58, .10), rp=(-.36, 1.05, -.30), rl=(-.3, 0, -.95), rlg=(.9, -.2, -.3), lp=(.38, 1.08, -.30), lng=(.4, -.2, -.9), llg=(0, -1, 0))),
         (.42, m(h=(0, -.10 - .08 * q, -.02), xh=(8, 2, 0), ng=(8, 4, 0), rf=(-.08, .28, 0), lf=(.09, -.18, 14, 12))), (T, P(**b))]
    return noi(K, int(T * FPS) + 1, T), dict(lap=False)


def trung(c):
    T = .62; q = {'pham': 1.35, 'khi': 1.0, 'truc': .6, 'dan': .22}[c]; b = {'pham': TP, 'dan': TD}.get(c, THU); m = lambda **o: bien_the(b, **o)
    r = np.array(b['rp']); l = np.array(b['lp']); h = np.array(b['h'])
    K = [(0, P(**b)), (.08, m(h=tuple(h + np.array([.02, -.03, -.12]) * q), xh=(b['xh'][0] - 6 * q, -8 * q, 0), ng=(b['ng'][0] - 16 * q, -16 * q, 5 * q), da=(8 * q, 12 * q, 0), rp=tuple(r + np.array([-.10, .06, -.10]) * q), lp=tuple(l + np.array([.08, -.10, -.02]) * q))),
         (.24, m(h=tuple(h + np.array([.02, -.07, -.18]) * q), xh=(b['xh'][0] - 6 * q, 4 * q, 0), ng=(b['ng'][0] - 10 * q, 16 * q, 3 * q), da=(4 * q, 14 * q, 0), rp=tuple(r + np.array([-.06, -.10, -.12]) * q), lp=tuple(l + np.array([.02, -.12, -.06]) * q))), (T, P(**b))]
    return noi(K, int(T * FPS) + 1, T), dict(lap=False)


def bai(c):
    """Chắp tay thi lễ: phàm nhân cúi sâu, người ở cảnh giới cao chỉ khẽ gật."""
    T = 2.6; q = {'pham': 1.5, 'khi': 1.0, 'truc': .7, 'dan': .35}[c]; k = KHI[c]
    d = dung(c)[0][0]; d = {**d, 'tay': dict(r=dict(p=(-.25, .92, .08), ngon=(0, -.95, .25), long=(.9, 0, -.3), cuc=(-.6, -.2, -.9), kieu='buong'), l=dict(p=(.25, .92, .08), ngon=(0, -.95, .25), long=(-.9, 0, -.3), cuc=(.6, -.2, -.9), kieu='buong'))}
    def g(pit, y, z, hy=0):
        return {**d, 'hong': (0, d['hong'][1] - .01 * pit / 10, -.004 * pit), 'xoay_hong': (0, pit * .55, 0), 'nguc': (0, pit, 0), 'dau': (0, pit * 1.1, 0), 'vai': (1, 1),
                'tay': dict(r=dict(p=(-.035, y, z + .012), ngon=(.62, .62, .18), long=(.25, -.1, -.95), cuc=(-1, -.35, -.1), kieu='nam'), l=dict(p=(.045, y - .005, z + .05), ngon=(-.66, .62, .15), long=(-.2, -.1, -.97), cuc=(1, -.35, -.1), kieu='mo'))}
    K = [(0, d), (.55, g(2, 1.20, .30)), (1.0, g(24 * q, 1.20 - .16 * q, .32 + .10 * q)), (1.5, g(24 * q, 1.20 - .16 * q, .32 + .10 * q)), (1.95, g(2, 1.18, .30)), (T, d)]
    for t, p in K:
        for s in 'lr':
            p['chan'] = {a: {'x': p['chan'][a]['x'], 'z': p['chan'][a]['z'], 'yaw': p['chan'][a]['yaw']} for a in 'lr'}
    return noi(K, int(T * FPS) + 1, T), dict(lap=False)


def cham(c):
    """Đưa tay chạm vào vật trước mặt (thân cây, bia đá), dừng lại rồi rút về."""
    T = 3.0; d = dung(c)[0][0]; k = {'pham': 1.3, 'khi': 1.0, 'truc': .8, 'dan': .6}[c]
    d = {**d, 'tay': dict(r=dict(p=(-.25, .92, .08), ngon=(0, -.95, .25), long=(.9, 0, -.3), cuc=(-.6, -.2, -.9), kieu='buong'), l=dict(p=(.25, .92, .06), ngon=(0, -.95, .25), long=(-.9, 0, -.3), cuc=(.6, -.2, -.9), kieu='buong')),
         'chan': {a: {'x': d['chan'][a]['x'], 'z': d['chan'][a]['z'], 'yaw': d['chan'][a]['yaw'], 'pitch': 0.} for a in 'lr'}}
    def g(z, y, f, head, lean):
        return {**d, 'hong': (-.01, d['hong'][1] - .012, .05 * lean), 'xoay_hong': (8, 2 * lean, 0), 'nguc': (12, 5 * lean, 0), 'dau': (0, head, 0), 'tay': {**d['tay'], 'r': dict(p=(-.13, y, z), ngon=(.05, f, 1 - f * .5), long=(.10, -.5 + f * .2, .8 * f), cuc=(-.8, -.7, -.1), kieu='mo')}}
    K = [(0, d), (.8, g(.44, 1.26, .5, 2, .6 * k)), (1.15, g(.55, 1.34, .85, 4, 1.0 * k)), (2.0, g(.555, 1.345, .85, 9, 1.05 * k)), (2.4, g(.42, 1.20, .4, 4, .5 * k)), (T, d)]
    return noi(K, int(T * FPS) + 1, T), dict(lap=False)


def ngoi(c):
    """Tĩnh tọa: hai bàn chân gác lên đùi đối diện, tay đặt trên đan điền."""
    n = int({'pham': 3.2, 'khi': 4.0, 'truc': 5.0, 'dan': 6.4}[c] * FPS); out = []; cui = {'pham': 12, 'khi': 4, 'truc': 0, 'dan': -1}[c]
    from dang import E, Rz, Rx, Ry, D
    for i in range(n):
        b = S(2 * PI * i / n)
        out.append(dict(hong=(0, -.835, 0), xoay_hong=(0, 0, 0), nguc=(0, cui - 1.0 * b, 0), dau=(0, cui * .5 + 6, 0),
                        chan=dict(l=dict(x=0, z=0, p=(-.10, .115, .20), R=E(-75, 20, 0) @ Rz(-60 * D), goi=(1, .05, .38)), r=dict(x=0, z=0, p=(.10, .155, .255), R=E(75, 20, 0) @ Rz(60 * D), goi=(-1, .08, .38))),
                        tay=dict(l=dict(p=(.055, .305 + .002 * b, .245), ngon=(-.95, -.12, .10), long=(.0, .97, .15), cuc=(1, -.5, -.3), kieu='buong'), r=dict(p=(-.055, .285 + .002 * b, .255), ngon=(.95, -.12, .10), long=(.0, .97, .15), cuc=(-1, -.5, -.3), kieu='buong')), vai=(-2 + .8 * b,) * 2))
    return out, dict(lap=True)


TAT = dict(dung=dung, di=di, chay=chay, thu=thu, kiem=kiem, ne=ne, trung=trung, bai=bai, cham=cham, ngoi=ngoi)
