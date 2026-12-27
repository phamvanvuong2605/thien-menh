# Đóng gói khung nhân vật, sói, Người Ngồi Câu và vật trang trí vào các bản tranh gộp.
# Khung chèn giữa hai thế do RIFE nội suy từ chính các khung có sẵn. Dùng: python3 khung.py <assets repo> <mô hình> <thư mục ra> <nhóm>
import sys,os,json,glob
import numpy as np,cv2
from PIL import Image,ImageDraw
A,ML,RA,NHOM=sys.argv[1:5];sys.path[:0]=[ML,os.path.dirname(os.path.abspath(__file__))]
from giua import giua
def mo(f):return Image.open(A+f).convert('RGBA')
def sach(im,giu=.03):
    # bỏ mảnh vụn của khung bên cạnh lọt vào ô
    a=np.asarray(im).copy();n,l,s,_=cv2.connectedComponentsWithStats((a[...,3]>24).astype('u1'),connectivity=8)
    if n>2:
        big=s[1:,4].max();
        for i in range(1,n):
            if s[i,4]<big*giu:a[l==i]=0
    a[a[...,3]<10]=0;return Image.fromarray(a)
def o(f,i,w,h):im=mo(f);c=im.width//w;return sach(im.crop((i%c*w,i//c*h,i%c*w+w,i//c*h+h)))
def giua_(a,b,t=.5):return sach(giua(a,b,t,tag=NHOM))
def vien(im):b=im.getbbox();return b
class Goi:
    def __init__(s,rong):s.R=rong;s.ds=[]
    # don_vi: số đơn vị thế giới của một điểm ảnh; day: hàng ảnh là mặt đất; tam: cột ảnh là trục người
    def them(s,ten,im,dv,day=None,tam=None,co=1.):
        if co!=1:im=im.resize((round(im.width*co),round(im.height*co)),Image.LANCZOS);dv/=co;day=None if day is None else day*co;tam=None if tam is None else tam*co
        b=im.getbbox();q=im.crop(b);s.ds.append((ten,q,dv,(im.width/2 if tam is None else tam)-b[0],(b[3] if day is None else day)-b[1]))
    def xuat(s,ten,chat=88):
        d=sorted(s.ds,key=lambda e:-e[1].height);x=y=hh=0;P=3;cho={}
        for e in d:
            w,h=e[1].size
            if x+w+P>s.R:x=0;y+=hh+P;hh=0
            cho[e[0]]=(x,y);x+=w+P;hh=max(hh,h)
        H=y+hh;im=Image.new('RGBA',(s.R,H),(0,0,0,0));o={}
        for t,q,dv,ax,ay in s.ds:
            im.paste(q,cho[t]);o[t]=[*cho[t],*q.size,round(ax,1),round(ay,1),round(dv,5)]
        # tràn màu ra vùng trong suốt để không viền đen khi thu nhỏ
        a=np.asarray(im).astype('f4');al=a[...,3:]/255;rgb=a[...,:3]*al;m=al.copy()
        for k in (3,9,21):
            r2=cv2.blur(rgb,(k,k));m2=cv2.blur(m,(k,k))[...,None] if m.ndim==2 or m.shape[2]==1 else cv2.blur(m,(k,k));fill=r2/np.maximum(m2,1e-3);a[...,:3]=np.where(al>.02,a[...,:3],np.where(m2>.004,fill,a[...,:3]))
            if k==3:pass
        Image.fromarray(np.clip(a,0,255).astype('u1'),'RGBA').save(RA+ten+'.webp',quality=chat,method=6,exact=True)
        open(RA+ten+'.json','w').write(json.dumps(o,separators=(',',':')));print(ten,im.size,os.path.getsize(RA+ten+'.webp')//1024,'KB',len(o),'khung')
def xanh(im):  # khung "polish" áo nhạt hơn: kéo về sắc xanh của bộ áo chung
    a=np.asarray(im).astype('f4').copy();l=a[...,:3].mean(-1);k=np.clip((170-l)/110,0,1)[...,None];a[...,:3]=np.clip(a[...,:3]*(1-k*.0)*np.array([.93,.96,.84]),0,255);return Image.fromarray(a.astype('u1'),'RGBA')
if NHOM=='nguoi':
    g=Goi(2400);U=106/364;B=358
    def cot(im,dv,ten,**k):g.them(ten,im,dv,**k)
    r=[o('motion/teal-run.webp',i,280,364) for i in range(8)];phong=lambda im,k:(lambda q:q.crop((q.width//2-140,round(358*k)-358,q.width//2+140,round(358*k)+6)))(im.resize((round(280*k),round(364*k)),Image.LANCZOS))
    r[0]=phong(r[0],1.06);from chay import tat_ca,nhun
    for i,(q,_) in enumerate(tat_ca(r)):g.them(f'chay{i}',q,U,B)
    g.them('nhun',nhun(r[2]),U,B)
    for t,f in (('dung','cinematic/teal-idle.webp'),):im=mo(f);g.them(t,im,98/460,456,co=.74)
    im=mo('cinematic/teal-meditate.webp');g.them('toa',im,.196,im.getbbox()[3]-6,co=.68)
    b=[o('grove/teal.webp',i,280,364) for i in range(4)];c=[o('grove/teal-combo.webp',i,280,364) for i in range(4)];f=[o('grove/teal-follow.webp',i,280,364) for i in range(3)];d=[o('grove/teal-defense.webp',i,280,364) for i in range(4)];s=[o('grove/teal-spells.webp',i,280,364) for i in range(4)];p=[xanh(o('grove/teal-polish.webp',i,400,364)) for i in range(8)]
    CO=dict(thu=1.04,n1a=.96,n1b=1.07,n1c=1.26,n2a=.93,n2b=1.13,n2c=1.28,n3a=1.05,n3c=1.18,lao=1.03,do=1.12,quy=.92,t0=1.09,t1=1.17,troi=1.12) # đo từ đỉnh búi tóc tới cằm, để người không to nhỏ thất thường khi chém
    for t,im in dict(thu=b[0],n1a=b[1],n1b=b[2],n1c=f[0],n2a=c[0],n2b=c[1],n2c=f[1],n3a=c[2],n3b=c[3],n3c=f[2],khi=b[3],lao=d[0],do=d[1],choang=d[2],quy=d[3],t0=s[0],t1=s[1],troi=s[2],t2=s[3],nga0=p[5],nga1=p[6],nga2=p[7]).items():g.them(t,im,U*CO.get(t,1),B)
    g.xuat('nguoi',86)
elif NHOM=='soi':
    g=Goi(2400)
    V=106/303
    for t,f in (('v','king'),('c','wolf')):
        dv=V*1.16 if t=='v' else V*.72;B=296
        st=[o(f'grove/{f}-stride.webp',i,320,303) for i in range(3)];k=[o(f'grove/{f}.webp',i,320,303) for i in range(4)]
        seq=[st[0],giua_(st[0],st[1]),st[1],giua_(st[1],st[2]),st[2],giua_(st[2],k[1]),k[1],giua_(k[1],st[0])]
        for i,q in enumerate(seq):g.them(f'{t}di{i}',q,dv,B,co=.86 if t=='c' else 1)
        n=[k[0],giua_(k[0],k[3]),k[3],giua_(k[3],k[1]),k[1],giua_(k[1],k[0])]
        for i,q in enumerate(n):g.them(f'{t}phi{i}',q,dv,B,co=.86 if t=='c' else 1)
        if t=='v':
            a=[o('grove/king-attacks.webp',i,320,303) for i in (0,2,3,4,7,8,12,13,15)]
            for nm,q in zip(('thu0','can1','can2','vo0','can0','dung','hu0','hu1','gay'),a):g.them('v'+nm,q,dv,B)
        else:
            a=[o('grove/wolf-attacks.webp',i,320,303) for i in (0,1,2,4)]
            for nm,q in zip(('can0','can1','can2','vo0'),a):g.them('c'+nm,q,dv,B,co=.86)
            q=o('grove/wolf-life.webp',7,320,303);g.them('cnam',q,dv,B,co=.86)
    g.xuat('soi',84)
elif NHOM=='cau':
    g=Goi(1100);im=mo('cinematic/hermit-bank.webp');g.them('ngoi',im,.262,im.getbbox()[3]-22);im=mo('cinematic/hermit.webp');print(im.size);g.them('dung',im,102/im.height,im.getbbox()[3]-4,co=min(1,480/im.height))
    # nón lá: vẽ các nan tre và lớp lá xếp theo vòng
    N=420;n=Image.new('RGBA',(N*2,N),(0,0,0,0));d=ImageDraw.Draw(n);R=np.random.default_rng(4)
    dinh=(N,34);tr,ph=(26,N-96),(2*N-26,N-96)
    for i in range(420):
        t=i/419;x=tr[0]+(ph[0]-tr[0])*t;y=N-96+44*np.sin(t*np.pi);sh=.50+.50*np.sin(np.clip(t*1.15-.02,0,1)*np.pi)**.8*(1-.42*t);k=R.normal(0,.06);c=[int(np.clip(v*(sh+k),0,255)) for v in (214,190,136)];d.line([dinh,(x,y)],fill=(*c,255),width=5)
    for q in range(1,15):
        t=q/15;pts=[]
        for i in range(41):
            u=i/40;x=tr[0]+(ph[0]-tr[0])*u;y=N-96+44*np.sin(u*np.pi);pts.append((dinh[0]+(x-dinh[0])*t,dinh[1]+(y-dinh[1])*t))
        d.line(pts,fill=(92,70,40,120),width=3);d.line([(a,b+3) for a,b in pts],fill=(240,222,170,70),width=2)
    pts=[(tr[0]+(ph[0]-tr[0])*i/40,N-96+44*np.sin(i/40*np.pi)) for i in range(41)];d.line(pts,fill=(120,92,52,255),width=9)
    n=n.resize((N,N//2),Image.LANCZOS);g.them('non',n,.155);g.xuat('cau',88)
