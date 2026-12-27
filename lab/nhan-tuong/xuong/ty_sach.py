"""Làm sạch bộ tranh Thanh Y: tách nền tranh mẫu, cứu tóc và dải buộc, uốn theo tỉ lệ tranh đứng Đông Nam, rồi hòa màu ba hướng còn lại theo tranh mẫu.
python ty_sach.py [thư mục tạm]   đọc ../nguon/thanh-y/goc, ghi ../nguon/thanh-y/sach (khoảng một phút)"""
import os, sys, tempfile
import numpy as np, cv2
from PIL import Image
from pymatting import estimate_alpha_cf, estimate_foreground_ml
G = '../nguon/thanh-y/goc/'; T = (sys.argv[1].rstrip('/') if len(sys.argv) > 1 else tempfile.mkdtemp()) + '/'; os.makedirs(T, exist_ok=True)


def tach():
    im=np.array(Image.open(G+'concept.webp').convert('RGB'));H,W=im.shape[:2]
    lab=cv2.cvtColor(im,cv2.COLOR_RGB2LAB).astype(np.float32)
    # nền: mặt cong mượt khớp vào các điểm ở rìa
    m=np.zeros((H,W),bool);m[:,:70]=1;m[:,760:]=1;m[:8]=1;m[:230,:250]=1;m[:200,640:]=1
    yy,xx=np.mgrid[:H,:W];X=np.stack([np.ones(H*W),*(f.ravel() for f in (xx/W,yy/H,(xx/W)**2,(yy/H)**2,xx*yy/W/H,(yy/H)**3,(xx/W)**3))],1)
    bg=np.stack([X@np.linalg.lstsq(X[m.ravel()],lab[...,c][m],rcond=None)[0] for c in range(3)],1).reshape(H,W,3)
    d=lab-bg;d=cv2.GaussianBlur(d,(0,0),1.2);D=np.sqrt((d[...,0]*.55)**2+(d[...,1]*1.6)**2+(d[...,2]*1.3)**2)
    gc=np.full((H,W),cv2.GC_PR_BGD,np.uint8);gc[D>16]=cv2.GC_PR_FGD;gc[D>34]=cv2.GC_FGD;gc[m]=cv2.GC_BGD
    np.save(T+'D.npy',D);np.save(T+'bg.npy',bg)
    b=np.zeros((1,65));f=np.zeros((1,65));cv2.grabCut(im[...,::-1].copy(),gc,None,b,f,4,cv2.GC_INIT_WITH_MASK)
    g=((gc==1)|(gc==3)).astype(np.uint8);n,l,s,_=cv2.connectedComponentsWithStats(g);g=(l==1+np.argmax(s[1:,4])).astype(np.uint8)
    Image.fromarray(g*255).save(T+'gc.png')


def mat():
    im=np.array(Image.open(G+'concept.webp').convert('RGB'));H,W=im.shape[:2];g=np.array(Image.open(T+'gc.png'))//255;D=np.load(T+'D.npy')
    UG=[(329,1350),(327,1380),(327,1400),(326,1420),(327,1432),(324,1445),(322,1462),(320,1480),(318,1492),(316,1500),(317,1508),(321,1517),(327,1521),(345,1524),(370,1524),(388,1520),(399,1517),(401,1508),(400,1497),(398,1480),(393,1460),(391,1440),(391,1420),(389,1400),(391,1380),(391,1350)]
    UX=[(519,1350),(515,1375),(512,1395),(511,1410),(512,1425),(519,1429),(530,1431),(552,1431),(560,1428),(575,1429),(590,1436),(602,1443),(625,1448),(645,1448),(662,1442),(675,1438),(676,1430),(672,1422),(671,1411),(660,1407),(642,1402),(625,1390),(612,1375),(602,1365),(597,1350)]
    u=np.zeros((H,W),np.uint8);cv2.fillPoly(u,[np.array(UG),np.array(UX)],1)
    g[1352:]=np.minimum(1,u[1352:]);n,l,s,_=cv2.connectedComponentsWithStats(g);g=(l==1+np.argmax(s[1:,4])).astype(np.uint8)
    E=lambda a,r:cv2.erode(a,cv2.getStructuringElement(2,(2*r+1,2*r+1)));Di=lambda a,r:cv2.dilate(a,cv2.getStructuringElement(2,(2*r+1,2*r+1)))
    tri=np.full((H,W),.5);lo,ng=E(g,4),Di(g,5)
    toc=np.zeros((H,W),bool);toc[:430,360:660]=1;ngt=Di(g,16);lot=E(g,9)
    tri[lo==1]=1;tri[ng==0]=0;tri[toc&(lot==0)&(ngt==1)]=.5;tri[toc&(D>42)&(g==1)]=1
    tri[1352:][E(g,2)[1352:]==1]=1;tri[1352:][Di(g,2)[1352:]==0]=0
    # khoảng trống giữa tay và thân
    tri[(D<5)&(g==0)&~toc]=0
    Image.fromarray((tri*255).astype(np.uint8)).save(T+'tri.png')
    a=estimate_alpha_cf(im/255.,tri)
    f=estimate_foreground_ml(im/255.,a);o=np.dstack([f,a]).clip(0,1);Image.fromarray((o*255+.5).astype(np.uint8)).save(T+'concept.png')


