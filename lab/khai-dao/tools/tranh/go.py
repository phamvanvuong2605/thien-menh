# Gờ đá leo núi: ghép đối xứng mép đá có cỏ của tranh tiền cảnh Tây Lĩnh. Dùng: python3 go.py <xa.webp> <khung-tranh.js> <ra>
import sys,json,re
import numpy as np
from PIL import Image
X,K,RA=sys.argv[1:4];k=json.loads(re.search(r'KHUNG=(.*);',open(K).read()).group(1));x,y,w,h=k['xa']['tung-trai'][:4];im=Image.open(X).convert('RGBA').crop((x,y,x+w,y+h))
out=Image.new('RGBA',(1500,1000),(0,0,0,0))
def ghep(x0,x1,top,le):
    c=im.crop((x0,top,x1,h));a=np.asarray(c).astype('f4');W=a.shape[1];L=a[:,::-1];r=np.zeros((a.shape[0],2*W-le,4),'f4');t=np.linspace(0,1,le)[None,:,None];r[:,:W-le]=L[:,:W-le];r[:,W:]=a[:,le:];r[:,W-le:W]=L[:,W-le:]*(1-t)+a[:,:le]*t
    yy=np.arange(r.shape[0])[:,None]/r.shape[0];r[...,3]*=np.clip((1-yy)/.10,0,1);return Image.fromarray(r.clip(0,255).astype('u1'),'RGBA')
a=ghep(575,1105,1085,90);b=ghep(300,1105,1085,140);print(a.size,b.size);out.paste(a,(0,0));out.paste(b,(0,480));out=out.crop((0,0,1500,480+b.height));out.save(RA+'go.webp',quality=86,method=6);print(out.size)
