# dải thân rồng: u dọc thân (lặp), v từ sống lưng (0) tới bụng (1)
import sys
import numpy as np,cv2
from PIL import Image
D=sys.argv[1]+'/'
W,H=2048,512;rng=np.random.default_rng(5)
Y,X=np.mgrid[0:H,0:W].astype('f4');v=Y/H
def noise(cx,cy,seed):
    r=np.random.default_rng(seed).random((cy+1,cx)).astype('f4');r=np.concatenate([r,r[:,:3]],1);g=cv2.resize(r,(int(W*(cx+3)/cx),H+H//cy),interpolation=cv2.INTER_CUBIC);return g[:H,:W]
n1,n2,n3=noise(32,8,1),noise(128,32,2),noise(400,100,3)
ang=(v*1.16-.10)*np.pi                       # góc quanh ống: 0 = đỉnh lưng
nz=np.sin(np.clip(ang,0,np.pi));up=np.cos(ang)
light=np.clip(up*.70+nz*.40+.10,0,1)+.20*np.clip(-up,0,1)              # nắng từ trên
h=np.zeros((H,W),'f4');idc=np.zeros((H,W),'f4');edge=np.zeros((H,W),'f4')
# vảy lợp: hàng theo v, so le; vảy trên phủ vảy dưới
rows=[]
y=-14.;sz=30.
while y<H*.86:
    s=30+26*np.sin(np.clip((y/H*1.16-.1)*np.pi,0,np.pi));rows.append((y,s));y+=s*.52
top=np.full((H,W),-1.,'f4')
for k,(y0,s) in enumerate(rows[::-1]):
    n=38;w=W/n;off=(k%2)*.5
    cx=np.floor(X/w-off)+.5+off;dx=(X/w-cx)*2;ident=np.random.default_rng(100+k).random(n)[(np.floor(X/w-off).astype(int))%n]
    dy=(Y-y0)/(s*1.0);lean=dx+.0;shape=(1-np.abs(dx)**2.1)              # mép dưới hình cung
    ins=(dy>0)&(dy<.42+.62*np.clip(shape,0,1)**.6)
    lim=.42+.62*np.clip(shape,0,1)**.6;e=(lim-dy)*s                    # khoảng tới mép
    e2=(1-np.abs(dx))*w*.5
    hh=np.clip(dy/1.04,0,1)*.75+.25*(1-dx**2)
    m=ins;h[m]=hh[m];idc[m]=ident[m];edge[m]=np.minimum(e,e2*1.6)[m]
# bụng: các đốt ngang
bv=np.clip((v-.735)/.265,0,1);bw=W/44;bx=X+26*np.sin(bv*2.2);bu=(bx/bw)%1;belly=v>.735+.012*np.sin(X/W*np.pi*2*22)
bi=np.random.default_rng(9).random(44)[(np.floor(bx/bw).astype(int))%44];be=np.minimum(bu,1-bu)*bw
gx=cv2.Sobel(cv2.GaussianBlur(h,(0,0),1.2),cv2.CV_32F,1,0,ksize=3);gy=cv2.Sobel(cv2.GaussianBlur(h,(0,0),1.2),cv2.CV_32F,0,1,ksize=3)
L=light*(.50+.34*h+.26*(idc-.5))+.05+(n2-.5)*.13+(n3-.5)*.10+(n1-.5)*.16
crease=np.clip(1-edge/5.,0,1);L=L*(1-.62*crease*(edge<5))
glint=np.clip(1-np.abs(edge-6.5)/2.8,0,1)*np.clip(light-.12,0,1)*(.4+.6*idc);L+=glint*.42
Lb=light*0+(.16+.36*(1-bv)+.22*np.sin(np.clip(bu,0,1)*np.pi)+.10*(bi-.5))*(1-.72*np.clip(1-be/4.,0,1))+(n3-.5)*.08+(n2-.5)*.08
st=np.array([[0,.010,.026,.044],[.18,.026,.088,.124],[.40,.070,.225,.258],[.62,.250,.430,.420],[.80,.780,.700,.500],[1,1.,.945,.80]],'f4')
def ramp(L,st):return np.stack([np.interp(np.clip(L,0,1),st[:,0],st[:,i]) for i in(1,2,3)],-1)
sb=np.array([[0,.020,.036,.050],[.25,.10,.155,.165],[.5,.36,.41,.36],[.75,.70,.68,.52],[1,.95,.90,.74]],'f4')
C=ramp(L*1.04,st);gold=np.clip(idc-.80,0,1)*5*np.clip(light-.2,0,1);C=C*(1-gold[...,None]*.35)+np.array([.62,.50,.22])*C.mean(-1,keepdims=True)*2.2*gold[...,None]*.35
b=cv2.GaussianBlur(belly.astype('f4'),(0,0),1.1)[...,None];C=C*(1-b)+ramp(Lb,sb)*b
C*=(1-np.clip(1-np.abs(v-.742)/.020,0,1)*.45)[...,None]
C*=np.clip((1-v)/.06+.25,0,1)[...,None]
C+=np.array([.10,.20,.24])*(np.clip((v-.90)/.10,0,1)**2)[...,None]*.6      # hắt sáng mây dưới bụng
a=np.clip(np.minimum(Y+1,H-Y)/3,0,1)
Image.fromarray((np.dstack([np.clip(C,0,1),a])*255).astype('u1'),'RGBA').save(D+'rong-than.png')
# dải bờm lưng: ngọn lông bạc nghiêng về đuôi, lặp theo u
MW,MH=2048,320;P=4
can=np.zeros((MH,MW+400,4),'f4')
from PIL import ImageDraw
im=Image.new('RGBA',((MW+500)*2,MH*2),(0,0,0,0));d=ImageDraw.Draw(im,'RGBA');r=np.random.default_rng(12)
def lock(x,l,w,t,br):
    pts=[];n=16
    for i in range(n+1):
        q=i/n;pts.append((x-l*.92*q**1.25,MH-6-l*.62*np.sin(q*1.7)*(1-.16*q)+10*np.sin(q*5+x)*q))
    L_,R_=[],[]
    for i in range(n+1):
        a=pts[max(0,i-1)];b=pts[min(n,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];m=np.hypot(dx,dy)+1e-6;ww=w*(np.sin(min(1,(i/n)*1.25+.18)*np.pi)**.7 if i<n else 0)*(1-.5*i/n);L_.append((pts[i][0]-dy/m*ww,pts[i][1]+dx/m*ww));R_.append((pts[i][0]+dy/m*ww,pts[i][1]-dx/m*ww))
    c0=np.array([22,66,84]);c1=np.array([236,246,240]);c=(c0*(1-br)+c1*br).astype(int)
    d.polygon([(int(p[0]*2),int(p[1]*2)) for p in L_+R_[::-1]],fill=(*c,255))
    hi=np.minimum(255,c*1.28+12).astype(int);d.line([(int(p[0]*2),int(p[1]*2)) for p in R_[1:-2]],fill=(*hi,190),width=2)
items=[]
for lay,(num,l0,l1,w0,b0,b1) in enumerate([(70,250,330,17,.03,.25),(100,190,290,12,.18,.60),(150,110,250,6.5,.45,1.)]):
    for i in range(num):items.append((lay,(i+r.random()*.8)/num*MW,l0+(l1-l0)*r.random(),w0*(.7+.6*r.random()),b0+(b1-b0)*r.random()))
for lay,x,l,w,br in items:
    for o in(0,MW):
        if x+o<MW+480:lock(x+o,l,w,0,br)
im=im.resize((MW+500,MH),Image.LANCZOS);a=np.asarray(im).astype('f4');# gập phần thừa
out=a[:,340:340+MW].copy()
Image.fromarray(out.astype('u1'),'RGBA').save(D+'rong-bom.png')
