# Dò tia vào khối: vị trí, pháp tuyến từng điểm ảnh. Bản đồ to gấp S lần ảnh cuối
import sys,time;sys.path.insert(0,'.');import numpy as np,nan as N,may as M
from scipy.ndimage import map_coordinates as mc
from concurrent.futures import ThreadPoolExecutor as TP
S=float(sys.argv[1]);v=float(sys.argv[2]);t0=time.time()
g,d=N.dau(v);j=int(round((0-g.o[1])/g.v));d=np.minimum(d[:,j:,:],1.);o=np.array([g.o[0],g.o[1]+j*g.v,g.o[2]]);np.savez('khoi.npz',d=d,o=o,v=v);print('nặn',round(time.time()-t0,1))
w,h=int(M.W*S),int(M.H*S)
def lay(P):q=P.copy();q[...,1]=np.abs(q[...,1]);return mc(d,((q-o)/v).reshape(-1,3).T,order=1,mode='constant',cval=1.).reshape(P.shape[:-1])
def hang(y0y1):
    y,x=np.mgrid[y0y1[0]:y0y1[1],0:w];q=M.TAM+((x+.5)/S-M.PX)[...,None]/M.TL*M.R-((y+.5)/S-M.PY)[...,None]/M.TL*M.U-M.F*8;t=np.zeros(x.shape);P=q.copy();song=np.ones(x.shape,bool)
    for i in range(110):
        k=lay(P[song]);t[song]+=np.maximum(k*.8,.0);tr=song.copy();P[song]=q[song]+t[song][:,None]*M.F;song[tr]=(k>.0015)&(t[tr]<16)
        if not song.any():break
    hit=(t<16)&(lay(P)<.006);n=np.zeros(P.shape);e=v*.9
    for a in range(3):
        u=np.zeros(3);u[a]=e;n[hit,a]=lay(P[hit]+u)-lay(P[hit]-u)
    n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9;return P.astype('f4'),n.astype('f4'),hit
b=np.linspace(0,h,13).astype(int)
with TP(4) as p:r=list(p.map(hang,list(zip(b[:-1],b[1:]))))
P,n,hit=[np.concatenate([q[i] for q in r]) for i in range(3)];np.savez('nen.npz',P=P,n=n,hit=hit,S=S);print('tia',P.shape,hit.mean(),round(time.time()-t0,1))
import cv2;L=np.clip(n@np.array([.35,-.45,.82]),0,1)*.8+.15;cv2.imwrite('nen.png',(np.where(hit,L,.3)*255).astype('u1'))