def toc():
    im=np.array(Image.open(G+'concept.webp').convert('RGB'));H,W=im.shape[:2]
    C=np.array(Image.open(T+'concept.png')).astype(np.float32)/255;D=np.load(T+'D.npy');bg=np.load(T+'bg.npy');g=np.array(Image.open(T+'gc.png'))>0
    bgR=cv2.cvtColor(np.clip(bg,0,255).astype(np.uint8),cv2.COLOR_LAB2RGB).astype(np.float32)/255;I=im.astype(np.float32)/255
    R1=[(496,37),(482,33),(470,38),(462,52),(450,60),(441,66),(432,78),(424,92),(420,99),(405,111),(390,122),(368,126),(343,133),(320,138),(300,147),(290,155),(287,162),(279,177),(266,190),(264,199),(263,218),(266,223),(268,206),(277,191),(290,178),(299,176),(310,166),(325,158),(345,146),(358,137),(372,141),(390,139),(400,132),(412,117),(424,104),(433,96),(441,80),(450,68),(462,59),(498,40)]
    R2=[(430,112),(424,130),(418,146),(408,165),(392,178),(372,188),(357,199),(345,212),(338,227),(326,246),(319,262),(318,272),(323,258),(337,240),(343,232),(345,238),(350,222),(356,210),(372,205),(386,204),(396,196),(404,187),(417,170),(425,155),(433,135),(437,120),(434,112)]
    MAT=[(470,45),(560,60),(570,95),(574,115),(574,140),(569,160),(567,178),(560,188),(555,200),(556,215),(566,240),(600,300),(430,300),(470,240),(470,180),(455,145),(455,125),(460,80)]
    p=np.zeros((H,W),np.uint8);cv2.fillPoly(p,[np.array(q) for q in (R1,R2,MAT)],255)
    p=cv2.GaussianBlur(p,(0,0),.9)/255.
    Y=np.arange(H)[:,None]
    L=cv2.cvtColor(im,cv2.COLOR_RGB2LAB)[...,0].astype(np.float32);dL=bg[...,0]-L
    a1=C[...,3];vai=np.zeros((H,W),np.uint8);cv2.fillPoly(vai,[np.array([(556,205),(572,212),(600,242),(640,261),(672,300),(540,300)])],1);ao=np.where(((D>14)&g&(Y>232))|((vai>0)&(Y>205)),np.where(vai>0,np.maximum(a1,g),a1),0);ao[300:]=a1[300:]
    k=np.clip((dL-9)/62,0,1);vung=np.zeros((H,W),np.float32);vung[0:300,395:640]=1;vung[225:272,335:400]=1;vung=cv2.GaussianBlur(vung,(0,0),3)
    k=k*vung;n,l,s,_=cv2.connectedComponentsWithStats((k>.12).astype(np.uint8));bo=np.isin(l,np.where(s[:,4]<60)[0]);k[bo]=0
    a=np.maximum(np.maximum(p,ao),k);a[:300,:]=np.where(np.arange(W)[None]>640,ao[:300],a[:300])
    F=np.where(a[...,None]>.98,I,np.clip((I-(1-a[...,None])*bgR)/np.maximum(a[...,None],.05),0,1));toc=np.array([.17,.14,.12]);t=np.clip((.75-a)/.45,0,1)[...,None]*(k>=np.maximum(p,ao)-.02)[...,None];F=F*(1-t)+toc*t
    F=np.where((Y<300)[...,None],F,C[...,:3]);v=(p>.02)&(p<.98)&(k<p);F2=cv2.inpaint((I*255).astype(np.uint8),((p<.97)&(cv2.dilate((p>.02).astype(np.uint8),np.ones((3,3)))>0)).astype(np.uint8),3,cv2.INPAINT_TELEA)/255.;F=np.where(v[...,None],F2,F)
    o=(np.dstack([F,a]).clip(0,1)*255+.5).astype(np.uint8);Image.fromarray(o).save(T+'concept2.png')


