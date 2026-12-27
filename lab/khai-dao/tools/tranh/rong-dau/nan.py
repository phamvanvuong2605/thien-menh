# Nặn khối đầu rồng bằng trường khoảng cách. x: về phía mũi, y: bề ngang (đối xứng), z: lên
import numpy as np
from skimage.measure import marching_cubes
f4=np.float32
class O: # khối chỉ tính trong một hộp con
    def __init__(s,sl,e,am=False):s.sl,s.e,s.am=sl,e,am
    def __neg__(s):return O(s.sl,s.e,not s.am)
def smin(a,b,k):
    if isinstance(b,O):
        if isinstance(a,O):
            assert a.sl==b.sl;return O(a.sl,smin(a.e,b.e,k))
        a[b.sl]=smin(a[b.sl],b.e,k);return a
    h=np.clip(.5+.5*(b-a)/k,0,1);return a*h+b*(1-h)-k*h*(1-h)
def smax(a,b,k):
    if isinstance(b,O):
        if isinstance(a,O):
            assert a.sl==b.sl;return O(a.sl,smax(a.e,-b.e if b.am else b.e,k))
        a[b.sl]=smax(a[b.sl],-b.e if b.am else b.e,k);return a
    return -smin(-a,-b,k)
class Luoi:
    def __init__(s,x0,x1,y0,y1,z0,z1,v):
        s.v=v;s.o=(x0,y0,z0);s.X=np.arange(x0,x1,v,dtype=f4)[:,None,None];s.Y=np.arange(y0,y1,v,dtype=f4)[None,:,None];s.Z=np.arange(z0,z1,v,dtype=f4)[None,None,:]
        s.n=(s.X.size,s.Y.size,s.Z.size)
        s.le=.85
    def hop(s,lo,hi):return tuple(slice(int(np.clip((lo[i]-s.o[i])/s.v,0,s.n[i]-2)),int(np.clip((hi[i]-s.o[i])/s.v+1,2,s.n[i]))) for i in range(3))
    def cau(s,c,r,xoay=None): # e-líp; xoay: góc quanh trục y (ngửa lên), quanh z
        m=float(np.max(r))+s.le;sl=s.hop(np.array(c)-m,np.array(c)+m);x,y,z=s.X[sl[0]]-c[0],s.Y[:,sl[1]]-c[1],s.Z[:,:,sl[2]]-c[2]
        if xoay:
            a,b=xoay;ca,sa=np.cos(a),np.sin(a);x,z=x*ca+z*sa,-x*sa+z*ca
            cb,sb=np.cos(b),np.sin(b);x,y=x*cb+y*sb,-x*sb+y*cb
        r=np.broadcast_to(np.array(r,f4),(3,));k0=np.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2);k1=np.sqrt((x/r[0]**2)**2+(y/r[1]**2)**2+(z/r[2]**2)**2)+1e-6
        return O(sl,k0*(k0-1)/k1)
    def ong(s,P,k=.12,bep=None): # chuỗi điểm (x,y,z,r): ống thuôn; bep=(trục đơn vị, tỉ lệ) làm dẹt theo một hướng
        P=np.array(P,f4);d=None;m=P[:,3].max()+s.le;sl=s.hop(P[:,:3].min(0)-m,P[:,:3].max(0)+m);gx,gy,gz=s.X[sl[0]],s.Y[:,sl[1]],s.Z[:,:,sl[2]]
        for a,b in zip(P[:-1],P[1:]):
            q=b[:3]-a[:3];l=float(q@q)+1e-9;x,y,z=gx-a[0],gy-a[1],gz-a[2];t=np.clip((x*q[0]+y*q[1]+z*q[2])/l,0,1);dx,dy,dz=x-t*q[0],y-t*q[1],z-t*q[2]
            if bep is not None:
                n,m=bep;w=(dx*n[0]+dy*n[1]+dz*n[2])*(1/m-1);dx,dy,dz=dx+w*n[0],dy+w*n[1],dz+w*n[2]
            e=(np.sqrt(dx*dx+dy*dy+dz*dz)-(a[3]+t*(b[3]-a[3])))
            if bep is not None:e=e*max(bep[1],.35)
            d=e if d is None else smin(d,e,k)
        return O(sl,d)
