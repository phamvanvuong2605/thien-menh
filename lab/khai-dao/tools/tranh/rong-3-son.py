import numpy as np,cv2
from PIL import Image
D='/tmp/claude-0/s/822811412030/scratchpad/ml/t/'
R=np.load(D+'R.npy').astype('f4');M=np.load(D+'M.npy').astype('f4')
# nới khung: thêm bên trái 500, trên 420
PL,PT=520,440
R=cv2.copyMakeBorder(R,PT,0,PL,0,cv2.BORDER_CONSTANT);M=cv2.copyMakeBorder(M,PT,0,PL,0,cv2.BORDER_CONSTANT)
H,W=M.shape;Y,X=np.mgrid[0:H,0:W].astype('f4');rng=np.random.default_rng(7)
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
def fbm(s,o=4):
    r=np.zeros((H,W),'f4');a=.5
    for k in range(o):
        n=rng.random((int(H/s)+3,int(W/s)+3)).astype('f4');r+=a*cv2.resize(n,(W,H),interpolation=cv2.INTER_CUBIC);a*=.5;s/=2
    return r
def grade(R,keep):
    L=(R*[.3,.59,.11]).sum(-1);mx,mn=R.max(-1),R.min(-1);sat=(mx-mn)/np.maximum(mx,1e-3);warm=np.clip((R[...,0]-R[...,2])*1.6,0,1)
    t=np.clip(L,0,1)[...,None]
    # thang màu vảy: chàm đen → lam ngọc → vàng nắng
    stops=np.array([[0,.012,.030,.052],[.18,.030,.095,.135],[.40,.075,.235,.270],[.62,.260,.440,.430],[.80,.780,.700,.500],[1,1.,.945,.80]],'f4')
    sc=np.stack([np.interp(L*.92,stops[:,0],stops[:,i]) for i in(1,2,3)],-1).astype('f4')
    hair=sm(.42,.16,sat)*sm(.42,.66,L)                                                          # râu bờm sáng, ít màu
    hr=np.stack([np.interp(L,[0,.35,.7,1],c) for c in([.03,.22,.66,1.],[.06,.33,.76,.985],[.10,.40,.80,.95])],-1).astype('f4')
    o=sc*(1-hair[...,None])+hr*hair[...,None];o=o*.90+R*.10*np.array([.7,.9,1.1])
    return (o*(1-keep[...,None])+R*keep[...,None]).astype('f4')
ex,ey=1265+PL,588+PT
eye=np.exp(-(((X-ex)/118)**2+((Y-ey)/62)**2)**2)
def soi(R):   # mắt sáng hơn
    r=R.copy();g=np.exp(-(((X-ex)/84)**2+((Y-ey)/40)**2)**2)[...,None];y=np.clip((r[...,0:1]-r[...,2:3])*2,0,1);return r*(1+.35*g*y)
A=grade(soi(R),eye)
# sẫm phần gáy và dưới hàm để nối vào thân; ánh nắng từ trên phải
sh=sm(1500+PL,300+PL,X)*sm(420+PT,980+PT,Y);A*=(1-.42*sh)[...,None]
# sừng: ống có rãnh, vẽ theo trục cong
def horn(can,al,pts,r0,r1,dark=1.,seed=0):
    p=np.array(pts,'f4');n=260;t=np.linspace(0,1,n);k=len(p)-1
    def cr(t):
        s=min(int(t*k),k-1);u=t*k-s;P=[p[max(0,min(k,s+j-1))] for j in range(4)];return .5*((2*P[1])+(-P[0]+P[2])*u+(2*P[0]-5*P[1]+4*P[2]-P[3])*u*u+(-P[0]+3*P[1]-3*P[2]+P[3])*u**3)
    c=np.array([cr(v) for v in t]);x0,y0=np.floor(c.min(0)-r0-6).astype(int);x1,y1=np.ceil(c.max(0)+r0+6).astype(int);x0,y0=max(0,x0),max(0,y0);x1,y1=min(W,x1),min(H,y1)
    gx,gy=np.meshgrid(np.arange(x0,x1),np.arange(y0,y1));best=np.full(gx.shape,9.);bt=np.zeros(gx.shape);bs=np.zeros(gx.shape)
    for i in range(n-1):
        a,b=c[i],c[i+1];d=b-a;l=np.hypot(*d)+1e-6;q=((gx-a[0])*d[0]+(gy-a[1])*d[1])/l/l;q=np.clip(q,0,1);rr=(r0+(r1-r0)*(t[i]+q/n)**.8)
        dx,dy=gx-a[0]-q*d[0],gy-a[1]-q*d[1];s=(dx*-d[1]+dy*d[0])/l/rr;ds=np.hypot(dx,dy)/rr;m=ds<best;best[m]=ds[m];bt[m]=(t[i]+q/n)[m];bs[m]=s[m]
    cov=np.clip((1-best)*(r0+(r1-r0)*bt)/1.6,0,1);nz=np.sqrt(np.clip(1-bs**2,0,1))
    r=np.random.default_rng(seed);gr=np.interp(bs*9+bt*2.2,np.arange(-14,14,.5),r.random(56));gr2=np.interp(bt*70+bs*1.5,np.arange(-4,80,.5),r.random(168))
    lit=np.clip(bs*.75+nz*.42,0,1)*(.70+.36*gr)*(.84+.22*gr2);rim=np.clip(-bs-.62,0,1)*.7
    col=np.stack([np.interp(np.clip(lit*(.62+.55*bt),0,1),[0,.25,.55,1],q) for q in([.020,.16,.56,1.],[.034,.20,.50,.93],[.052,.23,.40,.74])],-1)*dark+rim[...,None]*np.array([.05,.13,.16])
    s=(slice(y0,y1),slice(x0,x1));cv=cov[...,None];can[s]=can[s]*(1-cv)+col*cv;al[s]=al[s]*(1-cov)+cov