def khop():
    if os.path.exists('../nguon/thanh-y/khop.npz'): return   # điểm khớp đã chốt; xóa tệp này để dò lại từ đầu
    c=np.array(Image.open(T+'concept2.png'));i=np.array(Image.open(G+'idle-atlas.webp').crop((0,0,609,646)))
    k=.4;cs=cv2.resize(c,None,fx=k,fy=k,interpolation=cv2.INTER_AREA)
    N=lambda a:(a[...,:3]*(a[...,3:]/255.)+128*(1-a[...,3:]/255.)).astype(np.uint8)
    g1=cv2.cvtColor(N(cs),cv2.COLOR_RGB2GRAY);g2=cv2.cvtColor(N(i),cv2.COLOR_RGB2GRAY);cl=cv2.createCLAHE(3,(8,8));g1,g2=cl.apply(g1),cl.apply(g2)
    f=cv2.SIFT_create(6000,contrastThreshold=.01);p,d=f.detectAndCompute(g1,None);q,e=f.detectAndCompute(g2,None)
    m=cv2.BFMatcher().knnMatch(d,e,k=2);P=np.array([p[a.queryIdx].pt for a,b in m if a.distance<.86*b.distance]);Q=np.array([q[a.trainIdx].pt for a,b in m if a.distance<.86*b.distance])
    A,inl=cv2.estimateAffine2D(P,Q,ransacReprojThreshold=30);r=np.hypot(*(P@A[:,:2].T+A[:,2]-Q).T);ok=r<38;P,Q=P[ok],Q[ok]
    # nhất quán lân cận
    for _ in range(4):
        D=np.hypot(P[:,None,0]-P[None,:,0],P[:,None,1]-P[None,:,1]);V=Q-(P@A[:,:2].T+A[:,2]);n=np.argsort(D,1)[:,1:9];med=np.median(V[n],1);r=np.hypot(*(V-med).T);ok=r<4.5;P,Q=P[ok],Q[ok]
    np.savez('../nguon/thanh-y/khop.npz',P=P/k,Q=Q)


