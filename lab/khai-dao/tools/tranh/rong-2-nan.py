import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFilter
D='/tmp/claude-0/s/822811412030/scratchpad/ml/t/'
im=np.asarray(Image.open(D+'dau4.png').convert('RGB')).astype('f4')/255;m=np.asarray(Image.open(D+'dau4m.png')).astype('f4')/255
H,W=im.shape[:2];yy,xx=np.mgrid[0:H,0:W].astype('f4')
sm=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
# bỏ mai, dây cổ, cổ: giữ đầu + bờm + râu
m=np.clip((m-.08)/.8,0,1);cat=np.ones_like(m);cat*=1-sm(1180,1000,xx)*sm(1010,1120,yy+(.0)*xx)                 # dưới hàm sau
cat*=1-sm(330,240,xx)*sm(720,800,yy);cat*=1-sm(1000,1250,yy)*sm(1450,1380,xx);m*=cat
CW,CH=2700,1500;Y,X=np.mgrid[0:CH,0:CW].astype('f4')
# dịch chuyển cục bộ: (x,y,dx,dy,r) trong tọa độ đích
LOC=[(1230,560,10,58,150),(1010,500,-20,-34,140),(980,820,-70,95,150),(1130,800,-20,44,140),(1500,690,0,-26,200),(2260,640,30,34,190),(2150,440,30,-22,130),(1750,470,0,34,190),(1700,900,0,-46,230),(2250,860,-20,-40,160)]
sx,sy=X.copy(),Y.copy()
for x,y,dx,dy,r in LOC:
    g=np.exp(-((X-x)**2+(Y-y)**2)/(2*(r*.62)**2));sx-=dx*g;sy-=dy*g
# bỏ kéo dài mõm
x0=1290.;k=1.72;s=sm(1150,2100,sx);ux=np.where(sx>x0,x0+(sx-x0)/(1+(k-1)*sm(x0,x0+260,sx)),sx);yc=640.;uy=yc+(sy-yc)/(1-.20*s)
# bỏ xoay
a=np.radians(15.);cx,cy=1100.,560.;ox,oy=ux-cx-90,uy-cy-60;rx=cx+ox*np.cos(a)+oy*np.sin(a);ry=cy-ox*np.sin(a)+oy*np.cos(a)
rx=rx.astype("f4");ry=ry.astype("f4")
R=cv2.remap(im,rx,ry,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE).clip(0,1);M=cv2.remap(m,rx,ry,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=0).clip(0,1)
np.save(D+'R.npy',R);np.save(D+'M.npy',M)
bg=np.array([.10,.16,.22]);o=(R*M[...,None]+bg*(1-M[...,None]));v=Image.fromarray((o*255).astype('u1'));d=ImageDraw.Draw(v)
for q in range(0,CW,200):d.line([(q,0),(q,CH)],fill=(120,60,60));d.text((q+4,4),str(q),fill=(255,255,0),font_size=34)
for q in range(0,CH,200):d.line([(0,q),(CW,q)],fill=(120,60,60));d.text((4,q+4),str(q),fill=(255,255,0),font_size=34)
v.resize((1350,750)).save(D+'../../r.png')