def cong(P,n=24): # Catmull-Rom qua các điểm, mọi cột
    P=np.array(P,'f8');k=len(P)-1;o=[]
    for t in np.linspace(0,k,n):
        i=min(int(t),k-1);u=t-i;a,b,c,d=[P[max(0,min(k,i+j-1))] for j in range(4)]
        o.append(.5*(2*b+(c-a)*u+(2*a-5*b+4*c-d)*u*u+(-a+3*b-3*c+d)*u**3))
    return np.array(o)
MAT=np.array([.70,1.16,1.14]);RM=.62
HAM=.085 # góc há miệng
def quay_ham(P): # quay hàm dưới quanh khớp hàm
    P=np.array(P,'f8').copy();c,s=np.cos(-HAM),np.sin(-HAM);x,z=P[...,0]+1.3,P[...,2]+.35;P[...,0]=-1.3+x*c-z*s;P[...,2]=-.35+x*s+z*c;return P
MOI=cong([(6.10,.10,.12),(5.85,.56,.02),(5.3,.84,.10),(4.75,.92,-.04),(4.0,.96,.14),(3.2,1.06,.12),(2.4,1.24,-.06),(1.5,1.44,-.12),(.55,1.60,.04),(-.25,1.70,.40),(-.75,1.72,.88),(-.55,1.70,1.18)],48)
MOID=quay_ham(cong([(5.46,.05,-.20),(5.28,.44,-.22),(4.80,.70,-.28),(4.1,.80,-.10),(3.3,.90,-.10),(2.4,1.08,-.24),(1.4,1.30,-.26),(.4,1.46,-.12),(-.4,1.54,.16)],40))
def dau(v=.05,mat=True,mi_=0): # mi_: 0 mở, 1 nhắm
    g=Luoi(-6.2,7.4,-.15,3.3,-3.6,4.4,v);U=smin
    # sọ, sống mũi, mõm
    trong=lambda:np.full(g.n,6.,f4)
    d=U(trong(),g.cau((-1.5,0,1.15),(2.7,1.62,1.75),(-.12,0)),.1)
    d=U(d,g.ong([(.2,0,1.45,1.22),(1.6,0,1.12,1.06),(3.0,0,.88,.90),(4.4,0,.80,.80),(5.3,0,.86,.74)],.5),.55)
    d=U(d,g.ong([(.8,.45,.75,1.0),(2.4,.42,.55,.82),(4.2,.30,.50,.62),(5.35,.24,.56,.52)],.4),.35)   # thịt má trên
    d=U(d,g.ong(cong([(.9,0,2.32,.26),(1.9,0,2.02,.22),(3.0,0,1.66,.20),(4.0,0,1.50,.18),(4.7,0,1.56,.20)],14),.2),.42) # gờ sống mũi
    for x,z,r in [(2.0,2.12,.20),(2.75,1.86,.19),(3.45,1.70,.17),(4.1,1.62,.15)]:d=U(d,g.cau((x,0,z),(r*1.5,r*1.3,r)),.14) # đốt trên sống mũi
    # chóp mũi và cánh mũi loe
    d=U(d,g.cau((5.62,0,1.02),(.72,.66,.66),(.2,0)),.32)
    d=U(d,g.ong(cong([(4.55,.62,1.18,.10),(4.95,.80,1.46,.24),(5.45,.84,1.62,.30),(5.92,.66,1.42,.28),(6.10,.46,1.08,.22)],16),.2),.20)
    d=U(d,g.ong(cong([(4.7,.70,1.02,.10),(5.2,.86,.86,.17),(5.75,.76,.82,.17),(6.12,.46,.96,.14)],12),.2),.13)
    d=smax(d,-g.ong([(5.60,1.35,1.36,.20),(5.62,.80,1.24,.21),(5.40,.42,1.18,.20)],.1),.11)                  # lỗ mũi
    d=U(d,g.cau((6.16,0,.66),(.34,.52,.42)),.2)                                                            # nhân trung
    d=smax(d,-g.ong(cong([(2.0,1.62,1.02,.05),(2.8,1.36,1.16,.12),(3.7,1.12,1.26,.10),(4.4,1.02,1.40,.04)],14),.1),.16)
    nm=np.array([0,1,0.]);
    for q in ([(5.25,0,1.40,.24),(5.16,0,1.90,.27),(4.80,0,2.38,.24),(4.22,0,2.68,.18),(3.62,0,2.86,.12),(3.10,0,3.22,.015)],[(4.55,0,1.45,.20),(4.28,0,1.88,.20),(3.78,0,2.12,.15),(3.22,0,2.24,.09),(2.75,0,2.50,.012)],[(3.75,0,1.50,.17),(3.42,0,1.86,.15),(2.95,0,2.02,.10),(2.45,0,2.24,.012)]):d=U(d,g.ong(cong(q,18),.1,(nm,.5)),.13)
    # môi trên: cuộn dày, cuối cuộn ngược lên má
    r=np.interp(np.linspace(0,1,len(MOI)),[0,.12,.35,.7,.92,1],[.20,.25,.21,.23,.20,.10]);d=U(d,g.ong(np.c_[MOI+[0,-.02,.14],r],.1),.16)
    r2=np.interp(np.linspace(0,1,len(MOI)),[0,.2,.5,.8,1],[.05,.11,.13,.12,.04]);d=U(d,g.ong(np.c_[MOI+[0,-.0,.55],r2],.1),.17)       # nếp môi thứ hai
    # gò má và gờ dưới mắt
    d=U(d,g.ong(cong([(2.5,1.02,.86,.13),(1.6,1.36,.54,.22),(.6,1.58,.46,.27),(-.5,1.68,.74,.30),(-1.4,1.66,1.2,.26)],16),.2),.26)
    d=U(d,g.cau((-1.05,1.22,.05),(1.35,.62,1.05),(.25,0)),.45)                                               # cơ hàm
    # hốc mắt rồi cung mày
    d=smax(d,-g.cau(MAT+[.26,.24,-.02],(.62,.44,.46),(.24,.0)),.2)
    d=U(d,g.ong(cong([(2.75,.80,1.24,.15),(2.1,1.10,1.30,.29),(1.35,1.40,1.56,.40),(.45,1.58,1.96,.46),(-.55,1.56,2.42,.42),(-1.55,1.50,2.86,.31),(-2.6,1.46,3.42,.05)],22),.2),.22)
    d=U(d,g.ong(cong([(2.35,1.0,1.10,.05),(1.75,1.36,1.28,.12),(1.0,1.56,1.52,.15),(.1,1.64,1.76,.14),(-.7,1.66,1.86,.05)],14),.1),.10)  # nếp mày dưới
    d=U(d,g.ong([(2.35,.55,1.62,.22),(1.7,.62,2.02,.26),(1.1,.66,2.35,.22)],.2),.25)                                  # chau mày
    # chân sừng
    d=U(d,g.ong([(-1.5,.72,2.5,.52),(-2.0,.86,3.05,.44)],.2),.35)
    # cổ
    d=U(d,g.ong([(-2.4,0,.55,1.75),(-4.4,0,.15,1.72),(-7.6,0,-.35,1.72)],.5),.8)
    # tai dẹt
    n=np.array([.25,.85,-.45]);n/=np.linalg.norm(n)
    tai=g.ong(cong([(-1.75,1.55,1.75,.22),(-2.5,1.95,2.05,.44),(-3.4,2.25,2.42,.36),(-4.5,2.5,2.95,.03)],16),.1,(n,.34));d=U(d,tai,.16)
    d=smax(d,-g.ong(cong([(-2.2,2.06,1.98,.10),(-2.8,2.35,2.18,.27),(-3.5,2.52,2.48,.19),(-4.1,2.6,2.8,.03)],12),.1,(n,.40)),.07)
    # vây má: năm lá xòe về sau
    n=np.array([.1,.97,-.1]);n/=np.linalg.norm(n)
    for i,(a,l,w) in enumerate([(.52,2.3,.20),(.24,2.85,.23),(-.08,2.95,.23),(-.42,2.55,.21),(-.80,1.95,.18)]):
        x0,z0=-1.55-.10*i,1.0-.46*i;p=[(x0+.4,1.50,z0,.16),(x0-l*.30*np.cos(a),1.78,z0+l*.30*np.sin(a),w),(x0-l*.66*np.cos(a+.06),2.02,z0+l*.66*np.sin(a+.06),w*.70),(x0-l*np.cos(a+.30),2.02,z0+l*np.sin(a+.30),.012)]
        d=U(d,g.ong(cong(p,14),.1,(n,.36)),.08)
    # khoang miệng: cắt phần giữa hàm trên cho có vòm
    d=smax(d,-g.ong([(.2,0,-.42,.62),(2.2,0,-.42,.55),(4.0,0,-.30,.42),(5.3,0,-.26,.26)],.2),.12)
    # hàm dưới
    J=quay_ham
    def oj(P,k=.2):P=np.array(P,'f8');P[:,:3]=J(P[:,:3]);return g.ong(P,k)
    h=U(trong(),oj([(-.9,1.02,-.55,.62),(.6,.95,-.78,.52),(2.2,.72,-.74,.54),(3.8,.50,-.64,.50),(5.0,.24,-.58,.48)],.3),.1)
    h=U(h,oj([(-1.6,0,-.7,1.0),(.6,0,-.88,.60),(2.4,0,-1.02,.52),(4.2,0,-.98,.44)],.3),.4)
    h=U(h,oj([(5.0,0,-.70,.54),(5.12,0,-1.08,.42),(4.86,0,-1.42,.20)],.1),.2)
    r=np.interp(np.linspace(0,1,len(MOID)),[0,.1,.3,.8,1],[.12,.15,.15,.19,.10]);h=U(h,g.ong(np.c_[MOID,r],.1),.18)
    h=smax(h,-oj([(.0,0,.0,.55),(2.2,0,.05,.66),(4.0,0,.06,.50),(5.0,0,.08,.22)],.2),.10)
    d=U(d,h,.10)
    d=U(d,oj([(-2.6,0,-1.0,1.35),(-1.0,0,-.95,.95),(.4,0,-1.05,.55)],.3),.45)                                       # họng
    d=U(d,g.cau((-.62,1.22,1.42),(.95,.46,.50),(.12,.06)),.34)
    if mat: # mí: vỏ cầu trừ khe hạnh nhân
        x,y,z=g.X-MAT[0],g.Y-MAT[1],g.Z-MAT[2];q=np.sqrt(x*x+y*y+z*z);vo=np.abs(q-RM*1.11)-.095
        a=.30 # nghiêng: khóe trong thấp
        u=x*np.cos(a)-z*np.sin(a)*1.;w=x*np.sin(a)+z*np.cos(a)
        tr=.115-.42*(u+.12)**2;du=-.215+.46*(u-.02)**2;tr=tr+(du-.085-tr)*mi_;khe=np.maximum(w-tr,du-w);khe=np.maximum(khe,-(y-.02))
        mi=smax(vo,-khe*.85,.05);mi=np.maximum(mi,-(y+.12));
        if mi_>.9:mi=mi+.016*np.exp(-((w-du+.015)/.022)**2)*(q<RM*1.4) # đường khép mí
        d=smin(np.maximum(d,-(q-RM*1.02)),mi,.10)
        d=smax(d,-(np.maximum(khe*.85,q-RM*2.4)),.05)
    return g,d
