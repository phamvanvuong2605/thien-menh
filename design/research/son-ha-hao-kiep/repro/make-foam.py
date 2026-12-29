"""Original deterministic bitmap foam texture: no external downloads.
Periodic multiscale warped noise, organic whitewater, based on palette of native Thiên Mệnh water.
"""
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
import numpy as np
from pathlib import Path
rng=np.random.default_rng(42)
N=768
def noise(sx,sy=None):
    a=rng.standard_normal((N,N))
    a=gaussian_filter(a,(sy or sx,sx),mode='wrap')
    return a/(a.std()+1e-7)
x,y=np.meshgrid(np.arange(N,dtype=float),np.arange(N,dtype=float))
warpX=noise(18)*8;warpY=noise(15)*8
# Keep texture seamless via periodic indexing, stretched flow streaks along x,
# angled by the river renderer if needed. Foam lines from turbulent ridges.
layers=[noise(12,3),noise(8,1.7),noise(3,1.4),noise(1.25,.7)]
a=map_coordinates(layers[0],[y+warpY,x+warpX],mode='grid-wrap')
b=map_coordinates(layers[1],[y+warpY*.8,x+warpX*.7],mode='grid-wrap')
c=layers[2];d=layers[3]
slow=noise(34,22)
foam=np.clip((a*.64+b*.34+c*.19+d*.09+slow*.32-.36)*1.06,0,1)
ridges=np.exp(-np.square((a*.80+b*.42+c*.16-.05)*3.15))*.40
ridgeOcc=np.clip((noise(24,10)+.55)*.55,0,1)
foam=np.maximum(foam*.92,ridges*ridgeOcc)
alpha=np.clip((foam-.11)*1.25,0,.92)
# Make clusters, not ubiquitous neon lines. Soft subpixel foam edges and layered
# desaturated jade gray to white, allowing native flowing water through.
detail=gaussian_filter(alpha,.38)
base=np.array([179,198,184]); highlight=np.array([238,241,217])
lum=np.clip(alpha*1.48+.22+noise(2,.8)*.055,0,1)
img=np.zeros((N,N,4),np.uint8)
img[:,:,:3]=np.round(base+lum[...,None]*(highlight-base)).astype(np.uint8)
img[:,:,3]=np.round(detail*255).astype(np.uint8)
out=Path(__file__).parent/'hao-foam.webp'
Image.fromarray(img,'RGBA').save(out,lossless=True,method=6)
bg=Image.new('RGBA',(N,N),'#416f71');bg.alpha_composite(Image.fromarray(img,'RGBA'));bg.convert('RGB').resize((500,500)).save(Path(__file__).parent/'foam-preview.jpg')
print(out, out.stat().st_size, 'opacity', alpha.mean(), 'coverage>0.4',(alpha>.4).mean())
# A soft, irregular plume sprite for the upper-valley dust front. No outlines;
# opacity comes from warped cloud lobes plus fine airborne-grit texture.
W,H=640,224
x,y=np.meshgrid(np.arange(W,dtype=float),np.arange(H,dtype=float))
def field(sx,sy):
    a=rng.standard_normal((H,W))
    a=gaussian_filter(a,(sy,sx),mode='wrap')
    return a/(a.std()+1e-7)
envelope=np.zeros((H,W))
for cx,cy,rx,ry,w in [(140,142,135,34,.74),(247,113,158,40,.83),(355,146,170,34,.82),(475,132,130,46,.68),(365,75,103,48,.72),(235,74,101,49,.64),(475,93,82,39,.61),(89,157,76,21,.68),(542,166,66,22,.42)]:
    envelope=np.maximum(envelope,w*np.exp(-(((x-cx)/rx)**2+((y-cy)/ry)**2)*1.7))
large=field(36,10); mid=field(15,4); fine=field(4,1.8)
alpha=np.clip(envelope*(1.23+large*.28+mid*.21+fine*.07),0,.92)
edge=np.clip((x/34)*(1-x/(W-1))*4,0,1)*np.clip((W-1-x)/34,0,1)*np.clip(y/22,0,1)*np.clip((H-1-y)/22,0,1)
alpha*=edge
dark=np.array([112,109,94]);light=np.array([218,207,180])
lum=np.clip(.44+large*.14+mid*.12-(y-H*.48)/H*.29,0,1)
dust=np.zeros((H,W,4),np.uint8);dust[:,:,:3]=np.round(dark+lum[...,None]*(light-dark)).astype(np.uint8);dust[:,:,3]=np.round(alpha*255).astype(np.uint8)
out=Path(__file__).parent/'hao-dust.webp';Image.fromarray(dust,'RGBA').save(out,lossless=True,method=6)
print(out, out.stat().st_size)