def uon():
    from scipy.interpolate import RBFInterpolator
    KP=920/604
    c=np.array(Image.open(T+'concept2.png'));i=np.array(Image.open(G+'idle-atlas.webp').crop((0,0,609,646)))
    z=np.load('../nguon/thanh-y/khop.npz');P,Q=z['P'],z['Q']
    MOC=[((360,1524),(303,618)),((672,1430),(433,560)),((512,1420),(355,553)),((327,1400),(277,576)),((746,470),(438,189)),((675,762),(408,315)),((266,215),(221,115)),((322,262),(242,128)),((100,1165),(160,467)),((135,1270),(179,524)),((245,1350),(240,546)),((235,800),(230,342)),((380,820),(296,352)),((707,1000),(428,405)),((485,14),(305,17))]
    Pa=np.array([a for a,b in MOC],float);Qa=np.array([b for a,b in MOC],float)
    def cung(ho,tam_c,tam_i,k,q=0):
        # khối cứng: lưới điểm trong hộp của tranh mẫu, phóng đều k lần quanh tâm, xoay q
        g=np.stack(np.meshgrid(np.linspace(ho[0],ho[2],6),np.linspace(ho[1],ho[3],6)),-1).reshape(-1,2);c,s_=np.cos(q),np.sin(q);v=(g-tam_c)*k*.4;return g,np.stack([v[:,0]*c-v[:,1]*s_,v[:,0]*s_+v[:,1]*c],1)+tam_i
    KH=[((400,10,600,215),(536,132),(345,68),1.07,.0),((300,1290,400,1525),(360,1524),(303,618),1.04,.02),((510,1240,675,1445),(590,1440),(396,567),1.04,.03),((330,720,390,825),(357,772),(286,326),1.05,0),((590,560,735,640),(705,600),(422,238),1.03,.03)]
    giu=np.ones(len(Q),bool);gt=np.ones(len(Pa),bool)
    for h,a,b,k,q in KH:
        giu&=~((P[:,0]>h[0]-25)&(P[:,0]<h[2]+25)&(P[:,1]>h[1]-25)&(P[:,1]<h[3]+25));gt&=~((Pa[:,0]>h[0]-10)&(Pa[:,0]<h[2]+10)&(Pa[:,1]>h[1]-10)&(Pa[:,1]<h[3]+10))
    P,Q,Pa,Qa=P[giu],Q[giu],Pa[gt],Qa[gt]
    CUNG=[cung(*[np.array(v,float) if isinstance(v,tuple) else v for v in t]) for t in KH]
    X=np.vstack([Q,Qa]+[b for a,b in CUNG]);Y=np.vstack([P,Pa]+[a for a,b in CUNG]);w=np.r_[np.full(len(Q),1),np.full(len(Qa),1)]
    f=RBFInterpolator(X/300,Y/300,kernel='thin_plate_spline',smoothing=.02)
    W,H=int(609*KP),int(646*KP);g=np.stack(np.meshgrid(np.arange(0,W+16,16),np.arange(0,H+16,16)),-1).reshape(-1,2)/KP
    m=(f(g/300)*300).reshape(len(range(0,H+16,16)),-1,2).astype(np.float32);mp=cv2.resize(m,(m.shape[1]*16,m.shape[0]*16),interpolation=cv2.INTER_CUBIC)
    # resize lệch nửa ô: dựng lại bằng remap chính xác
    gx,gy=np.meshgrid(np.arange(W,dtype=np.float32)/16,np.arange(H,dtype=np.float32)/16);mp=np.dstack([cv2.remap(m[...,k],gx,gy,cv2.INTER_CUBIC) for k in (0,1)])
    yy,xx=np.mgrid[:H,:W].astype(np.float32);ii=np.dstack([xx,yy])/KP
    for (h,a,b,k,q),mem in zip(KH,(46,26,26,22,22)):
        c_,s_=np.cos(-q),np.sin(-q);v=(ii-np.array(b))/(k*.4);R=np.dstack([v[...,0]*c_-v[...,1]*s_,v[...,0]*s_+v[...,1]*c_])+np.array(a)
        dx=np.maximum(np.maximum(h[0]-R[...,0],R[...,0]-h[2]),0);dy=np.maximum(np.maximum(h[1]-R[...,1],R[...,1]-h[3]),0);w=1-np.clip(np.hypot(dx,dy)/(mem*2.5),0,1);w=(w*w*(3-2*w))[...,None];mp=mp*(1-w)+R*w
    mp=mp.astype(np.float32);pre=c.astype(np.float32);pre[...,:3]*=pre[...,3:]/255;s=1/ (KP*.4);pre=cv2.GaussianBlur(pre,(0,0),.55)
    o=cv2.remap(pre,mp[...,0],mp[...,1],cv2.INTER_LANCZOS4,borderValue=0);a=o[...,3:].clip(1e-3,255);o[...,:3]=np.where(a>2,o[...,:3]*255/a,0);o=o.clip(0,255).astype(np.uint8);Image.fromarray(o).save(T+'se.png')