def luoi(g,d,doi=True):
    if doi: # soi gương qua y=0: lấy nửa y>=0
        j=int(round((0-g.o[1])/g.v));nua=np.minimum(d[:,j:,:],1.);d=np.concatenate([nua[:,:0:-1,:],nua],1);y0=g.o[1]+g.v*j-g.v*(nua.shape[1]-1)
    else:y0=g.o[1]
    d=np.minimum(d,1.);d=np.pad(np.ascontiguousarray(d),1,constant_values=1.);V,F,N,_=marching_cubes(d,0,spacing=(g.v,)*3);V=V-g.v+np.array([g.o[0],y0,g.o[2]]);return V.astype(f4),F[:,::-1].astype(np.int32)
SUNG=[ # trục sừng gần: (x,y,z,r)
 [(-1.45,.70,2.4,.36),(-2.05,.92,3.05,.33),(-3.0,1.25,3.62,.30),(-4.2,1.60,3.92,.27),(-5.4,1.88,4.10,.23),(-6.5,1.98,4.62,.17),(-7.3,1.88,5.45,.10),(-7.75,1.75,6.2,.025)],
 [(-2.75,1.16,3.5,.24),(-3.0,1.30,4.25,.20),(-3.05,1.36,5.0,.15),(-3.45,1.30,5.75,.09),(-4.05,1.2,6.3,.02)],
 [(-4.7,1.72,3.98,.20),(-5.15,1.92,4.7,.16),(-5.25,1.98,5.35,.11),(-5.7,1.9,6.0,.02)],
 [(-5.9,1.94,4.3,.15),(-6.7,2.10,4.15,.11),(-7.5,2.15,4.35,.02)],
 [(-1.95,.95,2.98,.20),(-1.75,1.12,3.55,.14),(-1.25,1.16,4.0,.02)]]
