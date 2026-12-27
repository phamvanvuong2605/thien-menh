# Bờm, râu, mày: từng lọn có xương dẫn, từng sợi chụm dần về ngọn. Sườn gần người xem ở y âm
import numpy as np
from nan import cong
from scipy.ndimage import map_coordinates as mc
rng=np.random.default_rng(42)
class Khoi:
    def __init__(s,f):z=np.load(f);s.d,s.o,s.v=z['d'],z['o'],float(z['v'])
    def lay(s,P):q=np.array(P,'f8');q[...,1]=np.abs(q[...,1]);return mc(s.d,((q-s.o)/s.v).reshape(-1,3).T,order=1,mode='constant',cval=1.).reshape(q.shape[:-1])
    def ghim(s,P,lan=14): # kéo điểm về mặt khối
        P=np.array(P,'f8')
        for _ in range(lan):P-=(s.lay(P)*.8)[...,None]*s.phap(P)
        return P
    def phap(s,P):
        P=np.asarray(P,'f8');e=s.v;n=np.stack([s.lay(P+np.eye(3)[a]*e)-s.lay(P-np.eye(3)[a]*e) for a in range(3)],-1);return n/(np.linalg.norm(n,axis=-1,keepdims=True)+1e-9)
def song(p,u): # gió uốn cả vùng cùng nhau
    a=np.sin(1.25*p[0]-1.0*p[2]+.6)*.34+np.sin(2.3*p[0]+1.7*p[2]+2)*.16;return np.array([0,.10*np.sin(1.7*p[0]+p[2]),a])*np.clip(u*1.8,0,1)
def don(v):return v/(np.linalg.norm(v)+1e-9)
def lon(goc,n,huong,dai,rong,so,m=26,vong=.12,roi=0,day=.011,sang=.5,ep=.80,ra=.30):
    """goc gốc; n pháp tuyến; huong(u) hướng chảy ở phần u của chiều dài"""
    P=[np.array(goc)-n*.06];pha=rng.random(2)*6.28;tan=rng.normal(0,vong,2)
    for i in range(1,m):
        u=i/(m-1);d=don(huong(u)+n*ra*(1-u)**2+np.array([0,tan[0]*np.sin(u*4.2+pha[0]),0])+np.array([0,0,1])*(tan[1]*np.sin(u*5+pha[1])*1.3-roi*u*u)+song(P[-1],u));P.append(P[-1]+d*dai/(m-1))
    P=np.array(P);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9;b=don(np.cross(T[2],n)+1e-6);B=np.cross(T,np.broadcast_to(b,T.shape));B/=np.linalg.norm(B,axis=1,keepdims=True)+1e-9;A=np.cross(B,T)
    g=rng.random(so)*6.283;r=np.sqrt(rng.random(so))*rong;u=np.linspace(0,1,m);chum=(.30+.70*np.clip(u/.16,0,1)**.7)*(1+.35*np.sin(np.clip(u*2.2,0,1)*np.pi))*(1-ep*np.clip(u*1.15,0,1)**.8)*(1-.55*np.clip((u-.72)/.28,0,1)**1.5);l=.42+.58*rng.random(so)**.75
    dau=.16*rng.random(so)**2;le=rng.normal(0,.022,(so,2))*dai;xo=rng.normal(0,.05,(so,2));Q=np.empty((so,m,3))
    for k in range(so):
        uk=dau[k]+u*(l[k]-dau[k]);f=uk*(m-1);i=np.minimum(f.astype(int),m-2);w=(f-i)[:,None];pt=P[i]*(1-w)+P[i+1]*w;at=A[i]*(1-w)+A[i+1]*w;bt=B[i]*(1-w)+B[i+1]*w;c=np.interp(uk,u,chum)
        Q[k]=pt+at*(np.cos(g[k])*r[k]*c+le[k,0]*uk**2*.9+xo[k,0]*np.sin(uk*7+g[k])*.35)[:,None]+bt*(np.sin(g[k])*r[k]*c*.55+le[k,1]*uk**2*.6+xo[k,1]*np.sin(uk*6+g[k]*2)*.3)[:,None]
    R=day*(.75+.5*rng.random(so))[:,None]*(np.clip((1-u)**.55,.02,1)*(.35+.65*np.clip(u/.08,0,1)))[None,:]
    s=np.clip(sang+rng.normal(0,.16)+rng.normal(0,.09,so),0,1);S=np.repeat(s[:,None],m,1);return Q,R,S