P=lambda *q:[(x+PL,y+PT) for x,y in q]
back=np.zeros((H,W,3),'f4');ba=np.zeros((H,W),'f4')
horn(back,ba,P((1240,330),(1080,180),(860,60),(600,-40),(330,-60),(120,-160)),50,6,.62,3)
horn(back,ba,P((900,80),(820,-60),(780,-200),(690,-310)),28,4,.62,4)
horn(back,ba,P((560,-46),(470,-150),(420,-270)),20,3,.62,5)
fr=np.zeros((H,W,3),'f4');fa=np.zeros((H,W),'f4')
horn(fr,fa,P((1010,400),(850,260),(620,170),(330,120),(40,130),(-230,40),(-400,-120)),66,6,1,11)
horn(fr,fa,P((640,176),(520,40),(470,-120),(350,-260)),36,4,1,12)
horn(fr,fa,P((250,120),(120,10),(60,-130),(-40,-230)),27,3,1,13)
horn(fr,fa,P((-80,100),(-190,150),(-320,130)),17,3,1,14)
fa*=1-sm(860+PL,1010+PL,X)*.96                                                           # gốc sừng chìm vào bờm
# nanh
def fang(x,y,l,w,seed,lean=0):horn(A,M,P((x,y-10),(x+lean*.4,y+l*.5),(x+lean,y+l)),w,2,1.12,seed)
fang(2030,772,74,15,21,-14);fang(1890,768,50,11,22,-8);fang(1760,770,34,8,23,-6)
hs=A*M[...,None]+fr*fa[...,None]*(1-M[...,None]);hm=M+fa*(1-M)
# sừng trước nằm trên bờm ở phần gần gốc
k=(fa*sm(900+PL,700+PL,X))[...,None];hs=hs*(1-k)+fr*k;hm=hm*(1-k[...,0])+k[...,0]
o=hs+back*ba[...,None]*(1-hm[...,None]);om=hm+ba*(1-hm)
rgb=o/np.maximum(om,1e-3)[...,None]
# con mắt nhìn: mở to thêm, con ngươi hướng xuống
def look(rgb):
    g=np.exp(-(((X-ex)/150)**2+((Y-ey+4)/80)**2)**2);yy=ey+(Y-ey)/(1+.42*g);r=cv2.remap(rgb.astype('f4'),X,yy.astype('f4'),cv2.INTER_CUBIC);return np.clip(r,0,1)
save=lambda a,m,f:Image.fromarray((np.dstack([np.clip(a,0,1),np.clip(m,0,1)])*255).round().astype('u1'),'RGBA').save(D+f)
save(rgb,om,'rong-dau.png');save(look(rgb),om,'rong-nhin.png')
v=Image.new('RGB',(W,H),(150,166,170));i=Image.open(D+'rong-dau.png');v.paste(i,(0,0),i);v=v.resize((W//2,H//2));e=Image.new('RGB',(W//2,H//2+320),(20,30,40));e.paste(v,(0,0))
for q,f in enumerate(['rong-dau.png','rong-nhin.png']):
    j=Image.open(D+f).crop((ex-330,ey-170,ex+430,ey+170)).convert('RGB');e.paste(j.resize((715,320)),(q*740,H//2))
e.save(D+'../../r.png');print(W,H)
