# Vảy từng chiếc, nếp nhăn, màu: vẽ trong mặt phẳng ảnh rồi chiếu lên khối
import numpy as np,cv2,time,nan as N,may as M
from scipy.spatial import cKDTree as KD
t0=time.time();z=np.load('nen.npz');P,n,hit,S=z['P'],z['n'],z['hit'],float(z['S']);H,W=hit.shape;rng=np.random.default_rng(11)
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
def fbm(c,o=4,seed=0,ax=1):
    r=np.zeros((H,W),'f4');a=.5;q=np.random.default_rng(seed)
    for k in range(o):r+=a*(cv2.resize(q.random((max(3,int(H/c)+3),max(3,int(W/c/ax)+3)),dtype='f4'),(W,H),interpolation=cv2.INTER_CUBIC)-.5)*2;a*=.5;c/=2
    return r
iy,ix=np.nonzero(hit);p=P[iy,ix].copy();ny=n[iy,ix];gan=p[:,1]<.25;p[:,1]=np.abs(p[:,1]);X,Y,Z=p.T
def kc(ds,k=300): # khoảng cách tới đường cong, tham số dọc đường
    c=N.cong(ds,k);d,i=KD(c[:,:3]).query(p,workers=4);return d,i/(k-1)
def anh(v,nen=0):o=np.full((H,W),nen,'f4');o[iy,ix]=v;return o
dT,tT=kc(N.MOI);dD,tD=kc(N.MOID);dU,_=kc(N.MOI+[0,0,.55])
e=p-N.MAT;a=.30;eu=e[:,0]*np.cos(a)-e[:,2]*np.sin(a);ew=e[:,0]*np.sin(a)+e[:,2]*np.cos(a);dE=np.sqrt((eu/1.25)**2+(ew/.92)**2+(e[:,1]*.4)**2)
dW,_=kc(np.array([(5.25,0,1.5),(5.1,0,1.95),(4.75,0,2.4),(4.2,0,2.68),(3.6,0,2.86),(3.1,0,3.2)]));dW2,_=kc(np.array([(4.45,0,1.6),(4.2,0,1.95),(3.7,0,2.1),(3.2,0,2.24),(2.7,0,2.5)]));dW3,_=kc(np.array([(3.6,0,1.7),(3.3,0,1.9),(2.9,0,2.0),(2.45,0,2.24)]));dW=np.minimum(np.minimum(dW,dW2+.05),dW3+.08)
tai=np.array([(-2.1,1.8,1.9),(-2.6,2.05,2.1),(-3.4,2.25,2.42),(-4.5,2.5,2.95)]);dA,tA=kc(tai)
GAI=[]
for i,(aa,l,w_) in enumerate([(.52,2.3,.20),(.24,2.85,.23),(-.08,2.95,.23),(-.42,2.55,.21),(-.80,1.95,.18)]):
    x0,z0=-1.55-.10*i,1.0-.46*i;GAI.append([(x0-l*.18*np.cos(aa),1.74,z0+l*.18*np.sin(aa)),(x0-l*.30*np.cos(aa),1.78,z0+l*.30*np.sin(aa)),(x0-l*.66*np.cos(aa+.06),2.02,z0+l*.66*np.sin(aa+.06)),(x0-l*np.cos(aa+.30),2.02,z0+l*np.sin(aa+.30))])
