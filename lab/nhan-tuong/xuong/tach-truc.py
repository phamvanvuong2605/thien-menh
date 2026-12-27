"""Tách một thân trúc từ tranh bụi trúc gốc của game (assets/world/bamboo.webp) thành cọc thử kiếm: ../tranh/truc-thu.webp.
Nắn từng đốt cho thẳng đứng rồi xếp chồng, ngọn là chính cụm lá của bức tranh ấy. Chạy: python tach-truc.py"""
import numpy as np, os
from PIL import Image, ImageDraw, ImageFilter
G=os.path.dirname(os.path.abspath(__file__));im=Image.open(G+'/../../../assets/world/bamboo.webp').convert('RGBA');K=4 # phóng khi nắn
Z=lambda x,y:(100+x/6,y/6)                    # toạ độ đọc trên ảnh soi 6 lần
MEP=[(800,268,388),(960,250,374),(1012,240,370),(1030,234,374),(1048,238,372),(1075,241,358),(1200,232,350),(1340,217,334),(1356,206,338),(1370,199,340),(1388,205,336),(1410,212,328),(1540,204,318),(1670,193,309),(1686,186,317),(1697,185,317),(1712,190,314),(1735,195,303),(1880,190,303),(1900,186,308),(1915,183,310),(1932,186,306),(1950,189,300)]
def mep(y):
    ys=[m[0] for m in MEP];return np.interp(y,ys,[m[1] for m in MEP]),np.interp(y,ys,[m[2] for m in MEP])
W,sr=26,3;BE=84  # bề ngang thân (px tranh), số lần khử răng cưa
def doan(y0,y1):
    n=round((y1-y0)/6*K);a=np.zeros((n,BE*K,4),np.float32);src=np.asarray(im.convert('RGBA'),np.float32);src=src.copy();src[...,:3]*=src[...,3:]/255
    for i in range(n):
        y=y0+(y1-y0)*(i+.5)/n;l,r=mep(y);l+=3;r-=3;w=(r-l)/6;c=BE*K/2
        for j in range(BE*K):
            t=((j+.5-c)/K+w/2)/w
            if t<0 or t>1:continue
            X,Y=Z(l+(r-l)*t,y+ -10*np.sin(np.pi*t)*0);x0,yy=X-.5,Y-.5;ix,iy=int(x0),int(yy);fx,fy=x0-ix,yy-iy
            a[i,j]=(src[iy,ix]*(1-fx)+src[iy,ix+1]*fx)*(1-fy)+(src[iy+1,ix]*(1-fx)+src[iy+1,ix+1]*fx)*fy
    return a
d1,d2,d3=doan(1030,1370),doan(1370,1695),doan(1695,1915)
than=np.concatenate([d2,d1,d2[:,::-1],d1,d2,d3[:int(d3.shape[0]*.8)]])
o=than.copy();al=np.maximum(o[...,3:],1e-3);o[...,:3]=np.where(o[...,3:]>0,o[...,:3]*255/al,0)
than=Image.fromarray(np.clip(o,0,255).astype(np.uint8)).resize((BE,than.shape[0]//K),Image.LANCZOS)
# cụm lá ngọn
P=[(484,384),(560,384),(640,408),(720,470),(792,560),(770,566),(700,528),(610,470),(600,520),(618,610),(612,700),(590,690),(545,600),(512,520),(500,640),(482,762),(470,760),(430,640),(420,520),(392,560),(330,650),(250,812),(244,780),(272,650),(300,570),(200,628),(120,668),(150,610),(210,540),(290,480),(190,500),(160,502),(240,440),(320,400),(440,394),(456,404)]
m=Image.new('L',(im.width*6,im.height*6));ImageDraw.Draw(m).polygon([(600+x,y) for x,y in P],fill=255);m=m.filter(ImageFilter.GaussianBlur(4)).resize(im.size,Image.LANCZOS)
la=im.copy();la.putalpha(Image.fromarray(np.minimum(np.asarray(m),np.asarray(im.split()[3]))));la=la.crop((100+118//6-1,384//6-1,100+796//6+2,814//6+2))
H=than.height;Wd=150;out=Image.new('RGBA',(Wd,H+34));out.paste(than,((Wd-BE)//2,34),than)
def dat(anh,x,y,q,s,g=1.):
    b=anh.resize((round(anh.width*s),round(anh.height*s)),Image.LANCZOS)
    if g!=1.:b=Image.merge('RGBA',[c.point(lambda v:int(v*g)) for c in b.split()[:3]]+[b.split()[3]])
    b=b.rotate(q,Image.BICUBIC,expand=True);out.alpha_composite(b,(round(x-b.width/2),max(0,round(y-b.height*.28))))
dat(la,Wd/2-22,44,26,.62,.72);dat(la.transpose(Image.FLIP_LEFT_RIGHT),Wd/2+24,40,-24,.62,.8);dat(la,Wd/2+1,22,0,.86)
dat(la.transpose(Image.FLIP_LEFT_RIGHT),Wd/2+20,34+than.height*.30,-38,.40,.86)
out.save(G+'/../tranh/truc-thu.webp',quality=93,method=6);print(out.size)