KP = 920 / 604
W,H=int(609*KP),int(646*KP)
def sach(o):
    """bỏ quầng alpha thừa, lấy lại màu thật ở mép, giảm hạt"""
    o=o.copy();a=o[...,3].astype(np.float32);n,l,s,_=cv2.connectedComponentsWithStats((a>90).astype(np.uint8));lon=np.isin(l,1+np.where(s[1:,4]>400)[0]).astype(np.uint8);gan=cv2.dilate(lon,cv2.getStructuringElement(2,(9,9)))
    a=np.clip((a-26)/(255-26-12),0,1)*gan;rgb=cv2.fastNlMeansDenoisingColored(o[...,:3][...,::-1].copy(),None,2.2,3,5,15)[...,::-1];f=estimate_foreground_ml(rgb/255.,a.astype(np.float64));return (np.dstack([f,a]).clip(0,1)*255+.5).astype(np.uint8)
def phong(o,W,H):
    p=o.astype(np.float32);p[...,:3]*=p[...,3:]/255;p=cv2.resize(p,(W,H),interpolation=cv2.INTER_CUBIC);a=p[...,3:].clip(1e-3,255);c=np.where(a>1,p[...,:3]*255/a,0);c=c+.38*(c-cv2.GaussianBlur(c,(0,0),1.5));return np.dstack([c,p[...,3]]).clip(0,255).astype(np.uint8)
lab=lambda r:cv2.cvtColor((r/255.).astype(np.float32),cv2.COLOR_RGB2LAB)
def hoc(tu,den,s=5):
    m=(tu[...,3]>250)&(den[...,3]>250);w=cv2.erode(m.astype(np.uint8),np.ones((15,15)))>0;B=lambda x:cv2.GaussianBlur(lab(x[...,:3]),(0,0),s);return B(tu)[w],B(den)[w]
def lut(X,Y,sig=6.,lam=1e-3):
    # hồi quy nhân có nền tuyến tính
    A_=np.c_[X,np.ones(len(X))];M=np.linalg.lstsq(A_.T@A_+np.eye(4)*50,A_.T@Y,rcond=None)[0];R=Y-A_@M;N=(24,24,24);lo=np.array([0,-30,-40.]);hi=np.array([100,50,50.]);q=np.clip((X-lo)/(hi-lo)*(np.array(N)-1),0,np.array(N)-1).round().astype(int);w=np.zeros(N);v=np.zeros(N+(3,));np.add.at(w,tuple(q.T),1);np.add.at(v,tuple(q.T),R)
    from scipy.ndimage import gaussian_filter as G
    sg=[sig/((hi[i]-lo[i])/(N[i]-1)) for i in range(3)];w2=G(w,sg);v2=np.stack([G(v[...,k],sg) for k in range(3)],-1);return M,v2/(w2[...,None]+w.sum()*2e-6),lo,hi,N
def ap(o,L,muc=1):
    from scipy.ndimage import map_coordinates as mc
    M,v,lo,hi,N=L;x=lab(o[...,:3]);n=cv2.GaussianBlur(x,(0,0),2.5);f=n.reshape(-1,3);q=((f-lo)/(hi-lo)*(np.array(N)-1)).T;d=f@M[:3]+M[3]-f+np.stack([mc(v[...,k],q,order=1,mode='nearest') for k in range(3)],1);y=x+muc*d.reshape(x.shape);r=cv2.cvtColor(y.astype(np.float32),cv2.COLOR_LAB2RGB);return np.dstack([r.clip(0,1)*255,o[...,3]]).astype(np.uint8)


def mau():
    at=np.array(Image.open(G+'idle-atlas.webp'));F={k:phong(sach(at[y:y+646,x:x+609]),W,H) for k,x,y in (('se0',0,0),('sw',609,0),('ne',0,646),('nw',609,646))}
    se=np.array(Image.open(T+'se.png'));L=lut(*hoc(F['se0'],se));np.save(T+'lut.npy',np.array(L,dtype=object),allow_pickle=True)
    for k in F:Image.fromarray(ap(F[k],L)).save(T+f'{k}.png')

if __name__ == '__main__':
    for f in (tach, mat, toc, khop, uon, mau): print(f.__name__); f()
    for k in ('se', 'sw', 'ne', 'nw'): Image.open(T + k + '.png').save('../nguon/thanh-y/sach/' + k + '.webp', quality=95, method=5)