def sung(v=.05):
    g=Luoi(-8.1,-.7,.3,2.6,2.0,6.7,v);g.le=.25;d=np.full(g.n,6.,f4)
    for i,s in enumerate(SUNG):
        d=smin(d,g.ong(cong(s,34 if i==0 else 22),.05),.16)
    return g,d

def rang(v=.03):
    g=Luoi(1.2,6.4,.2,1.5,-1.4,1.0,v);g.le=.25;d=np.full(g.n,6.,f4);R=[]
    t=np.linspace(0,1,len(MOI));
    def o(M,q):i=q*(len(M)-1);j=min(int(i),len(M)-2);return M[j]*(1-i+j)+M[j+1]*(i-j)
    for q,l,w in [(.055,.34,.085),(.11,.30,.08),(.165,.40,.10),(.235,1.02,.19),(.30,.34,.10),(.345,.46,.12),(.395,.30,.09),(.44,.42,.11),(.49,.28,.09),(.535,.34,.09)]:
        p=o(MOI,q)-[0,.13,-.12];R.append([(p[0]+.05,p[1],p[2],w),(p[0]+.03,p[1]+.05,p[2]-.12-l*.45,w*.80),(p[0]-l*.14,p[1]+.03,p[2]-.12-l*.8,w*.42),(p[0]-l*.30,p[1],p[2]-.12-l,.012)])
    for q,l,w in [(.06,.24,.07),(.13,.30,.08),(.215,.74,.15),(.29,.26,.08),(.36,.36,.10),(.42,.24,.08),(.48,.32,.09),(.54,.22,.07)]:
        p=o(MOID,q)-[0,.10,.10];R.append([(p[0],p[1],p[2],w),(p[0]+.03,p[1]+.03,p[2]+.10+l*.45,w*.8),(p[0]-l*.06,p[1]+.02,p[2]+.10+l*.8,w*.42),(p[0]-l*.18,p[1]-.01,p[2]+.10+l,.012)])
    for r in R:
        d=smin(d,g.ong(cong(r,9),.03),.01)
    return g,d
