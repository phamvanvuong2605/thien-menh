"""Làm mềm mép cắt cứng của các ô tranh trong assets/vat.webp (lá trúc chạm biên ô). Chỉ nhân alpha ở mép còn đậm."""
import json,numpy as np
from PIL import Image
s=open('ui/khung-tranh.js').read();K=json.loads(s[s.index('{'):s.rindex('}')+1])['vat']
im=Image.open('assets/vat.webp').convert('RGBA');a=np.asarray(im).astype(float).copy();rng=np.random.default_rng(5)
for t in ['truc0','truc1','tung','mai','hoa','vuon']:
    x,y,w,h=K[t][:4];A=a[y:y+h,x:x+w,3];n=np.asarray(Image.fromarray((rng.random((h//10+2,w//10+2))*255).astype('uint8')).resize((w,h),Image.BICUBIC)).astype(float)/255
    X=np.arange(w)[None].repeat(h,0);Y=np.arange(h)[:,None].repeat(w,1)
    c=np.where(A.max(0)>40)[0];r=np.where(A.max(1)>40)[0];x0,x1,y0=c[0],c[-1],r[0]
    for ten,d,mep in (('trai',X-x0,A[:,x0:x0+3].max(1)),('phai',x1-X,A[:,x1-2:x1+1].max(1)),('tren',Y-y0,A[y0:y0+3].max(0))):
        dai=(mep>150).sum()
        if dai<14:continue
        k=np.clip((d-46*n)/26,0,1);A=A*(k*k*(3-2*k));print(t,ten,dai)
    a[y:y+h,x:x+w,3]=A
Image.fromarray(a.clip(0,255).astype('uint8')).save('assets/vat.webp',quality=92,method=6)
