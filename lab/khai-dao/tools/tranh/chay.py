# Dáng chạy: sáu thế gốc của teal-run.webp chỉ có lúc chân trụ thẳng (2, 6) và lúc đạp đất (0, 4); hai thế còn lại bị kéo méo.
# Ở đây dựng lại các thế ở giữa bằng cách nghiêng riêng chân trụ và gập riêng ống giày, để bàn chân lùi đều theo mặt đất.
import numpy as np,cv2
from PIL import Image
def _s(a,b,x):t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def _remap(im,dx,dy):
    a=np.asarray(im).astype('f4');al=a[...,3:]/255;p=np.dstack([a[...,:3]*al,a[...,3:]]);h,w=p.shape[:2];Y,X=np.mgrid[0:h,0:w].astype('f4')
    q=cv2.remap(p,(X+dx).astype('f4'),(Y+dy).astype('f4'),cv2.INTER_CUBIC,borderValue=0);A=np.clip(q[...,3:],0,255);q[...,:3]=np.clip(q[...,:3]/np.maximum(A/255,1e-3),0,255);q[...,3:]=A;return Image.fromarray(q.astype('u1'),'RGBA')
def tru(im,d,x0=100,x1=132,yh=176,yg=318):
    """Đưa bàn chân trụ đi d điểm ảnh (dương là ra trước): vải và ống chân nghiêng dần từ hông, bàn chân giữ nguyên hình."""
    h,w=364,280;Y,X=np.mgrid[0:h,0:w].astype('f4');k=_s(yh,yg,Y)*.55+.45*np.clip((Y-yh)/(yg-yh),0,1);le=d*k*(1. if d>0 else .55);m=_s(x0+le,x1+le,X);m=m+(1-m)*_s(262,292,Y);return _remap(im,-d*k*m,np.zeros_like(X))
def bo(im,da):  # tách mảnh trong đa giác
    m=np.zeros((364,280),'u1');cv2.fillPoly(m,[np.array(da,'i4')],255);m=cv2.GaussianBlur(m,(0,0),.8);a=np.asarray(im).copy();al=a[...,3].astype('f4')
    manh=a.copy();manh[...,3]=(al*m/255).astype('u1');con=a.copy();con[...,3]=(al*(1-m/255.)).astype('u1');return Image.fromarray(manh,'RGBA'),Image.fromarray(con,'RGBA')
def gap(im,da,tam,goc,dich=(0,0)):
    """Xoay ống giày trong đa giác quanh một điểm nằm khuất dưới vạt áo, rồi đặt nó xuống dưới lớp áo."""
    m,c=bo(im,da);m=m.rotate(goc,Image.BICUBIC,center=tam,translate=dich);m.alpha_composite(c);return m
DA4=[(0,290),(38,283),(62,280),(76,300),(60,330),(30,364),(0,364)];DA0=[(0,310),(45,297),(70,302),(66,325),(40,364),(0,364)]
def buoc(c,e,DA,p):
    """Một bước: chạm đất → chân trụ lùi → đạp → hai thế bay. Trả tám thế cùng độ lệch bàn chân so với trục người."""
    return [(tru(c,46),46),(tru(c,23),23),(c,0),(tru(c,-24),-24),(tru(c,-50),-50),(gap(e,DA,p,13,(12,-9)),-88),(e,-116),(gap(e,DA,p,-27,(15,-3)),0)]
def tat_ca(r):return [*buoc(r[2],r[4],DA4,(66,284)),*buoc(r[6],r[0],DA0,(62,300))]
def nhun(im,d=26): # tiếp đất: phần dưới hông nén lại, thân hạ xuống, bàn chân giữ nguyên
    h,w=364,280;Y,X=np.mgrid[0:h,0:w].astype('f4');k=1-_s(150,312,Y);return _remap(im,np.zeros_like(X),-d*k)