def tat_ca(K,mat=1.):
    ra=[];so=lambda a:max(8,int(a*mat))
    # bờm gáy
    for i in range(210):
        x=-1.35-4.1*rng.random()**1.05;ph=abs(rng.normal(0,.80));
        if ph>1.75:continue
        s=-1 if rng.random()<.72 else 1;tz=.55+(x+2.4)*.2 if x>-4.4 else .15;g=K.ghim([[x,s*np.sin(ph)*1.8,tz+np.cos(ph)*1.8]])[0];n=K.phap(g);len_=3.4+2.3*rng.random()-.5*ph
        h0=np.array([-1.,s*.10*ph,.42-.30*ph]);h1=np.array([-1.,s*.05,.10-.16*ph]);ra.append(lon(g,n,lambda u,h0=h0,h1=h1:h0*(1-u)+h1*u,len_,.17,so(95),sang=.62-.12*ph,roi=.10+.12*ph,ra=.55))
    # bờm má: vòng cung sau vây má, phủ chỗ nối thân
    for i in range(120):
        q=rng.random();z=2.0-3.7*q;x=-1.9-.75*np.sin(q*3.0)-.5*rng.random()-.7*rng.random()*(q<.5);s=-1 if rng.random()<.85 else 1;g=K.ghim([[x,s*(1.75-.9*max(0,q-.6)*1.6),z]])[0];n=K.phap(g)
        h0=np.array([-1.,s*.30,.12-.55*q]);h1=np.array([-1.,s*.02,.10-.30*q]);ra.append(lon(g,n,lambda u,h0=h0,h1=h1:h0*(1-u)+h1*u,2.6+2.2*rng.random(),.15,so(85),sang=.50-.14*q,roi=.05+.2*q,ra=.30))
    # râu cằm và dọc hàm
    for i in range(120):
        q=rng.random()**1.3;x=5.25-3.6*q;y=rng.uniform(-.42,.34)*(1+.8*q);g=K.ghim([[x,y,-1.75-.0*q]],18)[0];n=K.phap(g);l=(3.5-1.9*q)*(.62+.5*rng.random())
        h0=np.array([-.15-.5*q,y*.25,-1.]);h1=np.array([-1.5,0,-.34]);ra.append(lon(g,n,lambda u,h0=h0,h1=h1:h0*(1-u)**1.8+h1*(1-(1-u)**1.8),l,.12,so(80),sang=.66-.2*q,roi=.0,vong=.16,ra=.1))
    # mày: lông cứng hất ra sau
    B=cong(np.array([(1.35,1.36,1.80),(.45,1.54,2.18),(-.55,1.58,2.56),(-1.5,1.52,2.92)]),60)
    for i in range(54):
        q=rng.random();b=B[int(q*59)];s=-1 if i%4 else 1;g=K.ghim([[b[0]+rng.normal(0,.05),s*(b[1]+.12),b[2]+rng.uniform(-.10,.12)]],10)[0];n=K.phap(g)
        h0=np.array([-1.,s*.30,.55]);h1=np.array([-1.,s*.12,.22]);ra.append(lon(g,n,lambda u,h0=h0,h1=h1:h0*(1-u)+h1*u,.9+1.7*q+.6*rng.random(),.07,so(46),sang=.80,roi=0,vong=.08,ra=.35,day=.0095))
    return ra
