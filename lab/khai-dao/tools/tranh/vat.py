# Vật trang trí, đá, cỏ, vách: tách từ tranh có sẵn, phóng nét, đóng gói. Dùng: python3 vat.py <assets repo> <mô hình> <ra> <tranh nhánh khác> <nhóm>
import sys
sys.argv=[sys.argv[0],*sys.argv[1:]]
A2,ML2,RA2,ART,NH=sys.argv[1:6];sys.argv=[sys.argv[0],A2,ML2,RA2,'khong']
import os;exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'khung.py')).read().split("if NHOM=='nguoi':")[0])
from net import phong
def net2(im):  # phóng nét gấp đôi, giữ kênh trong suốt
    a=np.asarray(im).astype('f4');al=a[...,3:]/255;rgb=a[...,:3]*al;m=al
    for k in(5,15,41):
        r=cv2.blur(rgb,(k,k));q=cv2.blur(m,(k,k))[...,None];a[...,:3]=np.where(al>.3,a[...,:3],np.where(q>.01,r/np.maximum(q,1e-3),a[...,:3]))
    u=phong(Image.fromarray(a[...,:3].clip(0,255).astype('u1')));z=Image.fromarray(a[...,3].astype('u1')).resize(u.size,Image.BICUBIC);z=np.asarray(z).astype('f4');z=np.clip((z-40)*255/180,0,255)
    return Image.fromarray(np.dstack([np.asarray(u),z.astype('u1')]),'RGBA')
if NH=='vat':
    g=Goi(3000);ap=mo('grove/arena-props.webp')
    for i,(t,cao) in enumerate((('da0',150),('da1',165),('da2',120),('truc0',520),('truc1',520),('tung',470))):
        im=net2(sach(ap.crop((i*384,0,i*384+384,432)),.01));b=im.getbbox();g.them(t,im,cao/(b[3]-b[1]),b[3]-34)
    for t,f,cao,lun in (('mai','cinematic/spirit-tree.webp',520,20),('vuon','cinematic/garden.webp',250,26),('bia','cinematic/stele.webp',215,44),('hoa','cinematic/mist-herbs.webp',62,8),('am','world/shrine.webp',330,30),('da3','world/rock.webp',150,24)):
        im=mo(f);im=net2(im) if im.height<700 else im;b=im.getbbox();co=min(1,900/(b[3]-b[1]));g.them(t,im,cao/(b[3]-b[1]),b[3]-lun,co=co)
    ng=Image.open(ART+'assets_cot-dai_nen-gan.webp').convert('RGBA');im=sach(ng.crop((240,780,560,1010)));b=im.getbbox();g.them('den',im,118/(b[3]-b[1]),b[3]-10)
    g.xuat('vat',84)
elif NH=='xa':
    # lớp thị sai giữa và lớp tiền cảnh
    g=Goi(2600);v=Image.open(ART+'assets_cot-dai_linh-canh_vach-nui.webp').convert('RGBA');l=v.crop((0,0,640,941));g.them('vach-trai',l,1.,941)
    p=Image.open(ART+'assets_tay-linh_fg-pine.webp').convert('RGBA');g.them('tung-trai',net2(p.crop((0,0,690,756))),.42,1500);b=Image.open(ART+'assets_tay-linh_fg-bamboo.webp').convert('RGBA');g.them('truc-trai',net2(b.crop((0,0,b.width//2,b.height))),.45,1500);g.them('truc-phai',net2(b.crop((b.width//2,0,b.width,b.height))),.45,1500)
    g.xuat('xa',82)
elif NH=='dat':
    # kết cấu đá lát được liền mép và dải cỏ mọc theo mép đất
    def lien(im,n,le=150):
        a=np.asarray(im.convert('RGB')).astype('f4')/255;a=a/np.maximum(cv2.GaussianBlur(a,(0,0),170),.02)*a.mean((0,1));h,w=a.shape[:2];t=np.clip(np.arange(le)/le,0,1);t=t*t*(3-2*t)
        x=a[:,:w-le].copy();x[:,:le]=a[:,w-le:]*(1-t[None,:,None])+x[:,:le]*t[None,:,None];y=x[:h-le].copy();y[:le]=x[h-le:]*(1-t[:,None,None])+y[:le]*t[:,None,None];return Image.fromarray((y.clip(0,1)*255).astype('u1')).resize((n,n),Image.LANCZOS)
    d=lien(phong(Image.open(A+'cinematic/cliff.webp').convert('RGB')),1024);r=lien(phong(Image.open(A+'cinematic/moss.webp').convert('RGB')),1024);d.save(RA+'dat-da.webp',quality=84,method=6);r.save(RA+'dat-reu.webp',quality=82,method=6)
    W,H=2048,200;Q=2;im=Image.new('RGBA',(W*Q+400,H*Q),(0,0,0,0));dr=ImageDraw.Draw(im,'RGBA');R=np.random.default_rng(8);mau=np.asarray(Image.open(A+'cinematic/moss.webp').convert('RGB')).reshape(-1,3);mau=mau[mau.sum(1)>150]
    lop=[]
    for lp,(n,c0,c1,w0,s0,s1) in enumerate(((900,26,62,2.4,.34,.55),(1100,18,48,2.1,.62,.95),(700,12,36,1.8,1.0,1.5))):
        for i in range(n):lop.append((lp+R.random()*.7,R.random()*W,(c0+(c1-c0)*R.random()**1.6)*(.55+.75*(np.sin(i*7.1)*.5+.5)),w0*(.7+.6*R.random()),R.normal(0,.34),s0+(s1-s0)*R.random(),mau[R.integers(len(mau))]))
    for _,x,c,w,ng,s,m in sorted(lop,key=lambda e:e[0]):
        c*=.6+.8*(.5+.5*np.sin(x/W*2*np.pi*5+1.3)*np.sin(x/W*2*np.pi*13));m=np.clip(m*s*np.array([1.,1.08,.8])+6,0,255).astype(int)
        for ox in (0,W):
            if x+ox>W+190:continue
            L_,R_=[],[]
            for j in range(8):
                t=j/7;px=x+ox+ng*c*t**1.7;py=H-26-c*t+(.25*abs(ng)*c*t**3);ww=w*(1-t)**.8;L_.append(((px-ww)*Q,py*Q));R_.append(((px+ww)*Q,py*Q))
            dr.polygon(L_+R_[::-1],fill=(*map(int,m),255));dr.line(R_[1:6],fill=(*map(int,np.minimum(255,m*1.35+10)),120),width=1)
    # chân cỏ tan dần vào đất
    im=im.resize((W+200,H),Image.LANCZOS);a=np.asarray(im).astype('f4').copy();a=np.concatenate([a[:,W:W+100],a[:,100:W]],1) if False else a[:,:W];yy=np.arange(H)[:,None];a[...,3]*=1-np.clip((yy-(H-30))/14,0,1);Image.fromarray(a.astype('u1'),'RGBA').save(RA+'co.webp',quality=86,method=6);print('co',os.path.getsize(RA+'co.webp')//1024,'KB')