dg=[kc(np.array(q)) for q in GAI];dG=np.min([q[0] for q in dg],0);iG=np.argmin([q[0] for q in dg],0);tG=np.choose(iG,[q[1] for q in dg])
may_=N.cong(np.array([(2.1,1.08,1.40),(1.35,1.36,1.66),(.45,1.54,2.02),(-.55,1.56,2.42),(-1.55,1.50,2.86),(-2.6,1.46,3.42)]),200);dB,iB=KD(may_).query(p,workers=4);tB=iB/199
mui=np.sqrt(((X-5.55)/.85)**2+((Y-.62)/.8)**2+((Z-1.22)/.62)**2)
f1_=fbm(60*S,4,1)[iy,ix]
# mặt nạ vùng, 0..1
kMui=1-sm(.75,1.12,mui);kMoiT=(1-sm(.17,.27,dT));kMoiD=1-sm(.15,.24,dD);kMat=1-sm(.60,.74,dE);kMao=1-sm(.24,.36,dW);kMao*=sm(1.55,1.85,Z);kTai=(1-sm(.40,.55,dA))*sm(.02,.2,tA)*sm(-2.2,-2.55,X);kGai=(1-sm(.24,.34,dG))*sm(.02,.30,tG);kSung=(1-sm(.28,.40,dB))*sm(.55,.80,tB)
bung=np.clip(sm(-.86,-1.16,Z-.10*np.clip(X,-6,0)+.05*f1_*1.0)*sm(4.7,4.2,X),0,1) # họng, bụng cổ: tấm ngang
bung=bung*(1-kGai);tran=(1-kMat)*(1-kMoiT)*(1-kMoiD)*(1-kMui)*(1-kMao)*(1-kTai)*(1-kGai)*(1-kSung);kV=tran*(1-bung)
print('mặt nạ',round(time.time()-t0,1))
# bán kính vảy theo vùng (đơn vị)
r=.115+.10*sm(1.5,-1.0,X)+.13*sm(-1.5,-4.5,X)-.045*sm(1.5,.7,dE)-.02*sm(3,5,X);r*=np.where(Z>1.6,.95,1);r*=1-.30*(1-sm(.2,.6,np.minimum(dT,dU)));r*=1-.35*(1-sm(.1,.5,dG));r+=.085*np.exp(-(dB/.30)**2)*(1-sm(.62,.8,tB));r+=.05*np.exp(-(Y/.32)**2)*sm(1.1,1.4,Z);r=np.clip(r,.055,.5)
mat=np.clip(-(ny@M.F),.05,1);rp=r*M.TL*S*(.40+.60*mat)
# gieo tâm vảy: mật độ ~1/r², nới Lloyd
sel=np.nonzero(kV>.35)[0];w=1/rp[sel]**2;K=int(w.sum()/2.25);print('số vảy',K)
cS=sel[rng.choice(len(sel),200000,p=w/w.sum())];q=np.stack([ix[cS],iy[cS]],1).astype('f4');c=q[rng.choice(len(q),K,replace=False)]
for k in range(24):
    i=KD(c).query(q,workers=4)[1];m=np.bincount(i,minlength=K);u=np.stack([np.bincount(i,q[:,a],K) for a in(0,1)],1)/np.maximum(m,1)[:,None];c=np.where(m[:,None]>0,u,c)
j=KD(np.stack([ix,iy],1)).query(c)[1];cr=rp[j];cp=p[j];cn=ny[j]
# chiều mọc: về sau, xòe lên ở đỉnh đầu, xuống ở hàm
d3=np.stack([-np.ones(K),np.zeros(K),.28*(cp[:,2]-.9)+.25*sm(1,-2,cp[:,0])*(cp[:,2]-.6)],1);ve=cp-N.MAT;de=np.linalg.norm(ve[:,[0,2]],axis=1);q_=np.exp(-(de/1.3)**2)[:,None];d3=d3*(1-.55*q_)+.55*q_*np.stack([ve[:,0]/np.maximum(de,.1)-.5,0*de,ve[:,2]/np.maximum(de,.1)],1)
d3-=cn*(d3*cn).sum(1,keepdims=True);dx,dy=d3@M.R,-(d3@M.U);l=np.hypot(dx,dy)+1e-6;dx,dy=dx/l,dy/l
co=np.clip(l/np.linalg.norm(d3,axis=1).clip(1e-6),.35,1)
h=np.zeros((H,W),'f4');idv=np.zeros((H,W),'f4');vien=np.full((H,W),99,'f4');tv=np.zeros((H,W),'f4');dau=np.zeros((H,W),'f4')
ry=np.random.default_rng(3).random(K).astype('f4');thu=np.argsort(cp[:,0]+.02*ry)
for i in thu: # sau vẽ trước, trước đè lên
    R=cr[i];B=int(R*1.9)+3;cx,cy=c[i];x0,x1,y0,y1=max(0,int(cx)-B),min(W,int(cx)+B+1),max(0,int(cy)-B),min(H,int(cy)+B+1)
    yy,xx=np.mgrid[y0:y1,x0:x1].astype('f4');xx=xx-cx;yy=yy-cy;t=(xx*dx[i]+yy*dy[i])/R;s=(-xx*dy[i]+yy*dx[i])/R
    mep=1.42;rong=1.16*np.where(t>.1,np.sqrt(np.clip(1-(np.maximum(t-.1,0)/(mep-.1))**2.3,0,1)),1-.14*np.clip(-t+.1,0,1)**2);e=np.minimum(rong-np.abs(s),t+1.15)*R*.86
    tr=e>0;hh=(.18+.82*np.clip((t+1.1)/2.45,0,1))*(1-.42*(s/np.maximum(rong,.2))**2)*np.clip(e/(R*.16),0,1)**.5+.10*np.exp(-(s/.09)**2)*sm(1.1,.3,t)*sm(-1,-.2,t)
    v=(slice(y0,y1),slice(x0,x1));h[v]=np.where(tr,hh*R,h[v]);idv[v]=np.where(tr,ry[i],idv[v]);vien[v]=np.where(tr,e/R,vien[v]);tv[v]=np.where(tr,t,tv[v]);dau[v]=np.where(tr,1,dau[v])
