# Ghép bức toàn cảnh của ngọn núi từ các tranh có sẵn trong kho Thiên Mệnh, nối nhau bằng sương và mây.
# Dùng: python3 toan-canh.py <thư mục tranh gốc> <thư mục assets của repo> <thư mục mô hình> <ra>
import sys,os
import numpy as np,cv2
from PIL import Image
ART,REPO,ML,RA=sys.argv[1:5];sys.path.insert(0,ML)
from net import phong
S=1.4;W,H=int(2700*S),int(1800*S)
rng=np.random.default_rng(3)
def tai(f):return Image.open(f).convert('RGB')
def fbm(w,h,s,seed,o=5):
    r=np.random.default_rng(seed);out=np.zeros((h,w),'f4');a=.5
    for k in range(o):
        n=r.random((int(h/s)+3,int(w/s)+3)).astype('f4');out+=a*cv2.resize(n,(w,h),interpolation=cv2.INTER_CUBIC);a*=.5;s=max(4,s/2)
    return out/(1-.5**o)
YY,XX=np.mgrid[0:H,0:W].astype('f4');XX/=S;YY/=S
N1,N2=fbm(W,H,520,1),fbm(W,H,190,2)
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
can=np.zeros((H,W,3),'f4')
def dan(im,x,y,w,h,vien=(0,0,0,0),sat=1.,gain=(1,1,1),gam=1.,lat=False,mo=110):
    # vien: độ mềm mép trái, trên, phải, dưới (đơn vị thế giới); mép bị nhiễu bẻ cong như sương
    if lat:im=im.transpose(Image.FLIP_LEFT_RIGHT)
    pw,ph=int(w*S),int(h*S)
    if im.width<pw*.8:im=phong(im)
    a=np.asarray(im.resize((pw,ph),Image.LANCZOS)).astype('f4')/255
    l=(a*[.3,.59,.11]).sum(-1,keepdims=True);a=np.clip(l+(a-l)*sat,0,1)**gam*np.array(gain,'f4')
    x0,y0=int(x*S),int(y*S);X0,Y0,X1,Y1=max(0,x0),max(0,y0),min(W,x0+pw),min(H,y0+ph);sl=(slice(Y0,Y1),slice(X0,X1));a=a[Y0-y0:Y1-y0,X0-x0:X1-x0]
    X,Y=XX[sl]-x,YY[sl]-y;n=(N1[sl]-.5)*mo*2+(N2[sl]-.5)*mo;m=np.ones(X.shape,'f4')
    for v,d in ((vien[0],X),(vien[1],Y),(vien[2],w-X),(vien[3],h-Y)):
        if v:m*=sm(0,v,d+n*min(1,v/160)-v*.12)
    m=m[...,None];can[sl]=can[sl]*(1-m)+a*m
def suong(y,day,manh,mau,seed,x0=None,x1=None,mem=200):
    n=fbm(W,H,300,seed);n2=fbm(W,H,90,seed+50)
    d=np.exp(-((YY-y-(n-.5)*day*1.5)/day)**2)*np.clip(.15+1.35*n+.5*(n2-.5),0,1.2)*manh
    if x0 is not None:d*=sm(x0-mem,x0+mem,XX)
    if x1 is not None:d*=1-sm(x1-mem,x1+mem,XX)
    sang=np.clip((n2-.35)*1.4+(n-.5)*.8,0,1)[...,None];c=np.array(mau,'f4')*(.80+.34*sang);d=np.clip(d,0,1)[...,None];can[:]=can*(1-d)+c*d
R=REPO
sky=np.array([.66,.75,.76],'f4');can[:]=sky*(.9+.2*N1[...,None])
# tầng giữa: thung lũng nhìn từ lưng núi
kenh=tai(ART+'assets_tay-linh_mui-kenh-tay.webp');mid=tai(ART+'assets_tay-linh_ascent-mid.webp');up=tai(ART+'assets_tay-linh_ascent-upper.webp');vista=tai(R+'cinematic/vista.webp')
g=(.92,.99,1.02)
dan(vista.crop((820,40,1672,470)),-40,640,1180,600,(0,160,240,220),.62,(.98,1.05,1.07),.92,True)
dan(mid.crop((560,120,864,900)),2060,560,640,900,(240,170,0,240),.72,(.97,1.03,1.05),.95)
dan(kenh.crop((0,60,690,700)),900,590,1330,690,(300,170,330,230),.72,g,1.0)
# tầng trên mây
tvn=tai(ART+'tvn_0.jpeg')
dan(tvn,-20,-150,2740,960,(0,0,0,260),.92,(1,1,1),1.)
# tầng đáy
toi=tai(R+'art/tay-linh.webp');vt=tai(ART+'vt_0.png')
dan(vista.crop((0,0,1672,560)),690,1150,1400,520,(260,190,260,150),.70,(.80,.90,.92),1.12)
dan(toi.crop((330,0,1536,640)),-30,1060,1010,560,(0,190,230,150),.80,(1.25,1.38,1.34),.86)
dan(vt.crop((0,0,1020,900)),1840,1080,900,740,(250,190,0,0),.66,(.82,.92,.94),1.10)
# sương nối tầng: tầng mây dày ngăn đáy vực với trời
suong(1190,64,.95,(.60,.70,.72),11);suong(1125,60,.55,(.70,.78,.79),12)
suong(745,70,1.15,(.93,.90,.86),21);suong(670,46,.85,(1.,.93,.86),22);suong(815,60,.9,(.80,.84,.84),23)
suong(1590,70,.85,(.50,.62,.64),31);suong(1690,80,1.1,(.42,.55,.57),32);suong(1010,40,.4,(.80,.86,.86),33,0,900)
out=np.clip(can,0,1);im=Image.fromarray((out*255).astype('u1'));im.save(RA,quality=84,method=6);print(im.size,os.path.getsize(RA)//1024,'KB')