print('vảy',round(time.time()-t0,1))
A=lambda x:x[iy,ix]
f1=A(fbm(60*S,4,1));f2=A(fbm(16*S,4,2));f3=A(fbm(5*S,3,3));px=1/(M.TL*S)
cao=A(h)*px*.62*kV*dau[iy,ix]                                            # độ cao vảy, đơn vị
ranh=lambda v,w:np.exp(-(v/w)**2)
# nếp quanh mắt: đồng tâm, đứt quãng
ph=dE*1.0+.035*f2;nep=np.zeros_like(dE)
for k,(r0,w0,a0) in enumerate([(.66,.018,1),(.75,.016,.8),(.85,.02,.9),(.97,.018,.6)]):nep+=a0*ranh(ph-r0,w0)*np.clip(.65+.9*A(fbm(50*S,2,20+k)),0,1)
ngang=np.sin(np.arctan2(ew,eu)*58+f1*5)*.5+.5;nep_=nep*(1-sm(1.05,1.25,dE));cao-=.030*nep_;cao+=.0045*ngang*(1-sm(.62,.95,dE))*sm(.55,.62,dE)
# môi: rãnh dọc, hạt nhỏ
for d,t,k,m in((dT,tT,120,kMoiT),(dD,tD,96,kMoiD)):cao-=.016*ranh(((t*k+f1*.8)%1)-.5,.10)*m;cao+=.006*f3*m
# mũi: nếp đồng tâm quanh lỗ, hạt
dm=np.sqrt((X-5.60)**2+(Y-.80)**2*.6+(Z-1.24)**2);cao-=.020*kMui*sum(ranh(dm+.03*f2-r0,.014) for r0 in(.42,.52,.63,.76));cao+=.010*f3*kMui
# gai, sừng mày, tai, mào: vân dọc và vòng
def van(d,t,k,soi,vong,am):return am*k*(.6*ranh(((d*soi+f2*.35)%1)-.5,.16)*-1-.5*ranh(((t*vong+f1*.7)%1)-.5,.13)*sm(1,.4,t))
cao+=van(dG,tG,kGai,11,0,.011)+van(dB,tB,kSung,12,22,.016)+van(dA,tA,kTai,8,0,.018)+van(dW,X*0,kMao,9,0,.010)
# tấm bụng dưới hàm và cổ
xb=np.clip(4.7-(X+.42*np.clip(Z+1,-2,1)+.02*f2),0,12);bp=(np.log(.27+.085*xb)/.085)%1;be=np.minimum(bp,1-bp);cao+=bung*(.075*np.sin(np.clip(bp,0,1)*np.pi)**.5+.05*bp-.02);ranhB=ranh(be,.05)*bung
cao+=.0035*f3+.006*f2*(1-kV)
sau=np.where(hit,P@M.F,8).astype('f4');q9=np.ones((9,9),'u1');bac=(cv2.dilate(sau,q9)-cv2.erode(sau,q9))[iy,ix];cao*=1-sm(.16,.34,bac) # chỗ khối này che khối kia: thôi lồi lõm, mép khỏi răng cưa
vi=A(vien);ii=A(idv);tt=A(tv);co_=dau[iy,ix]*kV
# ── màu (tuyến tính)
C=lambda *v:np.array(v,'f4')
ramp=lambda L,st:np.stack([np.interp(L,[s[0] for s in st],[s[1][k] for s in st]) for k in range(3)],1).astype('f4')
L=np.clip(.50+.34*(ii-.5)+.20*f1+.12*f2+.16*sm(.4,2.4,Z)-.16*sm(.4,-1.2,Z)+.10*(tt*.4)*co_,0,1)
col=ramp(L,[(0,(.004,.016,.026)),(.3,(.007,.042,.056)),(.55,(.018,.098,.108)),(.8,(.058,.185,.168)),(1,(.17,.28,.21))])
nang=sm(.7,2.5,Z+.35*f1+.25*ny[:,2]);col=col*(1-.55*(nang*co_)[:,None])+ramp(L*.9+.25*(ii-.5),[(0,(.03,.07,.06)),(.45,(.16,.19,.11)),(.8,(.42,.36,.17)),(1,(.62,.52,.27))])*.55*(nang*co_)[:,None];vang=sm(.88,.94,ii)*co_*sm(.3,1.6,Z+.4*f1);col=col*(1-.62*vang[:,None])+C(.42,.30,.10)*.62*vang[:,None]                                  # vảy ánh kim
mepv=np.exp(-((vi-.13)/.07)**2)*sm(.0,.7,tt)*co_;col+=C(.40,.32,.14)*(.50*mepv*(.35+.65*ii))[:,None]                                   # viền vàng ở mép tự do
col*=(1-.60*np.exp(-(vi/.07)**2)*co_)[:,None]
kem=ramp(np.clip(.55+.3*f1+.2*f2,0,1),[(0,(.10,.11,.075)),(.5,(.27,.265,.17)),(1,(.50,.45,.29))])                                    # bụng, họng
def pha(c,m,k):m=(m*k)[:,None];return col*(1-m)+c*m
col=pha(kem,bung,.95);col*=(1-.72*ranhB)[:,None]
da=ramp(np.clip(.5+.35*f1+.25*f2,0,1),[(0,(.010,.040,.050)),(.5,(.030,.100,.105)),(1,(.09,.20,.18))])
col=pha(da,kMat,.9);col=pha(da*C(1.15,1.05,1),kMui,.85);col=pha(da*C(1.7,1.25,1.0)+C(.03,.02,.012),np.maximum(kMoiT,kMoiD),.85)
col*=(1-.65*np.clip(nep_,0,1))[:,None]
sg=lambda t,m:ramp(np.clip(t+.12*f2,0,1),m)
xg=[(0,(.010,.050,.060)),(.40,(.030,.115,.115)),(.72,(.24,.22,.12)),(1,(.74,.56,.28))]
col=pha(sg(tG,xg),kGai,.95);col=pha(sg(tB*1.6-.6,xg),kSung,.95)
col=pha(ramp(np.clip(1-dA/.42,0,1),[(0,(.06,.17,.16)),(.5,(.14,.13,.10)),(1,(.24,.12,.085))]),kTai,.85)
col=pha(sg(np.clip((Z-1.6)/1.5,0,1),[(0,(.015,.075,.085)),(.32,(.07,.10,.07)),(.62,(.40,.24,.08)),(1,(.86,.52,.17))]),kMao,.95)                             # mào: vàng lửa
hm=((dT<.9)&(Z<N.MOI[(tT*(len(N.MOI)-1)).astype(int),2]-.22)&(Z>N.MOID[(tD*(len(N.MOID)-1)).astype(int),2]+.20)&(X>-.6));kh=A(cv2.GaussianBlur(anh(hm.astype('f4')),(0,0),2.5*S));col=pha(C(.055,.012,.014),kh,.9) # trong miệng
nh=np.clip(.52+.22*f2-.12*mepv+.25*(1-co_)*0+.1*(ii-.5),.25,.85);nh=nh*(1-.45*np.maximum(np.maximum(kMui,kMat),np.maximum(kMoiT,kMoiD)))
O=np.zeros((H,W,3),'f4');O[iy,ix]=np.clip(col,0,1);k3=hit.astype('u1')
def lan(a): # loang ra ngoài mép để chiếu không lộ nền
    a=a.copy();m=k3.copy()
    for s_ in(3,9,27):
        b=cv2.GaussianBlur(a*(m[...,None] if a.ndim==3 else m),(0,0),s_);w=cv2.GaussianBlur(m.astype('f4'),(0,0),s_);g=(m==0)&(w>.02);a[g]=(b[g]/(w[g][...,None] if a.ndim==3 else w[g]));m=m|g.astype('u1')
    return a
np.savez('bando.npz',cao=anh(cao),mau=lan(O).astype('f2'),nham=lan(anh(nh,.5)).astype('f2'));print('màu',round(time.time()-t0,1))
gs=lambda a:(np.clip(a,0,1)**(1/2.2)*255).astype('u1')
cv2.imwrite('b_mau.png',cv2.resize(gs(O[...,::-1]),None,fx=1/S,fy=1/S,interpolation=cv2.INTER_AREA));cv2.imwrite('b_cao.png',cv2.resize(gs((anh(cao)+.06)/.25),None,fx=1/S,fy=1/S,interpolation=cv2.INTER_AREA))
